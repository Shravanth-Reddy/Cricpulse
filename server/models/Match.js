import mongoose from 'mongoose';

const PlayerSquadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: String,
  type: String, // 'bat' | 'bowl' | 'allround' | 'wk'
  isCaptain: Boolean,
  isWk: Boolean,
});

const BattingScoreSchema = new mongoose.Schema({
  name: { type: String, required: true },
  isCaptain: Boolean,
  isWk: Boolean,
  status: String, // e.g. "c Dhoni b Jadeja"
  runs: { type: Number, default: 0 },
  balls: { type: Number, default: 0 },
  sr: { type: String, default: '0.0' },
  fours: { type: Number, default: 0 },
  sixes: { type: Number, default: 0 },
  out: { type: Boolean, default: false },
  isBatting: { type: Boolean, default: false },
  notout: Boolean,
});

const BowlingScoreSchema = new mongoose.Schema({
  name: { type: String, required: true },
  overs: { type: String, default: '0' },
  maidens: { type: Number, default: 0 },
  runs: { type: Number, default: 0 },
  wickets: { type: Number, default: 0 },
  eco: { type: String, default: '0.00' },
  isBowling: { type: Boolean, default: false },
});

const CommentarySchema = new mongoose.Schema({
  over: { type: String, required: true },
  desc: { type: String, required: true },
  type: { type: String, enum: ['dot', 'run', 'four', 'six', 'wicket'], required: true },
});

const MatchSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // Internal CricPulse match ID e.g., 'm1'
  matchId: String, // External API match ID
  status: { type: String, enum: ['live', 'upcoming', 'finished'], required: true },
  series: { type: String, required: true },
  format: { type: String, required: true }, // 'T20' | 'ODI' | 'TEST'
  venue: String,
  startTime: Date,
  team1: {
    name: { type: String, required: true },
    short: { type: String, required: true },
    flag: String,
    score: { type: String, default: '' },
    overs: { type: String, default: '' },
  },
  team2: {
    name: { type: String, required: true },
    short: { type: String, required: true },
    flag: String,
    score: { type: String, default: '' },
    overs: { type: String, default: '' },
  },
  highlight: String,
  highlightColor: String, // 'blue' | 'green' | 'orange' | 'red' | 'yellow'
  aiInsight: { type: Boolean, default: false },
  prediction: {
    t1pct: Number,
    t2pct: Number,
    insight: String,
  },
  summary: String,
  batting: [BattingScoreSchema],
  extras: {
    total: { type: Number, default: 0 },
    nb: { type: Number, default: 0 },
    wd: { type: Number, default: 0 },
    lb: { type: Number, default: 0 },
  },
  total: {
    runs: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    overs: { type: String, default: '0' },
  },
  yetToBat: [String],
  fallOfWickets: [
    {
      score: String,
      player: String,
      over: String,
    },
  ],
  partnership: {
    runs: Number,
    balls: Number,
  },
  phases: [
    {
      label: String,
      overs: String,
      rr: String,
      runs: Number,
    },
  ],
  bowling: [BowlingScoreSchema],
  commentary: [CommentarySchema],
  stats: [
    {
      label: String,
      value: String,
      sub: String,
    },
  ],
  squads: {
    team1: [PlayerSquadSchema],
    team2: [PlayerSquadSchema],
  },
  potm: String,
  potmDetail: String,
}, { timestamps: true });

export const Match = mongoose.model('Match', MatchSchema);
