import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MatchCard from '../components/MatchCard';
import { useMatches } from '../hooks/useMatches';

export default function Home() {
  const [currentTab, setCurrentTab] = useState('live');
  const { data, source, loading } = useMatches();
  const matches = data || [];

  const liveCount = matches.filter(m => m.status === 'live').length;
  const upcomingCount = matches.filter(m => m.status === 'upcoming').length;
  const finishedCount = matches.filter(m => m.status === 'finished').length;

  const filteredMatches = matches.filter(m => m.status === currentTab);

  return (
    <motion.div
      className="page active"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-badge"><span>⚡</span> Live Updates · AI-Powered</p>
          <h1 className="hero-title">Cricket. Live.<br/>Predicted.</h1>
          <p className="hero-sub">Real-time scores, AI-powered insights, and in-depth analysis — all in one place.</p>
          {source === 'mock' && <div className="data-source-pill">Sample data mode</div>}
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-num">{liveCount}</div>
              <div className="hero-stat-label">Live Now</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">{matches.length}</div>
              <div className="hero-stat-label">Matches</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-num">AI</div>
              <div className="hero-stat-label">Insights</div>
            </div>
          </div>
        </div>
        <div className="hero-bg-art">
          <div className="orb orb-1"/>
          <div className="orb orb-2"/>
          <div className="orb orb-3"/>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="tab-bar" role="tablist" aria-label="Match filters">
          <button
            className={`tab-btn ${currentTab === 'live' ? 'active' : ''}`}
            onClick={() => setCurrentTab('live')}
            role="tab"
            aria-selected={currentTab === 'live'}
          >
            <span className="tab-dot live"/>
            Live
            <span className="tab-count">{liveCount}</span>
          </button>
          <button
            className={`tab-btn ${currentTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setCurrentTab('upcoming')}
            role="tab"
            aria-selected={currentTab === 'upcoming'}
          >
            Upcoming
            <span className="tab-count">{upcomingCount}</span>
          </button>
          <button
            className={`tab-btn ${currentTab === 'finished' ? 'active' : ''}`}
            onClick={() => setCurrentTab('finished')}
            role="tab"
            aria-selected={currentTab === 'finished'}
          >
            Finished
            <span className="tab-count">{finishedCount}</span>
          </button>
        </div>

        {/* Match Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            className="match-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {loading ? (
              <div className="data-state" style={{ gridColumn: '1/-1' }}>
                Loading match centre...
              </div>
            ) : filteredMatches.length > 0 ? (
              filteredMatches.map(match => (
                <MatchCard key={match.id} match={match} />
              ))
            ) : (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '72px 20px', color: 'var(--text-muted)' }}>
                <div style={{ fontSize: '52px', marginBottom: '16px', opacity: 0.6 }}>🏏</div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  No {currentTab} matches right now
                </div>
                <div style={{ fontSize: '14px' }}>Check back soon or switch to another tab.</div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </motion.div>
  );
}
