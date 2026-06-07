import { useState, useCallback, useRef } from 'react';

// ── Stub Response Engine ────────────────────────────────────────────────────
const CRICKET_STUBS = [
  {
    keywords: ['predict', 'win', 'winner', 'chance', 'probability'],
    responses: [
      "Based on current form and pitch conditions, I'd give Team A a 64% win probability. Key factor: their top-order has been dominant in the last 5 matches.",
      "My model favors the home side tonight. Their spin attack should exploit the dry surface. Predicted win %: 58% vs 42%.",
      "It's a close one! Current momentum tilts slightly toward the chasing team. Watch the powerplay — that'll be decisive.",
    ],
  },
  {
    keywords: ['score', 'run', 'wicket', 'over', 'innings', 'batting', 'bowling'],
    responses: [
      "Current projected total is around 178-185 based on the run rate trajectory. The last 5 overs will be crucial.",
      "The required run rate is climbing. At 9.4 RRR with 8 overs left, the chasing team needs a boundary every other ball.",
      "3 wickets down in the powerplay — that's a big setback. The middle order needs to rebuild before going for the big shots.",
    ],
  },
  {
    keywords: ['player', 'batsman', 'bowler', 'captain', 'squad', 'xi', 'lineup'],
    responses: [
      "Virat's average in these conditions is 67.3 — he's definitely the one to watch. If he gets to 30, expect a big score.",
      "The key bowler matchup: their left-arm spinner vs the right-handed top order. Expect 3–4 wickets from that combination.",
      "Captain's decision to bat first was interesting given the overcast skies. History suggests 62% of teams batting first here win.",
    ],
  },
  {
    keywords: ['pitch', 'weather', 'condition', 'surface', 'dew', 'toss'],
    responses: [
      "Pitch report: Dry surface with visible cracks. Spinners will come into play heavily in the second half.",
      "Dew factor is significant tonight — that's why the captain chose to bowl first. Historically, chasing teams win 70% of dew-affected matches.",
      "Weather looks clear for the full match. No rain interruption expected. The pitch should flatten out in the second innings.",
    ],
  },
  {
    keywords: ['team', 'ipl', 't20', 'odi', 'test', 'series', 'tournament'],
    responses: [
      "IPL 2025 standings are tight at the top! MI and CSK are separated by just 2 points with 4 games to go.",
      "In T20s, the team batting second has a slight edge — 53% win rate globally. But this venue bucks the trend.",
      "This series has been outstanding — 3 of 4 matches decided in the final over. Expect more drama today!",
    ],
  },
  {
    keywords: ['hi', 'hello', 'hey', 'start', 'help'],
    responses: [
      "Hey there! 🏏 I'm CricAI, your cricket intelligence assistant. Ask me about match predictions, player form, pitch conditions, or live scores!",
      "Hello, cricket fan! 🎯 I can help with win probabilities, player analysis, pitch reports, and tactical insights. What do you want to know?",
      "Hi! Ready to dive into some cricket analytics? Ask me anything — predictions, stats, team form, or current match analysis!",
    ],
  },
];

const DEFAULT_RESPONSES = [
  "Great question! Let me analyze the current match data... Based on recent form and head-to-head stats, this is shaping up to be a fascinating contest.",
  "Interesting! The numbers tell an intriguing story here. Both teams are evenly matched on paper, but conditions will be the deciding factor.",
  "I'm crunching the latest data on that. One key insight: momentum has shifted 3 times in this match already — expect more twists!",
  "That's a sharp observation! My models are picking up some interesting patterns in the current innings trajectory.",
];

function getStubResponse(text) {
  const lower = text.toLowerCase();
  for (const entry of CRICKET_STUBS) {
    if (entry.keywords.some(k => lower.includes(k))) {
      const arr = entry.responses;
      return arr[Math.floor(Math.random() * arr.length)];
    }
  }
  return DEFAULT_RESPONSES[Math.floor(Math.random() * DEFAULT_RESPONSES.length)];
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

// ── API Caller (queries CricAI Backend Endpoint for match-aware answers) ─────────────────────
async function fetchBotReply(messages, userText) {
  try {
    const res = await fetch(`${API_BASE_URL}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: userText,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error('API error');
    const payload = await res.json();
    return payload?.data?.reply || getStubResponse(userText);
  } catch (error) {
    console.error('Error contacting CricAI backend:', error.message);
    return getStubResponse(userText);
  }
}

// ── Quick Suggestion Chips ───────────────────────────────────────────────────
export const QUICK_CHIPS = [
  '🎯 Predict winner',
  '📊 Score projection',
  '🏏 Key player insight',
  '🌤️ Pitch & conditions',
  '📈 Win probability',
];

// ── useChatBot Hook ──────────────────────────────────────────────────────────
const WELCOME = {
  id: 'welcome',
  sender: 'bot',
  text: "Hey! 👋 I'm **CricAI** — your intelligent cricket analyst. Ask me about live match predictions, player insights, pitch conditions, or win probabilities!",
  timestamp: new Date(),
};

export function useChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputText, setInputText] = useState('');
  const msgIdRef = useRef(0);

  const nextId = () => `msg-${++msgIdRef.current}`;

  const sendMessage = useCallback(async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    // Add user message
    const userMsg = { id: nextId(), sender: 'user', text: trimmed, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate thinking delay (600-1400ms)
    const delay = 600 + Math.random() * 800;
    await new Promise(r => setTimeout(r, delay));

    // Get bot reply
    const replyText = await fetchBotReply(messages, trimmed);
    const botMsg = { id: nextId(), sender: 'bot', text: replyText, timestamp: new Date() };
    setMessages(prev => [...prev, botMsg]);
    setIsTyping(false);
  }, [isTyping, messages]);

  const clearHistory = useCallback(() => {
    setMessages([WELCOME]);
  }, []);

  const toggleOpen = useCallback(() => setIsOpen(o => !o), []);
  const close = useCallback(() => setIsOpen(false), []);

  return {
    isOpen, toggleOpen, close,
    messages, isTyping,
    inputText, setInputText,
    sendMessage, clearHistory,
  };
}
