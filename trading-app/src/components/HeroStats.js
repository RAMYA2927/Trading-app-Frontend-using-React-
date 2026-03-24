import { formatCurrency, formatPercent, normalizeUserName, parseChangeTone } from '../utils/format';

export default function HeroStats({ currentUser, holdings, onTrade }) {
  const totals = holdings.reduce(
    (summary, holding) => {
      const quantity = Number(holding.quantity || holding.shares || 0);
      const avgPrice = Number(holding.avgPrice || holding.averagePrice || 0);
      const marketValue = Number(holding.marketValue || quantity * Number(holding.currentPrice || avgPrice || 0));

      return {
        portfolioValue: summary.portfolioValue + marketValue,
        investedValue: summary.investedValue + quantity * avgPrice,
      };
    },
    { portfolioValue: 0, investedValue: 0 },
  );

  const pnlValue = totals.portfolioValue - totals.investedValue;
  const pnlPercent = totals.investedValue ? (pnlValue / totals.investedValue) * 100 : 0;
  const pnlTone = parseChangeTone(pnlValue);

  return (
    <section className="hero-card">
      <div className="hero-card__content">
        <div className="hero-copy">
          <span className="eyebrow">Trading cockpit</span>
          <h1>
            Welcome back,
            <br />
            <span className="hero-highlight">{normalizeUserName(currentUser)}</span>
          </h1>
          <p>
            Track real-time quotes, place orders, and keep an eye on portfolio momentum with a fast interface tuned
            for keyboard-first trading.
          </p>
          <div className="hero-actions">
            <button className="primary-button" type="button" onClick={() => onTrade('buy')}>
              Buy
            </button>
            <button className="secondary-button" type="button" onClick={() => onTrade('sell')}>
              Sell
            </button>
          </div>
        </div>

        <div className="stat-grid">
          <div className="stat-card">
            <span className="eyebrow">Portfolio value</span>
            <strong>{formatCurrency(totals.portfolioValue)}</strong>
            <p>Total market value across all holdings.</p>
          </div>

          <div className="stat-card">
            <span className="eyebrow">Today&apos;s P/L</span>
            <strong>{formatCurrency(pnlValue)}</strong>
            <span className={`badge ${pnlTone}`}>{formatPercent(pnlPercent)}</span>
          </div>

          <div className="stat-card">
            <span className="eyebrow">Open positions</span>
            <strong>{holdings.length}</strong>
            <p>Sortable cards for quick portfolio triage.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
