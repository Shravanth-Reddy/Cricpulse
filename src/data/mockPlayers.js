// Comprehensive mock database and dynamic profile generator for players.
// Includes high-fidelity career statistics and recent forms.

export const MOCK_PLAYERS = {
  "azan awais": {
    name: "Azan Awais",
    country: "🇵🇰 Pakistan",
    flag: "🇵🇰",
    personalInfo: {
      born: "October 10, 2004 (21 years)",
      birthPlace: "Sialkot",
      fullName: "Azan Awais",
      role: "Batsman",
      battingStyle: "Left Handed Bat",
      bowlingStyle: "Right-arm offbreak"
    },
    recentForm: {
      batting: [
        { score: "13 & 21", opponent: "BAN", format: "Test", date: "16 May 26", matchId: "m8" },
        { score: "103 & 15", opponent: "BAN", format: "Test", date: "08 May 26", matchId: "m8" }
      ],
      bowling: []
    },
    careerStats: {
      batting: {
        TEST: { matches: 2, innings: 4, runs: 152, balls: 281, highest: "103", avg: "38.00", sr: "54.10" },
        ODI: { matches: 0, innings: 0, runs: 0, balls: 0, highest: "0", avg: "0.00", sr: "0.00" },
        T20: { matches: 0, innings: 0, runs: 0, balls: 0, highest: "0", avg: "0.00", sr: "0.00" },
        IPL: { matches: 0, innings: 0, runs: 0, balls: 0, highest: "0", avg: "0.00", sr: "0.00" }
      },
      bowling: {
        TEST: { matches: 2, innings: 0, balls: 0, runs: 0, maidens: 0, wickets: 0, avg: "0.00", econ: "0.00" },
        ODI: { matches: 0, innings: 0, balls: 0, runs: 0, maidens: 0, wickets: 0, avg: "0.00", econ: "0.00" },
        T20: { matches: 0, innings: 0, balls: 0, runs: 0, maidens: 0, wickets: 0, avg: "0.00", econ: "0.00" },
        IPL: { matches: 0, innings: 0, balls: 0, runs: 0, maidens: 0, wickets: 0, avg: "0.00", econ: "0.00" }
      }
    },
    bio: "Azan Awais is a highly promising young left-handed batsman from Sialkot, Pakistan. Possessing a solid defensive technique combined with graceful strokeplay, he has risen rapidly through the youth cricket ranks and is widely regarded as a future mainstay of Pakistan's Test batting line-up."
  },
  "virat kohli": {
    name: "Virat Kohli",
    country: "🇮🇳 India",
    flag: "🇮🇳",
    personalInfo: {
      born: "November 5, 1988 (37 years)",
      birthPlace: "Delhi",
      fullName: "Virat Kohli",
      role: "Batsman",
      battingStyle: "Right Handed Bat",
      bowlingStyle: "Right-arm medium"
    },
    recentForm: {
      batting: [
        { score: "102*", opponent: "AUS", format: "ODI", date: "20 May 26", matchId: "m2" },
        { score: "54", opponent: "CSK", format: "IPL", date: "16 May 26", matchId: "m1" },
        { score: "88", opponent: "GT", format: "IPL", date: "11 May 26", matchId: "m7" }
      ],
      bowling: []
    },
    careerStats: {
      batting: {
        TEST: { matches: 115, innings: 195, runs: 8848, balls: 15920, highest: "254*", avg: "49.15", sr: "55.57" },
        ODI: { matches: 295, innings: 283, runs: 13886, balls: 14850, highest: "183", avg: "58.34", sr: "93.50" },
        T20: { matches: 125, innings: 117, runs: 4037, balls: 2925, highest: "122*", avg: "48.63", sr: "138.01" },
        IPL: { matches: 252, innings: 244, runs: 8004, balls: 6092, highest: "113*", avg: "38.66", sr: "131.38" }
      },
      bowling: {
        TEST: { matches: 115, innings: 11, balls: 168, runs: 84, maidens: 0, wickets: 0, avg: "0.00", econ: "3.00" },
        ODI: { matches: 295, innings: 48, balls: 662, runs: 665, maidens: 1, wickets: 5, avg: "133.00", econ: "6.02" },
        T20: { matches: 125, innings: 13, balls: 152, runs: 198, maidens: 0, wickets: 4, avg: "49.50", econ: "7.81" },
        IPL: { matches: 252, innings: 26, balls: 251, runs: 368, maidens: 0, wickets: 4, avg: "92.00", econ: "8.79" }
      }
    },
    bio: "Virat Kohli is a legendary Indian cricketer, widely considered one of the greatest batsmen in the history of the sport. The former captain of the Indian cricket team, he holds numerous records including the most centuries in ODI cricket. Known for his intense competitiveness, unmatched chase-master capabilities, and absolute physical fitness."
  },
  "rohit sharma": {
    name: "Rohit Sharma",
    country: "🇮🇳 India",
    flag: "🇮🇳",
    personalInfo: {
      born: "April 30, 1987 (39 years)",
      birthPlace: "Bansod, Nagpur, Maharashtra",
      fullName: "Rohit Gurunath Sharma",
      role: "Batsman",
      battingStyle: "Right Handed Bat",
      bowlingStyle: "Right-arm offbreak"
    },
    recentForm: {
      batting: [
        { score: "87", opponent: "AUS", format: "ODI", date: "20 May 26", matchId: "m2" },
        { score: "68", opponent: "CSK", format: "IPL", date: "16 May 26", matchId: "m1" },
        { score: "14", opponent: "PK", format: "IPL", date: "09 May 26", matchId: "m9" }
      ],
      bowling: []
    },
    careerStats: {
      batting: {
        TEST: { matches: 59, innings: 101, runs: 4137, balls: 7280, highest: "212", avg: "45.46", sr: "56.82" },
        ODI: { matches: 265, innings: 257, runs: 10866, balls: 11780, highest: "264", avg: "49.16", sr: "92.24" },
        T20: { matches: 159, innings: 151, runs: 4233, balls: 3020, highest: "121*", avg: "32.06", sr: "140.16" },
        IPL: { matches: 257, innings: 252, runs: 6628, balls: 5055, highest: "109*", avg: "29.72", sr: "131.11" }
      },
      bowling: {
        TEST: { matches: 59, innings: 16, balls: 380, runs: 112, maidens: 3, wickets: 2, avg: "56.00", econ: "1.76" },
        ODI: { matches: 265, innings: 38, balls: 593, runs: 515, maidens: 1, wickets: 8, avg: "64.37", econ: "5.21" },
        T20: { matches: 159, innings: 9, balls: 68, runs: 113, maidens: 0, wickets: 1, avg: "113.00", econ: "9.97" },
        IPL: { matches: 257, innings: 32, balls: 337, runs: 452, maidens: 0, wickets: 15, avg: "30.13", econ: "8.04" }
      }
    },
    bio: "Rohit Sharma is the charismatic captain of the Indian National Cricket Team across multiple formats. Nicknamed 'The Hitman' for his effortless six-hitting and elegant pull shots, he is the only batsman in history to score three double-centuries in One Day International cricket, including the monumental world-record score of 264 against Sri Lanka."
  },
  "ms dhoni": {
    name: "MS Dhoni",
    country: "🇮🇳 India",
    flag: "🇮🇳",
    personalInfo: {
      born: "July 7, 1981 (44 years)",
      birthPlace: "Ranchi, Bihar (now Jharkhand)",
      fullName: "Mahendra Singh Dhoni",
      role: "Wicketkeeper",
      battingStyle: "Right Handed Bat",
      bowlingStyle: "Right-arm medium"
    },
    recentForm: {
      batting: [
        { score: "18*", opponent: "MI", format: "IPL", date: "16 May 26", matchId: "m1" },
        { score: "24*", opponent: "GT", format: "IPL", date: "11 May 26", matchId: "m7" }
      ],
      bowling: []
    },
    careerStats: {
      batting: {
        TEST: { matches: 90, innings: 144, runs: 4876, balls: 8240, highest: "224", avg: "38.09", sr: "59.17" },
        ODI: { matches: 350, innings: 297, runs: 10773, balls: 12300, highest: "183*", avg: "50.57", sr: "87.56" },
        T20: { matches: 98, innings: 85, runs: 1617, balls: 1282, highest: "56", avg: "37.60", sr: "126.13" },
        IPL: { matches: 262, innings: 226, runs: 5243, balls: 3820, highest: "84*", avg: "39.12", sr: "137.25" }
      },
      bowling: {
        TEST: { matches: 90, innings: 7, balls: 96, runs: 67, maidens: 0, wickets: 0, avg: "0.00", econ: "4.18" },
        ODI: { matches: 350, innings: 2, balls: 36, runs: 31, maidens: 0, wickets: 1, avg: "31.00", econ: "5.16" },
        T20: { matches: 98, innings: 0, balls: 0, runs: 0, maidens: 0, wickets: 0, avg: "0.00", econ: "0.00" },
        IPL: { matches: 262, innings: 0, balls: 0, runs: 0, maidens: 0, wickets: 0, avg: "0.00", econ: "0.00" }
      }
    },
    bio: "Mahendra Singh Dhoni (MS Dhoni) is widely considered one of the greatest captains and wicketkeeper-batsmen in cricket history. Under his captaincy, India won all major ICC tournaments: the 2007 T20 World Cup, the 2011 50-over World Cup, and the 2013 Champions Trophy. He is legendary for his lightning-fast stumpings, analytical mind, and peerless finisher role."
  }
};

// Deterministic seed generator based on name string
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

// Generate realistic mock profile dynamically for any player clicked
export function getPlayerProfile(name, fallbackRole = "Batsman") {
  const normName = name.toLowerCase().replace(/^(mr\.|ms\.)\s+/g, "").trim();
  
  // Return static mock if it exists
  if (MOCK_PLAYERS[normName]) {
    return MOCK_PLAYERS[normName];
  }

  // Generate a deterministic profile utilizing the name hash as seed
  const seed = hashString(normName);
  
  // Decide country
  const countries = [
    { name: "India", flag: "🇮🇳" },
    { name: "Australia", flag: "🇦🇺" },
    { name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
    { name: "Pakistan", flag: "🇵🇰" },
    { name: "New Zealand", flag: "🇳🇿" },
    { name: "South Africa", flag: "🇿🇦" },
    { name: "Bangladesh", flag: "🇧🇩" },
    { name: "Sri Lanka", flag: "🇱🇰" }
  ];
  const countryObj = countries[seed % countries.length];

  // Decide batting style
  const batStyle = (seed % 3 === 0) ? "Left Handed Bat" : "Right Handed Bat";
  const bowlStyle = (seed % 4 === 0) ? "Left-arm spin" : (seed % 4 === 1) ? "Right-arm fast" : (seed % 4 === 2) ? "Right-arm offbreak" : "Right-arm legbreak";

  // Formulate age (20 - 38)
  const age = 20 + (seed % 19);
  const birthYear = 2026 - age;
  const bornMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const bornDay = 1 + (seed % 28);
  const bornMonth = bornMonths[seed % 12];

  const birthPlaces = ["Mumbai", "Sydney", "London", "Lahore", "Auckland", "Cape Town", "Dhaka", "Colombo", "Karachi", "Bengaluru", "Melbourne", "Birmingham"];
  const birthPlace = birthPlaces[seed % birthPlaces.length];

  // Refine role
  let role = fallbackRole;
  const roleLower = fallbackRole.toLowerCase();
  if (roleLower.includes("bat") || roleLower === "batsman") {
    role = "Batsman";
  } else if (roleLower.includes("bowl") || roleLower === "bowler") {
    role = "Bowler";
  } else if (roleLower.includes("all") || roleLower === "all-rounder" || roleLower === "allround") {
    role = "All-rounder";
  } else if (roleLower.includes("wk") || roleLower === "wicketkeeper" || roleLower === "keeper") {
    role = "Wicketkeeper";
  }

  // Generate statistics deterministically
  const stats = generateStats(seed, role);

  // Generate recent form scores
  const recentForm = { batting: [], bowling: [] };
  if (role === "Batsman" || role === "Wicketkeeper" || role === "All-rounder") {
    recentForm.batting = [
      { score: `${30 + (seed % 65)}`, opponent: "OPP", format: "T20", date: "15 May 26", matchId: "m1" },
      { score: `${seed % 4 === 0 ? "100*" : (seed % 4 === 1 ? "52" : `${seed % 30}`)}`, opponent: "OPP", format: "ODI", date: "09 May 26", matchId: "m2" }
    ];
  }
  if (role === "Bowler" || role === "All-rounder") {
    recentForm.bowling = [
      { score: `${seed % 3}/${20 + (seed % 15)}`, opponent: "OPP", format: "T20", date: "15 May 26", matchId: "m1" },
      { score: `${1 + (seed % 3)}/${30 + (seed % 20)}`, opponent: "OPP", format: "ODI", date: "09 May 26", matchId: "m2" }
    ];
  }

  return {
    name: name,
    country: `${countryObj.flag} ${countryObj.name}`,
    flag: countryObj.flag,
    personalInfo: {
      born: `${bornMonth} ${bornDay}, ${birthYear} (${age} years)`,
      birthPlace: birthPlace,
      fullName: name,
      role: role,
      battingStyle: batStyle,
      bowlingStyle: role === "Batsman" || role === "Wicketkeeper" ? "N/A" : bowlStyle
    },
    recentForm: recentForm,
    careerStats: stats,
    bio: `${name} is an accomplished ${role.toLowerCase()} representing ${countryObj.name}. Possessing a professional skill set suited for modern-day competitive cricket, they have shown great resilience, tactical intelligence, and adaptability in domestic leagues as well as international stages.`
  };
}

function generateStats(seed, role) {
  const isBat = role === "Batsman" || role === "Wicketkeeper";
  const isBowl = role === "Bowler";
  const isAll = role === "All-rounder";

  const formats = ["TEST", "ODI", "T20", "IPL"];
  const batting = {};
  const bowling = {};

  formats.forEach((f, idx) => {
    // Generate matches based on format
    const multi = f === "TEST" ? 0.3 : f === "ODI" ? 0.8 : f === "T20" ? 0.5 : 1.0;
    const matches = Math.max(10, Math.round((40 + (seed % 120)) * multi));
    const innings = Math.max(8, Math.round(matches * (isBowl ? 0.5 : 0.95)));

    // Batting stats
    let avg = "0.00";
    let runs = 0;
    let sr = "0.00";
    let highest = "0";
    let balls = 0;

    if (isBat || isAll) {
      avg = (f === "TEST" ? 35 + (seed % 20) : f === "ODI" ? 32 + (seed % 23) : 25 + (seed % 18)).toFixed(2);
      runs = Math.round(innings * parseFloat(avg) * 0.9); // assuming some not-outs
      sr = (f === "TEST" ? 50 + (seed % 15) : f === "ODI" ? 85 + (seed % 20) : 128 + (seed % 35)).toFixed(2);
      balls = Math.round((runs / parseFloat(sr)) * 100);
      highest = `${50 + (seed % 110)}${seed % 5 === 0 ? "*" : ""}`;
    } else { // pure bowler bat
      avg = (8 + (seed % 10)).toFixed(2);
      runs = Math.round(innings * parseFloat(avg) * 0.85);
      sr = (60 + (seed % 40)).toFixed(2);
      balls = Math.round((runs / parseFloat(sr)) * 100);
      highest = `${20 + (seed % 30)}`;
    }

    batting[f] = { matches, innings, runs, balls, highest, avg, sr };

    // Bowling stats
    let wickets = 0;
    let bowlAvg = "0.00";
    let econ = "0.00";
    let bowlInnings = 0;
    let bowlBalls = 0;
    let bowlRuns = 0;
    let maidens = 0;

    if (isBowl || isAll) {
      bowlInnings = Math.round(matches * 0.98);
      wickets = Math.round(bowlInnings * (f === "TEST" ? 1.8 : f === "ODI" ? 1.3 : 1.1));
      bowlAvg = (f === "TEST" ? 22 + (seed % 10) : f === "ODI" ? 24 + (seed % 12) : 18 + (seed % 9)).toFixed(2);
      bowlRuns = Math.round(wickets * parseFloat(bowlAvg));
      econ = (f === "TEST" ? 2.8 + (seed % 1.5) : f === "ODI" ? 4.8 + (seed % 1.8) : 7.2 + (seed % 2.0)).toFixed(2);
      bowlBalls = Math.round((bowlRuns / parseFloat(econ)) * 6);
      maidens = Math.round(bowlBalls / 60 * (f === "TEST" ? 0.15 : 0.04));
    } else { // pure batsman bowl
      bowlInnings = Math.round(matches * 0.1);
      wickets = Math.round(bowlInnings * 0.2);
      bowlAvg = wickets > 0 ? (45 + (seed % 20)).toFixed(2) : "0.00";
      bowlRuns = Math.round(wickets * parseFloat(bowlAvg));
      econ = (f === "TEST" ? 4.0 : f === "ODI" ? 6.2 : 8.8).toFixed(2);
      bowlBalls = bowlRuns > 0 ? Math.round((bowlRuns / parseFloat(econ)) * 6) : 0;
      maidens = 0;
    }

    bowling[f] = { matches, innings: bowlInnings, balls: bowlBalls, runs: bowlRuns, maidens, wickets, avg: bowlAvg, econ };
  });

  return { batting, bowling };
}
