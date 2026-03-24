import { useMemo, useState } from 'react';
import { API_BASE } from '../api/client';
import { getInitials, normalizeUserName } from '../utils/format';

const ROUTES = [
  { label: 'Register', path: '/register' },
  { label: 'Dashboard', path: '/dashboard' },
];

export default function NavBar({
  currentRoute,
  currentUser,
  onDeleteAccount,
  onLookupProfile,
  onNavigate,
  theme,
  toggleTheme,
  userLoading,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lookupValue, setLookupValue] = useState(currentUser?.username || '');
  const [lookupError, setLookupError] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);

  const initials = useMemo(() => getInitials(currentUser), [currentUser]);

  const handleLookup = async (event) => {
    event.preventDefault();

    if (!lookupValue.trim()) {
      setLookupError('Enter a username to load a profile.');
      return;
    }

    setLookupLoading(true);
    setLookupError('');

    try {
      await onLookupProfile(lookupValue.trim());
      setMenuOpen(false);
    } catch (error) {
      setLookupError(error.message);
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <>
      <header className="top-nav">
        <div className="top-nav__inner">
          <button className="brand text-button" type="button" onClick={() => onNavigate('/register')}>
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span>
              Trade Flux
            
            </span>
          </button>

          <nav className="nav-links" aria-label="Primary">
            {ROUTES.map((route) => (
              <button
                key={route.path}
                className={`nav-link ${currentRoute === route.path ? 'active' : ''}`}
                type="button"
                onClick={() => onNavigate(route.path)}
              >
                {route.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>

            <div className="profile-menu">
              <button
                className="profile-trigger"
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
              >
                <span className="profile-chip">
                  <span className="profile-avatar">{initials || 'NT'}</span>
                  <span>{userLoading ? 'Syncing profile...' : normalizeUserName(currentUser)}</span>
                </span>
              </button>

              {menuOpen ? (
                <div className="profile-menu-card" role="menu">
                  <div>
                    <strong>{normalizeUserName(currentUser)}</strong>
                    <p>{currentUser?.email || 'Register or load a user to begin trading.'}</p>
                  </div>

                  <form className="lookup-form" onSubmit={handleLookup}>
                    <div className="field">
                      <label htmlFor="lookup-username">Lookup by username</label>
                      <input
                        id="lookup-username"
                        value={lookupValue}
                        onChange={(event) => setLookupValue(event.target.value)}
                        placeholder="e.g. ramya_trades"
                      />
                    </div>
                    {lookupError ? <span className="field-error">{lookupError}</span> : null}
                    <button className="secondary-button" type="submit" disabled={lookupLoading}>
                      {lookupLoading ? 'Loading profile...' : 'Load profile'}
                    </button>
                  </form>

                  <button
                    className="danger-button"
                    type="button"
                    onClick={onDeleteAccount}
                    disabled={!currentUser?.id}
                  >
                    Delete account
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <nav className="bottom-nav" aria-label="Mobile">
        {ROUTES.map((route) => (
          <button
            key={route.path}
            className={currentRoute === route.path ? 'active' : ''}
            type="button"
            onClick={() => onNavigate(route.path)}
          >
            {route.label}
          </button>
        ))}
        <button type="button" onClick={toggleTheme}>
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </nav>
    </>
  );
}
