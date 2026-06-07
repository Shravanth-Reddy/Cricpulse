/**
 * Base CricketProvider class defining the interface and common normalization logic
 * for external cricket API feeds (e.g. EntitySport, CricketData, Cricbuzz).
 */
export class CricketProvider {
  constructor(config = {}) {
    this.config = config;
    this.name = 'BaseProvider';
  }

  /**
   * Fetch all active matches (live, upcoming, finished).
   * @returns {Promise<Array>} List of matches in CricPulse normalized format.
   */
  async fetchMatches() {
    throw new Error('fetchMatches() must be implemented by subclass');
  }

  /**
   * Fetch detailed scorecard, commentary, and lineups for a specific match.
   * @param {string} matchId External match ID.
   * @returns {Promise<Object|null>} Detailed match document in CricPulse normalized format.
   */
  async fetchMatchDetail(matchId) {
    throw new Error('fetchMatchDetail() must be implemented by subclass');
  }

  /**
   * Fetch standings / points table for a specific league.
   * @param {string} leagueId e.g. 'ipl', 'bbl', 'icc'.
   * @returns {Promise<Array>} Standings rows in CricPulse normalized format.
   */
  async fetchStandings(leagueId) {
    throw new Error('fetchStandings() must be implemented by subclass');
  }

  /**
   * Fetch teams for a specific league.
   * @param {string} leagueId e.g. 'ipl', 'bbl', 'icc'.
   * @returns {Promise<Array>} List of teams in CricPulse normalized format.
   */
  async fetchTeams(leagueId) {
    throw new Error('fetchTeams() must be implemented by subclass');
  }
}
