import { useMemo, useState } from 'react';
import HeroStats from '../components/HeroStats';
import QuoteSearch from '../components/QuoteSearch';
import TradeDrawer from '../components/TradeDrawer';
import PortfolioTable from '../components/PortfolioTable';
import TransactionsList from '../components/TransactionsList';
import Artboards from '../components/Artboards';
import usePortfolio from '../hooks/usePortfolio';
import useTransactions from '../hooks/useTransactions';

export default function Dashboard({ addToast, currentUser, onNavigate, userError, userLoading }) {
  const [drawerMode, setDrawerMode] = useState('');
  const [drawerSymbol, setDrawerSymbol] = useState('');
  const [selectedSymbol, setSelectedSymbol] = useState('NVDA');
  const [refreshKey, setRefreshKey] = useState(0);

  const portfolio = usePortfolio(currentUser?.id, refreshKey);
  const transactions = useTransactions(currentUser?.id, refreshKey);

  const dashboardError = userError || portfolio.error || transactions.error;

  const holdings = useMemo(() => portfolio.data || [], [portfolio.data]);

  const openDrawer = (mode, symbol = '') => {
    setDrawerMode(mode);
    setDrawerSymbol(symbol || selectedSymbol);
  };

  const refreshData = () => {
    setRefreshKey((value) => value + 1);
  };

  if (!currentUser?.id && !userLoading) {
    return (
      <section className="panel-card">
        <div className="panel-card__content">
          <div className="empty-state">
            <div className="empty-state__illustration" aria-hidden="true" />
            <h2>No active profile</h2>
            <p>Register a new user or load an existing username before opening the dashboard.</p>
            <button className="primary-button" type="button" onClick={() => onNavigate('/register')}>
              Go to register
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="page-grid dashboard-grid">
        <div className="dashboard-main">
          <HeroStats currentUser={currentUser} holdings={holdings} onTrade={openDrawer} />
          <PortfolioTable holdings={holdings} loading={portfolio.loading || userLoading} />
          <Artboards />
        </div>

        <aside className="dashboard-side">
          <QuoteSearch
            onTrade={openDrawer}
            onSymbolChange={setSelectedSymbol}
            selectedSymbol={selectedSymbol}
          />
          <TransactionsList loading={transactions.loading || userLoading} transactions={transactions.data} />
          {dashboardError ? (
            <section className="panel-card">
              <div className="panel-card__content">
                <h3>Backend feedback</h3>
                <p className="field-error">{dashboardError}</p>
              </div>
            </section>
          ) : null}
        </aside>
      </div>

      {drawerMode ? (
        <TradeDrawer
          addToast={addToast}
          mode={drawerMode}
          onClose={() => setDrawerMode('')}
          onSuccess={refreshData}
          presetSymbol={drawerSymbol}
          userId={currentUser?.id}
        />
      ) : null}
    </>
  );
}
