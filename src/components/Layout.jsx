import { useState } from 'react';
import { getStoredAdminToken } from '../api.js';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasAdminToken] = useState(() => Boolean(getStoredAdminToken()));

  return (
    <header className="topbar">
      <div className="container nav">
        <a className="brand" href="/" aria-label="EventHub home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          EventHub
        </a>

        <nav
          className="nav-links"
          style={{ display: isMobileMenuOpen ? 'flex' : '' }}
        >
          <a href="/#events">Upcoming Events</a>
          <a href="/about">About Us</a>
        </nav>

        <div className="nav-actions">
          <a
            href={hasAdminToken ? '/admin' : '/admin/login'}
            className="button button-outline btn-admin"
          >
            {hasAdminToken ? 'Admin Dashboard' : 'Admin Login'}
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="container">
        <span>© 2026 EventHub. D4B Business Programming Project.</span>
      </div>
    </footer>
  );
}

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
