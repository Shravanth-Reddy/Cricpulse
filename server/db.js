import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { MATCHES } from '../src/data/mockMatches.js';
import { LEAGUES, PLAYERS_DATA, TEAMS_DATA } from '../src/data/mockTeams.js';
import { POINTS_TABLES } from '../src/data/mockTables.js';
import { Match } from './models/Match.js';
import { Team } from './models/Team.js';
import { Standings } from './models/Standings.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

export let isDbConnected = false;

export async function connectDb() {
  if (!MONGO_URI) {
    console.log('⚠️ MONGO_URI not found in env. Running in in-memory Mock/Session mode.');
    return false;
  }

  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    isDbConnected = true;
    console.log('✅ MongoDB connected successfully!');
    
    // Seed database if empty
    await seedDatabaseIfEmpty();
    return true;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('⚠️ Falling back to in-memory Mock/Session mode.');
    return false;
  }
}

async function seedDatabaseIfEmpty() {
  try {
    // 1. Seed matches
    const matchCount = await Match.countDocuments();
    if (matchCount === 0) {
      console.log('🌱 Seeding matches...');
      // Map mock MATCHES to Match schema format
      const matchesToSeed = MATCHES.map(m => {
        // Ensure squads are structure properly if we have them
        return {
          ...m,
          matchId: m.matchId || m.id,
        };
      });
      await Match.insertMany(matchesToSeed);
      console.log(`✅ Seeded ${matchesToSeed.length} matches!`);
    }

    // 2. Seed teams
    const teamCount = await Team.countDocuments();
    if (teamCount === 0) {
      console.log('🌱 Seeding teams...');
      const teamsToSeed = [];
      for (const [leagueId, teams] of Object.entries(TEAMS_DATA)) {
        for (const team of teams) {
          teamsToSeed.push({
            ...team,
            leagueId,
            squad: PLAYERS_DATA[team.id] || [],
          });
        }
      }
      await Team.insertMany(teamsToSeed);
      console.log(`✅ Seeded ${teamsToSeed.length} teams!`);
    }

    // 3. Seed standings
    const standingsCount = await Standings.countDocuments();
    if (standingsCount === 0) {
      console.log('🌱 Seeding standings...');
      const standingsToSeed = [];
      for (const [leagueId, tableData] of Object.entries(POINTS_TABLES)) {
        standingsToSeed.push({
          leagueId,
          data: tableData,
        });
      }
      await Standings.insertMany(standingsToSeed);
      console.log(`✅ Seeded standings for ${standingsToSeed.length} leagues!`);
    }
  } catch (error) {
    console.error('❌ Database seeding error:', error.message);
  }
}
