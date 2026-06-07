// Using native global fetch (available in Node.js v18+)

const BASE_URL = 'http://localhost:4000/api/dev';
const INTERVAL_MS = 3000; // 3 seconds per ball

async function resetSimulation() {
  console.log('🔄 Resetting live match simulation...');
  try {
    const res = await fetch(`${BASE_URL}/reset-simulation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    if (data.success) {
      console.log('✅ Simulation reset successfully!');
    } else {
      console.error('❌ Failed to reset simulation:', data.message);
    }
  } catch (error) {
    console.error('❌ Error connecting to the server:', error.message);
    process.exit(1);
  }
}

async function simulateBall() {
  try {
    const res = await fetch(`${BASE_URL}/simulate-ball`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    if (data.success) {
      console.log(`🏏 Ball: ${data.ball} | Outcome: ${data.outcome} | Score: ${data.score}`);
      if (data.isFinished) {
        console.log('🏆 Match Finished! Simulation complete.');
        return true;
      }
    } else {
      console.log(`⚠️ Simulation stopped: ${data.message}`);
      return true;
    }
  } catch (error) {
    console.error('❌ Error simulating ball:', error.message);
  }
  return false;
}

async function run() {
  await resetSimulation();
  console.log(`🚀 Starting live match simulation. Simulating a ball every ${INTERVAL_MS / 1000}s...\n`);
  
  const timer = setInterval(async () => {
    const finished = await simulateBall();
    if (finished) {
      clearInterval(timer);
    }
  }, INTERVAL_MS);
}

run();
