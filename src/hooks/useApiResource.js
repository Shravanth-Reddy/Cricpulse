import { useEffect, useState } from 'react';

export function useApiResource(loadResource, deps) {
  const [state, setState] = useState({
    data: null,
    source: null,
    error: null,
    loading: true,
  });

  useEffect(() => {
    let active = true;

    loadResource()
      .then(payload => {
        if (!active) return;
        setState({
          data: payload.data,
          source: payload.source,
          error: payload.error,
          loading: false,
        });
      })
      .catch(error => {
        if (!active) return;
        setState({
          data: null,
          source: null,
          error,
          loading: false,
        });
      });

    return () => {
      active = false;
    };
  // The caller owns the dependency list so route params can drive resource reloads.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
