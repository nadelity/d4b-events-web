import { useEffect, useState } from 'react';
import { clearAdminToken, listEvents } from '../api.js';
import AdminGate from '../components/AdminGate.jsx';
import Layout from '../components/Layout.jsx';

export default function AdminDashboardPage() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listEvents()
      .then(setEvents)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  function logout() {
    clearAdminToken();
    window.location.assign('/admin/login');
  }

  return (
    <Layout>
      <section className="page-section">
        <div className="container narrow-container">
          <div className="admin-heading">
            <div>
              <span className="eyebrow"><span /> Organization</span>
              <h1>Registration management</h1>
              <p>Select an event to manage its registered participants.</p>
            </div>
            <div className="admin-actions">
              <a className="button button-primary" href="/admin/events/new">Create event</a>
              <button className="button button-outline" type="button" onClick={logout}>
                Log out
              </button>
            </div>
          </div>

          <AdminGate>
            {loading && <div className="status-card">Loading events…</div>}
            {error && <div className="status-card status-error">{error}</div>}
            {!loading && !error && (
              <div className="management-list">
                {events.map((event) => (
                  <article className="management-row" key={event.event_id}>
                    <div>
                      <h2>{event.title}</h2>
                      <p>{event.location} · Capacity {event.capacity}</p>
                    </div>
                    <div className="admin-actions">
                      <a className="button button-outline" href={`/admin/events/${event.event_id}/edit`}>
                        Edit event
                      </a>
                      <a
                        className="button button-primary"
                        href={`/admin/events/${event.event_id}/registrations`}
                      >
                        Manage participants
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </AdminGate>
        </div>
      </section>
    </Layout>
  );
}
