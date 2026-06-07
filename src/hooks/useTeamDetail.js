import { cricketApi } from '../services/api';
import { useApiResource } from './useApiResource';

export function useTeamDetail(leagueId, teamId) {
  return useApiResource(() => cricketApi.getTeam(leagueId, teamId), [leagueId, teamId]);
}
