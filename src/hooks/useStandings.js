import { cricketApi } from '../services/api';
import { useApiResource } from './useApiResource';

export function useStandings(leagueId) {
  return useApiResource(() => cricketApi.getStandings(leagueId), [leagueId]);
}
