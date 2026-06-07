import { createContext, useState, useContext, useEffect } from 'react';
import { getPlayerProfile } from '../data/mockPlayers';

const PlayerContext = createContext();

export function PlayerProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [playerData, setPlayerData] = useState(null);

  const openPlayer = (name, fallbackRole = "Batsman") => {
    if (!name) return;
    const profile = getPlayerProfile(normPlayerName(name), fallbackRole);
    setPlayerData(profile);
    setIsOpen(true);
  };

  const closePlayer = () => {
    setIsOpen(false);
  };

  // Close modal on escape keypress
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closePlayer();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <PlayerContext.Provider value={{ openPlayer, closePlayer, isOpen, playerData }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}

// Quick helper to normalize name strings by removing special symbols and (C) / (Wk) suffixes
function normPlayerName(name) {
  return name
    .replace(/\(c\)/gi, '')
    .replace(/\(wk\)/gi, '')
    .replace(/\*/g, '')
    .replace(/→/g, '')
    .replace(/★/g, '')
    .trim();
}
