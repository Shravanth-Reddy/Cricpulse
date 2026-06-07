import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import TeamLogo from './TeamLogo';

export default function TeamCard({ team, leagueId }) {
  const nav = useNavigate();
  return (
    <motion.div
      className={`team-card tc-${team.color}`}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={() => nav(`/teams/${leagueId}/${team.id}`)}
      role="button"
      tabIndex={0}
    >
      <TeamLogo
        short={team.short}
        flag={team.flag}
        size={72}
        className={`tc-logo tc-${team.color}`}
      />
      <div className="tc-short">{team.short}</div>
      <div className="tc-name">{team.name}</div>
      <div className="tc-meta">Est. {team.founded} · {team.home}</div>
      <div className="tc-view-btn">
        View Squad →
      </div>
    </motion.div>
  );
}

