import { useEffect, useState } from 'react';
import { getEvent, registerForEvent } from '../api.js';
import Layout from '../components/Layout.jsx';

const EMPTY_FORM = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  organization: '',
  notes: '',
};

function formatDate(value) {
  return new Intl.DateTimeFormat('en-NL', {
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date(value));
}

export default function EventPage({ eventId }) {
  const [event, setEvent] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let active = true;
    getEvent(eventId)
      .then((data) => {
        if (active) setEvent(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [eventId]);

  function updateField(eventObject) {
    const { name, value } = eventObject.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  async function submitRegistration(eventObject) {
    eventObject.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');
    try {
      const payload = Object.fromEntries(
        Object.entries(form).filter(([, value]) => value.trim() !== ''),
      );
      const registration = await registerForEvent(eventId, payload);
      setSuccess(
        `Registration #${registration.registration_id} is confirmed.`,
      );
      setForm(EMPTY_FORM);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Layout>
      <section className="page-section">
        <div className="container narrow-container">
          <a className="back-link" href="/">← Back to events</a>
          {loading && <div className="status-card">Loading event…</div>}
          {!loading && !event && (
            <div className="status-card status-error" role="alert">
              Could not load this event: {error}
            </div>
          )}

          {event && (
            <div className="detail-grid">
              <article className="detail-card">
                <span className="eyebrow"><span /> Event details</span>
                <h1>{event.title}</h1>
                <p className="lead">{event.description}</p>
                <dl className="event-facts">
                  <div><dt>Starts</dt><dd>{formatDate(event.starts_at)}</dd></div>
                  <div><dt>Ends</dt><dd>{formatDate(event.ends_at)}</dd></div>
                  <div><dt>Location</dt><dd>{event.location}</dd></div>
                  <div><dt>Capacity</dt><dd>{event.capacity} participants</dd></div>
                </dl>
              </article>

              <section className="form-card" aria-labelledby="registration-title">
                <h2 id="registration-title">Register for this event</h2>
                <p>Required fields are marked with an asterisk.</p>
                <form className="form-grid" onSubmit={submitRegistration}>
                  <label>
                    First name *
                    <input name="first_name" value={form.first_name} onChange={updateField} required />
                  </label>
                  <label>
                    Last name *
                    <input name="last_name" value={form.last_name} onChange={updateField} required />
                  </label>
                  <label className="full-field">
                    Email *
                    <input type="email" name="email" value={form.email} onChange={updateField} required />
                  </label>
                  <label>
                    Phone
                    <input name="phone" value={form.phone} onChange={updateField} />
                  </label>
                  <label>
                    Organization
                    <input name="organization" value={form.organization} onChange={updateField} />
                  </label>
                  <label className="full-field">
                    Notes
                    <textarea name="notes" value={form.notes} onChange={updateField} rows="3" />
                  </label>
                  {error && <div className="form-message error-message full-field" role="alert">{error}</div>}
                  {success && <div className="form-message success-message full-field" role="status">{success}</div>}
                  <button className="button button-primary full-field" type="submit" disabled={submitting}>
                    {submitting ? 'Registering…' : 'Confirm registration'}
                  </button>
                </form>
              </section>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
