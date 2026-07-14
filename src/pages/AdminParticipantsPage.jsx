import { useEffect, useState } from 'react';
import { getEvent, listEventParticipants } from '../api.js';
import AdminGate from '../components/AdminGate.jsx';
import Layout from '../components/Layout.jsx';

function formatRegisteredAt(value) {
  return new Intl.DateTimeFormat('en-NL', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

export default function AdminParticipantsPage({ eventId }) {
  const [event, setEvent] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getEvent(eventId), listEventParticipants(eventId)])
      .then(([eventData, participantData]) => {
        setEvent(eventData);
        setParticipants(participantData);
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [eventId]);

  return (
    <Layout>
      <section className="page-section">
        <div className="container">
          <a className="back-link" href="/admin">← Back to dashboard</a>
          <div className="admin-heading">
            <div>
              <span className="eyebrow"><span /> Participants</span>
              <h1>{event?.title || 'Event registrations'}</h1>
              <p>{participants.length} registration(s)</p>
            </div>
          </div>

          <AdminGate>
            {loading && <div className="status-card">Loading participants…</div>}
            {error && (
              <div className="status-card status-error" role="alert">{error}</div>
            )}
            {!loading && !error && participants.length === 0 && (
              <div className="status-card">No participants have registered yet.</div>
            )}
            {!loading && !error && participants.length > 0 && (
              <div className="table-card">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Organization</th>
                      <th>Status</th>
                      <th>Registered</th>
                      <th><span className="visually-hidden">Actions</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {participants.map((participant) => (
                      <tr key={participant.registration_id}>
                        <td>{participant.first_name} {participant.last_name}</td>
                        <td>{participant.email}</td>
                        <td>{participant.organization || '—'}</td>
                        <td>
                          <span className={`status-badge status-${participant.status}`}>
                            {participant.status}
                          </span>
                        </td>
                        <td>{formatRegisteredAt(participant.registered_at)}</td>
                        <td>
                          <a
                            className="table-link"
                            href={`/admin/registrations/${participant.registration_id}`}
                          >
                            View details
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </AdminGate>
        </div>
      </section>
    </Layout>
  );
}
