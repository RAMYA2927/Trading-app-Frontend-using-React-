import { useMemo, useState } from 'react';
import { formatCurrency } from '../utils/format';

const SORT_OPTIONS = [
  { key: 'symbol', label: 'Symbol' },
  { key: 'quantity', label: 'Quantity' },
  { key: 'avgPrice', label: 'Avg price' },
  { key: 'marketValue', label: 'Market value' },
];

export default function PortfolioTable({ holdings, loading }) {
  const [sortKey, setSortKey] = useState('marketValue');

  const sortedHoldings = useMemo(() => {
    const items = [...holdings];
    return items.sort((first, second) => {
      const firstValue =
        first[sortKey] ??
        first.averagePrice ??
        first.avgPrice ??
        first.marketValue ??
        first.quantity ??
        first.shares ??
        first.symbol;
      const secondValue =
        second[sortKey] ??
        second.averagePrice ??
        second.avgPrice ??
        second.marketValue ??
        second.quantity ??
        second.shares ??
        second.symbol;

      if (typeof firstValue === 'string') {
        return String(firstValue).localeCompare(String(secondValue));
      }

      return Number(secondValue || 0) - Number(firstValue || 0);
    });
  }, [holdings, sortKey]);

  return (
    <section className="panel-card">
      <div className="panel-card__content">
        <div className="panel-card__header">
          <div className="section-title">
            <div>
              <h2>Portfolio</h2>
              <small>Compact, sortable holdings with market value at a glance.</small>
            </div>
          </div>
        </div>

        <div className="table-shell">
          <div className="sort-row" aria-label="Sort portfolio">
            {SORT_OPTIONS.map((option) => (
              <button
                key={option.key}
                className={`sort-chip ${sortKey === option.key ? 'active' : ''}`}
                type="button"
                onClick={() => setSortKey(option.key)}
              >
                {option.label}
              </button>
            ))}
          </div>

          {loading ? (
            <>
              <div className="skeleton-card" aria-hidden="true" />
              <div className="skeleton-card" aria-hidden="true" />
            </>
          ) : sortedHoldings.length ? (
            <div className="holdings-grid" role="table" aria-label="Portfolio holdings">
              {sortedHoldings.map((holding) => {
                const symbol = holding.symbol || holding.ticker;
                const quantity = Number(holding.quantity || holding.shares || 0);
                const avgPrice = Number(holding.avgPrice || holding.averagePrice || 0);
                const marketValue = Number(
                  holding.marketValue || quantity * Number(holding.currentPrice || holding.marketPrice || avgPrice),
                );

                return (
                  <div className="holding-row" key={symbol} role="row">
                    <div className="holding-main">
                      <strong>{symbol}</strong>
                      <small>
                        Qty {quantity} | Avg {formatCurrency(avgPrice)}
                      </small>
                    </div>
                    <div className="holding-values">
                      <span className="muted-copy">Market value</span>
                      <span className="holding-value">{formatCurrency(marketValue)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state__illustration" aria-hidden="true" />
              <h3>No holdings yet</h3>
              <p>Use the Buy action to place your first trade and populate the portfolio cards.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
