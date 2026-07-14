import { useEffect, useState } from 'react';
import { createEvent, getEvent, updateEvent } from '../api.js';
import AdminGate from '../components/AdminGate.jsx';
import Layout from '../components/Layout.jsx';

const EMPTY_FORM = {
  title: '',
  description: '',
  location: '',
  starts_at: '',
  ends_at: '',
  capacity: '100',
};

function toLocalInput(value) {
  return value ? value.slice(0, 16) : '';
}

function eventValues(event) {
  return {
    title: event.title,
    description: event.description || '',
    location: event.location,
    starts_at: toLocalInput(event.starts_at),
    ends_at: toLocalInput(event.ends_at),
    capacity: String(event.capacity),
  };
}

export default function AdminEventPage({ eventId }) {
  const editing = Boolean(eventId);
  const [form, setForm] = useState(editing ? null : EMPTY_FORM);
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!editing) return;
    getEvent(eventId)
      .then((event) => setForm(eventValues(event)))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [editing, eventId]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function saveEvent(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    const payload = {
      ...form,
      description: form.description.trim() || null,
      capacity: Number(form.capacity),
    };
    try {
      const saved = editing
        ? await updateEvent(eventId, payload)
        : await createEvent(payload);
      setForm(eventValues(saved));
      if (!editing) {
        window.location.assign(`/admin/events/${saved.event_id}/edit`);
        return;
      }
      setSuccess('Event changes saved.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Layout>
      <section className="page-section">
        <div className="container narrow-container">
          <a className="back-link" href="/admin">← Back to dashboard</a>
          <AdminGate>
            {loading && <div className="status-card">Loading event…</div>}
            {!loading && !form && (
              <div className="status-card status-error" role="alert">{error}</div>
            )}
            {!loading && form && (
              <section className="form-card">
                <div className="admin-heading compact-heading">
                  <div>
                    <span className="eyebrow"><span /> Event management</span>
                    <h1>{editing ? 'Edit event' : 'Create event'}</h1>
                    <p>Set the public event details and registration capacity.</p>
                  </div>
                </div>
                <form className="form-grid" onSubmit={saveEvent}>
                  <label className="full-field">
                    Title
                    <input name="title" value={form.title} onChange={updateField} maxLength="150" required />
                  </label>
                  <label className="full-field">
                    Description
                    <textarea name="description" value={form.description} onChange={updateField} rows="5" />
                  </label>
                  <label className="full-field">
                    Location
                    <input name="location" value={form.location} onChange={updateField} maxLength="200" required />
                  </label>
                  <label>
                    Starts at
                    <input type="datetime-local" name="starts_at" value={form.starts_at} onChange={updateField} required />
                  </label>
                  <label>
                    Ends at
                    <input type="datetime-local" name="ends_at" value={form.ends_at} onChange={updateField} required />
                  </label>
                  <label>
                    Capacity
                    <input type="number" name="capacity" value={form.capacity} onChange={updateField} min="1" step="1" required />
                  </label>
                  {error && <div className="form-message error-message full-field" role="alert">{error}</div>}
                  {success && <div className="form-message success-message full-field" role="status">{success}</div>}
                  <button className="button button-primary full-field" type="submit" disabled={saving}>
                    {saving ? 'Saving…' : editing ? 'Save changes' : 'Create event'}
                  </button>
                </form>
              </section>
            )}
          </AdminGate>
        </div>
      </section>
    </Layout>
  );
}
