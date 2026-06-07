import { Link, useLocation } from 'react-router-dom';
import { Activity, Users, Home, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const loc = useLocation();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  const isHome = loc.pathname === '/';
  const isTeams = loc.pathname.startsWith('/teams');
  const isAdmin = loc.pathname.startsWith('/admin');
  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-icon">🏏</span>
          <span className="brand-name">CricPulse</span>
        </Link>
        <nav className="nav-links">
          <Link to="/" className={`nav-link${isHome ? ' active' : ''}`}><Home size={14}/> Home</Link>
          <Link to="/teams" className={`nav-link${isTeams ? ' active' : ''}`}><Users size={14}/> Teams</Link>
          <Link to="/admin" className={`nav-link${isAdmin ? ' active' : ''}`}><Shield size={14}/> Admin</Link>
        </nav>
        <div className="nav-right">
          <div className="live-indicator">
            <span className="live-dot"/>
            <span className="live-label">3 Live</span>
          </div>
        </div>
      </div>
    </header>
  );
}
