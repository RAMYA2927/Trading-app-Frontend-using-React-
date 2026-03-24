import { useEffect, useMemo, useState } from 'react';
import { buyStock, sellStock } from '../api/trading';
import useQuote from '../hooks/useQuote';
import { formatCurrency, formatPercent, parseChangeTone } from '../utils/format';

const DEFAULT_FORM = {
  symbol: '',
  quantity: '1',
};

export default function TradeDrawer({ addToast, mode, onClose, onSuccess, presetSymbol, userId }) {
  const [form, setForm] = useState({
    ...DEFAULT_FORM,
    symbol: presetSymbol || '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const { data: quote, loading: quoteLoading } = useQuote(form.symbol);

  useEffect(() => {
    setForm({
      ...DEFAULT_FORM,
      symbol: presetSymbol || '',
    });
    setErrors({});
  }, [presetSymbol, mode]);

  const estimatedTotal = useMemo(() => {
    const quantity = Number(form.quantity || 0);
    const price = Number(quote?.price || quote?.currentPrice || 0);
    return quantity * price;
  }, [form.quantity, quote]);

  const changeTone = parseChangeTone(quote?.changePercent || quote?.percentChange);

  const validate = () => {
    const nextErrors = {};

    if (!userId) {
      nextErrors.form = 'Register or load a user before placing a trade.';
    }
    if (!form.symbol.trim()) {
      nextErrors.symbol = 'Symbol is required.';
    }
    if (!form.quantity || Number(form.quantity) <= 0) {
      nextErrors.quantity = 'Quantity must be greater than zero.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    const payload = {
      userId,
      symbol: form.symbol.trim().toUpperCase(),
      quantity: Number(form.quantity),
    };

    setSubmitting(true);
    setErrors({});

    try {
      const response = mode === 'buy' ? await buyStock(payload) : await sellStock(payload);
      addToast('success', response?.message || `${mode === 'buy' ? 'Buy' : 'Sell'} order completed.`);
      onSuccess();
      onClose();
    } catch (error) {
      setErrors({
        form: error.message,
      });
      addToast('error', error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="drawer-backdrop" role="presentation" onClick={onClose}>
      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="trade-drawer-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-content">
          <div className="drawer-header">
            <div>
              <span className="eyebrow">{mode === 'buy' ? 'Open position' : 'Reduce position'}</span>
              <h2 id="trade-drawer-title">{mode === 'buy' ? 'Buy stock' : 'Sell stock'}</h2>
            </div>
            <button className="text-button" type="button" onClick={onClose}>
              Close
            </button>
          </div>

          <form className="register-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="trade-symbol">Symbol</label>
              <input
                id="trade-symbol"
                value={form.symbol}
                onChange={(event) => setForm((current) => ({ ...current, symbol: event.target.value.toUpperCase() }))}
                placeholder="e.g. NVDA"
              />
              {errors.symbol ? <span className="field-error">{errors.symbol}</span> : null}
            </div>

            <div className="field">
              <label htmlFor="trade-quantity">Quantity</label>
              <input
                id="trade-quantity"
                type="number"
                min="1"
                step="1"
                value={form.quantity}
                onChange={(event) => setForm((current) => ({ ...current, quantity: event.target.value }))}
                placeholder="100"
              />
              {errors.quantity ? <span className="field-error">{errors.quantity}</span> : null}
            </div>

            <div className="summary-card">
              <div className="summary-row">
                <span className="muted-copy">Live quote</span>
                {quoteLoading ? <span>Syncing...</span> : <strong>{formatCurrency(quote?.price || quote?.currentPrice)}</strong>}
              </div>
              <div className="summary-row">
                <span className="muted-copy">Change</span>
                <span className={`change-chip ${changeTone}`}>
                  {formatPercent(quote?.changePercent || quote?.percentChange)}
                </span>
              </div>
              <div className="summary-row">
                <span className="muted-copy">Estimated total</span>
                <strong>{formatCurrency(estimatedTotal)}</strong>
              </div>
              <p className="field-hint">Payload posts to {mode === 'buy' ? 'POST /api/trading/buy' : 'POST /api/trading/sell'}.</p>
            </div>

            {errors.form ? <span className="field-error">{errors.form}</span> : null}

            <div className="drawer-actions">
              <button className="primary-button" type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : mode === 'buy' ? 'Confirm buy' : 'Confirm sell'}
              </button>
              <button className="ghost-button" type="button" onClick={onClose} disabled={submitting}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </aside>
    </div>
  );
}
