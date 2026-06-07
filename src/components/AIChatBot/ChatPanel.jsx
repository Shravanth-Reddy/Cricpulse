import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Trash2, Minimize2, Bot } from 'lucide-react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import { QUICK_CHIPS } from '../../hooks/useChatBot';

export default function ChatPanel({
  isOpen, onClose,
  messages, isTyping,
  inputText, setInputText,
  onSend, onClear,
}) {
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend(inputText);
    }
  }

  function handleChip(chip) {
    // Strip emoji prefix for clean message
    const text = chip.replace(/^[\p{Emoji}\s]+/u, '').trim();
    onSend(text);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="chatbot-panel"
          initial={{ opacity: 0, y: 32, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 32, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 340, damping: 30 }}
          role="dialog"
          aria-label="CricAI Chat Assistant"
          id="cricai-chat-panel"
        >
          {/* ── Header ── */}
          <div className="chatbot-header">
            <div className="chatbot-header-left">
              <div className="chatbot-header-avatar">
                <Bot size={18} />
                <span className="chatbot-header-pulse" />
              </div>
              <div>
                <div className="chatbot-header-name">CricAI</div>
                <div className="chatbot-header-status">
                  {isTyping ? (
                    <><span className="chatbot-status-dot thinking" />Analyzing…</>
                  ) : (
                    <><span className="chatbot-status-dot online" />Online · Cricket Analyst</>
                  )}
                </div>
              </div>
            </div>
            <div className="chatbot-header-actions">
              <button
                className="chatbot-icon-btn"
                onClick={onClear}
                title="Clear chat"
                aria-label="Clear chat history"
              >
                <Trash2 size={14} />
              </button>
              <button
                className="chatbot-icon-btn"
                onClick={onClose}
                title="Close"
                aria-label="Close chat"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* ── Messages ── */}
          <div className="chatbot-messages" role="log" aria-live="polite">
            {messages.map((msg, i) => (
              <MessageBubble key={msg.id} message={msg} index={i} />
            ))}
            <AnimatePresence>
              {isTyping && <TypingIndicator key="typing" />}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>

          {/* ── Quick Chips ── */}
          {messages.length <= 2 && !isTyping && (
            <motion.div
              className="chatbot-chips"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {QUICK_CHIPS.map(chip => (
                <button
                  key={chip}
                  className="chatbot-chip"
                  onClick={() => handleChip(chip)}
                >
                  {chip}
                </button>
              ))}
            </motion.div>
          )}

          {/* ── Input Bar ── */}
          <div className="chatbot-input-bar">
            <textarea
              ref={inputRef}
              className="chatbot-input"
              rows={1}
              placeholder="Ask about match predictions, scores…"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={handleKey}
              disabled={isTyping}
              id="cricai-input"
              aria-label="Chat input"
            />
            <button
              className={`chatbot-send-btn ${inputText.trim() && !isTyping ? 'active' : ''}`}
              onClick={() => onSend(inputText)}
              disabled={!inputText.trim() || isTyping}
              aria-label="Send message"
              id="cricai-send-btn"
            >
              <Send size={16} />
            </button>
          </div>

          {/* ── Footer hint ── */}
          <div className="chatbot-footer-hint">
            Press <kbd>Enter</kbd> to send · <kbd>Shift+Enter</kbd> for new line
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
