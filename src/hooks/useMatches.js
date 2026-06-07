import { useEffect, useState } from 'react';
import { cricketApi } from '../services/api';
import { useApiResource } from './useApiResource';
import { useSocket } from '../context/SocketContext';

export function useMatches(status) {
  const resourceState = useApiResource(() => cricketApi.getMatches(status), [status]);
  const [data, setData] = useState(null);
  const { socket } = useSocket();

  // Sync local data with fetch state
  useEffect(() => {
    setData(resourceState.data);
  }, [resourceState.data]);

  // Listen to live match list updates over WebSocket
  useEffect(() => {
    if (!socket) return;

    const handleMatchListUpdate = (updatedMatch) => {
      setData((prevData) => {
        if (!prevData || !Array.isArray(prevData)) return prevData;
        
        // Find and update the match in the local list
        const updatedList = prevData.map((match) => {
          if (match.id === updatedMatch.id || match.matchId === updatedMatch.matchId) {
            return { ...match, ...updatedMatch };
          }
          return match;
        });

        // Filter out match if its status changed and no longer matches the hook filter
        if (status) {
          return updatedList.filter(m => m.status === status);
        }

        return updatedList;
      });
    };

    socket.on('matchListUpdate', handleMatchListUpdate);

    return () => {
      socket.off('matchListUpdate', handleMatchListUpdate);
    };
  }, [socket, status]);

  return {
    ...resourceState,
    data,
  };
}
