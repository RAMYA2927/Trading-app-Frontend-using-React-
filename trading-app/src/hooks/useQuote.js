import { useEffect, useState } from 'react';
import { getQuote } from '../api/stocks';

export default function useQuote(symbol) {
  const [state, setState] = useState({
    data: null,
    loading: false,
    error: '',
  });

  useEffect(() => {
    const normalized = symbol?.trim();

    if (!normalized) {
      setState({
        data: null,
        loading: false,
        error: '',
      });
      return undefined;
    }

    let isMounted = true;
    setState((current) => ({ ...current, loading: true, error: '' }));

    const timeoutId = window.setTimeout(async () => {
      try {
        const response = await getQuote(normalized);

        if (isMounted) {
          setState({
            data: response,
            loading: false,
            error: '',
          });
        }
      } catch (error) {
        if (isMounted) {
          setState({
            data: null,
            loading: false,
            error: error.message,
          });
        }
      }
    }, 220);

    return () => {
      isMounted = false;
      window.clearTimeout(timeoutId);
    };
  }, [symbol]);

  return state;
}
