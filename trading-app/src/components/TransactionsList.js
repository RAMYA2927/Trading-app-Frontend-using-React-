import { formatCurrency, formatDateTime } from '../utils/format';

export default function TransactionsList({ loading, transactions }) {
  return (
    <section className="panel-card">
      <div className="panel-card__content">
        <div className="panel-card__header">
          <div className="section-title">
            <div>
              <h2>Transactions</h2>
              <small>BUY and SELL events rendered as a timeline feed.</small>
            </div>
          </div>
        </div>

        {loading ? (
          <>
            <div className="skeleton-card" aria-hidden="true" />
            <div style={{ height: 12 }} />
            <div className="skeleton-card" aria-hidden="true" />
          </>
        ) : transactions.length ? (
          <div className="timeline-list" role="list">
            {transactions.map((transaction, index) => {
              const type = String(transaction.type || transaction.transactionType || 'BUY').toUpperCase();
              return (
                <article className="timeline-item" key={`${transaction.id || transaction.timestamp || index}`}>
                  <div>
                    <span className={`type-badge ${type.toLowerCase()}`}>{type}</span>
                    <strong>{transaction.symbol}</strong>
                    <small>{formatDateTime(transaction.timestamp || transaction.createdAt)}</small>
                  </div>
                  <div className="timeline-price">
                    <strong>{formatCurrency(transaction.price)}</strong>
                    <small>Qty {transaction.quantity}</small>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state__illustration" aria-hidden="true" />
            <h3>No transactions on the tape</h3>
            <p>Executed trades will appear here with type badges, price, quantity, and timestamp.</p>
          </div>
        )}
      </div>
    </section>
  );
}
