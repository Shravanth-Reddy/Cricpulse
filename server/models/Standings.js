import mongoose from 'mongoose';

const StandingsSchema = new mongoose.Schema({
  leagueId: { type: String, required: true, unique: true }, // e.g. 'ipl', 'bbl', 'icc'
  data: mongoose.Schema.Types.Mixed, // flexible points table structure
}, { timestamps: true });

export const Standings = mongoose.model('Standings', StandingsSchema);
