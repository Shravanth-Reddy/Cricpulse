import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Zap, BarChart2, MessageSquare, ListOrdered, Users, Table } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import TeamLogo from '../components/TeamLogo';
import LeagueLogo from '../components/LeagueLogo';
import { useMatchDetail } from '../hooks/useMatchDetail';
import { useStandings } from '../hooks/useStandings';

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

export default function MatchDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { openPlayer } = usePlayer();
  const { data: match, source, loading } = useMatchDetail(id);
  const standingsLeague = getLeagueFromSeries(match?.series) || 'ipl';
  const { data: standingsData = {} } = useStandings(standingsLeague);

  const [activeTab, setActiveTab] = useState('scorecard');
  const [squadTeam, setSquadTeam] = useState('team1');
  const [slideDir, setSlideDir] = useState(1);
  const [expandedBatter, setExpandedBatter] = useState(null);
  const [iccGroup, setIccGroup] = useState(null);

  const switchSquadTeam = (team) => {
    if (team === squadTeam) return;
    setSlideDir(team === 'team2' ? 1 : -1);
    setSquadTeam(team);
  };

  const getInitials = (name) => {
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const abbreviateName = (name) => {
    const parts = name.trim().split(' ');
    if (parts.length === 1) return name;
    const first = parts[0].length <= 2 ? parts[0] : parts[0][0] + '.';
    return first + ' ' + parts.slice(1).join(' ');
  };

  const runsClass = (runs) => {
    if (runs === 0) return 'sc-runs-duck';
    if (runs >= 100) return 'sc-runs-century';
    if (runs >= 50)  return 'sc-runs-fifty';
    if (runs >= 20)  return 'sc-runs-good';
    return '';
  };

  const srClass = (sr) => {
    const v = parseFloat(sr);
    if (v >= 180) return 'sc-sr-blazing';
    if (v >= 130) return 'sc-sr-high';
    if (v < 80)   return 'sc-sr-low';
    return 'sc-sr-mid';
  };

  const wClass = (w) => {
    if (w >= 3) return 'sc-w-fire';
    if (w === 2) return 'sc-w-two';
    if (w === 1) return 'sc-w-one';
    return 'sc-w-none';
  };

  const bestBowling = (bowling) => {
    if (!bowling || bowling.length === 0) return null;
    return bowling.reduce((best, b) =>
      b.wickets > best.wickets || (b.wickets === best.wickets && parseFloat(b.eco) < parseFloat(best.eco))
        ? b : best
    );
  };

  const ROLE_CHIP = {
    bat:      { label: 'BAT',  cls: 'chip-bat'      },
    bowl:     { label: 'BOWL', cls: 'chip-bowl'     },
    allround: { label: 'ALL',  cls: 'chip-allround' },
    wk:       { label: 'WK',   cls: 'chip-wk'       },
  };

  if (loading) {
    return (
      <div className="page active" style={{ textAlign: 'center', padding: '120px 20px', color: 'var(--text-muted)' }}>
        <div className="data-state">Loading match centre...</div>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="page active" style={{ textAlign: 'center', padding: '120px 20px', color: 'var(--text-muted)' }}>
        <h2>Match Not Found</h2>
        <p style={{ marginTop: '10px' }}>The match you are looking for does not exist or has ended.</p>
        <button onClick={() => nav('/')} className="back-btn" style={{ marginTop: '20px' }}>
          <ArrowLeft size={16} /> Back to Home
        </button>
      </div>
    );
  }

  const { team1, team2 } = match;
  const isLive = match.status === 'live';

  return (
    <motion.div
      className="page active"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Detail Header */}
      <section className="detail-header">
        <div className="detail-header-inner">
          <button onClick={() => nav('/')} className="back-btn">
            <ArrowLeft size={16} /> Back
          </button>

          <div className="match-meta-top" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {(() => {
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
              return leagueId ? <LeagueLogo leagueId={leagueId} size={20} /> : null;
            })()}
            <span style={{ color: 'var(--primary-light)' }}>{match.format}</span>
            <span>•</span>
            <span>{match.series}</span>
            {source === 'mock' && <span className="data-source-pill compact">Sample data mode</span>}
          </div>

          <div className="versus-block">
            <div className="team-block">
              <TeamLogo
                short={team1.short}
                flag={team1.flag}
                size={72}
                className="team-flag"
                style={{ fontSize: '52px', borderRadius: '50%', background: 'var(--bg-elevated)', border: '2px solid rgba(255,255,255,0.08)' }}
              />
              <div className="team-name">{team1.short}</div>
              {team1.score && team1.score !== '—' ? (
                <>
                  <div className="team-score">{team1.score}</div>
                  <div className="team-overs">{team1.overs} ov</div>
                </>
              ) : (
                <div className="team-score" style={{ fontSize: '24px', color: 'var(--text-muted)' }}>TBD</div>
              )}
            </div>

            <div className="vs-center">
              <div className="vs-text">VS</div>
              <div className={`status-badge ${match.status}`}>
                {isLive && <span className="badge-dot" />}
                {match.status}
              </div>
            </div>

            <div className="team-block">
              <TeamLogo
                short={team2.short}
                flag={team2.flag}
                size={72}
                className="team-flag"
                style={{ fontSize: '52px', borderRadius: '50%', background: 'var(--bg-elevated)', border: '2px solid rgba(255,255,255,0.08)' }}
              />
              <div className="team-name">{team2.short}</div>
              {team2.score && team2.score !== '—' ? (
                <>
                  <div className="team-score">{team2.score}</div>
                  <div className="team-overs">{team2.overs} ov</div>
                </>
              ) : (
                <div className="team-score" style={{ fontSize: '24px', color: 'var(--text-muted)' }}>TBD</div>
              )}
            </div>
          </div>

          {match.summary && (
            <div className="match-summary-text">
              {match.summary}
            </div>
          )}
        </div>
      </section>

      {/* Detail Tabs Navbar */}
      <div className="detail-tab-bar">
        <div className="detail-tab-bar-inner">
          <button
            className={`detail-tab ${activeTab === 'scorecard' ? 'active' : ''}`}
            onClick={() => setActiveTab('scorecard')}
          >
            <ListOrdered size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} /> Scorecard
          </button>
          <button
            className={`detail-tab ${activeTab === 'table' ? 'active' : ''}`}
            onClick={() => setActiveTab('table')}
          >
            <Table size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} /> Standings
          </button>
          <button
            className={`detail-tab ${activeTab === 'squads' ? 'active' : ''}`}
            onClick={() => setActiveTab('squads')}
          >
            <Users size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} /> Squads
          </button>
          <button
            className={`detail-tab ${activeTab === 'commentary' ? 'active' : ''}`}
            onClick={() => setActiveTab('commentary')}
          >
            <MessageSquare size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} /> Commentary
          </button>
          <button
            className={`detail-tab ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            <BarChart2 size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} /> Stats
          </button>
          {match.prediction && (
            <button
              className={`detail-tab ${activeTab === 'prediction' ? 'active' : ''}`}
              onClick={() => setActiveTab('prediction')}
            >
              <Zap size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} /> AI Prediction
            </button>
          )}
        </div>
      </div>

      {/* Detail Main Area */}
      <main className="detail-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* 0. SQUADS TAB */}
            {activeTab === 'squads' && (
              <div className="squad-wrapper">
                {match.squads ? (
                  <>
                    {/* Sticky Team Switcher */}
                    <div className="squad-team-switcher">
                      <button
                        className={`squad-team-btn ${squadTeam === 'team1' ? 'active' : ''}`}
                        onClick={() => switchSquadTeam('team1')}
                      >
                        <TeamLogo short={team1.short} flag={team1.flag} size={22} className="squad-btn-flag" style={{ borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }} />
                        <span>{team1.name}</span>
                        <span className="squad-count-badge">{match.squads.team1.length}</span>
                      </button>
                      <button
                        className={`squad-team-btn ${squadTeam === 'team2' ? 'active' : ''}`}
                        onClick={() => switchSquadTeam('team2')}
                      >
                        <TeamLogo short={team2.short} flag={team2.flag} size={22} className="squad-btn-flag" style={{ borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }} />
                        <span>{team2.name}</span>
                        <span className="squad-count-badge">{match.squads.team2.length}</span>
                      </button>
                    </div>

                    {/* Animated Player List */}
                    <AnimatePresence mode="wait" custom={slideDir}>
                      <motion.div
                        key={squadTeam}
                        custom={slideDir}
                        initial={{ opacity: 0, x: slideDir * 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: slideDir * -60 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        className="squad-player-list"
                      >
                        {match.squads[squadTeam].map((player, idx) => {
                          const chip = ROLE_CHIP[player.type] || ROLE_CHIP.bat;
                          const initials = getInitials(player.name);
                          const avatarColor = squadTeam === 'team1' ? 'var(--squad-avatar-t1)' : 'var(--squad-avatar-t2)';
                          return (
                            <motion.div
                              key={player.name}
                              className="squad-player-card"
                              initial={{ opacity: 0, y: 16 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.22, delay: idx * 0.04 }}
                              whileHover={{ y: -2, scale: 1.012 }}
                              onClick={() => openPlayer(player.name, player.role)}
                              style={{ cursor: 'pointer' }}
                            >
                              {/* Avatar */}
                              <div className="squad-avatar" style={{ background: avatarColor }}>
                                {initials}
                              </div>

                              {/* Name + Role */}
                              <div className="squad-info">
                                <div className="squad-player-name">
                                  {player.name}
                                  {player.isCaptain && <span className="squad-badge captain">(C)</span>}
                                  {player.isWk && <span className="squad-badge wk">(Wk)</span>}
                                </div>
                                <div className="squad-role-text">{player.role}</div>
                              </div>

                              {/* Role Chip */}
                              <div className={`squad-role-chip ${chip.cls}`}>{chip.label}</div>
                            </motion.div>
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </>
                ) : (
                  <div className="stats-placeholder">
                    <div className="stats-icon">👥</div>
                    <h3>Squad Not Available</h3>
                    <p>Squad details will be announced closer to the match.</p>
                  </div>
                )}
              </div>
            )}

            {/* A. STANDINGS/TABLE TAB */}
            {activeTab === 'table' && (() => {
              const league = getLeagueFromSeries(match.series) || 'ipl';

              let isIcc = league === 'icc';
              let activeGroup = iccGroup;

              // Fallback default group calculation
              if (isIcc && !activeGroup) {
                const grpATeams = ['IND', 'AUS', 'PAK', 'BAN'];
                const inGrpA = grpATeams.includes(match.team1.short) || grpATeams.includes(match.team2.short);
                activeGroup = inGrpA ? 'groupA' : 'groupB';
              }

              const tableData = isIcc
                ? standingsData?.icc?.[activeGroup] || []
                : standingsData?.[league] || [];

              const isPlaying = (code) => code === match.team1.short || code === match.team2.short;

              return (
                <div className="pt-wrapper">
                  {isIcc && (
                    <div className="pt-group-switcher-container">
                      <div className="pt-group-switcher">
                        <button
                          className={`pt-group-btn ${activeGroup === 'groupA' ? 'active' : ''}`}
                          onClick={() => setIccGroup('groupA')}
                        >
                          Group A
                        </button>
                        <button
                          className={`pt-group-btn ${activeGroup === 'groupB' ? 'active' : ''}`}
                          onClick={() => setIccGroup('groupB')}
                        >
                          Group B
                        </button>
                        <div className={`pt-group-slider ${activeGroup === 'groupB' ? 'slide-right' : ''}`} />
                      </div>
                    </div>
                  )}

                  <div className="pt-container">
                    {/* Table Headers */}
                    <div className="pt-header">
                      <div className="pt-cell pt-cell-rank">#</div>
                      <div className="pt-cell pt-cell-team">Team</div>
                      <div className="pt-cell pt-cell-num pt-hide-mobile">M</div>
                      <div className="pt-cell pt-cell-num pt-hide-mobile">W</div>
                      <div className="pt-cell pt-cell-num pt-hide-mobile">L</div>
                      <div className="pt-cell pt-cell-nrr">NRR</div>
                      <div className="pt-cell pt-cell-pts">Pts</div>
                      <div className="pt-cell pt-cell-form">Last 5</div>
                    </div>

                    {/* Table Rows list */}
                    <div className="pt-rows-list">
                      <AnimatePresence mode="popLayout">
                        {tableData.map((row, idx) => {
                          const activeRow = isPlaying(row.teamCode);
                          const isLiveMatch = activeRow && match.status === 'live';
                          
                          let isQualifier = false;
                          let qualColor = 'var(--primary-light)'; 
                          if (league === 'ipl' || league === 'bbl') {
                            isQualifier = row.rank <= 4;
                          } else if (league === 'icc') {
                            isQualifier = row.rank <= 2;
                            qualColor = 'var(--green)'; 
                          }

                          return (
                            <motion.div
                              key={row.teamCode}
                              className={`pt-row ${activeRow ? 'pt-row-playing' : ''}`}
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -15 }}
                              transition={{ duration: 0.22, delay: idx * 0.035 }}
                              onClick={() => nav(`/team/${row.teamCode.toLowerCase()}`)}
                              whileHover={{ scale: 1.008, x: 3 }}
                            >
                              {/* Left qualifier highlight border */}
                              {isQualifier && (
                                <div className="pt-qualifier-bar" style={{ background: qualColor }} />
                              )}

                              {/* Position */}
                              <div className="pt-cell pt-cell-rank">
                                <span className="pt-rank-num">{row.rank}</span>
                              </div>

                              {/* Team info cell */}
                              <div className="pt-cell pt-cell-team">
                                <div
                                  className="pt-flag-halo"
                                  style={{ '--team-color': row.teamColor || '#ffffff' }}
                                >
                                  <TeamLogo
                                    short={row.teamCode}
                                    flag={row.flag}
                                    size={24}
                                    className="pt-team-flag"
                                    style={{ borderRadius: '50%', overflow: 'hidden' }}
                                  />
                                </div>
                                <span className="pt-team-short">{row.teamCode}</span>
                                <span className="pt-team-name pt-hide-mobile">{row.name}</span>
                                {activeRow && (
                                  <span className={`pt-active-badge ${isLiveMatch ? 'live' : ''}`}>
                                    {isLiveMatch ? 'LIVE' : 'PLAYING'}
                                  </span>
                                )}
                              </div>

                              {/* Statistics */}
                              <div className="pt-cell pt-cell-num pt-hide-mobile">{row.matches}</div>
                              <div className="pt-cell pt-cell-num pt-hide-mobile">{row.wins}</div>
                              <div className="pt-cell pt-cell-num pt-hide-mobile">{row.losses}</div>
                              <div className={`pt-cell pt-cell-nrr ${parseFloat(row.nrr) >= 0 ? 'pos' : 'neg'}`}>
                                {row.nrr}
                              </div>
                              <div className="pt-cell pt-cell-pts">{row.pts}</div>

                              {/* Form indicators */}
                              <div className="pt-cell pt-cell-form">
                                <div className="pt-form-list">
                                  {row.form.map((f, fIdx) => (
                                    <motion.div
                                      key={fIdx}
                                      className={`pt-form-circle ${f === 'W' ? 'win' : f === 'L' ? 'loss' : 'nr'}`}
                                      whileHover={{ scale: 1.25 }}
                                      title={f === 'W' ? 'Won' : f === 'L' ? 'Lost' : 'No Result'}
                                    >
                                      {f === 'W' ? '✓' : f === 'L' ? '✕' : '-'}
                                    </motion.div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Footnote Qualifier Legend */}
                  <div className="pt-footnote">
                    <span className="pt-footnote-dot" style={{ background: league === 'icc' ? 'var(--green)' : 'var(--primary-light)' }} />
                    <span>
                      {league === 'icc'
                        ? 'Top 2 teams qualify for the Semi-Finals'
                        : 'Top 4 teams qualify for the Playoffs'}
                    </span>
                  </div>
                </div>
              );
            })()}

            {/* 1. SCORECARD TAB */}
            {activeTab === 'scorecard' && (
              <div>
                {match.batting && match.batting.length > 0 ? (
                  <>
                    {/* POTM Banner */}
                    {match.potm && (
                      <motion.div 
                        className="sc-potm-banner"
                        initial={{ opacity:0, y:-10 }} 
                        animate={{ opacity:1, y:0 }} 
                        transition={{ duration:0.4 }}
                        onClick={() => openPlayer(match.potm, "Batsman")}
                        style={{ cursor: 'pointer' }}
                      >
                        <span className="sc-potm-star">⭐</span>
                        <div>
                          <div className="sc-potm-label">Player of the Match</div>
                          <div className="sc-potm-name">{match.potm}</div>
                          {match.potmDetail && <div className="sc-potm-detail">{match.potmDetail}</div>}
                        </div>
                      </motion.div>
                    )}

                    {/* BATTING SECTION */}
                    <div className="sc-section">
                      <div className="sc-header-row">
                        <span className="sc-header-label">Batting — <span className="sc-header-team">{team1.name}</span></span>
                        <span className="sc-col-heads">
                          <span>R</span><span>B</span><span>4s</span><span>6s</span><span>S/R</span>
                        </span>
                      </div>

                      {match.batting.map((b, idx) => {
                        const isExpanded = expandedBatter === idx;
                        const milestone = b.runs >= 100 ? 'CENTURY 🏆' : b.runs >= 50 ? 'FIFTY 🏅' : null;
                        return (
                          <motion.div key={idx}
                            initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
                            transition={{ duration:0.2, delay: idx * 0.05 }}
                          >
                            <div
                              className={`sc-player-row ${b.out ? '' : 'sc-row-active'}`}
                              onClick={() => b.out && setExpandedBatter(isExpanded ? null : idx)}
                              style={{ cursor: b.out ? 'pointer' : 'default' }}
                            >
                              <div className="sc-name-block">
                                <div 
                                  className="sc-player-name"
                                  onClick={(e) => { e.stopPropagation(); openPlayer(b.name, "Batsman"); }}
                                  style={{ cursor: 'pointer' }}
                                >
                                  {abbreviateName(b.name)}
                                  {b.isCaptain && <span className="sc-name-badge cap">(C)</span>}
                                  {b.isWk     && <span className="sc-name-badge wk">(Wk)</span>}
                                  {b.isBatting && <span className="sc-batting-arrow" title="Currently batting">→</span>}
                                </div>
                                {milestone && !b.out && <span className="sc-milestone-badge">{milestone}</span>}
                                {b.out && (
                                  <div className={`sc-dismissal-pill ${isExpanded ? 'open' : ''}`}>
                                    <span className="sc-dismissal-chevron">{isExpanded ? '↑' : '↓'}</span>
                                    <span className="sc-dismissal-text">{b.status}</span>
                                  </div>
                                )}
                                {!b.out && !b.isBatting && (
                                  <div className="sc-notout-text">not out</div>
                                )}
                              </div>
                              <div className="sc-stats">
                                <span className={`sc-stat-num sc-runs ${runsClass(b.runs)}`}>
                                  {b.runs}
                                  {milestone && b.out && <span className="sc-milestone-inline">{b.runs >= 100 ? '🏆' : '🏅'}</span>}
                                </span>
                                <span className="sc-stat-num">{b.balls}</span>
                                <span className="sc-stat-num">{b.fours}</span>
                                <span className="sc-stat-num">{b.sixes}</span>
                                <span className={`sc-stat-num ${srClass(b.sr)}`}>{b.sr}</span>
                              </div>
                            </div>
                            <div className="sc-divider" />
                          </motion.div>
                        );
                      })}

                      {/* Partnership Strip (live only) */}
                      {match.status === 'live' && match.partnership && (
                        <div className="sc-partnership-strip">
                          <span className="sc-partnership-icon">⚡</span>
                          <span>Partnership: <strong>{match.partnership.runs}</strong> runs off <strong>{match.partnership.balls}</strong> balls</span>
                        </div>
                      )}

                      {/* Extras */}
                      {match.extras && (
                        <div className="sc-extras-row">
                          <span className="sc-extras-label">Extras</span>
                          <span className="sc-extras-total">{match.extras.total}</span>
                          <span className="sc-extras-breakdown">
                            (NB {match.extras.nb}, W {match.extras.wd}{match.extras.lb ? `, LB ${match.extras.lb}` : ''})
                          </span>
                        </div>
                      )}

                      {/* Total */}
                      {match.total && (
                        <div className="sc-total-row">
                          <span className="sc-total-label">Total runs</span>
                          <span className="sc-total-runs">{match.total.runs}</span>
                          <span className="sc-total-detail">({match.total.wickets} wkts, {match.total.overs} ov)</span>
                        </div>
                      )}
                    </div>

                    {/* Yet to bat */}
                    {match.yetToBat && match.yetToBat.length > 0 && (
                      <div className="sc-sub-section">
                        <div className="sc-section-label">Yet to bat</div>
                        <div className="sc-yet-to-bat">
                          {match.yetToBat.map((p, i) => (
                            <span key={i}>
                              <span
                                onClick={() => openPlayer(p, "Batsman")}
                                style={{ cursor: 'pointer', textDecoration: 'underline decoration-dotted', textUnderlineOffset: '3px' }}
                                className="sc-yet-player"
                              >
                                {abbreviateName(p)}
                              </span>
                              {i < match.yetToBat.length - 1 ? ' · ' : ''}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Fall of Wickets */}
                    {match.fallOfWickets && match.fallOfWickets.length > 0 && (
                      <div className="sc-sub-section">
                        <div className="sc-section-label">Fall of wickets</div>
                        <div className="sc-fow">
                          {match.fallOfWickets.map((f, i) => (
                            <span key={i}>
                              <strong>{f.score}</strong> (
                              <span
                                onClick={() => openPlayer(f.player, "Batsman")}
                                style={{ cursor: 'pointer', textDecoration: 'underline decoration-dotted', textUnderlineOffset: '3px' }}
                                className="sc-fow-player"
                              >
                                {f.player}
                              </span>
                              , {f.over} ov)
                              {i < match.fallOfWickets.length - 1 && <span className="sc-fow-dot"> · </span>}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* BOWLING SECTION */}
                    {match.bowling && match.bowling.length > 0 && (() => {
                      const best = bestBowling(match.bowling);
                      return (
                        <div className="sc-section" style={{ marginTop: '24px' }}>
                          <div className="sc-header-row">
                            <span className="sc-header-label">Bowling — <span className="sc-header-team">{team2.name}</span></span>
                            <span className="sc-col-heads">
                              <span>O</span><span>M</span><span>R</span><span>W</span><span>Econ</span>
                            </span>
                          </div>
                          {match.bowling.map((bw, idx) => {
                            const isBest = best && bw.name === best.name;
                            return (
                              <motion.div key={idx}
                                initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
                                transition={{ duration:0.2, delay: idx * 0.05 }}
                              >
                                <div className={`sc-player-row ${isBest ? 'sc-best-bowling' : ''}`}>
                                  <div className="sc-name-block">
                                    <div 
                                      className="sc-player-name"
                                      onClick={(e) => { e.stopPropagation(); openPlayer(bw.name, "Bowler"); }}
                                      style={{ cursor: 'pointer' }}
                                    >
                                      {abbreviateName(bw.name)}
                                      {bw.isCaptain && <span className="sc-name-badge cap">(C)</span>}
                                      {bw.isBowling && <span className="sc-batting-arrow">→</span>}
                                    </div>
                                    {isBest && <span className="sc-best-badge">BEST</span>}
                                  </div>
                                  <div className="sc-stats">
                                    <span className="sc-stat-num">{bw.overs}</span>
                                    <span className="sc-stat-num">{bw.maidens}</span>
                                    <span className="sc-stat-num">{bw.runs}</span>
                                    <span className={`sc-stat-num sc-wkts ${wClass(bw.wickets)}`}>{bw.wickets}</span>
                                    <span className="sc-stat-num">{bw.eco}</span>
                                  </div>
                                </div>
                                <div className="sc-divider" />
                              </motion.div>
                            );
                          })}
                        </div>
                      );
                    })()}

                    {/* Run Rate Phase Bar */}
                    {match.phases && match.phases.length > 0 && (
                      <div className="sc-sub-section">
                        <div className="sc-section-label">Run Rate by Phase</div>
                        <div className="sc-phase-bar">
                          {match.phases.map((ph, i) => {
                            const maxRr = Math.max(...match.phases.filter(p => p.rr !== '—').map(p => parseFloat(p.rr)));
                            const pct = ph.rr === '—' ? 0 : Math.round((parseFloat(ph.rr) / maxRr) * 100);
                            const colors = ['var(--primary-light)', 'var(--cyan)', 'var(--orange)'];
                            return (
                              <div key={i} className="sc-phase-item">
                                <div className="sc-phase-header">
                                  <span className="sc-phase-label">{ph.label}</span>
                                  <span className="sc-phase-overs">{ph.overs} ov</span>
                                </div>
                                <div className="sc-phase-track">
                                  <motion.div className="sc-phase-fill"
                                    style={{ background: colors[i] }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${pct}%` }}
                                    transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: 'easeOut' }}
                                  />
                                </div>
                                <span className="sc-phase-rr">{ph.rr === '—' ? '—' : `${ph.rr} rpo`}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                  </>
                ) : (
                  <div className="stats-placeholder">
                    <div className="stats-icon">📋</div>
                    <h3>Scorecard Unavailable</h3>
                    <p>Detailed scorecard will be updated once the match begins or official data feeds are accessible.</p>
                  </div>
                )}
              </div>
            )}

            {/* 2. COMMENTARY TAB */}
            {activeTab === 'commentary' && (
              <div>
                {match.commentary && match.commentary.length > 0 ? (
                  <div className="commentary-list">
                    {match.commentary.map((c, idx) => (
                      <div key={idx} className="commentary-item">
                        <div className={`ball-pill ${c.type || ''}`}>
                          <div className={`ball-result ${c.type || ''}`}>
                            {c.type === 'wicket' ? 'W' : c.type === 'six' ? '6' : c.type === 'four' ? '4' : c.type === 'dot' ? '•' : c.over}
                          </div>
                          <div className="ball-over-num">{c.over}</div>
                        </div>
                        <div className="comm-body">
                          <div className="comm-over">Over {c.over}</div>
                          <div className="comm-desc" dangerouslySetInnerHTML={{ __html: c.desc }} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="stats-placeholder">
                    <div className="stats-icon">🎙️</div>
                    <h3>No Commentary Available</h3>
                    <p>Live ball-by-ball commentary feeds will resume shortly.</p>
                  </div>
                )}
              </div>
            )}

            {/* 3. STATS TAB */}
            {activeTab === 'stats' && (
              <div>
                {match.stats && match.stats.length > 0 ? (
                  <div className="stats-grid">
                    {match.stats.map((st, idx) => (
                      <div key={idx} className="stat-box">
                        <div className="stat-box-label">{st.label}</div>
                        <div className="stat-box-value">{st.value}</div>
                        <div className="stat-box-sub">{st.sub}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="stats-placeholder">
                    <div className="stats-icon">📊</div>
                    <h3>Match Statistics</h3>
                    <p>Stats dashboard populates alongside match progression.</p>
                  </div>
                )}
              </div>
            )}

            {/* 4. PREDICTION TAB */}
            {activeTab === 'prediction' && match.prediction && (
              <div className="prediction-panel" style={{ margin: '0 auto' }}>
                <div className="prediction-header">
                  <div className="prediction-label">
                    <Zap size={16} color="var(--cyan)" /> AI Match Insights
                  </div>
                  <div className="prediction-powered">Powered by CricPulse AI</div>
                </div>

                <div className="prediction-bar-wrap">
                  <div className="prediction-labels" style={{ marginBottom: '6px' }}>
                    <div className={`pred-team-label ${match.prediction.t1pct >= 50 ? 'leading' : 'trailing'}`}>
                      <span className="pred-short">{team1.short}</span>
                      <span className="pred-pct">{match.prediction.t1pct}% Win Prob.</span>
                    </div>
                    <div className={`pred-team-label right ${match.prediction.t2pct >= 50 ? 'leading' : 'trailing'}`}>
                      <span className="pred-short">{team2.short}</span>
                      <span className="pred-pct">{match.prediction.t2pct}% Win Prob.</span>
                    </div>
                  </div>

                  <div className="prediction-bar">
                    <div className="pred-bar-team1" style={{ width: `${match.prediction.t1pct}%` }} />
                    <div className="pred-bar-team2" style={{ width: `${match.prediction.t2pct}%` }} />
                  </div>
                </div>

                <div className="prediction-insight">
                  <div className="insight-icon">⚡</div>
                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>Tactical Analysis:</strong> {match.prediction.insight}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </motion.div>
  );
}
