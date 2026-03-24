import { useEffect, useState } from 'react';
import { getTransactions } from '../api/trading';

export default function useTransactions(userId, refreshKey) {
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

    async function loadTransactions() {
      setState((current) => ({ ...current, loading: true, error: '' }));

      try {
        const response = await getTransactions(userId);

        if (isMounted) {
          setState({
            data: Array.isArray(response) ? response : response?.transactions || [],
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

    loadTransactions();

    return () => {
      isMounted = false;
    };
  }, [refreshKey, userId]);

  return state;
}
