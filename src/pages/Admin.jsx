import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lock, Play, Edit2, Trash2, Plus, X, Save, 
  ArrowLeft, RefreshCw, BarChart2, ShieldAlert, 
  MessageSquare, UserPlus, FileText, CheckCircle
} from 'lucide-react';
import { cricketApi } from '../services/api';

const PRESET_COLORS = [
  { value: 'blue', label: 'Blue' },
  { value: 'yellow', label: 'Yellow' },
  { value: 'red', label: 'Red' },
  { value: 'purple', label: 'Purple' },
  { value: 'green', label: 'Green' },
  { value: 'orange', label: 'Orange' },
  { value: 'pink', label: 'Pink' },
  { value: 'cyan', label: 'Cyan' },
  { value: 'default', label: 'Charcoal' }
];

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

export default function Admin() {
  const [passcode, setPasscode] = useState('');
  const [isAuth, setIsAuth] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loadingAuth, setLoadingAuth] = useState(false);
  const [matches, setMatches] = useState([]);
  const [loadingMatches, setLoadingMatches] = useState(false);
  
  // Workspace views: 'list', 'edit', 'create'
  const [view, setView] = useState('list');
  const [selectedMatch, setSelectedMatch] = useState(null);
  
  // Editor State
  const [editForm, setEditForm] = useState({
    status: 'upcoming',
    series: '',
    format: 'T20',
    venue: '',
    highlight: '',
    team1: { name: '', short: '', flag: 'blue', score: '—', overs: '' },
    team2: { name: '', short: '', flag: 'yellow', score: '—', overs: '' },
    total: { runs: 0, wickets: 0, overs: '0' },
    prediction: { t1pct: 50, t2pct: 50, insight: '' },
    batting: [],
    bowling: [],
    commentary: []
  });

  // New Match State
  const [newMatchForm, setNewMatchForm] = useState({
    series: 'IPL 2026',
    format: 'T20',
    venue: 'Wankhede Stadium, Mumbai',
    status: 'upcoming',
    startTime: '',
    team1Name: '',
    team1Short: '',
    team1Flag: 'blue',
    team1Score: '—',
    team1Overs: '',
    team2Name: '',
    team2Short: '',
    team2Flag: 'yellow',
    team2Score: '—',
    team2Overs: '',
    highlight: ''
  });

  // Commentary draft input state
  const [newComm, setNewComm] = useState({
    over: '',
    type: 'run',
    desc: ''
  });

  // Verify Passcode on mount
  useEffect(() => {
    const saved = localStorage.getItem('cricpulse_admin_passcode');
    if (saved) {
      verifyPasscode(saved);
    }
  }, []);

  // Fetch Matches if authenticated
  useEffect(() => {
    if (isAuth) {
      fetchAdminMatches();
    }
  }, [isAuth]);

  const verifyPasscode = async (codeToVerify) => {
    setLoadingAuth(true);
    setErrorMsg('');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: codeToVerify })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsAuth(true);
        localStorage.setItem('cricpulse_admin_passcode', codeToVerify);
      } else {
        setErrorMsg(data.error?.message || 'Invalid admin passcode.');
        localStorage.removeItem('cricpulse_admin_passcode');
      }
    } catch (err) {
      setErrorMsg('Server connection failed. Make sure the backend is running.');
    } finally {
      setLoadingAuth(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setErrorMsg('Please enter the passcode.');
      return;
    }
    verifyPasscode(passcode);
  };

  const handleLogout = () => {
    setIsAuth(false);
    setPasscode('');
    localStorage.removeItem('cricpulse_admin_passcode');
    setView('list');
  };

  const fetchAdminMatches = async () => {
    setLoadingMatches(true);
    try {
      const response = await fetch(`${API_BASE_URL}/matches`);
      const payload = await response.json();
      if (payload && Array.isArray(payload.data)) {
        setMatches(payload.data);
      } else {
        setMatches([]);
      }
    } catch (err) {
      console.error('Error fetching admin matches:', err);
    } finally {
      setLoadingMatches(false);
    }
  };

  // Select a match for editing and load into form
  const handleEditSelect = (match) => {
    setSelectedMatch(match);
    
    // Normalize data structure for form compatibility
    setEditForm({
      status: match.status || 'upcoming',
      series: match.series || '',
      format: match.format || 'T20',
      venue: match.venue || '',
      highlight: match.highlight || '',
      team1: {
        name: match.team1?.name || '',
        short: match.team1?.short || '',
        flag: match.team1?.flag || 'blue',
        score: match.team1?.score || '—',
        overs: match.team1?.overs || '',
      },
      team2: {
        name: match.team2?.name || '',
        short: match.team2?.short || '',
        flag: match.team2?.flag || 'yellow',
        score: match.team2?.score || '—',
        overs: match.team2?.overs || '',
      },
      total: {
        runs: match.total?.runs || 0,
        wickets: match.total?.wickets || 0,
        overs: match.total?.overs || '0'
      },
      prediction: match.prediction ? {
        t1pct: match.prediction.t1pct || 50,
        t2pct: match.prediction.t2pct || 50,
        insight: match.prediction.insight || ''
      } : { t1pct: 50, t2pct: 50, insight: '' },
      batting: Array.isArray(match.batting) ? [...match.batting] : [],
      bowling: Array.isArray(match.bowling) ? [...match.bowling] : [],
      commentary: Array.isArray(match.commentary) ? [...match.commentary] : []
    });
    
    // Clear comment draft
    setNewComm({ over: '', type: 'run', desc: '' });
    setView('edit');
  };

  // Submit Create Match
  const handleCreateMatchSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('cricpulse_admin_passcode');
    
    try {
      const response = await fetch(`${API_BASE_URL}/admin/matches`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-passcode': token
        },
        body: JSON.stringify(newMatchForm)
      });
      
      if (response.ok) {
        alert('Match created successfully! Live score sockets triggered.');
        setView('list');
        fetchAdminMatches();
        // Reset form
        setNewMatchForm({
          series: 'IPL 2026',
          format: 'T20',
          venue: 'Wankhede Stadium, Mumbai',
          status: 'upcoming',
          startTime: '',
          team1Name: '',
          team1Short: '',
          team1Flag: 'blue',
          team1Score: '—',
          team1Overs: '',
          team2Name: '',
          team2Short: '',
          team2Flag: 'yellow',
          team2Score: '—',
          team2Overs: '',
          highlight: ''
        });
      } else {
        const errData = await response.json();
        alert(`Failed to create match: ${errData.error?.message || 'Server error'}`);
      }
    } catch (err) {
      alert(`Connection failed: ${err.message}`);
    }
  };

  // Submit Update Match
  const handleUpdateMatchSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMatch) return;
    
    const token = localStorage.getItem('cricpulse_admin_passcode');
    const updatePayload = { ...editForm };
    
    // Adjust predict block to null if upcoming
    if (editForm.status === 'upcoming') {
      updatePayload.prediction = null;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/admin/matches/${selectedMatch.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-passcode': token
        },
        body: JSON.stringify(updatePayload)
      });
      
      if (response.ok) {
        alert('Match updated successfully! Real-time WebSockets emitted.');
        setView('list');
        fetchAdminMatches();
      } else {
        const errData = await response.json();
        alert(`Update failed: ${errData.error?.message || 'Server error'}`);
      }
    } catch (err) {
      alert(`Connection error: ${err.message}`);
    }
  };

  // Delete Match
  const handleDeleteMatch = async (matchId) => {
    if (!window.confirm('Are you absolutely sure you want to delete this match? This will remove it from the DB and active sessions.')) return;
    
    const token = localStorage.getItem('cricpulse_admin_passcode');
    try {
      const response = await fetch(`${API_BASE_URL}/admin/matches/${matchId}`, {
        method: 'DELETE',
        headers: {
          'x-admin-passcode': token
        }
      });
      
      if (response.ok) {
        alert('Match deleted successfully.');
        fetchAdminMatches();
      } else {
        alert('Failed to delete match.');
      }
    } catch (err) {
      alert(`Connection error: ${err.message}`);
    }
  };

  // Edit form change helper
  const handleFieldChange = (section, field, value) => {
    if (section) {
      setEditForm(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      }));
    } else {
      setEditForm(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  // Batting score card row helpers
  const handleBattingRowChange = (index, field, value) => {
    const updatedBatting = [...editForm.batting];
    updatedBatting[index] = {
      ...updatedBatting[index],
      [field]: field === 'runs' || field === 'balls' || field === 'fours' || field === 'sixes' ? Number(value) : value
    };
    
    // Auto calculate strike rate
    if (field === 'runs' || field === 'balls') {
      const runs = updatedBatting[index].runs || 0;
      const balls = updatedBatting[index].balls || 0;
      updatedBatting[index].sr = balls > 0 ? ((runs / balls) * 100).toFixed(1) : '0.0';
    }

    setEditForm(prev => ({ ...prev, batting: updatedBatting }));
  };

  const addBattingRow = () => {
    setEditForm(prev => ({
      ...prev,
      batting: [
        ...prev.batting,
        { name: '', status: 'not out', runs: 0, balls: 0, fours: 0, sixes: 0, sr: '0.0', isBatting: true, out: false }
      ]
    }));
  };

  const removeBattingRow = (index) => {
    const filtered = editForm.batting.filter((_, i) => i !== index);
    setEditForm(prev => ({ ...prev, batting: filtered }));
  };

  // Bowling score card row helpers
  const handleBowlingRowChange = (index, field, value) => {
    const updatedBowling = [...editForm.bowling];
    updatedBowling[index] = {
      ...updatedBowling[index],
      [field]: field === 'runs' || field === 'wickets' ? Number(value) : value
    };

    // Auto calculate economy
    if (field === 'runs' || field === 'overs') {
      const runs = updatedBowling[index].runs || 0;
      const oversStr = String(updatedBowling[index].overs || '0');
      const oversNum = Math.floor(parseFloat(oversStr));
      const balls = (oversNum * 6) + Math.round((parseFloat(oversStr) - oversNum) * 10);
      
      updatedBowling[index].eco = balls > 0 ? ((runs / balls) * 6).toFixed(2) : '0.00';
    }

    setEditForm(prev => ({ ...prev, bowling: updatedBowling }));
  };

  const addBowlingRow = () => {
    setEditForm(prev => ({
      ...prev,
      bowling: [
        ...prev.bowling,
        { name: '', overs: '0.0', runs: 0, wickets: 0, eco: '0.00' }
      ]
    }));
  };

  const removeBowlingRow = (index) => {
    const filtered = editForm.bowling.filter((_, i) => i !== index);
    setEditForm(prev => ({ ...prev, bowling: filtered }));
  };

  // Commentary helpers
  const handleAddCommentary = () => {
    if (!newComm.desc.trim()) {
      alert('Please fill out the commentary description.');
      return;
    }
    
    const newCommentItem = {
      over: newComm.over || '0.0',
      desc: newComm.desc,
      type: newComm.type
    };

    setEditForm(prev => ({
      ...prev,
      commentary: [newCommentItem, ...prev.commentary]
    }));

    setNewComm({ over: '', type: 'run', desc: '' });
  };

  const handleRemoveCommentary = (index) => {
    const filtered = editForm.commentary.filter((_, i) => i !== index);
    setEditForm(prev => ({ ...prev, commentary: filtered }));
  };

  if (!isAuth) {
    return (
      <motion.div 
        className="page active" 
        style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="login-card-wrapper" style={{ maxWidth: '420px', width: '100%', padding: '0 20px' }}>
          <div className="panel" style={{ border: '1px solid var(--primary-border)', boxShadow: 'var(--shadow-hover)' }}>
            <div className="panel-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', paddingBottom: '24px' }}>
              <div className="brand-icon" style={{ fontSize: '48px', marginBottom: '8px' }}>🔒</div>
              <h2 className="title" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '24px' }}>Admin Match Desk</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px', textAlign: 'center' }}>
                Enter the administration passcode to manage live scorecards, commentary feeds, and custom fixtures.
              </p>
            </div>
            
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Secure Passcode</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter admin passcode"
                    style={{
                      width: '100%',
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--r-sm)',
                      padding: '12px 16px 12px 42px',
                      color: 'var(--text-primary)',
                      fontSize: '15px'
                    }}
                  />
                  <Lock size={16} style={{ position: 'absolute', left: '16px', top: '15px', color: 'var(--text-muted)' }} />
                </div>
              </div>

              {errorMsg && (
                <div style={{ display: 'flex', gap: '8px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', padding: '10px 12px', borderRadius: 'var(--r-xs)', color: 'var(--red)', fontSize: '12px', alignItems: 'center' }}>
                  <ShieldAlert size={16} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button 
                type="submit" 
                disabled={loadingAuth}
                className="btn btn-primary"
                style={{
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                  color: '#fff',
                  padding: '12px 20px',
                  borderRadius: 'var(--r-sm)',
                  fontWeight: 700,
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  width: '100%',
                  marginTop: '8px',
                  cursor: loadingAuth ? 'not-allowed' : 'pointer'
                }}
              >
                {loadingAuth ? <RefreshCw className="spin" size={16} /> : 'Unlock System'}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="page active"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{ paddingBottom: '100px' }}
    >
      {/* Top Banner Dashboard */}
      <section className="hero" style={{ padding: '40px 24px 30px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <p className="hero-badge" style={{ marginBottom: '8px' }}><span>⚡</span> CONTROL PANEL · AUTHORIZED ONLY</p>
            <h1 className="hero-title" style={{ fontSize: '32px', letterSpacing: '-0.8px', marginBottom: '4px' }}>CricPulse Admin</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Modify batting sheets, bowler card figures, add commentary lines, and update win prediction probabilities instantly.</p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              onClick={handleLogout}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-light)',
                padding: '10px 16px',
                borderRadius: 'var(--r-full)',
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--text-secondary)'
              }}
            >
              Log Out
            </button>
            {view === 'list' && (
              <button 
                onClick={() => setView('create')}
                style={{
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                  padding: '10px 18px',
                  borderRadius: 'var(--r-full)',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Plus size={16} /> Create Match
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="main-content" style={{ marginTop: '20px' }}>
        
        {/* LIST VIEW */}
        {view === 'list' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontFamily: 'Outfit', fontSize: '20px', fontWeight: 800 }}>Active Fixtures ({matches.length})</h2>
              <button 
                onClick={fetchAdminMatches}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--primary-light)', fontWeight: 600 }}
              >
                <RefreshCw size={13} className={loadingMatches ? 'spin' : ''} /> Reload Data
              </button>
            </div>

            {loadingMatches ? (
              <div className="data-state">Reloading fixture rosters...</div>
            ) : matches.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '20px' }}>
                {matches.map(m => (
                  <div key={m.id} className="match-card" style={{ cursor: 'default' }}>
                    <div className="card-inner">
                      <div className="card-header">
                        <div>
                          <span className="card-format-tag">{m.format}</span>
                          <div className="card-series-name">{m.series}</div>
                        </div>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <span className={`status-badge ${m.status}`}>
                            {m.status === 'live' && <span className="badge-dot" />}
                            {m.status}
                          </span>
                        </div>
                      </div>

                      <div className="card-body">
                        <div className="team-col">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div className={`team-logo color-${m.team1?.flag || 'default'}`} style={{ width: '32px', height: '32px', fontSize: '14px', marginBottom: 0 }}>
                              {m.team1?.short?.[0] || 'T'}
                            </div>
                            <div>
                              <div className="team-name-short">{m.team1?.short || 'T1'}</div>
                              <div className="team-score-val" style={{ fontSize: '20px' }}>{m.team1?.score || '—'}</div>
                              {m.team1?.overs && <div className="team-overs-val">{m.team1.overs} ov</div>}
                            </div>
                          </div>
                        </div>

                        <div className="card-vs-divider" style={{ padding: '0 12px' }}>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700 }}>VS</span>
                        </div>

                        <div className="team-col right">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end' }}>
                            <div>
                              <div className="team-name-short">{m.team2?.short || 'T2'}</div>
                              <div className="team-score-val" style={{ fontSize: '20px' }}>{m.team2?.score || '—'}</div>
                              {m.team2?.overs && <div className="team-overs-val">{m.team2.overs} ov</div>}
                            </div>
                            <div className={`team-logo color-${m.team2?.flag || 'default'}`} style={{ width: '32px', height: '32px', fontSize: '14px', marginBottom: 0 }}>
                              {m.team2?.short?.[0] || 'T'}
                            </div>
                          </div>
                        </div>
                      </div>

                      {m.highlight && (
                        <div style={{ fontSize: '12px', padding: '6px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--r-xs)', color: 'var(--text-secondary)', marginBottom: '12px', borderLeft: '2px solid var(--primary)' }}>
                          {m.highlight}
                        </div>
                      )}

                      <div style={{ height: '1px', background: 'var(--border)', margin: '12px 0' }} />
                      
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>ID: {m.id}</span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button 
                            onClick={() => handleEditSelect(m)}
                            style={{
                              background: 'rgba(234,88,12,0.1)',
                              border: '1px solid rgba(234,88,12,0.25)',
                              color: 'var(--primary-light)',
                              padding: '6px 12px',
                              borderRadius: 'var(--r-xs)',
                              fontSize: '12px',
                              fontWeight: 600,
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <Edit2 size={12} /> Edit Scorecard
                          </button>
                          <button 
                            onClick={() => handleDeleteMatch(m.id)}
                            style={{
                              background: 'rgba(239,68,68,0.08)',
                              border: '1px solid rgba(239,68,68,0.2)',
                              color: 'var(--red)',
                              padding: '6px 12px',
                              borderRadius: 'var(--r-xs)',
                              fontSize: '12px',
                              fontWeight: 600,
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <Trash2 size={12} /> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="data-state">No matches found. Create one to begin.</div>
            )}
          </div>
        )}

        {/* CREATE VIEW */}
        {view === 'create' && (
          <div className="panel" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <button onClick={() => setView('list')} style={{ color: 'var(--text-muted)' }}><ArrowLeft size={20} /></button>
              <h2 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '22px' }}>Initialize New Cricket Match</h2>
            </div>

            <form onSubmit={handleCreateMatchSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Form Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Series Tournament</label>
                  <input 
                    type="text" 
                    value={newMatchForm.series}
                    onChange={(e) => setNewMatchForm({...newMatchForm, series: e.target.value})}
                    placeholder="e.g. IPL 2026, ICC T20 World Cup"
                    required
                    style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '10px 12px', borderRadius: 'var(--r-sm)', color: '#fff' }}
                  />
                </div>
                
                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Format</label>
                  <select 
                    value={newMatchForm.format}
                    onChange={(e) => setNewMatchForm({...newMatchForm, format: e.target.value})}
                    style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '10px 12px', borderRadius: 'var(--r-sm)', color: '#fff' }}
                  >
                    <option value="T20">T20</option>
                    <option value="ODI">ODI</option>
                    <option value="TEST">TEST</option>
                  </select>
                </div>
                
                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px', gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Venue Pitch / Stadium</label>
                  <input 
                    type="text" 
                    value={newMatchForm.venue}
                    onChange={(e) => setNewMatchForm({...newMatchForm, venue: e.target.value})}
                    placeholder="e.g. Wankhede Stadium, Mumbai"
                    required
                    style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '10px 12px', borderRadius: 'var(--r-sm)', color: '#fff' }}
                  />
                </div>

                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Start Schedule Time</label>
                  <input 
                    type="datetime-local" 
                    value={newMatchForm.startTime}
                    onChange={(e) => setNewMatchForm({...newMatchForm, startTime: e.target.value})}
                    required
                    style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '10px 12px', borderRadius: 'var(--r-sm)', color: '#fff' }}
                  />
                </div>

                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Initial Status</label>
                  <select 
                    value={newMatchForm.status}
                    onChange={(e) => setNewMatchForm({...newMatchForm, status: e.target.value})}
                    style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '10px 12px', borderRadius: 'var(--r-sm)', color: '#fff' }}
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="live">Live (Active Simulation)</option>
                    <option value="finished">Finished</option>
                  </select>
                </div>
              </div>

              {/* Team Settings Split */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', background: 'rgba(255,255,255,0.01)', padding: '16px', borderRadius: 'var(--r-md)', border: '1px solid var(--border)' }}>
                {/* Team 1 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--primary-light)', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>Team 1 (Home)</h3>
                  
                  <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Full Team Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Mumbai Indians" 
                      value={newMatchForm.team1Name}
                      onChange={(e) => setNewMatchForm({...newMatchForm, team1Name: e.target.value})}
                      required
                      style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px 10px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                    />
                  </div>

                  <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Short Code (Max 4 chars)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. MI" 
                      maxLength="4"
                      value={newMatchForm.team1Short}
                      onChange={(e) => setNewMatchForm({...newMatchForm, team1Short: e.target.value.toUpperCase()})}
                      required
                      style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px 10px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                    />
                  </div>

                  <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Flag Theme Color</label>
                    <select 
                      value={newMatchForm.team1Flag}
                      onChange={(e) => setNewMatchForm({...newMatchForm, team1Flag: e.target.value})}
                      style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px 10px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                    >
                      {PRESET_COLORS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                    </select>
                  </div>
                </div>

                {/* Team 2 */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--cyan)', borderBottom: '1px solid var(--border)', paddingBottom: '4px' }}>Team 2 (Away)</h3>
                  
                  <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Full Team Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Chennai Super Kings" 
                      value={newMatchForm.team2Name}
                      onChange={(e) => setNewMatchForm({...newMatchForm, team2Name: e.target.value})}
                      required
                      style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px 10px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                    />
                  </div>

                  <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Short Code (Max 4 chars)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. CSK" 
                      maxLength="4"
                      value={newMatchForm.team2Short}
                      onChange={(e) => setNewMatchForm({...newMatchForm, team2Short: e.target.value.toUpperCase()})}
                      required
                      style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px 10px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                    />
                  </div>

                  <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Flag Theme Color</label>
                    <select 
                      value={newMatchForm.team2Flag}
                      onChange={(e) => setNewMatchForm({...newMatchForm, team2Flag: e.target.value})}
                      style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px 10px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                    >
                      {PRESET_COLORS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Status score helpers */}
              {newMatchForm.status !== 'upcoming' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', padding: '16px', background: 'rgba(255,255,255,0.01)', border: '1px dashed var(--border)', borderRadius: 'var(--r-md)' }}>
                  <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>T1 Score (e.g. 154/3 or —)</label>
                    <input 
                      type="text" 
                      value={newMatchForm.team1Score}
                      onChange={(e) => setNewMatchForm({...newMatchForm, team1Score: e.target.value})}
                      style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px 10px', borderRadius: 'var(--r-xs)', color: '#fff' }}
                    />
                  </div>
                  <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>T2 Score (e.g. 154/3 or —)</label>
                    <input 
                      type="text" 
                      value={newMatchForm.team2Score}
                      onChange={(e) => setNewMatchForm({...newMatchForm, team2Score: e.target.value})}
                      style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px 10px', borderRadius: 'var(--r-xs)', color: '#fff' }}
                    />
                  </div>
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-primary"
                style={{
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                  color: '#fff',
                  padding: '12px 20px',
                  borderRadius: 'var(--r-sm)',
                  fontWeight: 700,
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  marginTop: '10px'
                }}
              >
                <CheckCircle size={16} /> Save & Broadcast Fixture
              </button>
            </form>
          </div>
        )}

        {/* EDIT VIEW */}
        {view === 'edit' && selectedMatch && (
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => setView('list')} style={{ color: 'var(--text-muted)' }}><ArrowLeft size={20} /></button>
                <div>
                  <h2 style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: '22px' }}>Editing Scorecard</h2>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Match Reference ID: <strong style={{ color: 'var(--text-secondary)' }}>{selectedMatch.id}</strong></p>
                </div>
              </div>
              
              <button 
                onClick={handleUpdateMatchSubmit}
                style={{
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                  color: '#fff',
                  padding: '10px 18px',
                  borderRadius: 'var(--r-full)',
                  fontWeight: 700,
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Save size={16} /> Save & Publish Live
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px', alignItems: 'start' }}>
              
              {/* Left Side: Scorecard & Roster Tables */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* 1. Core Match Metadata */}
                <div className="panel">
                  <h3 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '16px', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)', paddingBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FileText size={15} /> Match Configuration
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Fixture Status</label>
                      <select 
                        value={editForm.status}
                        onChange={(e) => handleFieldChange(null, 'status', e.target.value)}
                        style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '10px', borderRadius: 'var(--r-xs)', color: '#fff' }}
                      >
                        <option value="upcoming">Upcoming</option>
                        <option value="live">Live</option>
                        <option value="finished">Finished</option>
                      </select>
                    </div>

                    <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Series Name</label>
                      <input 
                        type="text" 
                        value={editForm.series}
                        onChange={(e) => handleFieldChange(null, 'series', e.target.value)}
                        style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '10px', borderRadius: 'var(--r-xs)', color: '#fff' }}
                      />
                    </div>

                    <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Venue</label>
                      <input 
                        type="text" 
                        value={editForm.venue}
                        onChange={(e) => handleFieldChange(null, 'venue', e.target.value)}
                        style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '10px', borderRadius: 'var(--r-xs)', color: '#fff' }}
                      />
                    </div>

                    <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Highlight Description</label>
                      <input 
                        type="text" 
                        value={editForm.highlight}
                        onChange={(e) => handleFieldChange(null, 'highlight', e.target.value)}
                        placeholder="e.g. MI needs 28 runs off 15 balls."
                        style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '10px', borderRadius: 'var(--r-xs)', color: '#fff' }}
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Active Run Scores */}
                <div className="panel">
                  <h3 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '16px', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)', paddingBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Play size={15} /> Real-Time Scoring
                  </h3>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    
                    {/* Team 1 Score */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '12px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)' }}>
                      <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--primary-light)' }}>{editForm.team1.name} ({editForm.team1.short})</span>
                      <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Score (e.g. 182/4)</label>
                        <input 
                          type="text" 
                          value={editForm.team1.score}
                          onChange={(e) => handleFieldChange('team1', 'score', e.target.value)}
                          style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                        />
                      </div>
                      <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Overs Played (e.g. 18.2)</label>
                        <input 
                          type="text" 
                          value={editForm.team1.overs || ''}
                          onChange={(e) => handleFieldChange('team1', 'overs', e.target.value)}
                          style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                        />
                      </div>
                    </div>

                    {/* Team 2 Score */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '12px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)' }}>
                      <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--cyan)' }}>{editForm.team2.name} ({editForm.team2.short})</span>
                      <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Score (e.g. 182/4)</label>
                        <input 
                          type="text" 
                          value={editForm.team2.score}
                          onChange={(e) => handleFieldChange('team2', 'score', e.target.value)}
                          style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                        />
                      </div>
                      <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Overs Played (e.g. 18.2)</label>
                        <input 
                          type="text" 
                          value={editForm.team2.overs || ''}
                          onChange={(e) => handleFieldChange('team2', 'overs', e.target.value)}
                          style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Summary match figures (Total overlay) */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginTop: '16px', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: 'var(--r-sm)' }}>
                    <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Aggregate Runs</label>
                      <input 
                        type="number" 
                        value={editForm.total.runs}
                        onChange={(e) => handleFieldChange('total', 'runs', Number(e.target.value))}
                        style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px 10px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                      />
                    </div>
                    <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Aggregate Wickets</label>
                      <input 
                        type="number" 
                        value={editForm.total.wickets}
                        onChange={(e) => handleFieldChange('total', 'wickets', Number(e.target.value))}
                        style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px 10px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                      />
                    </div>
                    <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <label style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Aggregate Overs</label>
                      <input 
                        type="text" 
                        value={editForm.total.overs}
                        onChange={(e) => handleFieldChange('total', 'overs', e.target.value)}
                        style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px 10px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '13px' }}
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Batting Scorecard sheet */}
                <div className="panel">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border)', paddingBottom: '6px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <UserPlus size={15} /> Batting Card Sheet
                    </h3>
                    <button 
                      type="button"
                      onClick={addBattingRow}
                      style={{ fontSize: '12px', color: 'var(--primary-light)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      <Plus size={14} /> Add Batsman
                    </button>
                  </div>

                  {editForm.batting.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {editForm.batting.map((b, idx) => (
                        <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr 1fr 1.5fr auto', gap: '8px', alignItems: 'center', padding: '10px', background: b.isBatting ? 'rgba(34,197,94,0.05)' : 'rgba(255,255,255,0.02)', border: b.isBatting ? '1px solid rgba(34,197,94,0.2)' : '1px solid var(--border)', borderRadius: 'var(--r-sm)' }}>
                          <input 
                            type="text" 
                            placeholder="Player name" 
                            value={b.name} 
                            onChange={(e) => handleBattingRowChange(idx, 'name', e.target.value)}
                            style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', width: '100%' }}
                          />
                          <input 
                            type="text" 
                            placeholder="Status (e.g. not out)" 
                            value={b.status} 
                            onChange={(e) => handleBattingRowChange(idx, 'status', e.target.value)}
                            style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', width: '100%' }}
                          />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontSize: '8px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Runs</span>
                            <input 
                              type="number" 
                              value={b.runs} 
                              onChange={(e) => handleBattingRowChange(idx, 'runs', e.target.value)}
                              style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', width: '100%' }}
                            />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontSize: '8px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Balls</span>
                            <input 
                              type="number" 
                              value={b.balls} 
                              onChange={(e) => handleBattingRowChange(idx, 'balls', e.target.value)}
                              style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', width: '100%' }}
                            />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontSize: '8px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>4s</span>
                            <input 
                              type="number" 
                              value={b.fours} 
                              onChange={(e) => handleBattingRowChange(idx, 'fours', e.target.value)}
                              style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', width: '100%' }}
                            />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontSize: '8px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>6s</span>
                            <input 
                              type="number" 
                              value={b.sixes} 
                              onChange={(e) => handleBattingRowChange(idx, 'sixes', e.target.value)}
                              style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', width: '100%' }}
                            />
                          </div>
                          
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', justifyContent: 'center' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: 'var(--text-secondary)' }}>
                              <input 
                                type="checkbox" 
                                checked={b.isBatting} 
                                onChange={(e) => handleBattingRowChange(idx, 'isBatting', e.target.checked)}
                              /> Batting
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: 'var(--text-secondary)' }}>
                              <input 
                                type="checkbox" 
                                checked={b.out} 
                                onChange={(e) => handleBattingRowChange(idx, 'out', e.target.checked)}
                              /> Out
                            </label>
                          </div>

                          <button 
                            type="button" 
                            onClick={() => removeBattingRow(idx)}
                            style={{ color: 'var(--red)', padding: '4px' }}
                          >
                            <X size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center', padding: '16px', color: 'var(--text-muted)', fontSize: '12px' }}>No batsmen entries registered. Add one above.</div>
                  )}
                </div>

                {/* 4. Bowling Scorecard Sheet */}
                <div className="panel">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border)', paddingBottom: '6px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <UserPlus size={15} /> Bowling Card Figures
                    </h3>
                    <button 
                      type="button"
                      onClick={addBowlingRow}
                      style={{ fontSize: '12px', color: 'var(--cyan)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      <Plus size={14} /> Add Bowler
                    </button>
                  </div>

                  {editForm.bowling.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {editForm.bowling.map((bowl, idx) => (
                        <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr 1fr 1fr 1fr auto', gap: '10px', alignItems: 'center', padding: '10px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: 'var(--r-sm)' }}>
                          <input 
                            type="text" 
                            placeholder="Bowler name" 
                            value={bowl.name} 
                            onChange={(e) => handleBowlingRowChange(idx, 'name', e.target.value)}
                            style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', width: '100%' }}
                          />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontSize: '8px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Overs</span>
                            <input 
                              type="text" 
                              placeholder="e.g. 3.4" 
                              value={bowl.overs} 
                              onChange={(e) => handleBowlingRowChange(idx, 'overs', e.target.value)}
                              style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', width: '100%' }}
                            />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontSize: '8px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Runs</span>
                            <input 
                              type="number" 
                              value={bowl.runs} 
                              onChange={(e) => handleBowlingRowChange(idx, 'runs', e.target.value)}
                              style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', width: '100%' }}
                            />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontSize: '8px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Wickets</span>
                            <input 
                              type="number" 
                              value={bowl.wickets} 
                              onChange={(e) => handleBowlingRowChange(idx, 'wickets', e.target.value)}
                              style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', width: '100%' }}
                            />
                          </div>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontSize: '8px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Eco</span>
                            <div style={{ fontSize: '12px', padding: '6px', background: 'rgba(255,255,255,0.01)', textAlign: 'center', color: 'var(--text-secondary)' }}>{bowl.eco || '0.00'}</div>
                          </div>

                          <button 
                            type="button" 
                            onClick={() => removeBowlingRow(idx)}
                            style={{ color: 'var(--red)', padding: '4px' }}
                          >
                            <X size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center', padding: '16px', color: 'var(--text-muted)', fontSize: '12px' }}>No bowler entries registered. Add one above.</div>
                  )}
                </div>
              </div>

              {/* Right Side: Prediction Overrides & Commentary Drafts */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'sticky', top: '90px' }}>
                
                {/* 1. Win Prediction manual overrides (only if status is live) */}
                {editForm.status === 'live' && (
                  <div className="panel" style={{ border: '1px solid var(--primary-border)' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '16px', color: 'var(--primary-light)', borderBottom: '1px solid var(--border)', paddingBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <BarChart2 size={15} /> AI Analytics Prediction
                    </h3>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{editForm.team1.short} Win %</label>
                          <input 
                            type="number" 
                            min="0"
                            max="100"
                            value={editForm.prediction.t1pct}
                            onChange={(e) => {
                              const t1 = Math.min(100, Math.max(0, Number(e.target.value)));
                              setEditForm(prev => ({
                                ...prev,
                                prediction: {
                                  ...prev.prediction,
                                  t1pct: t1,
                                  t2pct: 100 - t1
                                }
                              }));
                            }}
                            style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px', borderRadius: 'var(--r-xs)', color: '#fff', fontWeight: 700 }}
                          />
                        </div>

                        <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{editForm.team2.short} Win %</label>
                          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-light)', padding: '8px', borderRadius: 'var(--r-xs)', color: 'var(--text-secondary)', fontWeight: 700, textAlign: 'center' }}>
                            {editForm.prediction.t2pct}%
                          </div>
                        </div>
                      </div>

                      {/* Prob slider */}
                      <input 
                        type="range"
                        min="0"
                        max="100"
                        value={editForm.prediction.t1pct}
                        onChange={(e) => {
                          const t1 = Number(e.target.value);
                          setEditForm(prev => ({
                            ...prev,
                            prediction: {
                              ...prev.prediction,
                              t1pct: t1,
                              t2pct: 100 - t1
                            }
                          }));
                        }}
                        style={{ width: '100%', accentColor: 'var(--primary)' }}
                      />

                      <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <label style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>AI Predictive Insight Text</label>
                        <textarea 
                          rows="3"
                          value={editForm.prediction.insight}
                          onChange={(e) => {
                            setEditForm(prev => ({
                              ...prev,
                              prediction: {
                                ...prev.prediction,
                                insight: e.target.value
                              }
                            }));
                          }}
                          placeholder="e.g. MI requires 8.5 rpo. Dew could affect spin grip. MI holds 58% edge chasing."
                          style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', resize: 'vertical' }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Commentary Logs */}
                <div className="panel">
                  <h3 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '16px', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)', paddingBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MessageSquare size={15} /> Commentary Feed
                  </h3>

                  {/* Add Commentary Draft block */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-light)', borderRadius: 'var(--r-sm)', marginBottom: '16px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--primary-light)', textTransform: 'uppercase' }}>Log New Ball Delivery</span>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '8px' }}>
                      <input 
                        type="text" 
                        placeholder="Over (e.g. 18.4)" 
                        value={newComm.over}
                        onChange={(e) => setNewComm({...newComm, over: e.target.value})}
                        style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px 8px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px' }}
                      />
                      <select 
                        value={newComm.type}
                        onChange={(e) => setNewComm({...newComm, type: e.target.value})}
                        style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '6px 8px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px' }}
                      >
                        <option value="run">Standard Run</option>
                        <option value="four">Boundary 4</option>
                        <option value="six">Boundary 6</option>
                        <option value="wicket">Wicket fall</option>
                        <option value="dot">Dot ball</option>
                      </select>
                    </div>

                    <textarea 
                      placeholder="Commentary text description... HTML labels <b>SIX!</b> allowed."
                      rows="2"
                      value={newComm.desc}
                      onChange={(e) => setNewComm({...newComm, desc: e.target.value})}
                      style={{ background: 'var(--bg-input)', border: '1px solid var(--border-light)', padding: '8px', borderRadius: 'var(--r-xs)', color: '#fff', fontSize: '12px', resize: 'vertical' }}
                    />

                    <button 
                      type="button"
                      onClick={handleAddCommentary}
                      style={{
                        background: 'rgba(234,88,12,0.15)',
                        border: '1px solid var(--primary-border)',
                        color: 'var(--primary-light)',
                        padding: '6px',
                        borderRadius: 'var(--r-xs)',
                        fontSize: '12px',
                        fontWeight: 700,
                        textAlign: 'center'
                      }}
                    >
                      Append Ball to Feed
                    </button>
                  </div>

                  {/* List Commentary */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '350px', overflowY: 'auto', paddingRight: '4px' }}>
                    {editForm.commentary.length > 0 ? (
                      editForm.commentary.map((comm, cidx) => (
                        <div key={cidx} style={{ display: 'flex', gap: '10px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border)', padding: '8px 10px', borderRadius: 'var(--r-xs)', position: 'relative' }}>
                          <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--primary-light)', background: 'rgba(234,88,12,0.08)', padding: '2px 6px', borderRadius: 'var(--r-full)', height: 'fit-content' }}>
                            {comm.over}
                          </span>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <span 
                              style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', color: comm.type === 'wicket' ? 'var(--red)' : comm.type === 'six' || comm.type === 'four' ? 'var(--green)' : 'var(--text-muted)', display: 'block', marginBottom: '2px' }}
                            >
                              {comm.type}
                            </span>
                            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: comm.desc }} />
                          </div>
                          
                          <button 
                            type="button"
                            onClick={() => handleRemoveCommentary(cidx)}
                            style={{ color: 'var(--red)', opacity: 0.6, cursor: 'pointer', height: 'fit-content' }}
                          >
                            <X size={13} />
                          </button>
                        </div>
                      ))
                    ) : (
                      <div style={{ textAlign: 'center', padding: '12px', color: 'var(--text-muted)', fontSize: '12px' }}>No commentary entries logged yet.</div>
                    )}
                  </div>

                </div>

              </div>

            </div>

          </div>
        )}

      </main>

    </motion.div>
  );
}
