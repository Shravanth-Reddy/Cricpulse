import { motion } from 'framer-motion';

export default function TypingIndicator() {
  return (
    <motion.div
      className="chatbot-msg-row bot"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2 }}
    >
      <div className="chatbot-avatar">
        <span>🏏</span>
      </div>
      <div className="chatbot-bubble bot chatbot-typing-bubble">
        <span className="chatbot-dot" style={{ animationDelay: '0ms' }} />
        <span className="chatbot-dot" style={{ animationDelay: '160ms' }} />
        <span className="chatbot-dot" style={{ animationDelay: '320ms' }} />
      </div>
    </motion.div>
  );
}
