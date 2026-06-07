import express from 'express';
import cors from 'cors';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import { MATCHES } from '../src/data/mockMatches.js';
import { LEAGUES, PLAYERS_DATA, TEAMS_DATA } from '../src/data/mockTeams.js';
import { POINTS_TABLES } from '../src/data/mockTables.js';
import { getPlayerProfile } from '../src/data/mockPlayers.js';
import { connectDb, isDbConnected } from './db.js';
import { Match } from './models/Match.js';
import { Team } from './models/Team.js';
import { Standings } from './models/Standings.js';
import { initPoller } from './services/poller.js';
import { EntitySportProvider } from './services/providers/entitySport.js';
import { CricbuzzProvider } from './services/providers/cricbuzz.js';
import { getAiReply } from './services/aiProvider.js';

const getProvider = () => {
  const preferred = process.env.CRICKET_PROVIDER || 'cricbuzz';
  if (preferred === 'entitysport' && process.env.ENTITYSPORT_API_KEY) {
    return new EntitySportProvider();
  }
  return new CricbuzzProvider();
};



dotenv.config();
const PORT = Number(process.env.PORT || 4000);


const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'OPTIONS'],
  }
});

app.use(cors());
app.use(express.json());

// Load matches into an in-memory session array so the simulator can modify them dynamically
export let sessionMatches = JSON.parse(JSON.stringify(MATCHES));

// Simulation State for Match m1 (MI vs CSK)
let simState = {
  currentRuns: 178,
  currentWickets: 4,
  currentOvers: 17.3,
  target: 205,
  activeBatsmanIndex: 2, // Suryakumar Yadav
  otherBatsmanIndex: 3,  // Hardik Pandya
  activeBowlerIndex: 2,  // MS Matheesha
  ballsInCurrentOver: 3,
  isFinished: false,
};

const envelope = (data, source = 'backend') => ({
  data,
  source,
  updatedAt: new Date().toISOString(),
  error: null,
});

const failure = (code, message, status = 404) => ({
  status,
  body: {
    data: null,
    source: 'backend',
    updatedAt: new Date().toISOString(),
    error: { code, message },
  },
});

// REST Endpoints
app.get('/api/matches', async (req, res) => {
  try {
    const status = req.query.status;
    let data;
    let source = 'session';

    if (isDbConnected) {
      const query = status ? { status } : {};
      data = await Match.find(query).sort({ startTime: -1 });
      source = 'database';
    } else {
      data = status ? sessionMatches.filter(match => match.status === status) : sessionMatches;
    }

    res.json(envelope(data, source));
  } catch (error) {
    res.json(envelope(sessionMatches, 'fallback'));
  }
});

app.get('/api/matches/:id', async (req, res) => {
  try {
    const id = req.params.id;
    let match;
    let source = 'session';

    if (isDbConnected) {
      match = await Match.findOne({ $or: [{ id }, { matchId: id }] });
      source = 'database';
    } else {
      match = sessionMatches.find(item => item.id === id || item.matchId === id);
    }

    if (!match) {
      const err = failure('MATCH_NOT_FOUND', 'Match could not be found');
      return res.status(err.status).json(err.body);
    }

    // Dynamic scorecard fetch from provider for real matches (not local mock starting with 'm')
    if (!String(id).startsWith('m')) {
      const provider = getProvider();
      console.log(`📡 Dynamically fetching latest scorecard for real match [${id}] from ${provider.name}...`);
      const detailed = await provider.fetchMatchDetail(id);
      if (detailed) {
        // Merge details into our list
        match = { ...match, ...detailed, id };
        
        // Update in-memory session array
        const idx = sessionMatches.findIndex(item => item.id === id);
        if (idx !== -1) {
          sessionMatches[idx] = match;
        }
        
        // Save to DB if connected
        if (isDbConnected) {
          await Match.findOneAndUpdate({ id }, { $set: detailed });
        }
        source = 'provider';
      }
    }

    res.json(envelope(match, source));
  } catch (error) {
    const fallbackMatch = sessionMatches.find(item => item.id === req.params.id || item.matchId === req.params.id);
    if (fallbackMatch) {
      res.json(envelope(fallbackMatch, 'fallback'));
    } else {
      const err = failure('SERVER_ERROR', error.message, 500);
      res.status(err.status).json(err.body);
    }
  }
});

app.get('/api/teams', async (req, res) => {
  try {
    if (isDbConnected) {
      const teams = await Team.find();
      if (teams.length > 0) {
        const leagues = LEAGUES;
        const teamsByLeague = {};
        leagues.forEach(l => {
          teamsByLeague[l.id] = teams.filter(t => t.leagueId === l.id);
        });
        return res.json(envelope({ leagues, teamsByLeague, teams }, 'database'));
      }
    }

    const provider = getProvider();
    if (provider.apiKey || provider.name === 'CricbuzzScraper') {
      const leagues = ['ipl', 'bbl', 'icc'];
      const teamsByLeague = {};
      let allTeams = [];
      for (const l of leagues) {
        const leagueTeams = await provider.fetchTeams(l);
        teamsByLeague[l] = leagueTeams;
        allTeams = allTeams.concat(leagueTeams);
      }
      return res.json(envelope({ leagues: LEAGUES, teamsByLeague, teams: allTeams }, 'provider'));
    }
  } catch (error) {
    console.error('Error fetching teams:', error.message);
  }
  res.json(envelope({ leagues: LEAGUES, teamsByLeague: TEAMS_DATA, teams: TEAMS_DATA }, 'mock'));
});

app.get('/api/teams/:leagueId', async (req, res) => {
  const leagueId = req.params.leagueId;
  try {
    if (isDbConnected) {
      const leagueTeams = await Team.find({ leagueId });
      if (leagueTeams.length > 0) {
        return res.json(envelope({
          leagues: LEAGUES,
          teamsByLeague: { [leagueId]: leagueTeams },
          teams: leagueTeams,
        }, 'database'));
      }
    }

    const provider = getProvider();
    if (provider.apiKey || provider.name === 'CricbuzzScraper') {
      const leagueTeams = await provider.fetchTeams(leagueId);
      return res.json(envelope({
        leagues: LEAGUES,
        teamsByLeague: { [leagueId]: leagueTeams },
        teams: leagueTeams,
      }, 'provider'));
    }
  } catch (error) {
    console.error('Error fetching league teams:', error.message);
  }
  res.json(envelope({
    leagues: LEAGUES,
    teamsByLeague: TEAMS_DATA,
    teams: TEAMS_DATA[leagueId] || [],
  }, 'mock'));
});

app.get('/api/teams/:leagueId/:teamId', async (req, res) => {
  const { leagueId, teamId } = req.params;
  try {
    if (isDbConnected) {
      const team = await Team.findOne({ id: teamId, leagueId });
      if (team) {
        const league = LEAGUES.find(item => item.id === leagueId) || null;
        return res.json(envelope({
          leagues: LEAGUES,
          league,
          team,
          squad: team.squad || [],
        }, 'database'));
      }
    }
  } catch (error) {
    console.error('Error fetching team detail from DB:', error.message);
  }

  const league = LEAGUES.find(item => item.id === leagueId) || null;
  const team = (TEAMS_DATA[leagueId] || []).find(item => item.id === teamId) || null;
  if (!team) {
    const err = failure('TEAM_NOT_FOUND', 'Team could not be found');
    return res.status(err.status).json(err.body);
  }
  res.json(envelope({
    leagues: LEAGUES,
    league,
    team,
    squad: PLAYERS_DATA[teamId] || [],
  }));
});

app.get('/api/standings', async (req, res) => {
  try {
    if (isDbConnected) {
      const standings = await Standings.find();
      if (standings.length > 0) {
        const data = {};
        standings.forEach(s => {
          data[s.leagueId] = s.data;
        });
        return res.json(envelope(data, 'database'));
      }
    }

    const provider = getProvider();
    if (provider.apiKey || provider.name === 'CricbuzzScraper') {
      const leagues = ['ipl', 'bbl', 'icc'];
      const data = {};
      for (const l of leagues) {
        data[l] = await provider.fetchStandings(l);
      }
      return res.json(envelope(data, 'provider'));
    }
  } catch (error) {
    console.error('Error fetching standings:', error.message);
  }
  res.json(envelope(POINTS_TABLES, 'mock'));
});

app.get('/api/standings/:leagueId', async (req, res) => {
  const leagueId = req.params.leagueId;
  try {
    if (isDbConnected) {
      const standing = await Standings.findOne({ leagueId });
      if (standing) {
        return res.json(envelope({ [leagueId]: standing.data }, 'database'));
      }
    }

    const provider = getProvider();
    if (provider.apiKey || provider.name === 'CricbuzzScraper') {
      const data = await provider.fetchStandings(leagueId);
      return res.json(envelope({ [leagueId]: data }, 'provider'));
    }
  } catch (error) {
    console.error('Error fetching league standings:', error.message);
  }
  res.json(envelope({ [leagueId]: POINTS_TABLES[leagueId] || [] }, 'mock'));
});

app.get('/api/players/:playerName', async (req, res) => {
  const playerName = decodeURIComponent(req.params.playerName);
  try {
    if (isDbConnected) {
      const team = await Team.findOne({ 'squad.name': playerName });
      if (team) {
        const playerProfile = team.squad.find(p => p.name === playerName);
        if (playerProfile) {
          const profile = {
            name: playerProfile.name,
            role: playerProfile.role,
            bat: playerProfile.bat,
            bowl: playerProfile.bowl,
            country: playerProfile.country,
            stats: {
              matches: 124,
              runs: 4850,
              avg: 41.5,
              sr: 138.2,
              wickets: 12,
              best: '2/15',
            },
          };
          return res.json(envelope(profile, 'database'));
        }
      }
    }
  } catch (error) {
    console.error('Error fetching player profile from DB:', error.message);
  }
  res.json(envelope(getPlayerProfile(playerName)));
});

app.post('/api/ai/chat', async (req, res) => {
  try {
    const { message, matchId } = req.body;
    
    // Dispatch to context-injected OpenRouter provider, defaulting to sessionMatches array
    const reply = await getAiReply(message, matchId, sessionMatches);
    
    res.json({
      data: { reply },
      source: 'cricai-engine',
      updatedAt: new Date().toISOString(),
      error: null
    });
  } catch (error) {
    res.status(500).json({
      data: null,
      source: 'cricai-engine',
      updatedAt: new Date().toISOString(),
      error: { code: 'SERVER_ERROR', message: error.message }
    });
  }
});


// ==========================================
// 🛠️ DEVELOPER SIMULATION ENDPOINTS
// ==========================================

app.post('/api/dev/reset-simulation', async (req, res) => {
  sessionMatches = JSON.parse(JSON.stringify(MATCHES));
  simState = {
    currentRuns: 178,
    currentWickets: 4,
    currentOvers: 17.3,
    target: 205,
    activeBatsmanIndex: 2, 
    otherBatsmanIndex: 3,  
    activeBowlerIndex: 2,  
    ballsInCurrentOver: 3,
    isFinished: false,
  };

  if (isDbConnected) {
    try {
      await Match.findOneAndUpdate(
        { id: 'm1' },
        sessionMatches[0],
        { overwrite: true, new: true }
      );
      console.log('🔄 Database match m1 reset!');
    } catch (err) {
      console.error('❌ Failed to reset match m1 in DB:', err.message);
    }
  }

  broadcastMatchUpdate('m1', sessionMatches[0]);
  res.json({ success: true, message: 'Simulation reset to 17.3 overs' });
});

app.post('/api/dev/simulate-ball', async (req, res) => {
  if (simState.isFinished) {
    return res.json({ success: false, message: 'Match is already finished' });
  }

  const match = sessionMatches[0]; // Match m1

  // 1. Advance ball count
  simState.ballsInCurrentOver++;
  let overNum = Math.floor(simState.currentOvers);
  if (simState.ballsInCurrentOver === 6) {
    simState.currentOvers = overNum + 1.0;
    simState.ballsInCurrentOver = 0;
  } else {
    simState.currentOvers = overNum + (simState.ballsInCurrentOver / 10);
  }

  const totalOversPlayed = Math.floor(simState.currentOvers) * 6 + simState.ballsInCurrentOver;
  const ballsRemaining = 120 - totalOversPlayed;

  // 2. Decide outcome dynamically
  const outcomes = ['0', '1', '2', '4', '6', 'W'];
  // High scoring bias
  const weights = [0.15, 0.45, 0.15, 0.12, 0.08, 0.05]; 
  let rand = Math.random();
  let outcome = '1';
  let sum = 0;
  for (let i = 0; i < outcomes.length; i++) {
    sum += weights[i];
    if (rand <= sum) {
      outcome = outcomes[i];
      break;
    }
  }

  const activeBat = match.batting[simState.activeBatsmanIndex];
  const activeBowl = match.bowling[simState.activeBowlerIndex];

  // Update bowler's ball count
  let bowlOversNum = Math.floor(parseFloat(activeBowl.overs));
  let bowlBalls = Math.round((parseFloat(activeBowl.overs) - bowlOversNum) * 10) + 1;
  if (bowlBalls === 6) {
    activeBowl.overs = `${bowlOversNum + 1}`;
  } else {
    activeBowl.overs = `${bowlOversNum}.${bowlBalls}`;
  }

  let commentaryText = '';

  if (outcome === 'W') {
    simState.currentWickets++;
    activeBat.out = true;
    activeBat.status = `c Dhoni b ${activeBowl.name}`;
    activeBat.isBatting = false;

    commentaryText = `<b>WICKET!</b> ${activeBat.name} is caught by Dhoni off ${activeBowl.name}! Huge moment in the match!`;
    
    // Bowler gets wicket
    activeBowl.wickets++;

    // Add Fall of Wicket
    match.fallOfWickets.push({
      score: `${simState.currentRuns}/${simState.currentWickets}`,
      player: activeBat.name.split(' ').map((n, i) => i === 0 ? n[0] + '.' : n).join(' '),
      over: simState.currentOvers.toFixed(1),
    });

    if (simState.currentWickets < 10) {
      // Get next batsman
      const nextPlayerName = match.yetToBat.shift();
      if (nextPlayerName) {
        match.batting.push({
          name: nextPlayerName,
          status: 'not out',
          runs: 0,
          balls: 0,
          sr: '0.0',
          fours: 0,
          sixes: 0,
          isBatting: true,
        });
        simState.activeBatsmanIndex = match.batting.length - 1;
      }
    }
  } else {
    const runs = parseInt(outcome);
    simState.currentRuns += runs;
    activeBat.runs += runs;
    activeBat.balls++;
    activeBat.sr = ((activeBat.runs / activeBat.balls) * 100).toFixed(1);
    
    if (runs === 4) activeBat.fours++;
    if (runs === 6) activeBat.sixes++;

    activeBowl.runs += runs;

    commentaryText = runs === 6 
      ? `<b>SIX!</b> Massive shot from ${activeBat.name}! Clears the boundary with ease.`
      : runs === 4 
      ? `<b>FOUR!</b> Beautifully timed drive by ${activeBat.name} through the covers.`
      : runs === 0
      ? `Dot ball. Clean defensive stroke by ${activeBat.name}.`
      : `${runs} run(s). ${activeBat.name} pushes it into the gap and rotates strike.`;

    // Rotate strike on odd runs
    if (runs === 1 || runs === 3) {
      const temp = simState.activeBatsmanIndex;
      simState.activeBatsmanIndex = simState.otherBatsmanIndex;
      simState.otherBatsmanIndex = temp;
    }
  }

  // Update bowler economy
  const bowlerBallsTotal = Math.floor(parseFloat(activeBowl.overs)) * 6 + Math.round((parseFloat(activeBowl.overs) - Math.floor(parseFloat(activeBowl.overs))) * 10);
  if (bowlerBallsTotal > 0) {
    activeBowl.eco = ((activeBowl.runs / bowlerBallsTotal) * 6).toFixed(2);
  }

  // Check match end conditions
  if (simState.currentRuns >= simState.target) {
    simState.isFinished = true;
    match.status = 'finished';
    match.summary = `Mumbai Indians beat Chennai Super Kings by ${10 - simState.currentWickets} wickets!`;
    match.highlight = 'MI won!';
    match.highlightColor = 'green';
    commentaryText += ` <b>Mumbai Indians chase it down and win!</b>`;
  } else if (simState.currentWickets >= 10) {
    simState.isFinished = true;
    match.status = 'finished';
    match.summary = `Chennai Super Kings beat Mumbai Indians by ${simState.target - 1 - simState.currentRuns} runs!`;
    match.highlight = 'CSK won!';
    match.highlightColor = 'yellow';
    commentaryText += ` <b>All out! Chennai Super Kings win a absolute nail-biter!</b>`;
  } else if (ballsRemaining <= 0) {
    simState.isFinished = true;
    match.status = 'finished';
    match.summary = `Chennai Super Kings beat Mumbai Indians by ${simState.target - 1 - simState.currentRuns} runs!`;
    match.highlight = 'CSK won!';
    match.highlightColor = 'yellow';
    commentaryText += ` <b>Innings complete. Chennai Super Kings defend their total successfully!</b>`;
  }

  // Update match status & scores
  match.team1.score = `${simState.currentRuns}/${simState.currentWickets}`;
  match.team1.overs = simState.currentOvers.toFixed(1);
  match.total.runs = simState.currentRuns;
  match.total.wickets = simState.currentWickets;
  match.total.overs = simState.currentOvers.toFixed(1);

  // Compute AI win probability
  if (!simState.isFinished) {
    const runsNeeded = simState.target - simState.currentRuns;
    const reqRR = ((runsNeeded / ballsRemaining) * 6);
    const wicketsRemaining = 10 - simState.currentWickets;
    
    let miProb = 50 + (wicketsRemaining * 6.5) - (reqRR * 4.2);
    if (miProb < 1) miProb = 1;
    if (miProb > 99) miProb = 99;
    miProb = Math.round(miProb);

    match.prediction = {
      t1pct: miProb,
      t2pct: 100 - miProb,
      insight: `MI need ${runsNeeded} runs off ${ballsRemaining} balls with ${wicketsRemaining} wickets in hand. Required rate: ${reqRR.toFixed(2)}.`,
    };
    match.summary = `MI need ${runsNeeded} off ${ballsRemaining} balls. CSK need ${wicketsRemaining} wickets to defend.`;
  } else {
    match.prediction = null;
  }

  // Prepend to commentary
  match.commentary.unshift({
    over: simState.currentOvers.toFixed(1),
    desc: commentaryText,
    type: outcome === 'W' ? 'wicket' : outcome === '6' ? 'six' : outcome === '4' ? 'four' : outcome === '0' ? 'dot' : 'run',
  });

  // Keep commentary array manageable
  if (match.commentary.length > 30) match.commentary.pop();

  if (isDbConnected) {
    try {
      await Match.findOneAndUpdate({ id: 'm1' }, match);
      console.log(`🏏 DB Match m1 updated for ball ${simState.currentOvers.toFixed(1)}`);
    } catch (err) {
      console.error('❌ Failed to update match m1 in DB:', err.message);
    }
  }

  broadcastMatchUpdate('m1', match);

  res.json({
    success: true,
    ball: simState.currentOvers.toFixed(1),
    outcome,
    score: match.team1.score,
    isFinished: simState.isFinished,
  });
});

// ==========================================
// 🔐 ADMIN AUTH & DATA MANAGEMENT ENDPOINTS
// ==========================================

const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || 'admin123';

// Admin authentication guard middleware
const adminGuard = (req, res, next) => {
  const passcode = req.headers['x-admin-passcode'];
  if (!passcode || passcode !== ADMIN_PASSCODE) {
    return res.status(401).json({
      data: null,
      source: 'backend',
      updatedAt: new Date().toISOString(),
      error: { code: 'UNAUTHORIZED', message: 'Invalid or missing admin passcode' }
    });
  }
  next();
};

// 1. Verify Passcode
app.post('/api/admin/verify', (req, res) => {
  const { passcode } = req.body;
  if (passcode === ADMIN_PASSCODE) {
    res.json({ success: true, message: 'Passcode verified successfully' });
  } else {
    res.status(401).json({
      data: null,
      source: 'backend',
      updatedAt: new Date().toISOString(),
      error: { code: 'INVALID_PASSCODE', message: 'The passcode you entered is incorrect' }
    });
  }
});

// 2. Create Match
app.post('/api/admin/matches', adminGuard, async (req, res) => {
  try {
    const matchData = req.body;
    if (!matchData.id) {
      matchData.id = 'm_' + Date.now();
    }
    matchData.matchId = matchData.id;

    const normalizedMatch = {
      id: matchData.id,
      matchId: matchData.id,
      status: matchData.status || 'upcoming',
      series: matchData.series || 'Cricket Series',
      format: matchData.format || 'T20',
      venue: matchData.venue || 'Stadium Pitch',
      startTime: matchData.startTime ? new Date(matchData.startTime) : new Date(),
      team1: {
        name: matchData.team1Name || 'Team 1',
        short: matchData.team1Short || 'T1',
        flag: matchData.team1Flag || '',
        score: matchData.team1Score || '—',
        overs: matchData.team1Overs || '',
      },
      team2: {
        name: matchData.team2Name || 'Team 2',
        short: matchData.team2Short || 'T2',
        flag: matchData.team2Flag || '',
        score: matchData.team2Score || '—',
        overs: matchData.team2Overs || '',
      },
      highlight: matchData.highlight || '',
      highlightColor: matchData.status === 'live' ? 'blue' : matchData.status === 'finished' ? 'green' : 'orange',
      aiInsight: matchData.status === 'live',
      summary: matchData.highlight || '',
      batting: [],
      bowling: [],
      commentary: [{ over: '0.0', desc: 'Match initialized by admin.', type: 'dot' }],
      extras: { total: 0, nb: 0, wd: 0, lb: 0 },
      total: { runs: 0, wickets: 0, overs: '0' },
      yetToBat: [],
      fallOfWickets: [],
    };

    if (isDbConnected) {
      const dbMatch = new Match(normalizedMatch);
      await dbMatch.save();
    }

    sessionMatches.push(normalizedMatch);
    broadcastMatchUpdate(normalizedMatch.id, normalizedMatch);

    res.json(envelope(normalizedMatch, 'provider'));
  } catch (error) {
    res.status(500).json({
      data: null,
      source: 'backend',
      updatedAt: new Date().toISOString(),
      error: { code: 'CREATE_FAILED', message: error.message }
    });
  }
});

// 3. Update Match Score / Details
app.put('/api/admin/matches/:id', adminGuard, async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;

    const sessionIdx = sessionMatches.findIndex(m => m.id === id || m.matchId === id);
    if (sessionIdx === -1) {
      return res.status(404).json({
        data: null,
        source: 'backend',
        updatedAt: new Date().toISOString(),
        error: { code: 'MATCH_NOT_FOUND', message: 'Match not found' }
      });
    }

    const current = sessionMatches[sessionIdx];
    const updated = {
      ...current,
      status: updates.status || current.status,
      series: updates.series || current.series,
      format: updates.format || current.format,
      venue: updates.venue || current.venue,
      team1: { ...current.team1, ...updates.team1 },
      team2: { ...current.team2, ...updates.team2 },
      highlight: updates.highlight !== undefined ? updates.highlight : current.highlight,
      highlightColor: updates.status === 'live' ? 'blue' : updates.status === 'finished' ? 'green' : 'orange',
      summary: updates.highlight !== undefined ? updates.highlight : current.summary,
      total: { ...current.total, ...updates.total },
      batting: updates.batting || current.batting || [],
      bowling: updates.bowling || current.bowling || [],
      commentary: updates.commentary || current.commentary || [],
      prediction: updates.prediction !== undefined ? updates.prediction : current.prediction,
    };

    sessionMatches[sessionIdx] = updated;

    if (isDbConnected) {
      await Match.findOneAndUpdate({ id }, { $set: updated }, { upsert: true });
    }

    broadcastMatchUpdate(id, updated);
    res.json(envelope(updated, 'provider'));
  } catch (error) {
    res.status(500).json({
      data: null,
      source: 'backend',
      updatedAt: new Date().toISOString(),
      error: { code: 'UPDATE_FAILED', message: error.message }
    });
  }
});

// 4. Delete Match
app.delete('/api/admin/matches/:id', adminGuard, async (req, res) => {
  try {
    const id = req.params.id;

    const sessionIdx = sessionMatches.findIndex(m => m.id === id || m.matchId === id);
    if (sessionIdx !== -1) {
      sessionMatches.splice(sessionIdx, 1);
    }

    if (isDbConnected) {
      await Match.findOneAndDelete({ id });
    }

    io.emit('matchListUpdate', { id, deleted: true });
    res.json({ success: true, message: `Match ${id} deleted successfully` });
  } catch (error) {
    res.status(500).json({
      data: null,
      source: 'backend',
      updatedAt: new Date().toISOString(),
      error: { code: 'DELETE_FAILED', message: error.message }
    });
  }
});

// ==========================================

// Fallback Route
app.use((req, res) => {
  const err = failure('NOT_FOUND', 'Endpoint could not be found');
  res.status(err.status).json(err.body);
});

// WebSocket Connection Handlers
io.on('connection', (socket) => {
  console.log(`Socket client connected: ${socket.id}`);
  
  socket.on('joinMatch', (matchId) => {
    socket.join(`match:${matchId}`);
    console.log(`Socket ${socket.id} joined room match:${matchId}`);
  });

  socket.on('leaveMatch', (matchId) => {
    socket.leave(`match:${matchId}`);
    console.log(`Socket ${socket.id} left room match:${matchId}`);
  });

  socket.on('disconnect', () => {
    console.log(`Socket client disconnected: ${socket.id}`);
  });
});

// Broadcast changes helper
export function broadcastMatchUpdate(matchId, matchData) {
  io.to(`match:${matchId}`).emit('matchUpdate', matchData);
  io.emit('matchListUpdate', matchData); // Global updates for Home page cards
}

httpServer.listen(PORT, async () => {
  console.log(`CricPulse API server listening on http://localhost:${PORT}/api`);
  console.log(`CricPulse WebSocket server initialized on ws://localhost:${PORT}`);
  
  // Initialize Database connection on startup
  await connectDb();

  // Initialize Background Live Score Poller
  initPoller(broadcastMatchUpdate, sessionMatches);
});
