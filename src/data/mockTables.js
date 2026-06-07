export const POINTS_TABLES = {
  ipl: [
    { rank: 1, teamCode: "RCB",  name: "Royal Challengers Bengaluru", flag: "❤️",  matches: 13, wins: 9, losses: 4, nr: 0, nrr: "+1.065", pts: 18, form: ["L", "L", "W", "W", "W"], teamColor: "#ef4444" },
    { rank: 2, teamCode: "GT",   name: "Gujarat Titans",              flag: "💎",  matches: 13, wins: 8, losses: 5, nr: 0, nrr: "+0.400", pts: 16, form: ["W", "W", "W", "W", "L"], teamColor: "#06b6d4" },
    { rank: 3, teamCode: "SRH",  name: "Sunrisers Hyderabad",         flag: "🧡",  matches: 13, wins: 8, losses: 5, nr: 0, nrr: "+0.350", pts: 16, form: ["W", "L", "W", "W", "W"], teamColor: "#f97316" },
    { rank: 4, teamCode: "RR",   name: "Rajasthan Royals",            flag: "🌸",  matches: 13, wins: 7, losses: 6, nr: 0, nrr: "+0.083", pts: 14, form: ["W", "L", "W", "L", "W"], teamColor: "#ec4899" },
    { rank: 5, teamCode: "PBKS", name: "Punjab Kings",                flag: "♥️",  matches: 13, wins: 6, losses: 6, nr: 1, nrr: "+0.227", pts: 13, form: ["L", "L", "L", "L", "L"], teamColor: "#ef4444" },
    { rank: 6, teamCode: "CSK",  name: "Chennai Super Kings",         flag: "💛",  matches: 13, wins: 6, losses: 7, nr: 0, nrr: "-0.016", pts: 12, form: ["W", "W", "W", "L", "L"], teamColor: "#eab308" },
    { rank: 7, teamCode: "DC",   name: "Delhi Capitals",              flag: "🔵",  matches: 13, wins: 6, losses: 7, nr: 0, nrr: "-0.871", pts: 12, form: ["W", "L", "L", "W", "W"], teamColor: "#3b82f6" },
    { rank: 8, teamCode: "KKR",  name: "Kolkata Knight Riders",       flag: "💜",  matches: 12, wins: 5, losses: 6, nr: 1, nrr: "-0.038", pts: 11, form: ["W", "L", "W", "L", "W"], teamColor: "#a855f7" },
    { rank: 9, teamCode: "MI",   name: "Mumbai Indians",              flag: "💙",  matches: 12, wins: 4, losses: 8, nr: 0, nrr: "-0.504", pts: 8,  form: ["L", "L", "W", "L", "W"], teamColor: "#3b82f6" },
    { rank: 10,teamCode: "LSG",  name: "Lucknow Super Giants",        flag: "🩵",  matches: 13, wins: 4, losses: 9, nr: 0, nrr: "-0.702", pts: 8,  form: ["L", "W", "L", "L", "L"], teamColor: "#14b8a6" }
  ],
  bbl: [
    { rank: 1, teamCode: "SCO",  name: "Perth Scorchers",             flag: "🔥",  matches: 7, wins: 5, losses: 2, nr: 0, nrr: "+0.850", pts: 10, form: ["W", "W", "L", "W", "W"], teamColor: "#f97316" },
    { rank: 2, teamCode: "SIX",  name: "Sydney Sixers",               flag: "🩷",  matches: 7, wins: 4, losses: 3, nr: 0, nrr: "+0.210", pts: 8,  form: ["L", "W", "W", "L", "W"], teamColor: "#ec4899" },
    { rank: 3, teamCode: "HEA",  name: "Brisbane Heat",               flag: "🔆",  matches: 7, wins: 4, losses: 3, nr: 0, nrr: "-0.050", pts: 8,  form: ["W", "L", "W", "W", "L"], teamColor: "#eab308" },
    { rank: 4, teamCode: "STR",  name: "Adelaide Strikers",           flag: "💙",  matches: 7, wins: 3, losses: 4, nr: 0, nrr: "+0.120", pts: 6,  form: ["L", "W", "L", "L", "W"], teamColor: "#3b82f6" },
    { rank: 5, teamCode: "STA",  name: "Melbourne Stars",             flag: "⭐",  matches: 7, wins: 3, losses: 4, nr: 0, nrr: "-0.180", pts: 6,  form: ["W", "L", "L", "W", "L"], teamColor: "#22c55e" },
    { rank: 6, teamCode: "REN",  name: "Melbourne Renegades",         flag: "⚡",  matches: 7, wins: 3, losses: 4, nr: 0, nrr: "-0.320", pts: 6,  form: ["L", "L", "W", "L", "W"], teamColor: "#ef4444" },
    { rank: 7, teamCode: "HUR",  name: "Hobart Hurricanes",           flag: "🌀",  matches: 7, wins: 2, losses: 5, nr: 0, nrr: "-0.450", pts: 4,  form: ["L", "L", "L", "W", "L"], teamColor: "#a855f7" },
    { rank: 8, teamCode: "THU",  name: "Sydney Thunder",              flag: "🌩️",  matches: 7, wins: 2, losses: 5, nr: 0, nrr: "-0.510", pts: 4,  form: ["W", "L", "W", "L", "L"], teamColor: "#6366f1" }
  ],
  icc: {
    groupA: [
      { rank: 1, teamCode: "IND",  name: "India",                       flag: "🇮🇳",  matches: 3, wins: 3, losses: 0, nr: 0, nrr: "+1.820", pts: 6,  form: ["W", "W", "W", "W", "W"], teamColor: "#3b82f6" },
      { rank: 2, teamCode: "AUS",  name: "Australia",                   flag: "🇦🇺",  matches: 3, wins: 2, losses: 1, nr: 0, nrr: "+0.950", pts: 4,  form: ["W", "W", "L", "W", "W"], teamColor: "#22c55e" },
      { rank: 3, teamCode: "PAK",  name: "Pakistan",                    flag: "🇵🇰",  matches: 3, wins: 1, losses: 2, nr: 0, nrr: "-0.850", pts: 2,  form: ["L", "W", "L", "L", "W"], teamColor: "#10b981" },
      { rank: 4, teamCode: "BAN",  name: "Bangladesh",                  flag: "🇧🇩",  matches: 3, wins: 0, losses: 3, nr: 0, nrr: "-1.920", pts: 0,  form: ["L", "L", "L", "L", "L"], teamColor: "#15803d" }
    ],
    groupB: [
      { rank: 1, teamCode: "ENG",  name: "England",                     flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",  matches: 3, wins: 2, losses: 1, nr: 0, nrr: "+0.320", pts: 4,  form: ["L", "W", "W", "W", "L"], teamColor: "#ef4444" },
      { rank: 2, teamCode: "NZ",   name: "New Zealand",                 flag: "🇳🇿",  matches: 3, wins: 2, losses: 1, nr: 0, nrr: "+0.210", pts: 4,  form: ["W", "L", "W", "L", "W"], teamColor: "#3b82f6" },
      { rank: 3, teamCode: "SA",   name: "South Africa",                flag: "🇿🇦",  matches: 3, wins: 2, losses: 1, nr: 0, nrr: "-0.150", pts: 4,  form: ["L", "W", "L", "W", "W"], teamColor: "#22c55e" },
      { rank: 4, teamCode: "SL",   name: "Sri Lanka",                   flag: "🇱🇰",  matches: 3, wins: 0, losses: 3, nr: 0, nrr: "-0.380", pts: 0,  form: ["L", "L", "L", "L", "L"], teamColor: "#2563eb" }
    ]
  }
};
