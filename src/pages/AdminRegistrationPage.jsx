import { useEffect, useState } from 'react';
import {
  cancelRegistration,
  getRegistration,
  updateRegistration,
} from '../api.js';
import AdminGate from '../components/AdminGate.jsx';
import Layout from '../components/Layout.jsx';

const EDITABLE_FIELDS = [
  'first_name',
  'last_name',
  'phone',
  'organization',
  'notes',
];

function editableValues(registration) {
  return Object.fromEntries(
    EDITABLE_FIELDS.map((field) => [field, registration[field] || '']),
  );
}

export default function AdminRegistrationPage({ registrationId }) {
  const [registration, setRegistration] = useState(null);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getRegistration(registrationId)
      .then((data) => {
        setRegistration(data);
        setForm(editableValues(data));
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [registrationId]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function saveRegistration(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const changes = {
        ...form,
        phone: form.phone || null,
        organization: form.organization || null,
        notes: form.notes || null,
      };
      const updated = await updateRegistration(registrationId, changes);
      setRegistration(updated);
      setForm(editableValues(updated));
      setSuccess('Registration changes saved.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function cancel() {
    if (!window.confirm('Cancel this registration? This action marks it as cancelled.')) {
      return;
    }
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const updated = await cancelRegistration(registrationId);
      setRegistration(updated);
      setSuccess('Registration cancelled.');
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
          <a
            className="back-link"
            href={registration ? `/admin/events/${registration.event_id}/registrations` : '/admin'}
          >
            ← Back to participants
          </a>
          <AdminGate>
            {loading && <div className="status-card">Loading registration…</div>}
            {!loading && !registration && (
              <div className="status-card status-error" role="alert">{error}</div>
            )}
            {registration && form && (
              <section className="form-card">
                <div className="admin-heading compact-heading">
                  <div>
                    <span className="eyebrow"><span /> Registration #{registration.registration_id}</span>
                    <h1>{registration.first_name} {registration.last_name}</h1>
                    <p>
                      Status: <strong className={`status-badge status-${registration.status}`}>
                        {registration.status}
                      </strong>
                    </p>
                  </div>
                  {registration.status === 'confirmed' && (
                    <button
                      className="button button-danger"
                      type="button"
                      disabled={saving}
                      onClick={cancel}
                    >
                      Cancel registration
                    </button>
                  )}
                </div>

                <div className="readonly-facts">
                  <span><strong>Email</strong>{registration.email}</span>
                  <span><strong>Event ID</strong>{registration.event_id}</span>
                  <span><strong>Registered</strong>{new Date(registration.registered_at).toLocaleString('en-NL')}</span>
                </div>

                <form className="form-grid" onSubmit={saveRegistration}>
                  <label>
                    First name
                    <input name="first_name" value={form.first_name} onChange={updateField} required />
                  </label>
                  <label>
                    Last name
                    <input name="last_name" value={form.last_name} onChange={updateField} required />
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
                    <textarea name="notes" value={form.notes} onChange={updateField} rows="4" />
                  </label>
                  {error && <div className="form-message error-message full-field" role="alert">{error}</div>}
                  {success && <div className="form-message success-message full-field" role="status">{success}</div>}
                  <button className="button button-primary full-field" type="submit" disabled={saving}>
                    {saving ? 'Saving…' : 'Save changes'}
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
