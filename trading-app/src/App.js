import { startTransition, useEffect, useMemo, useState } from 'react';
import './index.css';
import { deleteUser, getUser, getUserByUsername, registerUser } from './api/users';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';
import NavBar from './components/NavBar';
import ToastStack from './components/Toast';

const USER_STORAGE_KEY = 'trading-app-user';

function getInitialRoute() {
  return window.location.hash.replace('#', '') || '/register';
}

function getStoredUser() {
  const stored = window.localStorage.getItem(USER_STORAGE_KEY);

  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored);
  } catch (error) {
    window.localStorage.removeItem(USER_STORAGE_KEY);
    return null;
  }
}

function App() {
  const [route, setRoute] = useState(getInitialRoute);
  const [theme, setTheme] = useState(() => window.localStorage.getItem('trading-theme') || 'dark');
  const [currentUser, setCurrentUser] = useState(getStoredUser);
  const [userLoading, setUserLoading] = useState(Boolean(getStoredUser()?.id));
  const [userError, setUserError] = useState('');
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('trading-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      startTransition(() => {
        setRoute(getInitialRoute());
      });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!currentUser?.id) {
      setUserLoading(false);
      return undefined;
    }

    let isMounted = true;

    async function loadUser() {
      setUserLoading(true);
      setUserError('');

      try {
        const user = await getUser(currentUser.id);

        if (!isMounted) {
          return;
        }

        setCurrentUser(user);
        window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } catch (error) {
        if (!isMounted) {
          return;
        }

        setUserError(error.message);
      } finally {
        if (isMounted) {
          setUserLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      isMounted = false;
    };
  }, [currentUser?.id]);

  const addToast = (tone, message) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    setToasts((current) => [...current, { id, tone, message }]);
  };

  const removeToast = (id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  };

  const goTo = (nextRoute) => {
    window.location.hash = nextRoute;
  };

  const handleRegister = async (payload) => {
    const createdUser = await registerUser(payload);
    setCurrentUser(createdUser);
    window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(createdUser));
    addToast(
      'success',
      `Welcome ${createdUser.username || createdUser.fullName || createdUser.name || 'trader'} - account created.`,
    );
    goTo('/dashboard');
  };

  const handleProfileLookup = async (username) => {
    const user = await getUserByUsername(username);
    setCurrentUser(user);
    window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    addToast('success', `Loaded profile for ${user.username || username}.`);
    goTo('/dashboard');
    return user;
  };

  const handleDeleteAccount = async () => {
    if (!currentUser?.id) {
      return;
    }

    await deleteUser(currentUser.id);
    setCurrentUser(null);
    setUserError('');
    window.localStorage.removeItem(USER_STORAGE_KEY);
    addToast('success', 'Account removed.');
    goTo('/register');
  };

  const appShellClassName = useMemo(
    () => `app-shell ${route === '/dashboard' ? 'dashboard-route' : 'register-route'}`,
    [route],
  );

  return (
    <div className={appShellClassName}>
      <NavBar
        currentRoute={route}
        currentUser={currentUser}
        onDeleteAccount={handleDeleteAccount}
        onLookupProfile={handleProfileLookup}
        onNavigate={goTo}
        theme={theme}
        toggleTheme={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
        userLoading={userLoading}
      />

      <main className="page-shell">
        {route === '/dashboard' ? (
          <Dashboard
            addToast={addToast}
            currentUser={currentUser}
            onNavigate={goTo}
            userError={userError}
            userLoading={userLoading}
          />
        ) : (
          <Register
            addToast={addToast}
            currentUser={currentUser}
            onLookupProfile={handleProfileLookup}
            onNavigate={goTo}
            onRegister={handleRegister}
          />
        )}
      </main>

      <ToastStack toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}

export default App;
