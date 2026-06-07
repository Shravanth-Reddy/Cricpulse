import { motion, AnimatePresence } from 'framer-motion';

function formatTime(date) {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Render bold markdown-ish **text**
function renderText(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function MessageBubble({ message, index }) {
  const isBot = message.sender === 'bot';

  return (
    <motion.div
      className={`chatbot-msg-row ${isBot ? 'bot' : 'user'}`}
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, delay: index * 0.03, ease: [0.34, 1.56, 0.64, 1] }}
    >
      {isBot && (
        <div className="chatbot-avatar">
          <span>🏏</span>
        </div>
      )}
      <div className={`chatbot-bubble ${isBot ? 'bot' : 'user'}`}>
        <p className="chatbot-bubble-text">{renderText(message.text)}</p>
        <span className="chatbot-bubble-time">{formatTime(message.timestamp)}</span>
      </div>
    </motion.div>
  );
}
