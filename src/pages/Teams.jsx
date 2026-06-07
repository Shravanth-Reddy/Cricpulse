import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TeamCard from '../components/TeamCard';
import LeagueLogo from '../components/LeagueLogo';
import { useTeams } from '../hooks/useTeams';

export default function Teams() {
  const [selectedLeague, setSelectedLeague] = useState('ipl');
  const { data, source, loading } = useTeams();

  const leagues = data?.leagues || [];
  const teamsByLeague = data?.teamsByLeague || {};
  const currentTeams = teamsByLeague[selectedLeague] || [];
  const currentLeagueObj = leagues.find(l => l.id === selectedLeague);

  return (
    <motion.div
      className="page active"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Teams Hero */}
      <section className="teams-hero">
        <div className="teams-hero-inner">
          <div className="teams-hero-eyebrow">Franchise & International</div>
          <h1 className="teams-hero-title">Cricket Hub</h1>
          <p className="teams-hero-sub">
            Explore global cricket franchises, international powerhouses, and full squad details.
          </p>
          {source === 'mock' && <div className="data-source-pill">Sample data mode</div>}
        </div>
      </section>

      {/* Main Container */}
      <main className="main-content">
        {/* League Selector */}
        <div className="league-selector-wrap">
          <div className="league-selector" role="tablist" aria-label="Cricket Leagues">
            {leagues.map(league => {
              const teamCount = teamsByLeague[league.id]?.length || 0;
              const isActive = selectedLeague === league.id;
              return (
                <button
                  key={league.id}
                  className={`league-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedLeague(league.id)}
                  role="tab"
                  aria-selected={isActive}
                >
                  <LeagueLogo leagueId={league.id} fallbackIcon={league.icon} size={20} />
                  {league.name}
                  <span className="league-team-count">{teamCount}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Title Header */}
        {currentLeagueObj && (
          <div className="teams-section-label">
            {currentLeagueObj.fullName} ({currentLeagueObj.country})
          </div>
        )}

        {/* Teams Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedLeague}
            className="teams-grid"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            {loading ? (
              <div className="data-state" style={{ gridColumn: '1/-1' }}>
                Loading cricket hub...
              </div>
            ) : currentTeams.length > 0 ? (
              currentTeams.map(team => (
                <TeamCard key={team.id} team={team} leagueId={selectedLeague} />
              ))
            ) : (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
                No teams found for this league.
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </motion.div>
  );
}
