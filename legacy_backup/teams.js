/* =====================================================
   teams.js – CricPulse Teams & Players Feature
   ===================================================== */

// =====================================================
// DUMMY DATA — LEAGUES
// =====================================================
const LEAGUES = [
  { id: 'ipl',  name: 'IPL',  icon: '🏏', fullName: 'Indian Premier League',       country: '🇮🇳' },
  { id: 'icc',  name: 'ICC',  icon: '🌍', fullName: 'ICC International',            country: '🌐' },
  { id: 'bbl',  name: 'BBL',  icon: '🦘', fullName: 'Big Bash League',              country: '🇦🇺' },
  { id: 'psl',  name: 'PSL',  icon: '⚡', fullName: 'Pakistan Super League',        country: '🇵🇰' },
  { id: 'cpl',  name: 'CPL',  icon: '🌴', fullName: 'Caribbean Premier League',     country: '🏝️' },
];

// =====================================================
// DUMMY DATA — TEAMS PER LEAGUE
// =====================================================
const TEAMS_DATA = {
  ipl: [
    { id:'rcb',  short:'RCB',  name:'Royal Challengers Bengaluru', flag:'❤️',  color:'red',    founded:'2008', home:'M. Chinnaswamy Stadium',    titles:0,  playerCount:25 },
    { id:'csk',  short:'CSK',  name:'Chennai Super Kings',         flag:'💛',  color:'yellow', founded:'2008', home:'MA Chidambaram Stadium',     titles:5,  playerCount:25 },
    { id:'mi',   short:'MI',   name:'Mumbai Indians',              flag:'💙',  color:'blue',   founded:'2008', home:'Wankhede Stadium',           titles:5,  playerCount:25 },
    { id:'kkr',  short:'KKR',  name:'Kolkata Knight Riders',       flag:'💜',  color:'purple', founded:'2008', home:'Eden Gardens',               titles:3,  playerCount:25 },
    { id:'rr',   short:'RR',   name:'Rajasthan Royals',            flag:'🌸',  color:'pink',   founded:'2008', home:'Sawai Mansingh Stadium',     titles:1,  playerCount:25 },
    { id:'srh',  short:'SRH',  name:'Sunrisers Hyderabad',         flag:'🧡',  color:'orange', founded:'2013', home:'Rajiv Gandhi Int. Stadium',  titles:1,  playerCount:25 },
    { id:'dc',   short:'DC',   name:'Delhi Capitals',              flag:'🔵',  color:'blue',   founded:'2008', home:'Arun Jaitley Stadium',       titles:0,  playerCount:25 },
    { id:'pbks', short:'PBKS', name:'Punjab Kings',                flag:'♥️',  color:'red',    founded:'2008', home:'PCA Stadium Mohali',         titles:0,  playerCount:25 },
    { id:'gt',   short:'GT',   name:'Gujarat Titans',              flag:'💎',  color:'cyan',   founded:'2022', home:'Narendra Modi Stadium',      titles:1,  playerCount:25 },
    { id:'lsg',  short:'LSG',  name:'Lucknow Super Giants',        flag:'🩵',  color:'teal',   founded:'2022', home:'BRSABV Ekana Stadium',       titles:0,  playerCount:25 },
  ],
  icc: [
    { id:'ind',  short:'IND',  name:'India',         flag:'🇮🇳', color:'blue',   founded:'1932', home:'Various',          titles:3,  playerCount:15 },
    { id:'aus',  short:'AUS',  name:'Australia',     flag:'🇦🇺', color:'green',  founded:'1877', home:'Various',          titles:6,  playerCount:15 },
    { id:'eng',  short:'ENG',  name:'England',       flag:'🏴󠁧󠁢󠁥󠁮󠁧󠁿', color:'red',    founded:'1877', home:"Lord's, London",  titles:1,  playerCount:15 },
    { id:'pak',  short:'PAK',  name:'Pakistan',      flag:'🇵🇰', color:'green',  founded:'1952', home:'Various',          titles:2,  playerCount:15 },
    { id:'nz',   short:'NZ',   name:'New Zealand',   flag:'🇳🇿', color:'blue',   founded:'1894', home:'Various',          titles:0,  playerCount:15 },
    { id:'sa',   short:'SA',   name:'South Africa',  flag:'🇿🇦', color:'green',  founded:'1909', home:'Various',          titles:0,  playerCount:15 },
    { id:'wi',   short:'WI',   name:'West Indies',   flag:'🌴',  color:'red',    founded:'1928', home:'Various',          titles:2,  playerCount:15 },
    { id:'sl',   short:'SL',   name:'Sri Lanka',     flag:'🇱🇰', color:'blue',   founded:'1975', home:'Various',          titles:1,  playerCount:15 },
    { id:'ban',  short:'BAN',  name:'Bangladesh',    flag:'🇧🇩', color:'green',  founded:'2000', home:'Various',          titles:0,  playerCount:15 },
    { id:'afg',  short:'AFG',  name:'Afghanistan',   flag:'🇦🇫', color:'blue',   founded:'2001', home:'Various',          titles:0,  playerCount:15 },
  ],
  bbl: [
    { id:'sco',  short:'SCO',  name:'Perth Scorchers',     flag:'🔥', color:'orange', founded:'2011', home:'Optus Stadium',      titles:4, playerCount:20 },
    { id:'six',  short:'SIX',  name:'Sydney Sixers',       flag:'🩷', color:'pink',   founded:'2011', home:'SCG',                titles:4, playerCount:20 },
    { id:'mls',  short:'STA',  name:'Melbourne Stars',     flag:'⭐', color:'green',  founded:'2011', home:'MCG',                titles:0, playerCount:20 },
    { id:'mrl',  short:'REN',  name:'Melbourne Renegades', flag:'⚡', color:'red',    founded:'2011', home:'Marvel Stadium',     titles:1, playerCount:20 },
    { id:'brh',  short:'HEA',  name:'Brisbane Heat',       flag:'🔆', color:'yellow', founded:'2011', home:'The Gabba',          titles:0, playerCount:20 },
    { id:'ade',  short:'STR',  name:'Adelaide Strikers',   flag:'💙', color:'blue',   founded:'2011', home:'Adelaide Oval',      titles:1, playerCount:20 },
    { id:'hob',  short:'HUR',  name:'Hobart Hurricanes',   flag:'🌀', color:'purple', founded:'2011', home:'Blundstone Arena',   titles:0, playerCount:20 },
    { id:'syd',  short:'THU',  name:'Sydney Thunder',      flag:'🌩️', color:'indigo', founded:'2011', home:'Spotless Stadium',   titles:1, playerCount:20 },
  ],
  psl: [
    { id:'khi',  short:'KK',  name:'Karachi Kings',      flag:'🔵', color:'blue',   founded:'2016', home:'National Stadium Karachi',    titles:2, playerCount:18 },
    { id:'lah',  short:'LQ',  name:'Lahore Qalandars',   flag:'❤️', color:'red',    founded:'2016', home:'Gaddafi Stadium',             titles:2, playerCount:18 },
    { id:'mul',  short:'MS',  name:'Multan Sultans',     flag:'💜', color:'purple', founded:'2018', home:'Multan Cricket Stadium',      titles:2, playerCount:18 },
    { id:'psh',  short:'PZ',  name:'Peshawar Zalmi',     flag:'🟡', color:'yellow', founded:'2016', home:'Arbab Niaz Stadium',          titles:1, playerCount:18 },
    { id:'isl',  short:'IU',  name:'Islamabad United',   flag:'🩵', color:'teal',   founded:'2016', home:'Rawalpindi Cricket Stadium',  titles:2, playerCount:18 },
    { id:'qut',  short:'QG',  name:'Quetta Gladiators',  flag:'🟤', color:'orange', founded:'2016', home:'Bugti Stadium',               titles:2, playerCount:18 },
  ],
  cpl: [
    { id:'tri',  short:'TKR', name:'Trinbago Knight Riders', flag:'🔴', color:'red',    founded:'2013', home:'Queens Park Oval',    titles:5, playerCount:18 },
    { id:'jam',  short:'JT',  name:'Jamaica Tallawahs',      flag:'💛', color:'yellow', founded:'2013', home:'Sabina Park',         titles:2, playerCount:18 },
    { id:'bar',  short:'BR',  name:'Barbados Royals',        flag:'💙', color:'blue',   founded:'2013', home:'Kensington Oval',     titles:2, playerCount:18 },
    { id:'gut',  short:'GHR', name:'Guyana Amazon Warriors', flag:'💚', color:'green',  founded:'2013', home:'Providence Stadium',  titles:1, playerCount:18 },
    { id:'skn',  short:'SKW', name:'Saint Kitts & Nevis',   flag:'🌴', color:'teal',   founded:'2013', home:'Warner Park',         titles:1, playerCount:18 },
    { id:'slk',  short:'SLK', name:'Saint Lucia Kings',      flag:'👑', color:'purple', founded:'2013', home:'Daren Sammy Stadium', titles:2, playerCount:18 },
  ],
};

// =====================================================
// DUMMY DATA — PLAYERS PER TEAM
// =====================================================
const PLAYERS_DATA = {
  // IPL — RCB
  rcb: [
    { name:'Virat Kohli',        role:'Batsman',      bat:'Right-hand', bowl:'Right-arm medium',   country:'🇮🇳 India',        cap:'C'  },
    { name:'Faf du Plessis',     role:'Batsman',      bat:'Right-hand', bowl:'Right-arm medium',   country:'🇿🇦 South Africa', cap:''   },
    { name:'Glenn Maxwell',      role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm offbreak', country:'🇦🇺 Australia',    cap:''   },
    { name:'Mohammed Siraj',     role:'Bowler',       bat:'Right-hand', bowl:'Right-arm fast',     country:'🇮🇳 India',        cap:''   },
    { name:'Dinesh Karthik',     role:'Wicketkeeper', bat:'Right-hand', bowl:'',                   country:'🇮🇳 India',        cap:'VC' },
    { name:'Rajat Patidar',      role:'Batsman',      bat:'Right-hand', bowl:'Right-arm offbreak', country:'🇮🇳 India',        cap:''   },
    { name:'Rinku Singh',        role:'Batsman',      bat:'Left-hand',  bowl:'Right-arm medium',   country:'🇮🇳 India',        cap:''   },
    { name:'Josh Hazlewood',     role:'Bowler',       bat:'Right-hand', bowl:'Right-arm fast',     country:'🇦🇺 Australia',    cap:''   },
    { name:'Mahipal Lomror',     role:'All-rounder',  bat:'Left-hand',  bowl:'Left-arm spin',      country:'🇮🇳 India',        cap:''   },
    { name:'Reece Topley',       role:'Bowler',       bat:'Left-hand',  bowl:'Left-arm fast',      country:'🏴󠁧󠁢󠁥󠁮󠁧󠁿 England',    cap:''   },
    { name:'Anuj Rawat',         role:'Wicketkeeper', bat:'Left-hand',  bowl:'',                   country:'🇮🇳 India',        cap:''   },
    { name:'Will Jacks',         role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm offbreak', country:'🏴󠁧󠁢󠁥󠁮󠁧󠁿 England',    cap:''   },
  ],
  // IPL — CSK
  csk: [
    { name:'MS Dhoni',           role:'Wicketkeeper', bat:'Right-hand', bowl:'',                   country:'🇮🇳 India',        cap:'C'  },
    { name:'Ruturaj Gaikwad',    role:'Batsman',      bat:'Right-hand', bowl:'Right-arm offbreak', country:'🇮🇳 India',        cap:'VC' },
    { name:'Ravindra Jadeja',    role:'All-rounder',  bat:'Left-hand',  bowl:'Left-arm spin',      country:'🇮🇳 India',        cap:''   },
    { name:'Deepak Chahar',      role:'Bowler',       bat:'Right-hand', bowl:'Right-arm medium',   country:'🇮🇳 India',        cap:''   },
    { name:'Devon Conway',       role:'Batsman',      bat:'Left-hand',  bowl:'Right-arm medium',   country:'🇳🇿 New Zealand',  cap:''   },
    { name:'Rachin Ravindra',    role:'All-rounder',  bat:'Left-hand',  bowl:'Left-arm spin',      country:'🇳🇿 New Zealand',  cap:''   },
    { name:'Moeen Ali',          role:'All-rounder',  bat:'Left-hand',  bowl:'Right-arm offbreak', country:'🏴󠁧󠁢󠁥󠁮󠁧󠁿 England',    cap:''   },
    { name:'Matheesha Pathirana',role:'Bowler',       bat:'Right-hand', bowl:'Right-arm fast',     country:'🇱🇰 Sri Lanka',    cap:''   },
    { name:'Shivam Dube',        role:'All-rounder',  bat:'Left-hand',  bowl:'Right-arm medium',   country:'🇮🇳 India',        cap:''   },
    { name:'Mitchell Santner',   role:'All-rounder',  bat:'Left-hand',  bowl:'Left-arm spin',      country:'🇳🇿 New Zealand',  cap:''   },
  ],
  // IPL — MI
  mi: [
    { name:'Rohit Sharma',       role:'Batsman',      bat:'Right-hand', bowl:'Right-arm medium',   country:'🇮🇳 India',        cap:'C'  },
    { name:'Ishan Kishan',       role:'Wicketkeeper', bat:'Left-hand',  bowl:'',                   country:'🇮🇳 India',        cap:''   },
    { name:'Suryakumar Yadav',   role:'Batsman',      bat:'Right-hand', bowl:'Right-arm medium',   country:'🇮🇳 India',        cap:'VC' },
    { name:'Hardik Pandya',      role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm fast',     country:'🇮🇳 India',        cap:''   },
    { name:'Tim David',          role:'Batsman',      bat:'Right-hand', bowl:'',                   country:'🇸🇬 Singapore',    cap:''   },
    { name:'Jasprit Bumrah',     role:'Bowler',       bat:'Right-hand', bowl:'Right-arm fast',     country:'🇮🇳 India',        cap:''   },
    { name:'Tilak Varma',        role:'Batsman',      bat:'Left-hand',  bowl:'Left-arm spin',      country:'🇮🇳 India',        cap:''   },
    { name:'Gerald Coetzee',     role:'Bowler',       bat:'Right-hand', bowl:'Right-arm fast',     country:'🇿🇦 South Africa', cap:''   },
    { name:'Romario Shepherd',   role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm fast',     country:'🌴 West Indies',   cap:''   },
    { name:'Naman Dhir',         role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm medium',   country:'🇮🇳 India',        cap:''   },
  ],
  // IPL — KKR
  kkr: [
    { name:'Shreyas Iyer',       role:'Batsman',      bat:'Right-hand', bowl:'Right-arm medium',   country:'🇮🇳 India',        cap:'C'  },
    { name:'Nitish Rana',        role:'Batsman',      bat:'Left-hand',  bowl:'Left-arm spin',      country:'🇮🇳 India',        cap:''   },
    { name:'Sunil Narine',       role:'All-rounder',  bat:'Left-hand',  bowl:'Right-arm offbreak', country:'🌴 West Indies',   cap:''   },
    { name:'Andre Russell',      role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm fast',     country:'🌴 West Indies',   cap:''   },
    { name:'Phil Salt',          role:'Wicketkeeper', bat:'Right-hand', bowl:'',                   country:'🏴󠁧󠁢󠁥󠁮󠁧󠁿 England',    cap:''   },
    { name:'Mitchell Starc',     role:'Bowler',       bat:'Right-hand', bowl:'Left-arm fast',      country:'🇦🇺 Australia',    cap:''   },
    { name:'Varun Chakravarthy', role:'Bowler',       bat:'Right-hand', bowl:'Right-arm spin',     country:'🇮🇳 India',        cap:''   },
    { name:'Venkatesh Iyer',     role:'All-rounder',  bat:'Left-hand',  bowl:'Right-arm medium',   country:'🇮🇳 India',        cap:''   },
    { name:'Rinku Singh',        role:'Batsman',      bat:'Left-hand',  bowl:'Right-arm medium',   country:'🇮🇳 India',        cap:'VC' },
  ],
  // ICC — India
  ind: [
    { name:'Rohit Sharma',       role:'Batsman',      bat:'Right-hand', bowl:'Right-arm medium',      country:'🇮🇳 India', cap:'C'  },
    { name:'Virat Kohli',        role:'Batsman',      bat:'Right-hand', bowl:'Right-arm medium',      country:'🇮🇳 India', cap:''   },
    { name:'Shubman Gill',       role:'Batsman',      bat:'Right-hand', bowl:'Right-arm medium',      country:'🇮🇳 India', cap:''   },
    { name:'KL Rahul',           role:'Wicketkeeper', bat:'Right-hand', bowl:'',                      country:'🇮🇳 India', cap:''   },
    { name:'Hardik Pandya',      role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm fast',        country:'🇮🇳 India', cap:''   },
    { name:'Ravindra Jadeja',    role:'All-rounder',  bat:'Left-hand',  bowl:'Left-arm spin',         country:'🇮🇳 India', cap:''   },
    { name:'Jasprit Bumrah',     role:'Bowler',       bat:'Right-hand', bowl:'Right-arm fast',        country:'🇮🇳 India', cap:'VC' },
    { name:'Mohammed Siraj',     role:'Bowler',       bat:'Right-hand', bowl:'Right-arm fast',        country:'🇮🇳 India', cap:''   },
    { name:'Axar Patel',         role:'All-rounder',  bat:'Left-hand',  bowl:'Left-arm spin',         country:'🇮🇳 India', cap:''   },
    { name:'Yashasvi Jaiswal',   role:'Batsman',      bat:'Left-hand',  bowl:'Left-arm spin',         country:'🇮🇳 India', cap:''   },
    { name:'Kuldeep Yadav',      role:'Bowler',       bat:'Left-hand',  bowl:'Left-arm wrist spin',   country:'🇮🇳 India', cap:''   },
  ],
  // ICC — Australia
  aus: [
    { name:'Pat Cummins',        role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm fast',        country:'🇦🇺 Australia', cap:'C'  },
    { name:'David Warner',       role:'Batsman',      bat:'Left-hand',  bowl:'Right-arm medium',      country:'🇦🇺 Australia', cap:''   },
    { name:'Steve Smith',        role:'Batsman',      bat:'Right-hand', bowl:'Right-arm legbreak',    country:'🇦🇺 Australia', cap:''   },
    { name:'Travis Head',        role:'Batsman',      bat:'Left-hand',  bowl:'Right-arm offbreak',    country:'🇦🇺 Australia', cap:''   },
    { name:'Mitchell Starc',     role:'Bowler',       bat:'Right-hand', bowl:'Left-arm fast',         country:'🇦🇺 Australia', cap:''   },
    { name:'Josh Hazlewood',     role:'Bowler',       bat:'Right-hand', bowl:'Right-arm fast',        country:'🇦🇺 Australia', cap:''   },
    { name:'Glenn Maxwell',      role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm offbreak',    country:'🇦🇺 Australia', cap:''   },
    { name:'Alex Carey',         role:'Wicketkeeper', bat:'Left-hand',  bowl:'',                      country:'🇦🇺 Australia', cap:''   },
    { name:'Cameron Green',      role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm fast',        country:'🇦🇺 Australia', cap:''   },
    { name:'Adam Zampa',         role:'Bowler',       bat:'Right-hand', bowl:'Right-arm legbreak',    country:'🇦🇺 Australia', cap:''   },
  ],
  // BBL — Perth Scorchers
  sco: [
    { name:'Ashton Turner',      role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm medium',      country:'🇦🇺 Australia', cap:'C'  },
    { name:'Nick Hobson',        role:'Batsman',      bat:'Right-hand', bowl:'',                      country:'🇦🇺 Australia', cap:''   },
    { name:'Andrew Tye',         role:'Bowler',       bat:'Right-hand', bowl:'Right-arm fast',        country:'🇦🇺 Australia', cap:''   },
    { name:'Jhye Richardson',    role:'Bowler',       bat:'Left-hand',  bowl:'Right-arm fast',        country:'🇦🇺 Australia', cap:''   },
    { name:'Josh Inglis',        role:'Wicketkeeper', bat:'Right-hand', bowl:'',                      country:'🇦🇺 Australia', cap:''   },
    { name:'Aaron Hardie',       role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm medium',      country:'🇦🇺 Australia', cap:''   },
    { name:'Kurtis Patterson',   role:'Batsman',      bat:'Left-hand',  bowl:'Left-arm spin',         country:'🇦🇺 Australia', cap:''   },
    { name:'Cooper Connolly',    role:'Batsman',      bat:'Left-hand',  bowl:'Left-arm spin',         country:'🇦🇺 Australia', cap:''   },
  ],
  // BBL — Sydney Sixers
  six: [
    { name:'Moises Henriques',   role:'All-rounder',  bat:'Left-hand',  bowl:'Right-arm fast',        country:'🇦🇺 Australia', cap:'C'  },
    { name:'Daniel Hughes',      role:'Batsman',      bat:'Left-hand',  bowl:'Right-arm medium',      country:'🇦🇺 Australia', cap:''   },
    { name:'Jordan Silk',        role:'Batsman',      bat:'Right-hand', bowl:'Right-arm medium',      country:'🇦🇺 Australia', cap:'VC' },
    { name:'Sean Abbott',        role:'Bowler',       bat:'Right-hand', bowl:'Right-arm fast',        country:'🇦🇺 Australia', cap:''   },
    { name:'Tom Curran',         role:'All-rounder',  bat:'Right-hand', bowl:'Right-arm medium',      country:'🏴󠁧󠁢󠁥󠁮󠁧󠁿 England',    cap:''   },
    { name:'Ben Dwarshuis',      role:'Bowler',       bat:'Left-hand',  bowl:'Left-arm fast',         country:'🇦🇺 Australia', cap:''   },
    { name:'Josh Philippe',      role:'Wicketkeeper', bat:'Right-hand', bowl:'',                      country:'🇦🇺 Australia', cap:''   },
  ],
};

// =====================================================
// STATE
// =====================================================
let currentLeague     = 'ipl';
let currentTeamId     = null;
let currentLeagueId   = null;
let currentRoleFilter = 'all';

// =====================================================
// TEAMS PAGE
// =====================================================
function goTeams() {
  showPage('teams');
  renderLeagueSelector();
  renderTeamsGrid(currentLeague);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const tl = document.getElementById('nav-teams-link');
  if (tl) tl.classList.add('active');
}

function renderLeagueSelector() {
  const sel = document.getElementById('league-selector');
  sel.innerHTML = LEAGUES.map(lg => {
    const count = (TEAMS_DATA[lg.id] || []).length;
    return `
      <button
        class="league-btn ${lg.id === currentLeague ? 'active' : ''}"
        onclick="switchLeague('${lg.id}')"
        aria-label="${lg.fullName}"
        aria-pressed="${lg.id === currentLeague}"
      >
        <span class="league-icon">${lg.icon}</span>
        ${lg.name}
        <span class="league-team-count">${count}</span>
      </button>
    `;
  }).join('');
}

function switchLeague(leagueId) {
  currentLeague = leagueId;
  renderLeagueSelector();
  renderTeamsGrid(leagueId);
}

function renderTeamsGrid(leagueId) {
  const league = LEAGUES.find(l => l.id === leagueId);
  const teams  = TEAMS_DATA[leagueId] || [];

  document.getElementById('teams-section-label').textContent =
    `${league?.fullName || leagueId.toUpperCase()} — ${teams.length} Teams`;

  document.getElementById('teams-grid').innerHTML = teams.map(t => `
    <div
      class="team-card tc-${t.color}"
      onclick="openTeam('${t.id}', '${leagueId}')"
      role="button" tabindex="0"
      aria-label="${t.name}"
    >
      <div class="tc-logo tc-${t.color}">${t.flag}</div>
      <div class="tc-short">${t.short}</div>
      <div class="tc-name">${t.name}</div>
      <div class="tc-meta">Est. ${t.founded} · ${t.home}</div>
      <div class="tc-view-btn">
        View Squad
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.team-card').forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
    });
  });
}

// =====================================================
// TEAM DETAIL PAGE
// =====================================================
function openTeam(teamId, leagueId) {
  currentTeamId     = teamId;
  currentLeagueId   = leagueId;
  currentRoleFilter = 'all';

  const team   = (TEAMS_DATA[leagueId] || []).find(t => t.id === teamId);
  const league = LEAGUES.find(l => l.id === leagueId);
  if (!team) return;

  // Logo
  const logo = document.getElementById('td-logo');
  logo.textContent = team.flag;
  logo.className   = `team-detail-logo tc-logo tc-${team.color}`;

  // Text
  document.getElementById('td-league').textContent = league?.fullName || leagueId.toUpperCase();
  document.getElementById('td-name').textContent   = team.name;
  document.getElementById('td-meta').textContent   = `${team.home} · Est. ${team.founded}`;

  // Quick stats
  const players = PLAYERS_DATA[teamId] || [];
  const statItems = [
    { val: team.titles,                         label: 'Titles'  },
    { val: players.length || team.playerCount,  label: 'Players' },
    { val: team.founded,                        label: 'Founded' },
    { val: team.short,                          label: 'Code'    },
  ];
  document.getElementById('td-stats').innerHTML = statItems.map(s => `
    <div class="td-stat-box">
      <div class="td-stat-val">${s.val}</div>
      <div class="td-stat-label">${s.label}</div>
    </div>
  `).join('');

  // Reset filter tab
  document.querySelectorAll('.player-type-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.role === 'all');
  });

  renderPlayers(teamId, 'all');
  showPage('team-detail');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterPlayers(role) {
  currentRoleFilter = role;
  document.querySelectorAll('.player-type-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.role === role);
  });
  renderPlayers(currentTeamId, role);
}

function renderPlayers(teamId, roleFilter) {
  const allPlayers = PLAYERS_DATA[teamId] || [];
  const filtered   = roleFilter === 'all'
    ? allPlayers
    : allPlayers.filter(p => p.role === roleFilter);

  const roleCls  = { Batsman:'role-batsman', Bowler:'role-bowler', 'All-rounder':'role-allrounder', Wicketkeeper:'role-keeper' };
  const roleIcon = { Batsman:'🏏', Bowler:'🎯', 'All-rounder':'⚡', Wicketkeeper:'🧤' };

  if (!filtered.length) {
    document.getElementById('players-grid').innerHTML = `
      <div class="players-empty">
        <div class="players-empty-icon">🏏</div>
        <div style="font-size:16px;font-weight:700;color:var(--text-secondary);margin-bottom:8px">No ${roleFilter === 'all' ? '' : roleFilter} players listed</div>
        <div style="font-size:13px">Squad data will be added soon.</div>
      </div>
    `;
    return;
  }

  document.getElementById('players-grid').innerHTML = filtered.map(p => {
    const initials = p.name.split(' ').map(w => w[0]).slice(0, 2).join('');
    const cls      = roleCls[p.role]  || 'role-batsman';
    const icon     = roleIcon[p.role] || '🏏';
    return `
      <div class="player-card">
        ${p.cap ? `<div class="player-cap-badge">${p.cap}</div>` : ''}
        <div class="player-avatar">${initials}</div>
        <div class="player-name">${p.name}</div>
        <div class="player-role-badge ${cls}">${icon} ${p.role}</div>
        <div class="player-style-row">
          ${p.bat  ? `<span class="player-style-tag">🏏 ${p.bat}</span>`  : ''}
          ${p.bowl ? `<span class="player-style-tag">🎳 ${p.bowl}</span>` : ''}
        </div>
        <div class="player-country">${p.country}</div>
      </div>
    `;
  }).join('');
}

// =====================================================
// INIT — wired via DOMContentLoaded in app.js
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  // Teams nav link
  const navTeamsLink = document.getElementById('nav-teams-link');
  if (navTeamsLink) navTeamsLink.addEventListener('click', e => { e.preventDefault(); goTeams(); });

  // Team detail back btn
  const teamBackBtn = document.getElementById('team-back-btn');
  if (teamBackBtn) teamBackBtn.addEventListener('click', goTeams);

  // Player type filter buttons
  document.querySelectorAll('.player-type-btn').forEach(btn => {
    btn.addEventListener('click', () => filterPlayers(btn.dataset.role));
  });
});
