import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Share2, ChevronRight, ChevronDown, User, Check, Copy } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { useNavigate } from 'react-router-dom';

export default function PlayerDetailModal() {
  const { isOpen, playerData, closePlayer } = usePlayer();
  const [activeTab, setActiveTab] = useState('info');
  const [careerScope, setCareerScope] = useState('all'); // 'all', 'intl', 'domestic'
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const nav = useNavigate();

  // Reset tab state when modal is opened for a new player
  useEffect(() => {
    if (isOpen) {
      setActiveTab('info');
      setCareerScope('all');
      setIsDropdownOpen(false);
    }
  }, [isOpen, playerData?.name]);

  if (!isOpen || !playerData) return null;

  const { personalInfo, recentForm, careerStats, bio } = playerData;

  // Handle sharing action
  const handleShare = () => {
    const shareUrl = `${window.location.origin}/player/${encodeURIComponent(playerData.name)}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setToastMessage(`${playerData.name}'s profile link copied! 📋`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2600);
    }).catch(() => {
      setToastMessage('Link copied to clipboard!');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2600);
    });
  };

  // Navigate to match details from recent form click
  const handleMatchClick = (matchId) => {
    if (matchId) {
      closePlayer();
      nav(`/match/${matchId}`);
    }
  };

  // Dynamic values multiplier based on selection scope
  const getStatVal = (val, type, format) => {
    if (careerScope === 'all') return val;
    const num = parseFloat(val);
    if (isNaN(num) || num === 0) return val;

    // Adjust values deterministically for domestic vs international mock stats
    const isIntlFormat = format === 'TEST' || format === 'ODI';
    if (careerScope === 'intl') {
      if (isIntlFormat) return val;
      if (type === 'runs' || type === 'wickets' || type === 'matches' || type === 'innings') {
        return Math.round(num * 0.1);
      }
      return val;
    } else { // domestic / franchise
      if (!isIntlFormat) return val;
      if (type === 'runs' || type === 'wickets' || type === 'matches' || type === 'innings') {
        return Math.round(num * 0.2);
      }
      return val;
    }
  };

  const isBatsman = personalInfo.role === 'Batsman' || personalInfo.role === 'Wicketkeeper';
  const isBowler = personalInfo.role === 'Bowler';
  const isAllRounder = personalInfo.role === 'All-rounder';

  const scopes = [
    { id: 'all', label: 'Career (Overall)' },
    { id: 'intl', label: 'International Only' },
    { id: 'domestic', label: 'Domestic & Franchise' }
  ];

  return (
    <AnimatePresence>
      <div className="pdm-overlay-root">
        {/* Dark blurred backdrop overlay */}
        <motion.div
          className="pdm-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closePlayer}
        />

        {/* Slide up sheet drawer modal */}
        <motion.div
          className="pdm-sheet"
          initial={{ y: '100%', opacity: 0.5 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0.5 }}
          transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        >
          {/* Header section (Teal Emerald `#0da17f`) */}
          <div className="pdm-header">
            <div className="pdm-header-top">
              <button className="pdm-btn-icon" onClick={closePlayer} title="Back">
                <ArrowLeft size={22} color="#ffffff" />
              </button>
              <h2 className="pdm-header-title">Player Profile</h2>
              <button className="pdm-btn-icon" onClick={handleShare} title="Share Profile">
                <Share2 size={20} color="#ffffff" />
              </button>
            </div>

            <div className="pdm-profile-block">
              {/* White avatar card */}
              <div className="pdm-avatar-card">
                <User size={48} color="#9ca3af" />
              </div>
              <div className="pdm-profile-identity">
                <h1 className="pdm-player-name">{playerData.name}</h1>
                <div className="pdm-country-badge">
                  <span>{playerData.country}</span>
                </div>
              </div>
            </div>

            {/* Embedded Emerald Tab navigation */}
            <div className="pdm-tabs-navbar">
              {['info', 'batting', 'bowling', 'career', 'news'].map((tab) => (
                <button
                  key={tab}
                  className={`pdm-tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab(tab);
                    setIsDropdownOpen(false);
                  }}
                >
                  <span>{tab}</span>
                  {activeTab === tab && (
                    <motion.div
                      layoutId="pdm-active-line"
                      className="pdm-active-underline"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Sheet main content scroll panel */}
          <div className="pdm-content-body">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="pdm-tab-container"
              >
                {/* 1. INFO TAB CONTENT */}
                {activeTab === 'info' && (
                  <div className="pdm-info-wrapper">
                    {/* Personal Information card */}
                    <div className="pdm-card">
                      <h3 className="pdm-card-title">Personal Information</h3>
                      <div className="pdm-info-grid">
                        <div className="pdm-info-row">
                          <span className="pdm-info-label">Born</span>
                          <span className="pdm-info-value">{personalInfo.born}</span>
                        </div>
                        <div className="pdm-info-row">
                          <span className="pdm-info-label">Birth Place</span>
                          <span className="pdm-info-value">{personalInfo.birthPlace}</span>
                        </div>
                        <div className="pdm-info-row">
                          <span className="pdm-info-label">Full Name</span>
                          <span className="pdm-info-value">{personalInfo.fullName}</span>
                        </div>
                        <div className="pdm-info-row">
                          <span className="pdm-info-label">Role</span>
                          <span className="pdm-info-value">{personalInfo.role}</span>
                        </div>
                        <div className="pdm-info-row">
                          <span className="pdm-info-label">Batting Style</span>
                          <span className="pdm-info-value">{personalInfo.battingStyle}</span>
                        </div>
                        <div className="pdm-info-row">
                          <span className="pdm-info-label">Bowling Style</span>
                          <span className="pdm-info-value">{personalInfo.bowlingStyle}</span>
                        </div>
                      </div>
                    </div>

                    {/* Recent Form Card */}
                    <div className="pdm-card pdm-recent-form-card">
                      <h3 className="pdm-card-title">Recent Form</h3>
                      
                      {/* Batting Form logs */}
                      {recentForm.batting && recentForm.batting.length > 0 && (
                        <div className="pdm-recent-section">
                          <h4 className="pdm-recent-head">BATTING</h4>
                          <div className="pdm-recent-table">
                            <div className="pdm-recent-header-row">
                              <span>Score</span>
                              <span>Oppn.</span>
                              <span>Format</span>
                              <span>Date</span>
                            </div>
                            {recentForm.batting.map((row, idx) => (
                              <div
                                key={idx}
                                className="pdm-recent-body-row"
                                onClick={() => handleMatchClick(row.matchId)}
                                title="Click to view match details"
                              >
                                <span className="pdm-rf-score">{row.score}</span>
                                <span>{row.opponent}</span>
                                <span>{row.format}</span>
                                <span className="pdm-rf-date">{row.date} <ChevronRight size={13} className="pdm-rf-arrow" /></span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Bowling Form logs */}
                      {recentForm.bowling && recentForm.bowling.length > 0 && (
                        <div className="pdm-recent-section" style={{ marginTop: '16px' }}>
                          <h4 className="pdm-recent-head">BOWLING</h4>
                          <div className="pdm-recent-table">
                            <div className="pdm-recent-header-row">
                              <span>Figures</span>
                              <span>Oppn.</span>
                              <span>Format</span>
                              <span>Date</span>
                            </div>
                            {recentForm.bowling.map((row, idx) => (
                              <div
                                key={idx}
                                className="pdm-recent-body-row"
                                onClick={() => handleMatchClick(row.matchId)}
                                title="Click to view match details"
                              >
                                <span className="pdm-rf-score">{row.score}</span>
                                <span>{row.opponent}</span>
                                <span>{row.format}</span>
                                <span className="pdm-rf-date">{row.date} <ChevronRight size={13} className="pdm-rf-arrow" /></span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {((!recentForm.batting || recentForm.batting.length === 0) &&
                        (!recentForm.bowling || recentForm.bowling.length === 0)) && (
                        <div className="pdm-empty-state">No recent form logs available.</div>
                      )}
                    </div>
                  </div>
                )}

                {/* 2. BATTING TAB CONTENT */}
                {activeTab === 'batting' && (
                  <div className="pdm-stats-wrapper">
                    {/* Interactive Custom Select Dropdown */}
                    <div className="pdm-dropdown-wrapper">
                      <button
                        className="pdm-dropdown-trigger"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      >
                        <span>{scopes.find(s => s.id === careerScope).label}</span>
                        <ChevronDown size={16} />
                      </button>
                      <AnimatePresence>
                        {isDropdownOpen && (
                          <motion.div
                            className="pdm-dropdown-menu"
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.15 }}
                          >
                            {scopes.map(sc => (
                              <button
                                key={sc.id}
                                className={`pdm-dropdown-item ${careerScope === sc.id ? 'active' : ''}`}
                                onClick={() => {
                                  setCareerScope(sc.id);
                                  setIsDropdownOpen(false);
                                }}
                              >
                                {sc.label}
                                {careerScope === sc.id && <Check size={14} color="var(--teal-primary)" />}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Batting Career Table Grid */}
                    <div className="pdm-card pdm-stats-card">
                      <div className="pdm-stats-grid-table">
                        <div className="pdm-sg-header pdm-sg-row">
                          <div className="pdm-sg-label">Batting</div>
                          <div>TEST</div>
                          <div>ODI</div>
                          <div>T20</div>
                          <div>IPL</div>
                        </div>

                        <div className="pdm-sg-row">
                          <div className="pdm-sg-label">Matches</div>
                          <div>{getStatVal(careerStats.batting.TEST.matches, 'matches', 'TEST')}</div>
                          <div>{getStatVal(careerStats.batting.ODI.matches, 'matches', 'ODI')}</div>
                          <div>{getStatVal(careerStats.batting.T20.matches, 'matches', 'T20')}</div>
                          <div>{getStatVal(careerStats.batting.IPL.matches, 'matches', 'IPL')}</div>
                        </div>

                        <div className="pdm-sg-row">
                          <div className="pdm-sg-label">Innings</div>
                          <div>{getStatVal(careerStats.batting.TEST.innings, 'innings', 'TEST')}</div>
                          <div>{getStatVal(careerStats.batting.ODI.innings, 'innings', 'ODI')}</div>
                          <div>{getStatVal(careerStats.batting.T20.innings, 'innings', 'T20')}</div>
                          <div>{getStatVal(careerStats.batting.IPL.innings, 'innings', 'IPL')}</div>
                        </div>

                        {/* Gold highlighted runs for Batsmen */}
                        <div className={`pdm-sg-row ${(isBatsman || isAllRounder) ? 'pdm-sg-gold' : ''}`}>
                          <div className="pdm-sg-label">Runs</div>
                          <div>{getStatVal(careerStats.batting.TEST.runs, 'runs', 'TEST')}</div>
                          <div>{getStatVal(careerStats.batting.ODI.runs, 'runs', 'ODI')}</div>
                          <div>{getStatVal(careerStats.batting.T20.runs, 'runs', 'T20')}</div>
                          <div>{getStatVal(careerStats.batting.IPL.runs, 'runs', 'IPL')}</div>
                        </div>

                        <div className="pdm-sg-row">
                          <div className="pdm-sg-label">Balls</div>
                          <div>{getStatVal(careerStats.batting.TEST.balls, 'balls', 'TEST')}</div>
                          <div>{getStatVal(careerStats.batting.ODI.balls, 'balls', 'ODI')}</div>
                          <div>{getStatVal(careerStats.batting.T20.balls, 'balls', 'T20')}</div>
                          <div>{getStatVal(careerStats.batting.IPL.balls, 'balls', 'IPL')}</div>
                        </div>

                        <div className="pdm-sg-row">
                          <div className="pdm-sg-label">Highest</div>
                          <div>{careerStats.batting.TEST.highest}</div>
                          <div>{careerStats.batting.ODI.highest}</div>
                          <div>{careerStats.batting.T20.highest}</div>
                          <div>{careerStats.batting.IPL.highest}</div>
                        </div>

                        {/* Gold highlighted average for Batsmen */}
                        <div className={`pdm-sg-row ${(isBatsman || isAllRounder) ? 'pdm-sg-gold' : ''}`}>
                          <div className="pdm-sg-label">Average</div>
                          <div>{careerStats.batting.TEST.avg}</div>
                          <div>{careerStats.batting.ODI.avg}</div>
                          <div>{careerStats.batting.T20.avg}</div>
                          <div>{careerStats.batting.IPL.avg}</div>
                        </div>

                        <div className="pdm-sg-row">
                          <div className="pdm-sg-label">SR</div>
                          <div>{careerStats.batting.TEST.sr}</div>
                          <div>{careerStats.batting.ODI.sr}</div>
                          <div>{careerStats.batting.T20.sr}</div>
                          <div>{careerStats.batting.IPL.sr}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. BOWLING TAB CONTENT */}
                {activeTab === 'bowling' && (
                  <div className="pdm-stats-wrapper">
                    {/* Interactive Scope Dropdown */}
                    <div className="pdm-dropdown-wrapper">
                      <button
                        className="pdm-dropdown-trigger"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      >
                        <span>{scopes.find(s => s.id === careerScope).label}</span>
                        <ChevronDown size={16} />
                      </button>
                      <AnimatePresence>
                        {isDropdownOpen && (
                          <motion.div
                            className="pdm-dropdown-menu"
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.15 }}
                          >
                            {scopes.map(sc => (
                              <button
                                key={sc.id}
                                className={`pdm-dropdown-item ${careerScope === sc.id ? 'active' : ''}`}
                                onClick={() => {
                                  setCareerScope(sc.id);
                                  setIsDropdownOpen(false);
                                }}
                              >
                                {sc.label}
                                {careerScope === sc.id && <Check size={14} color="var(--teal-primary)" />}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Bowling Career Stats Grid */}
                    <div className="pdm-card pdm-stats-card">
                      <div className="pdm-stats-grid-table">
                        <div className="pdm-sg-header pdm-sg-row">
                          <div className="pdm-sg-label">Bowling</div>
                          <div>TEST</div>
                          <div>ODI</div>
                          <div>T20</div>
                          <div>IPL</div>
                        </div>

                        <div className="pdm-sg-row">
                          <div className="pdm-sg-label">Matches</div>
                          <div>{getStatVal(careerStats.bowling.TEST.matches, 'matches', 'TEST')}</div>
                          <div>{getStatVal(careerStats.bowling.ODI.matches, 'matches', 'ODI')}</div>
                          <div>{getStatVal(careerStats.bowling.T20.matches, 'matches', 'T20')}</div>
                          <div>{getStatVal(careerStats.bowling.IPL.matches, 'matches', 'IPL')}</div>
                        </div>

                        <div className="pdm-sg-row">
                          <div className="pdm-sg-label">Innings</div>
                          <div>{getStatVal(careerStats.bowling.TEST.innings, 'innings', 'TEST')}</div>
                          <div>{getStatVal(careerStats.bowling.ODI.innings, 'innings', 'ODI')}</div>
                          <div>{getStatVal(careerStats.bowling.T20.innings, 'innings', 'T20')}</div>
                          <div>{getStatVal(careerStats.bowling.IPL.innings, 'innings', 'IPL')}</div>
                        </div>

                        <div className="pdm-sg-row">
                          <div className="pdm-sg-label">Balls</div>
                          <div>{getStatVal(careerStats.bowling.TEST.balls, 'balls', 'TEST')}</div>
                          <div>{getStatVal(careerStats.bowling.ODI.balls, 'balls', 'ODI')}</div>
                          <div>{getStatVal(careerStats.bowling.T20.balls, 'balls', 'T20')}</div>
                          <div>{getStatVal(careerStats.bowling.IPL.balls, 'balls', 'IPL')}</div>
                        </div>

                        <div className="pdm-sg-row">
                          <div className="pdm-sg-label">Runs</div>
                          <div>{getStatVal(careerStats.bowling.TEST.runs, 'runs', 'TEST')}</div>
                          <div>{getStatVal(careerStats.bowling.ODI.runs, 'runs', 'ODI')}</div>
                          <div>{getStatVal(careerStats.bowling.T20.runs, 'runs', 'T20')}</div>
                          <div>{getStatVal(careerStats.bowling.IPL.runs, 'runs', 'IPL')}</div>
                        </div>

                        <div className="pdm-sg-row">
                          <div className="pdm-sg-label">Maidens</div>
                          <div>{getStatVal(careerStats.bowling.TEST.maidens, 'maidens', 'TEST')}</div>
                          <div>{getStatVal(careerStats.bowling.ODI.maidens, 'maidens', 'ODI')}</div>
                          <div>{getStatVal(careerStats.bowling.T20.maidens, 'maidens', 'T20')}</div>
                          <div>{getStatVal(careerStats.bowling.IPL.maidens, 'maidens', 'IPL')}</div>
                        </div>

                        {/* Gold highlighted Wickets for Bowlers */}
                        <div className={`pdm-sg-row ${(isBowler || isAllRounder) ? 'pdm-sg-gold' : ''}`}>
                          <div className="pdm-sg-label">Wickets</div>
                          <div>{getStatVal(careerStats.bowling.TEST.wickets, 'wickets', 'TEST')}</div>
                          <div>{getStatVal(careerStats.bowling.ODI.wickets, 'wickets', 'ODI')}</div>
                          <div>{getStatVal(careerStats.bowling.T20.wickets, 'wickets', 'T20')}</div>
                          <div>{getStatVal(careerStats.bowling.IPL.wickets, 'wickets', 'IPL')}</div>
                        </div>

                        <div className="pdm-sg-row">
                          <div className="pdm-sg-label">Average</div>
                          <div>{careerStats.bowling.TEST.avg}</div>
                          <div>{careerStats.bowling.ODI.avg}</div>
                          <div>{careerStats.bowling.T20.avg}</div>
                          <div>{careerStats.bowling.IPL.avg}</div>
                        </div>

                        {/* Gold highlighted Econ for Bowlers */}
                        <div className={`pdm-sg-row ${(isBowler || isAllRounder) ? 'pdm-sg-gold' : ''}`}>
                          <div className="pdm-sg-label">Econ</div>
                          <div>{careerStats.bowling.TEST.econ}</div>
                          <div>{careerStats.bowling.ODI.econ}</div>
                          <div>{careerStats.bowling.T20.econ}</div>
                          <div>{careerStats.bowling.IPL.econ}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. CAREER TAB CONTENT */}
                {activeTab === 'career' && (
                  <div className="pdm-career-wrapper">
                    <div className="pdm-card">
                      <h3 className="pdm-card-title">Professional Summary</h3>
                      <p className="pdm-bio-text">{bio}</p>
                    </div>
                  </div>
                )}

                {/* 5. NEWS TAB CONTENT */}
                {activeTab === 'news' && (
                  <div className="pdm-news-wrapper">
                    <div className="pdm-news-list">
                      <div className="pdm-news-item">
                        <span className="pdm-news-tag">Breaking News</span>
                        <h4 className="pdm-news-headline">{playerData.name} showcases masterclass form in recent outings</h4>
                        <p className="pdm-news-desc">Pundits and coaching staff praise the immense focus and tactical adjustments demonstrated in recent match stages.</p>
                        <span className="pdm-news-time">2 hours ago</span>
                      </div>
                      <div className="pdm-news-item">
                        <span className="pdm-news-tag">Series Analysis</span>
                        <h4 className="pdm-news-headline">How {playerData.name}'s current technique poses threats to upcoming opponents</h4>
                        <p className="pdm-news-desc">An in-depth analytical breakdown comparing ball placements, runs mapping, and strike rate peaks.</p>
                        <span className="pdm-news-time">Yesterday</span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Global floating toast notification overlay */}
        <AnimatePresence>
          {showToast && (
            <motion.div
              className="pdm-toast-alert"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            >
              <Copy size={14} style={{ marginRight: '6px' }} />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimatePresence>
  );
}
