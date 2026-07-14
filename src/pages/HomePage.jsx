import { useEffect, useState } from 'react';
import { listEvents } from '../api.js';
import Layout from '../components/Layout.jsx';

const EVENT_IMAGES = [
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
];

function formatEventDate(event) {
  const start = new Date(event.starts_at);
  const end = new Date(event.ends_at);
  const date = new Intl.DateTimeFormat('en-NL', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(start);
  const endTime = new Intl.DateTimeFormat('en-NL', {
    timeStyle: 'short',
  }).format(end);
  return `${date} – ${endTime} · ${event.location}`;
}

function eventCategory(title) {
  const normalizedTitle = title.toLowerCase();
  if (normalizedTitle.includes('workshop')) return 'Workshop';
  if (normalizedTitle.includes('fair')) return 'Fair';
  return 'Event';
}

export default function HomePage() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    listEvents()
      .then((data) => {
        if (active) {
          setEvents(data);
          setStatus('ready');
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message);
          setStatus('error');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <Layout>
      <section className="hero">
        <div className="container hero-inner">
          <div className="eyebrow"><span /> Discover Experiences</div>
          <h1>Find and register for top industry events</h1>
          <p>
            Explore our upcoming conferences, workshops, and networking events.
            Secure your spot today.
          </p>
        </div>
      </section>

      <section className="events-section" id="events">
        <div className="container">
          <div className="section-heading">
            <h2>Upcoming Events</h2>
            <p>Live event information from the D4B Events API.</p>
          </div>

          {status === 'loading' && <div className="status-card">Loading events…</div>}
          {status === 'error' && (
            <div className="status-card status-error" role="alert">
              Could not load events: {error}
            </div>
          )}
          {status === 'ready' && events.length === 0 && (
            <div className="status-card">There are no upcoming events yet.</div>
          )}

          <div className="event-grid">
            {events.map((event, index) => (
              <article className="event-card" key={event.event_id}>
                <div className="event-image">
                  <span className="event-category">{eventCategory(event.title)}</span>
                  <img
                    src={EVENT_IMAGES[index % EVENT_IMAGES.length]}
                    alt=""
                  />
                </div>
                <div className="event-content">
                  <span className="event-date">{formatEventDate(event)}</span>
                  <h3 className="event-title">{event.title}</h3>
                  <p className="event-desc">
                    {event.description || 'More information will be announced soon.'}
                  </p>
                  <div className="event-footer">
                    <span className="event-price">
                      {event.capacity} <small>places</small>
                    </span>
                    <a
                      href={`/event/${event.event_id}`}
                      className="button button-primary btn-sm"
                    >
                      View Details
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
