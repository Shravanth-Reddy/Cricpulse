/* =====================================================
   app.js – CricPulse Frontend Logic v2
   Premium redesign with improved cards & navigation
   ===================================================== */

// =====================================================
// 1. DUMMY DATA
// =====================================================

const TEAM_COLORS = {
  "MI":  "blue",   "Mumbai Indians":  "blue",
  "CSK": "yellow", "Chennai Super Kings": "yellow",
  "RCB": "red",    "Royal Challengers": "red",
  "KKR": "purple", "Kolkata Knight Riders": "purple",
  "IND": "blue",   "India": "blue",
  "AUS": "green",  "Australia": "green",
  "ENG": "red",    "England": "red",
  "NZ":  "blue",   "New Zealand": "blue",
  "SA":  "green",  "South Africa": "green",
  "BAN": "green",  "Bangladesh": "green",
  "SCO": "orange", "Perth Scorchers": "orange",
  "SIX": "pink",   "Sydney Sixers": "pink",
  "GT":  "cyan",   "Gujarat Titans": "cyan",
  "RR":  "blue",   "Rajasthan Royals": "blue",
  "DC":  "blue",   "Delhi Capitals": "blue",
  "PK":  "red",    "Punjab Kings": "red",
};

const MATCHES = [
  /* ---- LIVE ---- */
  {
    id: "m1", status: "live",
    series: "IPL 2025 · Match 42", format: "T20",
    team1: { name: "Mumbai Indians",       short: "MI",  flag: "💙", score: "178/4", overs: "17.3" },
    team2: { name: "Chennai Super Kings",  short: "CSK", flag: "💛", score: "152/6", overs: "16.0" },
    highlight: "Tight Match", highlightColor: "orange",
    aiInsight: true,
    prediction: { t1pct: 63, t2pct: 37, insight: "MI are ahead with a faster scoring rate and 6 wickets in hand. CSK need quick wickets to turn the game around." },
    summary: "MI need 27 off 15 balls. CSK need 2 wickets to defend.",
    batting: [
      { name: "Rohit Sharma",      status: "c Dhoni b Jadeja",    runs:68,  balls:44, sr:"154.5", fours:7, sixes:3, out:true },
      { name: "Ishan Kishan",      status: "c Gaikwad b Deepak",  runs:34,  balls:28, sr:"121.4", fours:4, sixes:1, out:true },
      { name: "Suryakumar Yadav",  status: "batting",             runs:51,  balls:27, sr:"188.9", fours:5, sixes:3, batting:true },
      { name: "Hardik Pandya",     status: "batting",             runs:18,  balls:9,  sr:"200.0", fours:1, sixes:2, batting:true, notout:true },
      { name: "Tim David",         status: "not out",             runs:5,   balls:4,  sr:"125.0", fours:0, sixes:0, notout:true },
    ],
    bowling: [
      { name:"Ravindra Jadeja", overs:"4",   maidens:0, runs:32, wickets:2, eco:"8.00" },
      { name:"Deepak Chahar",   overs:"4",   maidens:0, runs:28, wickets:1, eco:"7.00" },
      { name:"MS Matheesha",    overs:"3",   maidens:0, runs:41, wickets:0, eco:"13.67" },
      { name:"Moeen Ali",       overs:"3.3", maidens:0, runs:38, wickets:1, eco:"10.86" },
    ],
    commentary: [
      { over:"17.3", desc:"<span class='comm-hl'>SKY hits it straight back over the bowler's head!</span> Six! What a shot from Suryakumar Yadav. MI are in the driver's seat now.", type:"six" },
      { over:"17.2", desc:"Dot ball. Suryakumar plays it to deep mid-wicket cautiously, no run.", type:"dot" },
      { over:"17.1", desc:"<span class='comm-hl'>FOUR!</span> Suryakumar Yadav drives powerfully through covers. Perfect timing.", type:"four" },
      { over:"16.6", desc:"Two runs. Hardik Pandya works it to fine leg and comes back for the second.", type:"run" },
      { over:"16.5", desc:"<span class='comm-hl'>WICKET!</span> Rohit Sharma c Dhoni b Jadeja 68(44). A big one falls… but MI are well-placed.", type:"wicket" },
      { over:"16.4", desc:"<span class='comm-hl'>SIX!</span> Rohit Sharma goes downtown. Massive pull shot over mid-wicket. Pure class.", type:"six" },
      { over:"16.3", desc:"Dot ball. Jadeja bowls a quicker one, Rohit can't get underneath it.", type:"dot" },
      { over:"16.2", desc:"One run. Defensive push toward point, a single taken.", type:"run" },
      { over:"16.1", desc:"<span class='comm-hl'>FOUR!</span> Rohit Sharma reverse sweeps Jadeja superbly. Unconventional but effective.", type:"four" },
      { over:"15.6", desc:"Wide down leg. Deepak Chahar loses his line. MI get an extra.", type:"dot" },
    ],
    stats: [
      { label:"Run Rate",   value:"10.2", sub:"MI current" },
      { label:"Req. RR",    value:"10.8", sub:"27 off 15" },
      { label:"Boundaries", value:"21",   sub:"4s + 6s" },
      { label:"Dot Balls",  value:"32",   sub:"in 28.4 ov" },
    ]
  },
  {
    id: "m2", status: "live",
    series: "ICC Champions Trophy 2025 · SF1", format: "ODI",
    team1: { name: "India",     short: "IND", flag: "🇮🇳", score: "312/6", overs: "50" },
    team2: { name: "Australia", short: "AUS", flag: "🇦🇺", score: "89/3",  overs: "21.2" },
    highlight: "India dominant", highlightColor: "blue",
    aiInsight: true,
    prediction: { t1pct: 81, t2pct: 19, insight: "India's massive total with 2 centurions makes this an uphill chase. Australia need a record partnership to stay in the game." },
    summary: "AUS need 224 more off 172 balls. Required rate: 8.26",
    batting: [
      { name:"Rohit Sharma",  status:"c Maxwell b Starc",   runs:87,  balls:74, sr:"117.6", fours:11, sixes:3, out:true },
      { name:"Virat Kohli",   status:"c Head b Hazlewood",  runs:102, balls:97, sr:"105.2", fours:9,  sixes:2, out:true },
      { name:"Shubman Gill",  status:"batting",             runs:61,  balls:52, sr:"117.3", fours:6,  sixes:1, batting:true },
      { name:"Hardik Pandya", status:"batting",             runs:40,  balls:28, sr:"142.9", fours:3,  sixes:2, batting:true, notout:true },
      { name:"KL Rahul",      status:"c Inglis b Zampa",    runs:12,  balls:18, sr:"66.7",  fours:1,  sixes:0, out:true },
    ],
    bowling: [
      { name:"Mitchell Starc",  overs:"10",  maidens:0, runs:62, wickets:2, eco:"6.20" },
      { name:"Josh Hazlewood",  overs:"10",  maidens:1, runs:48, wickets:2, eco:"4.80" },
      { name:"Adam Zampa",      overs:"10",  maidens:0, runs:71, wickets:1, eco:"7.10" },
      { name:"Cameron Green",   overs:"10",  maidens:0, runs:80, wickets:1, eco:"8.00" },
    ],
    commentary: [
      { over:"21.2", desc:"<span class='comm-hl'>WICKET!</span> Warner top-edges to Rohit at mid-on. Bumrah does it again. AUS in serious trouble now.", type:"wicket" },
      { over:"21.1", desc:"Dot ball. Bumrah bowls a perfect length delivery, Warner plays and misses completely.", type:"dot" },
      { over:"20.6", desc:"<span class='comm-hl'>FOUR!</span> Head drives through covers off Shami. Australia still showing some fight.", type:"four" },
      { over:"20.5", desc:"Two runs. Head and Maxwell rotate the strike well.", type:"run" },
    ],
    stats: [
      { label:"India RR",  value:"6.24", sub:"50 overs" },
      { label:"Req. RR",   value:"8.26", sub:"172 balls" },
      { label:"Top Score", value:"102",  sub:"Virat Kohli" },
      { label:"AUS Wkts",  value:"3",    sub:"fallen" },
    ]
  },
  {
    id: "m3", status: "live",
    series: "BBL 2025 · Match 18", format: "T20",
    team1: { name: "Perth Scorchers", short: "SCO", flag: "🔥", score: "143/8", overs: "20" },
    team2: { name: "Sydney Sixers",   short: "SIX", flag: "🩷", score: "91/5",  overs: "14.0" },
    highlight: "Low-scoring thriller", highlightColor: "red",
    aiInsight: false,
    prediction: { t1pct: 58, t2pct: 42, insight: "Scorchers defend a modest total but their bowling is on fire. Sixers need 53 off 36 with 5 wickets in hand — it's tight." },
    summary: "Sixers require 53 off 36 balls. RRR: 8.83",
    batting: [
      { name:"Moises Henriques",  status:"c Whiteman b Tye",  runs:44, balls:39, sr:"112.8", fours:4, sixes:1, out:true },
      { name:"Daniel Hughes",     status:"batting",           runs:27, balls:24, sr:"112.5", fours:3, sixes:0, batting:true },
      { name:"Jordan Silk",       status:"batting",           runs:12, balls:11, sr:"109.1", fours:1, sixes:0, batting:true, notout:true },
    ],
    bowling: [
      { name:"Andrew Tye",       overs:"4", maidens:0, runs:26, wickets:2, eco:"6.50" },
      { name:"Jhye Richardson",  overs:"4", maidens:0, runs:18, wickets:2, eco:"4.50" },
      { name:"Ashton Turner",    overs:"3", maidens:0, runs:28, wickets:1, eco:"9.33" },
    ],
    commentary: [
      { over:"14.0", desc:"Dot. Hughes plays cautiously to mid-off. Immense pressure building on the Sixers.", type:"dot" },
      { over:"13.6", desc:"<span class='comm-hl'>WICKET!</span> James Vince dismissed for 8. Tye gets his second scalp. Scorchers in full command.", type:"wicket" },
      { over:"13.5", desc:"<span class='comm-hl'>SIX!</span> Henriques pulls it over midwicket into the crowd!", type:"six" },
    ],
    stats: [
      { label:"Target",    value:"144", sub:"Scorchers set" },
      { label:"Needed",    value:"53",  sub:"36 balls" },
      { label:"Wkts Left", value:"5",   sub:"Sixers" },
      { label:"Current RR",value:"6.50",sub:"Sixers" },
    ]
  },

  /* ---- UPCOMING ---- */
  {
    id: "m4", status: "upcoming",
    series: "IPL 2025 · Match 43", format: "T20",
    team1: { name: "Royal Challengers",      short: "RCB", flag: "❤️", score: "—", overs: "" },
    team2: { name: "Kolkata Knight Riders",  short: "KKR", flag: "💜", score: "—", overs: "" },
    highlight: "Today 7:30 PM IST", highlightColor: "blue",
    aiInsight: true,
    summary: "Toss at 7:00 PM. Chinnaswamy Stadium, Bengaluru.",
    batting:[], bowling:[], commentary:[],
    stats: [
      { label:"Venue",      value:"RNSB",  sub:"Bengaluru" },
      { label:"Format",     value:"T20",   sub:"20 overs" },
      { label:"Kickoff",    value:"7:30",  sub:"PM IST" },
      { label:"Win Prob.",  value:"RCB",   sub:"58% Predicted" },
    ]
  },
  {
    id: "m5", status: "upcoming",
    series: "Test Series 2025 · 1st Test · Day 1", format: "TEST",
    team1: { name: "England",      short: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", score: "—", overs: "" },
    team2: { name: "South Africa", short: "SA",  flag: "🇿🇦", score: "—", overs: "" },
    highlight: "Starts Tomorrow", highlightColor: "blue",
    aiInsight: false,
    summary: "Lord's, London. First ball at 11:00 AM BST.",
    batting:[], bowling:[], commentary:[],
    stats: [
      { label:"Venue",  value:"Lord's", sub:"London" },
      { label:"Format", value:"Test",   sub:"5 days" },
      { label:"Date",   value:"Apr 23", sub:"11:00 AM BST" },
      { label:"Pitch",  value:"Grassy", sub:"Seam-friendly" },
    ]
  },
  {
    id: "m6", status: "upcoming",
    series: "Ashes 2025 · 1st ODI", format: "ODI",
    team1: { name: "Australia", short: "AUS", flag: "🇦🇺", score: "—", overs: "" },
    team2: { name: "England",   short: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", score: "—", overs: "" },
    highlight: "This Sunday", highlightColor: "blue",
    aiInsight: true,
    summary: "MCG, Melbourne. The Ashes ODI series opener.",
    batting:[], bowling:[], commentary:[], stats:[]
  },

  /* ---- FINISHED ---- */
  {
    id: "m7", status: "finished",
    series: "IPL 2025 · Match 41", format: "T20",
    team1: { name: "Gujarat Titans",    short: "GT", flag: "💎", score: "198/5", overs: "20" },
    team2: { name: "Rajasthan Royals",  short: "RR", flag: "💙", score: "182/8", overs: "20" },
    highlight: "GT won by 16 runs", highlightColor: "green",
    aiInsight: false,
    summary: "Gujarat Titans beat Rajasthan Royals by 16 runs. Shubman Gill — Player of the Match.",
    batting: [
      { name:"Shubman Gill",     status:"c Samson b Rashid",  runs:96, balls:55, sr:"174.5", fours:9, sixes:5, out:true },
      { name:"Wriddhiman Saha",  status:"c Buttler b Chahal", runs:42, balls:33, sr:"127.3", fours:4, sixes:1, out:true },
      { name:"Vijay Shankar",    status:"not out",            runs:41, balls:26, sr:"157.7", fours:3, sixes:2, notout:true },
      { name:"David Miller",     status:"c Parag b Kumar",    runs:12, balls:8,  sr:"150.0", fours:1, sixes:1, out:true },
    ],
    bowling: [
      { name:"Yuzvendra Chahal",    overs:"4", maidens:0, runs:38, wickets:2, eco:"9.50" },
      { name:"Trent Boult",         overs:"4", maidens:0, runs:44, wickets:1, eco:"11.00" },
      { name:"Ravichandran Ashwin", overs:"4", maidens:0, runs:32, wickets:1, eco:"8.00" },
      { name:"Sandeep Sharma",      overs:"4", maidens:0, runs:51, wickets:1, eco:"12.75" },
    ],
    commentary: [
      { over:"20.6", desc:"Final ball! Archer is bowled. <span class='comm-hl'>GT WIN by 16 runs!</span> Shubman Gill takes the match award.", type:"wicket" },
      { over:"20.5", desc:"<span class='comm-hl'>SIX!</span> Archer smashes it over long-on — but it's far too little, too late.", type:"six" },
      { over:"20.4", desc:"Dot. Pressure mounting. RR need 18 off 2 now.", type:"dot" },
      { over:"20.3", desc:"<span class='comm-hl'>FOUR!</span> Buttler cuts hard to the boundary.", type:"four" },
    ],
    stats: [
      { label:"Result",       value:"16 R", sub:"GT won" },
      { label:"Top Score",    value:"96",   sub:"Shubman Gill" },
      { label:"Best Bowling", value:"2/38", sub:"Chahal" },
      { label:"Total Sixes",  value:"22",   sub:"in match" },
    ]
  },
  {
    id: "m8", status: "finished",
    series: "ICC Champions Trophy 2025 · QF", format: "ODI",
    team1: { name: "New Zealand", short: "NZ",  flag: "🇳🇿", score: "241/8",    overs: "50" },
    team2: { name: "Bangladesh",  short: "BAN", flag: "🇧🇩", score: "188 all out", overs: "44.3" },
    highlight: "NZ won by 53 runs", highlightColor: "green",
    aiInsight: true,
    summary: "New Zealand advance to the semis with a clinical bowling display.",
    batting: [
      { name:"Kane Williamson", status:"c Shakib b Mustafizur", runs:74, balls:88, sr:"84.1",  fours:7, sixes:1, out:true },
      { name:"Martin Guptill",  status:"b Taskin",             runs:56, balls:61, sr:"91.8",  fours:6, sixes:1, out:true },
      { name:"Devon Conway",    status:"c sub b Rahman",        runs:48, balls:55, sr:"87.3",  fours:4, sixes:0, out:true },
      { name:"Daryl Mitchell",  status:"not out",               runs:38, balls:28, sr:"135.7", fours:3, sixes:2, notout:true },
    ],
    bowling: [
      { name:"Matt Henry",       overs:"10",  maidens:1, runs:38, wickets:3, eco:"3.80" },
      { name:"Trent Boult",      overs:"9.3", maidens:0, runs:42, wickets:3, eco:"4.42" },
      { name:"Mitchell Santner", overs:"10",  maidens:0, runs:35, wickets:2, eco:"3.50" },
      { name:"Lockie Ferguson",  overs:"10",  maidens:0, runs:51, wickets:2, eco:"5.10" },
    ],
    commentary: [
      { over:"44.3", desc:"<span class='comm-hl'>New Zealand win by 53 runs!</span> Bangladesh all out for 188. NZ march into the semi-finals!", type:"wicket" },
      { over:"44.2", desc:"FOUR! But Bangladesh still need 54 off the last ball — impossible.", type:"four" },
      { over:"44.1", desc:"Dot. Boult delivers a beautiful outswinger. Rahid plays and misses.", type:"dot" },
    ],
    stats: [
      { label:"Result",       value:"53 R", sub:"NZ won" },
      { label:"Top Score",    value:"74",   sub:"Williamson" },
      { label:"Best Bowling", value:"3/38", sub:"Matt Henry" },
      { label:"NZ Run Rate",  value:"4.82", sub:"50 overs" },
    ]
  },
  {
    id: "m9", status: "finished",
    series: "IPL 2025 · Match 40", format: "T20",
    team1: { name: "Delhi Capitals", short: "DC", flag: "💙", score: "165/7", overs: "20" },
    team2: { name: "Punjab Kings",   short: "PK", flag: "❤️", score: "168/3", overs: "18.4" },
    highlight: "PK won by 7 wkts", highlightColor: "green",
    aiInsight: false,
    summary: "Punjab Kings chased 166 with 8 balls to spare. Sam Curran — Player of the Match.",
    batting: [
      { name:"Shikhar Dhawan",    status:"c Pant b Nortje",    runs:72, balls:58, sr:"124.1", fours:8, sixes:2, out:true },
      { name:"Prabhsimran Singh", status:"c Pant b Nortje",    runs:48, balls:34, sr:"141.2", fours:5, sixes:2, out:true },
      { name:"Liam Livingstone",  status:"not out",            runs:38, balls:22, sr:"172.7", fours:2, sixes:3, notout:true },
      { name:"Sam Curran",        status:"not out",            runs:8,  balls:6,  sr:"133.3", fours:0, sixes:1, notout:true },
    ],
    bowling: [
      { name:"Anrich Nortje",  overs:"4",   maidens:0, runs:31, wickets:2, eco:"7.75" },
      { name:"Ishant Sharma",  overs:"4",   maidens:0, runs:42, wickets:1, eco:"10.50" },
      { name:"Axar Patel",     overs:"4",   maidens:0, runs:28, wickets:0, eco:"7.00" },
      { name:"Kuldeep Yadav",  overs:"3.4", maidens:0, runs:36, wickets:0, eco:"9.82" },
    ],
    commentary: [
      { over:"18.4", desc:"<span class='comm-hl'>FOUR! Punjab Kings WIN by 7 wickets!</span> Livingstone finishes in style. Sam Curran gets Player of the Match.", type:"four" },
      { over:"18.3", desc:"Two runs. PK need 1 off 3 — game over effectively.", type:"run" },
      { over:"18.2", desc:"Dot. Nortje bowls a perfect yorker. Livingstone digs it out.", type:"dot" },
    ],
    stats: [
      { label:"Result",     value:"7 W",  sub:"PK won" },
      { label:"Top Score",  value:"72",   sub:"S. Dhawan" },
      { label:"Best Bowl.", value:"2/31", sub:"Nortje" },
      { label:"Chase RR",   value:"9.03", sub:"PK innings" },
    ]
  }
];

// =====================================================
// 2. STATE
// =====================================================
let currentTab       = "live";
let currentMatchId   = null;
let currentDetailTab = "scorecard";

// =====================================================
// 3. HELPERS
// =====================================================
function teamColor(key) {
  return TEAM_COLORS[key] || "default";
}

function ballType(type) {
  const map = {
    wicket: { cls:"wicket", result:"W",  resCls:"wicket" },
    four:   { cls:"four",   result:"4",  resCls:"four"   },
    six:    { cls:"six",    result:"6",  resCls:"six"    },
    dot:    { cls:"",       result:"·",  resCls:"dot"    },
    run:    { cls:"",       result:"1",  resCls:"run"    },
  };
  return map[type] || map["run"];
}

// =====================================================
// 4. RENDER – MATCH CARD
// =====================================================
function renderMatchCard(match) {
  const { team1, team2 } = match;
  const isLive     = match.status === "live";
  const isUpcoming = match.status === "upcoming";

  const statusLabel = isLive ? "Live" : isUpcoming ? "Upcoming" : "Finished";
  const hDot = match.highlightColor || "blue";

  const logoHTML = (team) => `<div class="team-logo color-${teamColor(team.short)}">${team.flag}</div>`;

  const scoreHTML = (team) => team.score === "—"
    ? `<div class="team-score-val tbd">TBD</div>`
    : `<div class="team-score-val">${team.score}</div>
       ${team.overs ? `<div class="team-overs-val">${team.overs} ov</div>` : ""}`;

  // Mini prediction bar — only for live matches with prediction data
  const predHTML = isLive && match.prediction ? (() => {
    const { t1pct, t2pct } = match.prediction;
    const leader = t1pct >= t2pct ? team1.short : team2.short;
    return `
      <div class="card-prediction-divider"></div>
      <div class="card-prediction">
        <div class="card-pred-meta">
          <span class="card-pred-t1">${team1.short} ${t1pct}%</span>
          <span style="color:var(--text-dim);font-size:10px;letter-spacing:.5px">WIN PROB</span>
          <span class="card-pred-t2">${t2pct}% ${team2.short}</span>
        </div>
        <div class="card-pred-bar">
          <div class="card-pred-seg1" style="width:${t1pct}%"></div>
          <div class="card-pred-seg2" style="width:${t2pct}%"></div>
        </div>
        <div class="card-pred-leader"><strong>${leader}</strong> slightly ahead</div>
      </div>
    `;
  })() : "";

  return `
    <div
      class="match-card ${isLive ? 'live' : match.status}"
      onclick="openMatch('${match.id}')"
      id="card-${match.id}"
      role="button"
      tabindex="0"
      aria-label="${team1.name} vs ${team2.name}, ${statusLabel}"
    >
      <div class="card-inner">
        <!-- Header -->
        <div class="card-header">
          <div class="card-series-info">
            <div class="card-format-tag">${match.format}</div>
            <div class="card-series-name">${match.series}</div>
          </div>
          <div class="card-badges">
            ${match.aiInsight ? `<span class="ai-badge">⚡ AI</span>` : ""}
            <span class="status-badge ${match.status}">
              ${isLive ? `<span class="badge-dot"></span>` : ""}
              ${statusLabel}
            </span>
          </div>
        </div>

        <!-- Teams Body -->
        <div class="card-body">
          <div class="team-col">
            ${logoHTML(team1)}
            <div class="team-name-short">${team1.short}</div>
            <div class="team-name-full">${team1.name}</div>
            ${scoreHTML(team1)}
          </div>
          <div class="card-vs-divider">
            <div class="vs-line"></div>
            <div class="vs-circle">VS</div>
            <div class="vs-line"></div>
          </div>
          <div class="team-col right">
            ${logoHTML(team2)}
            <div class="team-name-short">${team2.short}</div>
            <div class="team-name-full">${team2.name}</div>
            ${scoreHTML(team2)}
          </div>
        </div>
      </div>

      <!-- 🔮 Mini prediction bar (live only) -->
      ${predHTML}

      <!-- Divider -->
      <div class="card-divider"></div>

      <!-- Footer -->
      <div class="card-footer">
        <span class="highlight-chip">
          <span class="chip-dot ${hDot}"></span>
          ${match.highlight}
        </span>
        <button class="card-cta-btn" tabindex="-1" aria-hidden="true">
          View
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  `;
}

// =====================================================
// 5. RENDER – SCORECARD
// =====================================================
function renderBatting(match) {
  if (!match.batting?.length) return `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:28px">No batting data available yet</td></tr>`;
  return match.batting.map(b => `
    <tr>
      <td>
        <div class="player-name">
          ${b.name}
          ${b.batting ? `<span class="batting-now-marker" title="Currently batting"></span>` : ""}
        </div>
      </td>
      <td><div class="player-dismiss">${b.status}</div></td>
      <td class="num"><span class="score-val ${b.notout ? 'notout' : b.out ? 'out' : ''}">${b.runs}</span></td>
      <td class="num">${b.balls}</td>
      <td class="num">${b.sr}</td>
      <td class="num">${b.fours}</td>
      <td class="num">${b.sixes}</td>
    </tr>
  `).join('');
}

function renderBowling(match) {
  if (!match.bowling?.length) return `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:28px">No bowling data available yet</td></tr>`;
  return match.bowling.map(b => `
    <tr>
      <td><div class="player-name">${b.name}</div></td>
      <td class="num">${b.overs}</td>
      <td class="num">${b.maidens}</td>
      <td class="num">${b.runs}</td>
      <td class="num"><span class="wicket-count" style="${b.wickets === 0 ? 'color:var(--text-secondary);font-size:14px;font-family:inherit;font-weight:400' : ''}">${b.wickets}</span></td>
      <td class="num">${b.eco}</td>
    </tr>
  `).join('');
}

// =====================================================
// 6. RENDER – COMMENTARY
// =====================================================
function renderCommentary(match) {
  if (!match.commentary?.length) return `<div style="text-align:center;padding:48px 20px;color:var(--text-muted)">No commentary yet. Check back once the match starts.</div>`;
  return match.commentary.map(c => {
    const b = ballType(c.type);
    return `
      <div class="commentary-item">
        <div class="ball-pill ${b.cls}">
          <div class="ball-result ${b.resCls}">${b.result}</div>
          <div class="ball-over-num">${c.over}</div>
        </div>
        <div class="comm-body">
          <div class="comm-over">Over ${c.over}</div>
          <div class="comm-desc">${c.desc}</div>
        </div>
      </div>
    `;
  }).join('');
}

// =====================================================
// 7. RENDER – STATS
// =====================================================
function renderStats(match) {
  if (!match.stats?.length) return '';
  return match.stats.map(s => `
    <div class="stat-box">
      <div class="stat-box-label">${s.label}</div>
      <div class="stat-box-value">${s.value}</div>
      <div class="stat-box-sub">${s.sub}</div>
    </div>
  `).join('');
}

// =====================================================
// 8. HOME – TAB SWITCHING
// =====================================================
function switchTab(tab) {
  currentTab = tab;

  document.querySelectorAll('.tab-btn').forEach(btn => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active);
  });

  renderHome(tab);
}

function renderHome(tab) {
  const filtered = MATCHES.filter(m => m.status === tab);
  const grid = document.getElementById('match-grid');

  if (!filtered.length) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:72px 20px;color:var(--text-muted)">
        <div style="font-size:52px;margin-bottom:16px;opacity:.6">🏏</div>
        <div style="font-size:18px;font-weight:700;color:var(--text-secondary);margin-bottom:8px">No ${tab} matches right now</div>
        <div style="font-size:14px">Check back soon or switch to another tab.</div>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(renderMatchCard).join('');

  // keyboard nav
  grid.querySelectorAll('.match-card').forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
    });
  });
}

// =====================================================
// 9. DETAIL PAGE
// =====================================================
function openMatch(id) {
  currentMatchId = id;
  const match = MATCHES.find(m => m.id === id);
  if (!match) return;

  // Header
  document.getElementById('detail-series').textContent   = match.series;
  document.getElementById('detail-flag1').textContent    = match.team1.flag;
  document.getElementById('detail-team1').textContent    = match.team1.name;
  document.getElementById('detail-score1').textContent   = match.team1.score;
  document.getElementById('detail-overs1').textContent   = match.team1.overs ? `${match.team1.overs} ov` : '';
  document.getElementById('detail-flag2').textContent    = match.team2.flag;
  document.getElementById('detail-team2').textContent    = match.team2.name;
  document.getElementById('detail-score2').textContent   = match.team2.score;
  document.getElementById('detail-overs2').textContent   = match.team2.overs ? `${match.team2.overs} ov` : '';

  const badge = document.getElementById('detail-status-badge');
  const statusMap = { live:'🟢 Live', upcoming:'⏳ Upcoming', finished:'✅ Finished' };
  badge.textContent  = statusMap[match.status];
  badge.className    = `match-status-badge status-badge ${match.status}`;

  document.getElementById('detail-summary').textContent = match.summary;

  // 🔮 Prediction panel — only for live matches
  const predPanel = document.getElementById('detail-prediction');
  if (match.status === 'live' && match.prediction) {
    const { t1pct, t2pct, insight } = match.prediction;
    const t1Leading = t1pct >= t2pct;

    // Bar widths
    document.getElementById('pred-bar-t1').style.width = `${t1pct}%`;
    document.getElementById('pred-bar-t2').style.width = `${t2pct}%`;

    // Team labels
    document.getElementById('pred-label-t1').innerHTML = `
      <span class="pred-short">${match.team1.short}</span>
      <span class="pred-pct">${t1pct}% win probability</span>
    `;
    document.getElementById('pred-label-t1').className = `pred-team-label ${t1Leading ? 'leading' : 'trailing'}`;

    document.getElementById('pred-label-t2').innerHTML = `
      <span class="pred-short">${match.team2.short}</span>
      <span class="pred-pct">${t2pct}% win probability</span>
    `;
    document.getElementById('pred-label-t2').className = `pred-team-label right ${!t1Leading ? 'leading' : 'trailing'}`;

    document.getElementById('pred-insight-text').textContent = insight;
    predPanel.style.display = 'block';
  } else {
    predPanel.style.display = 'none';
  }

  // Scorecard
  document.getElementById('sc-batting-team').textContent   = match.team1.name;
  document.getElementById('sc-bowling-team').textContent   = match.team2.name;
  document.getElementById('batting-tbody').innerHTML        = renderBatting(match);
  document.getElementById('bowling-tbody').innerHTML        = renderBowling(match);

  // Commentary
  document.getElementById('commentary-list').innerHTML = renderCommentary(match);

  // Stats
  document.getElementById('stats-grid').innerHTML = renderStats(match);

  // Reset to scorecard tab
  switchDetailTab('scorecard');

  showPage('detail');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchDetailTab(tab) {
  currentDetailTab = tab;
  document.querySelectorAll('.detail-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.dtab === tab);
  });
  document.querySelectorAll('.dtab-content').forEach(el => {
    el.classList.toggle('active', el.id === `dtab-content-${tab}`);
  });
}

// =====================================================
// 10. NAVIGATION
// =====================================================
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(`page-${name}`).classList.add('active');
  const homeLink = document.getElementById('nav-home-link');
  if (homeLink) homeLink.classList.toggle('active', name === 'home');
}

function goHome() {
  showPage('home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Restore Home nav as active
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const homeLink = document.getElementById('nav-home-link');
  if (homeLink) homeLink.classList.add('active');
}

// =====================================================
// 11. INIT
// =====================================================
document.addEventListener('DOMContentLoaded', () => {

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // Show skeleton → then real cards
  setTimeout(() => {
    document.getElementById('skeleton-loader').classList.add('hidden');
    renderHome(currentTab);
  }, 800);

  // Home tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Detail tab buttons
  document.querySelectorAll('.detail-tab').forEach(btn => {
    btn.addEventListener('click', () => switchDetailTab(btn.dataset.dtab));
  });

  // Back button
  document.getElementById('back-btn').addEventListener('click', goHome);

  // Nav logo
  document.getElementById('nav-home-btn').addEventListener('click', e => { e.preventDefault(); goHome(); });

  // Nav Home link
  const navHomeLink = document.getElementById('nav-home-link');
  if (navHomeLink) navHomeLink.addEventListener('click', e => { e.preventDefault(); goHome(); });
});
