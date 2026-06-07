import dotenv from 'dotenv';

dotenv.config();

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

/**
 * Strips HTML tags for cleaner LLM ingestion
 */
function stripHtml(html) {
  return (html || '').replace(/<[^>]*>/g, '');
}

/**
 * Builds a clean, detailed, textual context summary of all active matches, focusing on the selected match.
 */
function generateCricketContext(matchId, matches) {
  if (!matches || matches.length === 0) {
    return 'No active matches or session fixtures are currently registered in CricPulse.';
  }

  let context = '### ACTIVE CRICPULE FIXTURES DIRECTORY:\n';
  matches.forEach(m => {
    context += `- Match ID: ${m.id} | ${m.team1?.name} (${m.team1?.score || '—'}) vs ${m.team2?.name} (${m.team2?.score || '—'}) | Format: ${m.format} | Status: ${m.status} | Tournament: ${m.series}\n`;
  });
  context += '\n';

  // Find the match we want to spotlight
  let spotMatch = null;
  if (matchId) {
    spotMatch = matches.find(m => m.id === matchId || m.matchId === matchId);
  }
  if (!spotMatch) {
    // Default to the first live match, otherwise the first match in list
    spotMatch = matches.find(m => m.status === 'live') || matches[0];
  }

  if (spotMatch) {
    context += `### SPOTLIGHT MATCH DETAIL CONTEXT:\n`;
    context += `Match Name: ${spotMatch.team1?.name} (${spotMatch.team1?.short}) vs ${spotMatch.team2?.name} (${spotMatch.team2?.short})\n`;
    context += `Tournament Series: ${spotMatch.series} | Match Format: ${spotMatch.format} | Venue Stadium: ${spotMatch.venue}\n`;
    context += `Match Status: ${spotMatch.status.toUpperCase()}\n`;
    context += `Current Scoreline:\n`;
    context += `  * ${spotMatch.team1?.name} (${spotMatch.team1?.short}): ${spotMatch.team1?.score || '—'} in ${spotMatch.team1?.overs || '—'} overs\n`;
    context += `  * ${spotMatch.team2?.name} (${spotMatch.team2?.short}): ${spotMatch.team2?.score || '—'} in ${spotMatch.team2?.overs || '—'} overs\n`;
    
    if (spotMatch.highlight) {
      context += `Current Match Highlight/Note: "${spotMatch.highlight}"\n`;
    }

    if (spotMatch.prediction) {
      context += `AI Win Projections: ${spotMatch.team1?.short} has ${spotMatch.prediction.t1pct}%, ${spotMatch.team2?.short} has ${spotMatch.prediction.t2pct}% win probability. Analyst Insight: "${spotMatch.prediction.insight}"\n`;
    }

    // Active Crease Batsmen
    if (spotMatch.batting && spotMatch.batting.length > 0) {
      context += `Batting Card Figures:\n`;
      spotMatch.batting.forEach(b => {
        const battingMark = b.isBatting ? ' [ACTIVE AT CREASE]' : '';
        const outStatus = b.out ? ` [OUT - ${b.status}]` : ' [NOT OUT]';
        context += `  - ${b.name}: ${b.runs} runs off ${b.balls} balls (${b.fours} fours, ${b.sixes} sixes) | SR: ${b.sr}${battingMark}${outStatus}\n`;
      });
    }

    // Bowler spells
    if (spotMatch.bowling && spotMatch.bowling.length > 0) {
      context += `Bowling Figure Card:\n`;
      spotMatch.bowling.forEach(bowl => {
        context += `  - ${bowl.name}: ${bowl.overs} overs, ${bowl.runs} runs, ${bowl.wickets} wickets | Economy: ${bowl.eco}\n`;
      });
    }

    // Ball-by-ball commentaries
    if (spotMatch.commentary && spotMatch.commentary.length > 0) {
      context += `Recent Commentary Feed (most recent first):\n`;
      spotMatch.commentary.slice(0, 8).forEach(comm => {
        context += `  - [Over ${comm.over}] (${comm.type}) ${stripHtml(comm.desc)}\n`;
      });
    }
  }

  return context;
}

/**
 * Local offline rule-based fallback reply generator (if no key is provided or AI calls fail)
 */
function getLocalFallbackReply(query, matches) {
  const q = query.toLowerCase();
  const match = matches.find(m => m.status === 'live') || matches[0];
  
  if (q.includes('predict') || q.includes('win') || q.includes('winner') || q.includes('chance') || q.includes('probability')) {
    if (match && match.status === 'live') {
      const pred = match.prediction;
      if (pred) {
        return `🤖 [CricAI Local Fallback] Based on active analytics, **${match.team1?.name}** holds a **${pred.t1pct}%** win chance, while **${match.team2?.name}** holds **${pred.t2pct}%**. *Insight: ${pred.insight}*`;
      }
      return `🤖 [CricAI Local Fallback] In the live contest between ${match.team1?.name} and ${match.team2?.name}, the score is ${match.team1?.score} in ${match.team1?.overs} overs. It's a close match!`;
    }
    return `🤖 [CricAI Local Fallback] Win Probability: The team chasing under lights holds a subtle advantage based on historical venue analytics.`;
  }
  
  if (q.includes('score') || q.includes('run') || q.includes('wicket') || q.includes('over')) {
    if (match) {
      return `🤖 [CricAI Local Fallback] Live Score: **${match.team1?.name}** is at **${match.team1?.score}** in **${match.team1?.overs} overs** vs **${match.team2?.name}** (${match.team2?.score || '—'} in ${match.team2?.overs || '—'} overs). *${match.highlight || ''}*`;
    }
    return `🤖 [CricAI Local Fallback] Scores are actively synchronizing. Average first innings totals at this venue are 172 runs.`;
  }

  if (q.includes('pitch') || q.includes('weather') || q.includes('condition')) {
    return `🤖 [CricAI Local Fallback] Pitch Report: The playing surface is dry and firm under lights. Expect consistent bounce for seamers early on, and spin-assistance during middle-overs.`;
  }

  return `🤖 [CricAI Local Fallback] Hello cricket fan! I am **CricAI**. Ask me about live scores, predictions, or bowler stats! *(Note: Please ensure Ollama is installed and running with your chosen model to enable offline cloud-free intelligence!)*`;
}

/**
 * Main dispatcher function to generate AI response
 */
export async function getAiReply(message, matchId, matches) {
  const cleanMessage = (message || '').trim();
  if (!cleanMessage) {
    return 'Please ask me a question! 🏏';
  }

  const aiProvider = process.env.AI_PROVIDER || 'openrouter';
  const cricketContext = generateCricketContext(matchId, matches);

  const systemInstruction = `You are "CricAI", a premium, enthusiastic real-time AI Cricket Assistant embedded inside the CricPulse web application.
You have access to active, live-updating cricket data. 

Use the following real-time CricPulse match context to answer the user's questions accurately and professionally. 
If the user asks about live scores, batsman runs, required run rates, commentaries, standings, or predictions, use the exact facts from the context below. 

CRITICAL RULES:
1. Always base your scores, wickets, overs, and win probabilities strictly on the provided context. Never invent fake scores.
2. Keep your replies concise, structured, and easy to read (use markdown like bold text, list bullets, etc.).
3. If the user asks about a famous cricket player (e.g., Virat Kohli, MS Dhoni), general cricket history, or rules, enthusiastically answer using your internal knowledge!
4. If the user asks about something completely unrelated to cricket or sports, politely guide them back to cricket.
5. Keep your tone exciting, warm, and highly knowledgeable, like a premium sports analyst.

### CricPulse Live Context:
${cricketContext}
`;

  // ==========================================
  // 1. OLLAMA LOCAL AI PROVIDER
  // ==========================================
  if (aiProvider === 'ollama') {
    const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';
    const ollamaModel = process.env.OLLAMA_MODEL || 'qwen2.5:1.5b';

    try {
      console.log(`🤖 Dispatching query to local Ollama (${ollamaUrl}) using model [${ollamaModel}]...`);
      const response = await fetch(`${ollamaUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: ollamaModel,
          messages: [
            { role: 'system', content: systemInstruction },
            { role: 'user', content: cleanMessage }
          ],
          stream: false,
          options: {
            temperature: 0.7
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Ollama server returned status ${response.status}`);
      }

      const payload = await response.json();
      const replyText = payload.message?.content;

      if (!replyText) {
        throw new Error('Empty message content returned from local Ollama payload');
      }

      return replyText;
    } catch (error) {
      console.error('❌ Local Ollama query failed:', error.message);
      console.log('🔄 Gracefully falling back to local CricPulse rule matcher...');
      return getLocalFallbackReply(cleanMessage, matches);
    }
  }

  // ==========================================
  // 2. OPENROUTER CLOUD AI PROVIDER
  // ==========================================
  const apiKey = process.env.OPENROUTER_API_KEY || '';
  const model = process.env.OPENROUTER_MODEL || 'openrouter/free';

  // If there's no API key configured, instantly use the local rule fallback
  if (!apiKey || apiKey === 'your_free_key_here') {
    console.log('🤖 OPENROUTER_API_KEY is not set or placeholder. Utilizing local CricPulse rule matcher fallback...');
    return getLocalFallbackReply(cleanMessage, matches);
  }

  try {
    console.log(`📡 Sending chat request to OpenRouter using model [${model}]...`);
    
    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'http://localhost:5173', // Site URL for OpenRouter ranking
        'X-Title': 'CricPulse Live'
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'system', content: systemInstruction },
          { role: 'user', content: cleanMessage }
        ],
        temperature: 0.7,
        max_tokens: 450
      })
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API responded with status ${response.status}`);
    }

    const payload = await response.json();
    console.log('🔍 DEBUG: Full OpenRouter API Payload Response:', JSON.stringify(payload));
    const replyText = payload.choices?.[0]?.message?.content;

    if (!replyText) {
      throw new Error('Empty choice content in OpenRouter response payload');
    }

    return replyText;
  } catch (error) {
    console.error('❌ OpenRouter API Dispatch failed:', error.message);
    console.log('🔄 Gracefully falling back to local CricPulse rule matcher...');
    return getLocalFallbackReply(cleanMessage, matches);
  }
}
