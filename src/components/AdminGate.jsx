import { useEffect, useState } from 'react';
import {
  clearAdminToken,
  getCurrentAdmin,
  getStoredAdminToken,
} from '../api.js';

export default function AdminGate({ children }) {
  const [token] = useState(getStoredAdminToken);
  const [status, setStatus] = useState(token ? 'checking' : 'unauthorized');

  useEffect(() => {
    if (!token) return;
    getCurrentAdmin(token)
      .then(() => setStatus('ready'))
      .catch(() => {
        clearAdminToken();
        setStatus('unauthorized');
      });
  }, [token]);

  if (status === 'checking') {
    return <div className="status-card">Checking administrator access…</div>;
  }

  if (status === 'unauthorized') {
    return (
      <div className="status-card status-error">
        <p>You must sign in to manage registrations.</p>
        <a className="button button-primary" href="/admin/login">Admin login</a>
      </div>
    );
  }

  return children;
}
