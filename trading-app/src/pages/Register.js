import { useState } from 'react';
import Artboards from '../components/Artboards';

const INITIAL_FORM = {
  fullName: '',
  username: '',
  email: '',
};

export default function Register({ addToast, currentUser, onLookupProfile, onNavigate, onRegister }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [lookupUsername, setLookupUsername] = useState(currentUser?.username || '');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');

  const handleFieldChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!form.username.trim()) {
      nextErrors.username = 'Username is required.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      await onRegister(form);
      setForm(INITIAL_FORM);
    } catch (error) {
      setErrors({ form: error.message });
      addToast('error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLookup = async (event) => {
    event.preventDefault();

    if (!lookupUsername.trim()) {
      setLookupError('Enter a username to continue.');
      return;
    }

    setLookupLoading(true);
    setLookupError('');

    try {
      await onLookupProfile(lookupUsername.trim());
    } catch (error) {
      setLookupError(error.message);
      addToast('error', error.message);
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <div className="page-grid register-layout">
      <section className="hero-card">
        <div className="hero-card__content">
          <div className="hero-copy">
            <span className="eyebrow">Trade Flux</span>
            <h1>
              Trade Smarter, Not Harder
              <br />
              <span className="hero-highlight">Next-Gen Trading Starts here</span>
            </h1>
            <p>
              A powerful platform designed for modern traders. Experience lightning-fast execution, real-time market data, and advanced analytics all in one place. Whether you're a seasoned pro or just starting out, our intuitive interface and robust features will help you make informed decisions and stay ahead of the curve.
            </p>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={() => onNavigate('/dashboard')}>
                Open dashboard
              </button>
              <button className="secondary-button" type="button" onClick={() => window.open('#api-map', '_self')}>
                View API map
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="register-card glass-card">
        <div className="register-card__content">
          <div className="register-card__header">
            <div>
              <span className="eyebrow">Create Your Trading Account</span>
              <h2>Create user</h2>
            </div>
          </div>

          <form className="register-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="fullName">Full name</label>
              <input
                id="fullName"
                value={form.fullName}
                onChange={(event) => handleFieldChange('fullName', event.target.value)}
              />
              {errors.fullName ? <span className="field-error">{errors.fullName}</span> : null}
            </div>

            <div className="field">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                value={form.username}
                onChange={(event) => handleFieldChange('username', event.target.value)}
              />
              {errors.username ? <span className="field-error">{errors.username}</span> : null}
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(event) => handleFieldChange('email', event.target.value)}
              />
              {errors.email ? <span className="field-error">{errors.email}</span> : null}
            </div>

            {errors.form ? <span className="field-error">{errors.form}</span> : null}

            <div className="register-actions">
              <button className="primary-button" type="submit" disabled={loading}>
                {loading ? 'Creating account...' : 'Create account'}
              </button>
              <button className="ghost-button" type="button" onClick={() => setForm(INITIAL_FORM)}>
                Reset
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="register-card glass-card">
        <div className="register-card__content">
          <div className="register-card__header">
            <div>
              <span className="eyebrow">Welcome to Trade Flux</span>
              <h2>Load existing user</h2>
            </div>
          </div>

          <form className="lookup-form" onSubmit={handleLookup}>
            <div className="field">
              <label htmlFor="lookup-username-page">Username</label>
              <input
                id="lookup-username-page"
                value={lookupUsername}
                onChange={(event) => setLookupUsername(event.target.value)}
                placeholder="Find an existing trader"
              />
            </div>
            {lookupError ? <span className="field-error">{lookupError}</span> : null}
            <button className="secondary-button" type="submit" disabled={lookupLoading}>
              {lookupLoading ? 'Loading...' : 'Login'}
            </button>
          </form>

          <div id="api-map" className="summary-card">
            <strong>Seamless Trading Experience</strong>
            <p>TradeFlux connects you to a fast and reliable backend, ensuring smooth and efficient trading operations.</p>
            <p>Monitor your portfolio in real-time and make informed decisions with our advanced analytics.</p>
           
            <button className="ghost-button" type="button" onClick={() => onNavigate('/dashboard')}>
              Go to dashboard
            </button>
          </div>
        </div>
      </section>

      <Artboards />
    </div>
  );
}
