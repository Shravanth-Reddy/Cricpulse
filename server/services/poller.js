import cron from 'node-cron';
import { EntitySportProvider } from './providers/entitySport.js';
import { CricbuzzProvider } from './providers/cricbuzz.js';
import { Match } from '../models/Match.js';
import { isDbConnected } from '../db.js';

let cronJob = null;
let listCronJob = null;
let provider = null;

/**
 * Synchronizes the list of matches from the Cricket Provider into local memory/database.
 */
export async function syncMatchList(sessionMatches) {
  if (!provider) {
    const preferred = process.env.CRICKET_PROVIDER || 'cricbuzz';
    if (preferred === 'entitysport' && process.env.ENTITYSPORT_API_KEY) {
      provider = new EntitySportProvider();
    } else {
      provider = new CricbuzzProvider();
    }
  }

  console.log(`🔄 Fetching matches list from ${provider.name}...`);
  try {
    const realMatches = await provider.fetchMatches();
    if (!realMatches || realMatches.length === 0) {
      console.warn('⚠️ Matches fetch returned an empty list.');
      return;
    }

    console.log(`✅ Fetched ${realMatches.length} matches from ${provider.name}.`);

    if (isDbConnected) {
      for (const m of realMatches) {
        await Match.findOneAndUpdate(
          { id: m.id },
          { $set: m },
          { upsert: true, new: true }
        );
      }
      console.log('💾 Successfully synchronized and saved real matches to MongoDB.');
    } else {
      // Overwrite local in-memory session list, preserving our local simulator match 'm1'
      const simulatorMatch = sessionMatches.find(m => m.id === 'm1');
      const newList = [];

      if (simulatorMatch) {
        newList.push(simulatorMatch);
      }

      realMatches.forEach(m => {
        if (m.id !== 'm1') {
          newList.push(m);
        }
      });

      // Clear and fill sessionMatches
      sessionMatches.length = 0;
      sessionMatches.push(...newList);
      console.log(`💻 Synchronized local in-memory matches list (Total: ${sessionMatches.length} matches).`);
    }
  } catch (error) {
    console.error(`❌ Failed to synchronize matches list from ${provider.name}:`, error.message);
  }
}

/**
 * Initialize and start the background live score polling cron jobs.
 * @param {Function} broadcastUpdate - Callback function to broadcast match updates to WebSockets.
 * @param {Array} sessionMatches - In-memory reference to Express sessionMatches array.
 */
export function initPoller(broadcastUpdate, sessionMatches) {
  const preferred = process.env.CRICKET_PROVIDER || 'cricbuzz';
  if (preferred === 'entitysport' && process.env.ENTITYSPORT_API_KEY) {
    provider = new EntitySportProvider();
  } else {
    provider = new CricbuzzProvider();
  }

  console.log('🔌 Background score poller initialized (Provider:', provider.name, ')');

  // 1. Perform initial match list sync immediately on startup (asynchronously)
  syncMatchList(sessionMatches).catch(err => {
    console.error('❌ Initial match sync failed:', err.message);
  });

  // 2. Schedule list sync cron job every 5 minutes to fetch updated schedules
  listCronJob = cron.schedule('*/5 * * * *', async () => {
    try {
      console.log('🔄 Secondary Cron: Synchronizing match fixtures list...');
      await syncMatchList(sessionMatches);
    } catch (e) {
      console.error('❌ Error during fixture list cron run:', e.message);
    }
  });

  // 3. Schedule detailed scorecard updates for live matches every 20 seconds
  cronJob = cron.schedule('*/20 * * * * *', async () => {
    try {
      let liveMatches = [];

      // Fetch live matches we need to poll
      if (isDbConnected) {
        liveMatches = await Match.find({ status: 'live' });
      } else {
        liveMatches = sessionMatches.filter(m => m.status === 'live');
      }

      if (liveMatches.length === 0) {
        return;
      }

      console.log(`🔄 Polling scores for ${liveMatches.length} active live matches...`);

      for (const match of liveMatches) {
        // Skip mock simulation match m1 from real API polling to avoid API consumption
        if (match.id === 'm1') {
          continue;
        }

        const matchIdToPoll = match.matchId || match.id;
        console.log(`   [Match ${match.id}]: Fetching scorecard update from provider...`);

        const updatedMatchData = await provider.fetchMatchDetail(matchIdToPoll);
        if (!updatedMatchData) {
          continue;
        }

        // Apply updates back to local memory session array
        const idx = sessionMatches.findIndex(m => m.id === match.id);
        if (idx !== -1) {
          sessionMatches[idx] = {
            ...sessionMatches[idx],
            ...updatedMatchData,
            id: match.id, // preserve our local identifier
          };
        }

        // Persist to MongoDB if connected
        if (isDbConnected) {
          const savedMatch = await Match.findOneAndUpdate(
            { id: match.id },
            { $set: updatedMatchData },
            { new: true }
          );
          if (savedMatch) {
            console.log(`   [Match ${match.id}]: Successfully saved score updates to database`);
            broadcastUpdate(match.id, savedMatch.toObject());
          }
        } else {
          console.log(`   [Match ${match.id}]: Successfully updated local memory score`);
          broadcastUpdate(match.id, sessionMatches[idx]);
        }
      }
    } catch (err) {
      console.error('❌ Error during background live score poll run:', err.message);
    }
  });

  cronJob.start();
  listCronJob.start();
  console.log('✅ Background cron score pollers running (scorecard: 20s, fixture sync: 5m)!');
}

/**
 * Clean shutdown for tests/reloads.
 */
export function stopPoller() {
  if (cronJob) {
    cronJob.stop();
    cronJob = null;
  }
  if (listCronJob) {
    listCronJob.stop();
    listCronJob = null;
  }
  console.log('🛑 Score poller stopped.');
}
