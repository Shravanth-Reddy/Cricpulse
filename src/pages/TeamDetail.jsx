import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trophy, Calendar, MapPin } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import TeamLogo from '../components/TeamLogo';
import { useTeamDetail } from '../hooks/useTeamDetail';

export default function TeamDetail() {
  const { leagueId, teamId } = useParams();
  const nav = useNavigate();
  const { openPlayer } = usePlayer();
  const { data, source, loading } = useTeamDetail(leagueId, teamId);

  const team = data?.team || null;
  const leagueObj = data?.league || null;
  const squad = data?.squad || [];

  const [roleFilter, setRoleFilter] = useState('All');

  if (loading) {
    return (
      <div className="page active" style={{ textAlign: 'center', padding: '120px 20px', color: 'var(--text-muted)' }}>
        <div className="data-state">Loading squad details...</div>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="page active" style={{ textAlign: 'center', padding: '120px 20px', color: 'var(--text-muted)' }}>
        <h2>Team Squad Unavailable</h2>
        <p style={{ marginTop: '10px' }}>The specified squad details could not be located.</p>
        <button onClick={() => nav('/teams')} className="back-btn" style={{ marginTop: '20px' }}>
          <ArrowLeft size={16} /> View All Teams
        </button>
      </div>
    );
  }

  const filteredSquad = roleFilter === 'All'
    ? squad
    : squad.filter(p => {
        if (roleFilter === 'Batsman') return p.role.toLowerCase().includes('batsman');
        if (roleFilter === 'Bowler') return p.role.toLowerCase().includes('bowler');
        if (roleFilter === 'All-rounder') return p.role.toLowerCase().includes('round');
        if (roleFilter === 'Wicketkeeper') return p.role.toLowerCase().includes('keeper');
        return true;
      });

  const getRoleClass = (role) => {
    const r = role.toLowerCase();
    if (r.includes('batsman')) return 'batsman';
    if (r.includes('bowler')) return 'bowler';
    if (r.includes('round')) return 'allrounder';
    if (r.includes('keeper')) return 'keeper';
    return 'batsman';
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <motion.div
      className="page active"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Team Detail Header Section */}
      <section className="team-detail-header">
        <div className="team-detail-header-inner">
          <button onClick={() => nav('/teams')} className="back-btn">
            <ArrowLeft size={16} /> Back to Teams
          </button>
 
          <div className="team-detail-identity">
            <TeamLogo
              short={team.short}
              flag={team.flag}
              size={88}
              className={`team-detail-logo tc-${team.color}`}
            />
            <div>
              <div className="team-detail-league">
                {leagueObj ? leagueObj.fullName : leagueId.toUpperCase()}
              </div>
              <h1 className="team-detail-name">{team.name}</h1>
              {source === 'mock' && <div className="data-source-pill compact">Sample data mode</div>}
              <div className="team-detail-meta" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} /> Est. {team.founded}
                </span>
                <span>•</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={14} /> {team.home}
                </span>
              </div>
            </div>
          </div>

          {/* Core Team Stats Ribbons */}
          <div className="team-detail-stats" style={{ marginTop: '24px' }}>
            <div className="td-stat-box">
              <div className="td-stat-val">{squad.length || team.playerCount}</div>
              <div className="td-stat-label">Squad Size</div>
            </div>
            <div className="td-stat-box">
              <div className="td-stat-val">
                <Trophy size={18} style={{ display: 'inline', verticalAlign: '-2px', color: team.titles > 0 ? '#fbbf24' : 'inherit' }} /> {team.titles}
              </div>
              <div className="td-stat-label">Championships</div>
            </div>
            <div className="td-stat-box">
              <div className="td-stat-val" style={{ textTransform: 'uppercase', fontSize: '18px' }}>
                {team.short}
              </div>
              <div className="td-stat-label">Franchise Code</div>
            </div>
          </div>
        </div>
      </section>

      {/* Role Filter Tabs Ribbon */}
      <div className="player-type-bar">
        <div className="player-type-bar-inner">
          {['All', 'Batsman', 'Bowler', 'All-rounder', 'Wicketkeeper'].map(role => (
            <button
              key={role}
              className={`player-type-btn ${roleFilter === role ? 'active' : ''}`}
              onClick={() => setRoleFilter(role)}
            >
              {role === 'All' ? 'Full Roster' : role + (role === 'Batsman' || role === 'Bowler' ? 's' : '')}
            </button>
          ))}
        </div>
      </div>

      {/* Roster Layout Content */}
      <main className="players-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={roleFilter}
            className="players-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {filteredSquad.length > 0 ? (
              filteredSquad.map((player, idx) => {
                const roleClass = getRoleClass(player.role);
                return (
                  <div 
                    key={idx} 
                    className="player-card"
                    onClick={() => openPlayer(player.name, player.role)}
                    style={{ cursor: 'pointer' }}
                  >
                    {player.cap && (
                      <span className="player-cap-badge" title={player.cap === 'C' ? 'Captain' : 'Vice Captain'}>
                        {player.cap}
                      </span>
                    )}

                    <div className="player-avatar">
                      {getInitials(player.name)}
                    </div>

                    <div className="player-name">{player.name}</div>

                    <div className={`player-role-badge role-${roleClass}`}>
                      {player.role}
                    </div>

                    <div className="player-style-row">
                      {player.bat && (
                        <span className="player-style-tag">
                          🏏 {player.bat}
                        </span>
                      )}
                      {player.bowl && (
                        <span className="player-style-tag">
                          ⚾ {player.bowl}
                        </span>
                      )}
                    </div>

                    {player.country && (
                      <div className="player-country">
                        {player.country}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="players-empty">
                <div className="players-empty-icon">👥</div>
                <h3 style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>No Players Found</h3>
                <p>No rostered players correspond with the selected specialization filter.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </motion.div>
  );
}
