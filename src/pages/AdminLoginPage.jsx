import { useEffect, useState } from 'react';
import {
  clearAdminToken,
  getCurrentAdmin,
  getStoredAdminToken,
  loginAdmin,
  storeAdminToken,
} from '../api.js';
import Layout from '../components/Layout.jsx';

export default function AdminLoginPage() {
  const [initialToken] = useState(getStoredAdminToken);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [admin, setAdmin] = useState(null);
  const [checkingToken, setCheckingToken] = useState(Boolean(initialToken));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!initialToken) return;
    getCurrentAdmin(initialToken)
      .then(setAdmin)
      .catch(() => clearAdminToken())
      .finally(() => setCheckingToken(false));
  }, [initialToken]);

  function updateField(event) {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  }

  async function submitLogin(event) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const response = await loginAdmin(credentials);
      storeAdminToken(response.access_token);
      window.location.assign('/admin');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  function logout() {
    clearAdminToken();
    setAdmin(null);
  }

  return (
    <Layout>
      <section className="page-section auth-section">
        <div className="auth-card">
          <a className="back-link" href="/">← Back to events</a>
          {checkingToken ? (
            <div className="status-card">Checking your session…</div>
          ) : admin ? (
            <div className="signed-in-state">
              <span className="eyebrow"><span /> Authenticated</span>
              <h1>Welcome, {admin.username}</h1>
              <p>Your administrator bearer token is valid.</p>
              <a className="button button-primary" href="/admin">
                Open dashboard
              </a>
              <button className="button button-outline" type="button" onClick={logout}>
                Log out
              </button>
            </div>
          ) : (
            <>
              <span className="eyebrow"><span /> Administration</span>
              <h1>Admin login</h1>
              <p>Sign in with your D4B Events administrator account.</p>
              <form className="form-grid single-column" onSubmit={submitLogin}>
                <label>
                  Username
                  <input
                    name="username"
                    autoComplete="username"
                    value={credentials.username}
                    onChange={updateField}
                    required
                  />
                </label>
                <label>
                  Password
                  <input
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    value={credentials.password}
                    onChange={updateField}
                    required
                  />
                </label>
                {error && <div className="form-message error-message" role="alert">{error}</div>}
                <button className="button button-primary" type="submit" disabled={submitting}>
                  {submitting ? 'Signing in…' : 'Sign in'}
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </Layout>
  );
}
