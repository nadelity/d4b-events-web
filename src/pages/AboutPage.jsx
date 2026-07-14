import Layout from '../components/Layout.jsx';

// Replace these placeholders with the names and contributions of your group.
const TEAM_MEMBERS = [
  {
    name: 'Student name 1',
    contribution: 'Frontend development and interface design',
  },
  {
    name: 'Student name 2',
    contribution: 'Flask API, authentication, and business logic',
  },
  {
    name: 'Student name 3',
    contribution: 'Database design, testing, and Docker deployment',
  },
];

const FEATURES = [
  'Browse upcoming events and view event information',
  'Register online as a participant',
  'Secure administrator authentication',
  'View participants and registration details',
  'Edit or soft-cancel registrations',
];

const TECHNOLOGIES = ['React', 'Vite', 'Flask', 'MySQL', 'Docker', 'Swagger'];

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function AboutPage() {
  return (
    <Layout>
      <section className="about-hero">
        <div className="container about-hero-content">
          <span className="eyebrow"><span /> About our project</span>
          <h1>Making event registration simple and manageable</h1>
          <p>
            EventHub is an event registration web application created for the
            Business Programming course. It connects participants with events
            and gives organizers the tools needed to manage registrations.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="container about-grid">
          <article className="about-copy">
            <span className="section-label">The project</span>
            <h2>Option A — Event Registration Web App</h2>
            <p>
              Our goal was to develop a complete web application that covers
              the full event registration process. Visitors can discover an
              event and register, while the organization can securely manage
              participant information from an administration area.
            </p>
            <p>
              The project combines frontend development, REST API design,
              database management, authentication, testing, and containerized
              deployment.
            </p>
          </article>

          <aside className="course-card">
            <h3>Project information</h3>
            <dl>
              <div><dt>Course</dt><dd>Business Programming</dd></div>
              <div><dt>Project</dt><dd>Option A</dd></div>
              <div><dt>Academic year</dt><dd>2025–2026</dd></div>
              <div><dt>Application</dt><dd>EventHub</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="about-section about-section-soft">
        <div className="container">
          <div className="section-heading centered-heading">
            <span className="section-label">What it can do</span>
            <h2>One application for participants and organizers</h2>
          </div>
          <div className="feature-list">
            {FEATURES.map((feature, index) => (
              <div className="feature-item" key={feature}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="section-heading centered-heading">
            <span className="section-label">Our team</span>
            <h2>Created collaboratively</h2>
            <p>
              We worked together across the frontend, backend, database,
              testing, documentation, and deployment of the application.
            </p>
          </div>
          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => (
              <article className="team-card" key={member.name}>
                <div className="member-avatar" aria-hidden="true">
                  {initials(member.name)}
                </div>
                <h3>{member.name}</h3>
                <p>{member.contribution}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section technology-section">
        <div className="container technology-content">
          <div>
            <span className="section-label">Technology</span>
            <h2>Built as a complete full-stack application</h2>
          </div>
          <div className="technology-list">
            {TECHNOLOGIES.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
