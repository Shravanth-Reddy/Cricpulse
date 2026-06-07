import { MATCHES } from '../data/mockMatches';
import { LEAGUES, PLAYERS_DATA, TEAMS_DATA } from '../data/mockTeams';
import { POINTS_TABLES } from '../data/mockTables';

const DATA_MODE = import.meta.env.VITE_DATA_MODE || 'mock';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

const ok = (data, source = 'mock') => ({
  data,
  source,
  updatedAt: new Date().toISOString(),
  error: null,
});

const mockApi = {
  async getMatches(status) {
    const matches = status ? MATCHES.filter(match => match.status === status) : MATCHES;
    return ok(matches);
  },
  async getMatch(id) {
    return ok(MATCHES.find(match => match.id === id) || null);
  },
  async getTeams(leagueId) {
    return ok({
      leagues: LEAGUES,
      teamsByLeague: TEAMS_DATA,
      teams: leagueId ? (TEAMS_DATA[leagueId] || []) : TEAMS_DATA,
    });
  },
  async getTeam(leagueId, teamId) {
    const leagueTeams = TEAMS_DATA[leagueId] || [];
    return ok({
      leagues: LEAGUES,
      league: LEAGUES.find(league => league.id === leagueId) || null,
      team: leagueTeams.find(team => team.id === teamId) || null,
      squad: PLAYERS_DATA[teamId] || [],
    });
  },
  async getStandings(leagueId) {
    return ok(leagueId ? { [leagueId]: POINTS_TABLES[leagueId] } : POINTS_TABLES);
  },
};

async function request(path, fallback) {
  if (DATA_MODE === 'mock') {
    return fallback();
  }

  try {
    const response = await fetch(`${API_BASE_URL}${path}`);
    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}`);
    }

    const payload = await response.json();
    return payload?.error ? fallback() : payload;
  } catch {
    return fallback();
  }
}

export const cricketApi = {
  getMatches(status) {
    const query = status ? `?status=${encodeURIComponent(status)}` : '';
    return request(`/matches${query}`, () => mockApi.getMatches(status));
  },
  getMatch(id) {
    return request(`/matches/${encodeURIComponent(id)}`, () => mockApi.getMatch(id));
  },
  getTeams(leagueId) {
    const path = leagueId ? `/teams/${encodeURIComponent(leagueId)}` : '/teams';
    return request(path, () => mockApi.getTeams(leagueId));
  },
  getTeam(leagueId, teamId) {
    return request(
      `/teams/${encodeURIComponent(leagueId)}/${encodeURIComponent(teamId)}`,
      () => mockApi.getTeam(leagueId, teamId),
    );
  },
  getStandings(leagueId) {
    const path = leagueId ? `/standings/${encodeURIComponent(leagueId)}` : '/standings';
    return request(path, () => mockApi.getStandings(leagueId));
  },
};
