import AdminLoginPage from './pages/AdminLoginPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import AdminParticipantsPage from './pages/AdminParticipantsPage.jsx';
import AdminRegistrationPage from './pages/AdminRegistrationPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import EventPage from './pages/EventPage.jsx';
import HomePage from './pages/HomePage.jsx';

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const eventMatch = path.match(/^\/event\/(\d+)$/);
  const adminEventMatch = path.match(/^\/admin\/events\/(\d+)\/registrations$/);
  const adminRegistrationMatch = path.match(/^\/admin\/registrations\/(\d+)$/);

  if (path === '/admin/login') {
    return <AdminLoginPage />;
  }

  if (path === '/about') {
    return <AboutPage />;
  }

  if (path === '/admin') {
    return <AdminDashboardPage />;
  }

  if (adminEventMatch) {
    return <AdminParticipantsPage eventId={Number(adminEventMatch[1])} />;
  }

  if (adminRegistrationMatch) {
    return (
      <AdminRegistrationPage
        registrationId={Number(adminRegistrationMatch[1])}
      />
    );
  }

  if (eventMatch) {
    return <EventPage eventId={Number(eventMatch[1])} />;
  }

  return <HomePage />;
}

export default App;
