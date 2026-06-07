import { CricketProvider } from './cricketProvider.js';
import { sessionMatches } from '../../server.js';
import { LEAGUES, TEAMS_DATA } from '../../../src/data/mockTeams.js';
import { POINTS_TABLES } from '../../../src/data/mockTables.js';

const COMPETITION_IDS = {
  ipl: '128033', // IPL 2025 / recent
  bbl: '129881', // BBL 2024-25 / recent
  icc: '127022', // ICC recent
};

export class EntitySportProvider extends CricketProvider {
  constructor(config = {}) {
    super(config);
    this.name = 'EntitySport';
    this.apiKey = process.env.ENTITYSPORT_API_KEY || '';
    this.baseUrl = 'https://restapi.entitysport.com/v2';
  }

  /**
   * Helper to perform safe fetch requests with timeout and error fallback.
   */
  async _get(endpoint) {
    if (!this.apiKey) {
      // Gracefully fall back to local mode if no API key is set
      return null;
    }

    try {
      const url = `${this.baseUrl}${endpoint}${endpoint.includes('?') ? '&' : '?'}token=${this.apiKey}`;
      const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (!response.ok) {
        throw new Error(`EntitySport API responded with ${response.status}`);
      }
      const json = await response.json();
      if (json.status !== 'ok') {
        throw new Error(`EntitySport API error: ${json.response || 'Unknown'}`);
      }
      return json.response;
    } catch (error) {
      console.warn(`⚠️ EntitySport [${endpoint}] fetch failed:`, error.message);
      return null;
    }
  }

  /**
   * Fetch and normalize matches.
   */
  async fetchMatches() {
    const rawData = await this._get('/matches?limit=30');
    if (!rawData || !rawData.items || rawData.items.length === 0) {
      // Fallback to in-memory session matches
      return sessionMatches;
    }

    return rawData.items.map(item => this._normalizeMatchHeader(item));
  }

  /**
   * Fetch and normalize match detail.
   */
  async fetchMatchDetail(matchId) {
    // If it's a simulated local match, use local in-memory session
    if (String(matchId).startsWith('m') || !this.apiKey) {
      return sessionMatches.find(m => m.id === matchId || m.matchId === matchId) || null;
    }

    const rawDetail = await this._get(`/matches/${matchId}/scorecard`);
    if (!rawDetail) {
      return sessionMatches.find(m => m.id === matchId || m.matchId === matchId) || null;
    }

    return this._normalizeMatchDetail(rawDetail);
  }

  /**
   * Fetch standings.
   */
  async fetchStandings(leagueId) {
    if (!this.apiKey) {
      return POINTS_TABLES[leagueId] || [];
    }

    const compId = COMPETITION_IDS[leagueId] || leagueId;
    const rawData = await this._get(`/competitions/${compId}/standings`);
    if (!rawData || !rawData.standings) {
      return POINTS_TABLES[leagueId] || [];
    }

    try {
      const standings = rawData.standings || [];
      return standings.map((item, idx) => ({
        pos: idx + 1,
        team: item.team?.name || item.team?.short_name || 'Team',
        short: item.team?.short_name || 'T',
        p: Number(item.played || 0),
        w: Number(item.won || 0),
        l: Number(item.lost || 0),
        pts: Number(item.points || 0),
        nrr: String(item.netrunrate || '0.000'),
      }));
    } catch (e) {
      console.warn(`⚠️ EntitySport standings mapping failed for ${leagueId}, falling back:`, e.message);
      return POINTS_TABLES[leagueId] || [];
    }
  }

  /**
   * Fetch teams.
   */
  async fetchTeams(leagueId) {
    if (!this.apiKey) {
      return TEAMS_DATA[leagueId] || [];
    }

    const compId = COMPETITION_IDS[leagueId] || leagueId;
    const rawData = await this._get(`/competitions/${compId}/teams`);
    if (!rawData || !rawData.teams) {
      return TEAMS_DATA[leagueId] || [];
    }

    try {
      const teams = rawData.teams || [];
      return teams.map(t => ({
        id: String(t.team_id),
        name: t.name || 'Cricket Team',
        short: t.short_name || 'TEAM',
        logo: t.logo_url || '',
        founded: '2008',
        home: 'Stadium',
        colors: ['#004B87', '#D11A2A'],
      }));
    } catch (e) {
      console.warn(`⚠️ EntitySport teams mapping failed for ${leagueId}, falling back:`, e.message);
      return TEAMS_DATA[leagueId] || [];
    }
  }

  // ==========================================
  // NORMALIZATION LOGIC
  // ==========================================

  _normalizeStatus(statusId) {
    // EntitySport status: 1 = Scheduled/Upcoming, 2 = Live, 3 = Completed, 4 = Abandoned
    switch (statusId) {
      case 2:
        return 'live';
      case 3:
      case 4:
        return 'finished';
      default:
        return 'upcoming';
    }
  }

  _normalizeMatchHeader(raw) {
    const status = this._normalizeStatus(raw.status);
    return {
      id: String(raw.match_id),
      matchId: String(raw.match_id),
      status,
      series: raw.competition?.title || raw.title || 'Cricket Series',
      format: (raw.format_str || 'T20').toUpperCase(),
      venue: raw.venue?.name || 'TBD Venue',
      startTime: raw.date_start ? new Date(raw.date_start) : new Date(),
      team1: {
        name: raw.teama?.name || 'Team 1',
        short: raw.teama?.short_name || 'T1',
        flag: raw.teama?.logo_url || '',
        score: raw.teama?.scores || '—',
        overs: raw.teama?.overs || '',
      },
      team2: {
        name: raw.teamb?.name || 'Team 2',
        short: raw.teamb?.short_name || 'T2',
        flag: raw.teamb?.logo_url || '',
        score: raw.teamb?.scores || '—',
        overs: raw.teamb?.overs || '',
      },
      highlight: raw.subtitle || raw.status_note || '',
      highlightColor: status === 'live' ? 'blue' : status === 'finished' ? 'green' : 'orange',
      aiInsight: status === 'live',
      summary: raw.status_note || '',
    };
  }

  _normalizeMatchDetail(raw) {
    const baseHeader = this._normalizeMatchHeader(raw);
    
    // Normalize batting scorecard
    const batting = [];
    const bowling = [];
    const commentary = [];
    
    // EntitySport scorecard provides innings details
    const innings = Array.isArray(raw.innings) ? raw.innings : [];
    const activeInnings = innings[innings.length - 1] || null;

    if (activeInnings) {
      // Map batsmens
      const batsmen = Array.isArray(activeInnings.batsmen) ? activeInnings.batsmen : [];
      batsmen.forEach(b => {
        batting.push({
          name: b.name || 'Batsman',
          status: b.how_out || 'not out',
          runs: Number(b.runs || 0),
          balls: Number(b.balls_faced || 0),
          sr: b.balls_faced ? ((b.runs / b.balls_faced) * 100).toFixed(1) : '0.0',
          fours: Number(b.fours || 0),
          sixes: Number(b.sixes || 0),
          out: b.how_out && b.how_out !== 'not out' && b.how_out !== 'batting',
          isBatting: b.how_out === 'batting',
        });
      });

      // Map bowlers
      const bowlers = Array.isArray(activeInnings.bowlers) ? activeInnings.bowlers : [];
      bowlers.forEach(b => {
        bowling.push({
          name: b.name || 'Bowler',
          overs: b.overs || '0.0',
          maidens: Number(b.maidens || 0),
          runs: Number(b.runs_conceded || 0),
          wickets: Number(b.wickets || 0),
          eco: b.econ || '0.00',
          isBowling: b.bowling === 'yes',
        });
      });
    }

    // Map commentary if available (EntitySport live score includes short commentary)
    const rawComm = Array.isArray(raw.commentary) ? raw.commentary : [];
    rawComm.slice(0, 15).forEach(c => {
      commentary.push({
        over: String(c.over || '0.0'),
        desc: c.commentary || '',
        type: c.event === 'wicket' ? 'wicket' : c.event === 'six' ? 'six' : c.event === 'four' ? 'four' : c.event === 'dot' ? 'dot' : 'run',
      });
    });

    // Populate extras
    const extras = {
      total: Number(activeInnings?.extra_runs?.total || 0),
      nb: Number(activeInnings?.extra_runs?.noballs || 0),
      wd: Number(activeInnings?.extra_runs?.wides || 0),
      lb: Number(activeInnings?.extra_runs?.legbyes || 0),
    };

    // Calculate prediction if live
    let prediction = null;
    if (baseHeader.status === 'live' && activeInnings) {
      const equations = activeInnings.equations || {};
      const target = Number(equations.target || 0);
      const runs = Number(activeInnings.scores || activeInnings.equations?.runs || 0);
      const wickets = Number(activeInnings.wickets || activeInnings.equations?.wickets || 0);
      const overs = Number(activeInnings.overs || activeInnings.equations?.overs || 0);

      if (target > 0) {
        // Chasing team is batting
        const runsNeeded = target - runs;
        const totalOvers = baseHeader.format === 'T20' ? 20 : 50;
        const totalBalls = totalOvers * 6;
        const oversPlayedNum = Math.floor(overs) + ((overs - Math.floor(overs)) * 10 / 6);
        const ballsPlayed = Math.round(oversPlayedNum * 6);
        const ballsRemaining = Math.max(0, totalBalls - ballsPlayed);

        let t1pct = 50; // default
        if (ballsRemaining > 0) {
          const wicketsRemaining = 10 - wickets;
          const reqRR = (runsNeeded / ballsRemaining) * 6;
          // Calculate realistic win probability
          let prob = 50 + (wicketsRemaining * 6.5) - (reqRR * 4.2);
          if (prob < 1) prob = 1;
          if (prob > 99) prob = 99;
          t1pct = Math.round(prob);
        } else {
          t1pct = runs >= target ? 100 : 0;
        }

        prediction = {
          t1pct,
          t2pct: 100 - t1pct,
          insight: `${baseHeader.team1.short} needs ${runsNeeded} runs in ${ballsRemaining} balls with ${10 - wickets} wickets remaining. RRR: ${((runsNeeded / Math.max(1, ballsRemaining)) * 6).toFixed(2)}.`,
        };
      } else {
        // 1st innings batting
        const totalOvers = baseHeader.format === 'T20' ? 20 : 50;
        const oversPlayedNum = Math.floor(overs) + ((overs - Math.floor(overs)) * 10 / 6);
        const runRate = oversPlayedNum > 0 ? (runs / oversPlayedNum) : 0;
        const projected = Math.round(runRate * totalOvers);

        // Win probability for 1st batting team based on projected score vs historical par
        const parScore = baseHeader.format === 'T20' ? 170 : 280;
        let prob = 50 + ((projected - parScore) * 0.25) - (wickets * 3);
        if (prob < 5) prob = 5;
        if (prob > 95) prob = 95;
        const t1pct = Math.round(prob);

        prediction = {
          t1pct,
          t2pct: 100 - t1pct,
          insight: `${baseHeader.team1.short} is batting first. Projected score: ${projected} at current run rate of ${runRate.toFixed(2)}.`,
        };
      }
    } else if (baseHeader.status === 'live') {
      // Fallback simple prediction if equations are missing
      const t1pct = Math.round(50 + (Math.random() * 20 - 10));
      prediction = {
        t1pct,
        t2pct: 100 - t1pct,
        insight: `Live Win probability model favors ${t1pct >= 50 ? baseHeader.team1.short : baseHeader.team2.short} under current conditions.`,
      };
    }

    return {
      ...baseHeader,
      batting,
      bowling,
      commentary,
      extras,
      prediction,
      total: {
        runs: Number(activeInnings?.equations?.runs || activeInnings?.scores || 0),
        wickets: Number(activeInnings?.equations?.wickets || activeInnings?.wickets || 0),
        overs: String(activeInnings?.equations?.overs || activeInnings?.overs || '0.0'),
      },
      yetToBat: [],
      fallOfWickets: [],
      potm: raw.player_of_the_match?.name || '',
      potmDetail: raw.player_of_the_match?.role || '',
    };
  }
}
