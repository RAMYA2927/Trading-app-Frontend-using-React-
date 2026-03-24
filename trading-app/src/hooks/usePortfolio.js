import { useEffect, useState } from 'react';
import { getPortfolio } from '../api/trading';

export default function usePortfolio(userId, refreshKey) {
  const [state, setState] = useState({
    data: [],
    loading: false,
    error: '',
  });

  useEffect(() => {
    if (!userId) {
      setState({
        data: [],
        loading: false,
        error: '',
      });
      return undefined;
    }

    let isMounted = true;

    async function loadPortfolio() {
      setState((current) => ({ ...current, loading: true, error: '' }));

      try {
        const response = await getPortfolio(userId);

        if (isMounted) {
          setState({
            data: Array.isArray(response) ? response : response?.holdings || [],
            loading: false,
            error: '',
          });
        }
      } catch (error) {
        if (isMounted) {
          setState({
            data: [],
            loading: false,
            error: error.message,
          });
        }
      }
    }

    loadPortfolio();

    return () => {
      isMounted = false;
    };
  }, [refreshKey, userId]);

  return state;
}
