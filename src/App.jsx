import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MatchDetail from './pages/MatchDetail';
import Teams from './pages/Teams';
import TeamDetail from './pages/TeamDetail';
import Admin from './pages/Admin';
import { PlayerProvider } from './context/PlayerContext';
import { SocketProvider } from './context/SocketContext';
import PlayerDetailModal from './components/PlayerDetailModal';
import AIChatBot from './components/AIChatBot';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <PlayerProvider>
      <SocketProvider>
        <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/match/:id" element={<MatchDetail />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/teams/:leagueId/:teamId" element={<TeamDetail />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
        <PlayerDetailModal />
        {/* Global AI Cricket Assistant — visible on every screen */}
        <AIChatBot />
      </BrowserRouter>
      </SocketProvider>
    </PlayerProvider>
  );
}

