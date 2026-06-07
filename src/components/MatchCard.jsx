import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TEAM_COLORS } from '../data/mockMatches';
import TeamLogo from './TeamLogo';
import LeagueLogo from './LeagueLogo';

export default function MatchCard({ match }) {
  const nav = useNavigate();
  const { team1, team2 } = match;
  const isLive = match.status === 'live';
  const isUp = match.status === 'upcoming';
  const label = isLive ? 'Live' : isUp ? 'Upcoming' : 'Finished';
  const col = (k) => TEAM_COLORS[k] || 'default';

  const getLeagueFromSeries = (seriesName) => {
    if (!seriesName) return null;
    const s = seriesName.toLowerCase();
    if (s.includes('ipl')) return 'ipl';
    if (s.includes('bbl')) return 'bbl';
    if (s.includes('psl')) return 'psl';
    if (s.includes('cpl')) return 'cpl';
    if (s.includes('icc') || s.includes('international') || s.includes('world cup')) return 'icc';
    return null;
  };

  const leagueId = getLeagueFromSeries(match.series);

  return (
    <motion.div
      className={`match-card ${match.status}`}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={() => nav(`/match/${match.id}`)}
      role="button" tabIndex={0}
    >
      <div className="card-inner">
        <div className="card-header">
          <div className="card-series-info" style={{ display: 'flex', alignItems: 'center', gap: '6px', maxWidth: '70%' }}>
            {leagueId && <LeagueLogo leagueId={leagueId} size={18} />}
            <div className="card-format-tag">{match.format}</div>
            <div className="card-series-name" style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{match.series}</div>
          </div>
          <div className="card-badges">
            {match.aiInsight && <span className="ai-badge">⚡ AI</span>}
            <span className={`status-badge ${match.status}`}>
              {isLive && <span className="badge-dot"/>}{label}
            </span>
          </div>
        </div>
        <div className="card-body">
          <div className="team-col">
            <TeamLogo
              short={team1.short}
              flag={team1.flag}
              size={46}
              className={`team-logo color-${col(team1.short)}`}
            />
            <div className="team-name-short">{team1.short}</div>
            <div className="team-name-full">{team1.name}</div>
            {team1.score !== '—' ? <div className="team-score-val">{team1.score}</div> : <div className="team-score-val tbd">TBD</div>}
          </div>
          <div className="card-vs-divider">
            <div className="vs-line"/><div className="vs-circle">VS</div><div className="vs-line"/>
          </div>
          <div className="team-col right">
            <TeamLogo
              short={team2.short}
              flag={team2.flag}
              size={46}
              className={`team-logo color-${col(team2.short)}`}
            />
            <div className="team-name-short">{team2.short}</div>
            <div className="team-name-full">{team2.name}</div>
            {team2.score !== '—' ? <div className="team-score-val">{team2.score}</div> : <div className="team-score-val tbd">TBD</div>}
          </div>
        </div>
      </div>
      {isLive && match.prediction && (
        <div className="card-prediction">
          <div className="card-pred-meta">
            <span className="card-pred-t1">{team1.short} {match.prediction.t1pct}%</span>
            <span className="card-pred-label">WIN PROB</span>
            <span className="card-pred-t2">{match.prediction.t2pct}% {team2.short}</span>
          </div>
          <div className="card-pred-bar">
            <div className="card-pred-seg1" style={{width:`${match.prediction.t1pct}%`}}/>
            <div className="card-pred-seg2" style={{width:`${match.prediction.t2pct}%`}}/>
          </div>
        </div>
      )}
      <div className="card-divider"/>
      <div className="card-footer">
        <span className="highlight-chip">
          <span className={`chip-dot ${match.highlightColor}`}/>{match.highlight}
        </span>
        <button className="card-cta-btn" tabIndex={-1}>View →</button>
      </div>
    </motion.div>
  );
}
