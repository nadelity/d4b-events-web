import { useState } from 'react';
import './index.css';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="topbar">
        <div className="container nav">
          <a className="brand" href="/" aria-label="EventHub home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            EventHub
          </a>

          <nav 
            className="nav-links" 
            style={{ display: isMobileMenuOpen ? 'flex' : '' }}
            id="navLinks"
          >
            <a href="#events">Upcoming Events</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <a href="/admin/login" className="button button-outline btn-admin">Admin Login</a>
            
            <button 
              className="menu-button" 
              type="button" 
              aria-label="Toggle menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="eyebrow"><span></span> Discover Experiences</div>
            <h1>Find and register for top industry events</h1>
            <p>Explore our curated list of upcoming conferences, workshops, and networking events. Secure your spot today.</p>
          </div>
        </section>

        <section className="events-section" id="events">
          <div className="container">
            <div className="section-heading">
              <h2>Upcoming Events</h2>
              <p>Browse through our upcoming schedule and find the right event for you.</p>
            </div>

            <div className="event-grid">
              {/* Event Card 1 */}
              <article className="event-card">
                <div className="event-image">
                  <span className="event-category">Conference</span>
                  <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80" alt="Tech Innovators Summit" />
                </div>
                <div className="event-content">
                  <span className="event-date">October 12 - 14, 2026 • The Hague, NL</span>
                  <h3 className="event-title">Tech Innovators Summit</h3>
                  <p className="event-desc">Join global tech leaders to discuss the future of AI, cloud computing, and cybersecurity.</p>
                  
                  <div className="event-footer">
                    <span className="event-price">€99 <small>starting at</small></span>
                    <a href="/event/1" className="button button-primary btn-sm">View Details</a>
                  </div>
                </div>
              </article>

              {/* Event Card 2 */}
              <article className="event-card">
                <div className="event-image">
                  <span className="event-category">Workshop</span>
                  <img src="https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=800&q=80" alt="Python for Business Automation" />
                </div>
                <div className="event-content">
                  <span className="event-date">November 5, 2026 • Virtual</span>
                  <h3 className="event-title">Python for Business Automation</h3>
                  <p className="event-desc">A hands-on coding workshop designed for business analysts to automate daily reporting tasks.</p>
                  
                  <div className="event-footer">
                    <span className="event-price">Free</span>
                    <a href="/event/2" className="button button-primary btn-sm">View Details</a>
                  </div>
                </div>
              </article>

              {/* Event Card 3 */}
              <article className="event-card">
                <div className="event-image">
                  <span className="event-category">Networking</span>
                  <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80" alt="Founders & Investors Mixer" />
                </div>
                <div className="event-content">
                  <span className="event-date">December 1, 2026 • Amsterdam, NL</span>
                  <h3 className="event-title">Founders & Investors Mixer</h3>
                  <p className="event-desc">An exclusive evening connecting early-stage startup founders with top-tier venture capitalists.</p>
                  
                  <div className="event-footer">
                    <span className="event-price">€45 <small>per ticket</small></span>
                    <a href="/event/3" className="button button-primary btn-sm">View Details</a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <span>© 2026 EventHub. D4B Business Programming Project.</span>
        </div>
      </footer>
    </>
  );
}

export default App;