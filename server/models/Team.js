import mongoose from 'mongoose';

const PlayerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: String,
  bat: String,
  bowl: String,
  country: String,
  cap: String, // 'C' | 'VC' | ''
});

const TeamSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // e.g., 'rcb', 'csk'
  leagueId: { type: String, required: true }, // e.g., 'ipl', 'icc'
  short: { type: String, required: true },
  name: { type: String, required: true },
  flag: String,
  color: String,
  founded: String,
  home: String,
  titles: { type: Number, default: 0 },
  playerCount: { type: Number, default: 0 },
  squad: [PlayerSchema],
}, { timestamps: true });

export const Team = mongoose.model('Team', TeamSchema);
