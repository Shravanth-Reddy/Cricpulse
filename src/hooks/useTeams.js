import { cricketApi } from '../services/api';
import { useApiResource } from './useApiResource';

export function useTeams(leagueId) {
  return useApiResource(() => cricketApi.getTeams(leagueId), [leagueId]);
}
