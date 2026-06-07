import { useEffect, useState } from 'react';
import { cricketApi } from '../services/api';
import { useApiResource } from './useApiResource';
import { useSocket } from '../context/SocketContext';

export function useMatchDetail(id) {
  const resourceState = useApiResource(() => cricketApi.getMatch(id), [id]);
  const [data, setData] = useState(null);
  const { socket } = useSocket();

  // Sync state with fetching resource
  useEffect(() => {
    setData(resourceState.data);
  }, [resourceState.data]);

  // Join the match specific room and listen for real-time WebSocket updates
  useEffect(() => {
    if (!socket || !id) return;

    // Join room for specific match ID
    socket.emit('joinMatch', id);
    console.log(`Joined room match:${id}`);

    const handleMatchUpdate = (updatedMatch) => {
      if (updatedMatch.id === id || updatedMatch.matchId === id) {
        setData(updatedMatch);
      }
    };

    socket.on('matchUpdate', handleMatchUpdate);

    return () => {
      socket.emit('leaveMatch', id);
      socket.off('matchUpdate', handleMatchUpdate);
      console.log(`Left room match:${id}`);
    };
  }, [socket, id]);

  return {
    ...resourceState,
    data,
  };
}
