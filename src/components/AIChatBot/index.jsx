import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot } from 'lucide-react';
import { useChatBot } from '../../hooks/useChatBot';
import ChatPanel from './ChatPanel';

export default function AIChatBot() {
  const {
    isOpen, toggleOpen, close,
    messages, isTyping,
    inputText, setInputText,
    sendMessage, clearHistory,
  } = useChatBot();

  // Global keyboard shortcut: Ctrl+/ or Cmd+/ to toggle
  useEffect(() => {
    function handleKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        toggleOpen();
      }
      if (e.key === 'Escape' && isOpen) {
        close();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, toggleOpen, close]);

  // Unread indicator: any new bot messages while closed
  const hasUnread = !isOpen && messages.length > 1;

  return (
    <div className="chatbot-root" role="complementary" aria-label="AI Cricket Assistant">
      {/* Chat Panel */}
      <ChatPanel
        isOpen={isOpen}
        onClose={close}
        messages={messages}
        isTyping={isTyping}
        inputText={inputText}
        setInputText={setInputText}
        onSend={sendMessage}
        onClear={clearHistory}
      />

      {/* Floating Trigger Button */}
      <motion.button
        className={`chatbot-fab ${isOpen ? 'open' : ''}`}
        onClick={toggleOpen}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? 'Close CricAI chat' : 'Open CricAI chat'}
        aria-expanded={isOpen}
        aria-controls="cricai-chat-panel"
        id="cricai-fab"
      >
        {/* Glow rings */}
        <span className="chatbot-fab-ring ring-1" />
        <span className="chatbot-fab-ring ring-2" />

        {/* Icon toggle */}
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="chatbot-fab-icon"
            >
              ✕
            </motion.span>
          ) : (
            <motion.span
              key="bot"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="chatbot-fab-icon"
            >
              🏏
            </motion.span>
          )}
        </AnimatePresence>

        {/* Unread dot */}
        <AnimatePresence>
          {hasUnread && (
            <motion.span
              className="chatbot-fab-unread"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            />
          )}
        </AnimatePresence>
      </motion.button>

      {/* Tooltip label on hover (only when closed) */}
      {!isOpen && (
        <div className="chatbot-fab-tooltip">
          Ask CricAI <kbd>Ctrl+/</kbd>
        </div>
      )}
    </div>
  );
}
