import { useDeferredValue, useMemo, useState } from 'react';
import useQuote from '../hooks/useQuote';
import { formatCurrency, formatDateTime, formatPercent, parseChangeTone } from '../utils/format';
import STOCK_SYMBOLS from '../utils/symbols';

export default function QuoteSearch({ onTrade, onSymbolChange, selectedSymbol }) {
  const [query, setQuery] = useState(selectedSymbol || '');
  const deferredQuery = useDeferredValue(query);
  const { data, loading, error } = useQuote(selectedSymbol || query);

  const suggestions = useMemo(() => {
    if (!deferredQuery.trim()) {
      return STOCK_SYMBOLS.slice(0, 6);
    }

    const value = deferredQuery.trim().toLowerCase();
    return STOCK_SYMBOLS.filter(
      (stock) => stock.symbol.toLowerCase().includes(value) || stock.name.toLowerCase().includes(value),
    ).slice(0, 6);
  }, [deferredQuery]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSymbolChange(query.trim().toUpperCase());
  };

  const tone = parseChangeTone(data?.changePercent || data?.percentChange);

  return (
    <section className="panel-card">
      <div className="panel-card__content">
        <div className="panel-card__header">
          <div className="section-title">
            <div>
              <h2>Quote search</h2>
              <small>Autocomplete-ready symbol lookup with a live quote card.</small>
            </div>
          </div>
        </div>

        <form className="search-shell" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="quote-search">Search symbol</label>
            <input
              id="quote-search"
              value={query}
              onChange={(event) => setQuery(event.target.value.toUpperCase())}
              placeholder="Search AAPL, NVDA, TSLA..."
              autoComplete="off"
            />
          </div>

          <div className="search-suggestions" role="listbox" aria-label="Suggested symbols">
            {suggestions.map((stock) => (
              <button
                key={stock.symbol}
                className="search-option"
                type="button"
                onClick={() => {
                  setQuery(stock.symbol);
                  onSymbolChange(stock.symbol);
                }}
              >
                <strong>{stock.symbol}</strong> <span className="muted-copy">{stock.name}</span>
              </button>
            ))}
          </div>
        </form>

        <div style={{ height: 16 }} />

        {loading ? (
          <div className="skeleton-card" aria-hidden="true" />
        ) : data ? (
          <div className="quote-card">
            <div className="quote-card__header">
              <div>
                <span className="quote-symbol">{data.symbol || selectedSymbol || query}</span>
                <div className="quote-price">{formatCurrency(data.price || data.currentPrice)}</div>
              </div>
              <span className={`change-chip ${tone}`}>{formatPercent(data.changePercent || data.percentChange)}</span>
            </div>
            <div className="quote-meta">
              <span>Last updated {formatDateTime(data.lastUpdated || data.timestamp)}</span>
              <span>Source: GET /api/stocks/quote/{data.symbol || selectedSymbol || query}</span>
            </div>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={() => onTrade('buy', data.symbol || query)}>
                Buy this symbol
              </button>
              <button className="secondary-button" type="button" onClick={() => onTrade('sell', data.symbol || query)}>
                Sell this symbol
              </button>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state__illustration" aria-hidden="true" />
            <h3>Search a symbol to load a live quote</h3>
            <p>The quote card shows price, percent change, and the backend update timestamp.</p>
          </div>
        )}

        {error ? <p className="field-error">{error}</p> : null}
      </div>
    </section>
  );
}
