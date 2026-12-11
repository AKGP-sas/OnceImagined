import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Box,
  Code2,
  Layers,
  Layout,
  Palette,
  Server,
  Sparkles,
  Star,
  X
} from 'lucide-react';
import { BRAND } from './config.js';
import { CLIENT_REVIEWS, PORTFOLIO_PROJECTS, TEAM_MEMBERS } from '../../server/data/studio.js';

function Stars({ count = 5 }) {
  return (
    <span className="star-row" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={15}
          color="#1e6c93"
          fill={i < count ? '#1e6c93' : 'none'}
        />
      ))}
    </span>
  );
}

const FILTERS = ['All', 'Web', 'Design'];

const MEMBER_PROFILES = {
  'member-1': {
    intro:
      'Sets the visual direction for every brand and interface, and stays with the work from the first sketch through the screens people use.',
    focus: ['Brand', 'UI/UX', 'Direction']
  },
  'member-2': {
    intro:
      'Builds the React and Node.js products clients ship, and keeps the interface and the API moving as one piece.',
    focus: ['React', 'Node.js', 'Next.js']
  },
  'member-3': {
    intro:
      'Shapes the APIs and data layer behind the product, so payments, email, and the database stay clear and reliable.',
    focus: ['APIs', 'PostgreSQL', 'Django']
  },
  'member-4': {
    intro:
      'Turns complex flows into clear interfaces, and builds the design system the rest of the studio can share.',
    focus: ['Product UI', 'Systems', 'Web']
  },
  'member-5': {
    intro:
      'Shapes logos, print, and the visual details people remember, from packaging to the last brand asset.',
    focus: ['Logos', 'Print', '3D']
  }
};

const CAPABILITIES = [
  {
    icon: Code2,
    title: 'Full-Stack Web Apps',
    desc: 'Fast, maintainable React frontends and Node.js backends built for production.'
  },
  {
    icon: Layout,
    title: 'Hospitality & Brand Sites',
    desc: 'Responsive websites with menus, ordering flows, and crisp visual storytelling.'
  },
  {
    icon: Palette,
    title: 'Brand Identity & Logos',
    desc: 'Distinctive logos, packaging, print menus, and complete visual systems.'
  },
  {
    icon: Layers,
    title: 'UI / UX & Design Systems',
    desc: 'Clean digital interfaces, interactive prototypes, and scalable component kits.'
  },
  {
    icon: Box,
    title: '3D Art & Game Assets',
    desc: 'Stylized 3D character models, animations, and VFX ready for interactive worlds.'
  },
  {
    icon: Server,
    title: 'API & Backend Systems',
    desc: 'REST APIs, Stripe payments, SendGrid, Maps, and PostgreSQL architecture.'
  }
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery & Direction',
    desc: 'We align on your business goals, brand direction, and technical requirements from day one.',
    image: '/images/process/step-1.jpg'
  },
  {
    num: '02',
    title: 'Design & Engineering',
    desc: 'Designers and engineers work side-by-side to craft clean UI and fast Node.js + React code.',
    image: '/images/process/step-2.jpg'
  },
  {
    num: '03',
    title: 'Launch & Iterate',
    desc: 'We deploy polished, responsive products and help you scale with confidence.',
    image: '/images/process/step-3.jpg'
  }
];

export default function App() {
  const [services, setServices] = useState([]);
  const [team, setTeam] = useState(TEAM_MEMBERS);
  const [reviews, setReviews] = useState(CLIENT_REVIEWS);
  const [activeMemberIdx, setActiveMemberIdx] = useState(0);
  const [allProjects, setAllProjects] = useState(PORTFOLIO_PROJECTS);
  const [featuredWorkIdx, setFeaturedWorkIdx] = useState(0);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    service: 'Web & Design',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    Promise.all([
      fetch('/api/studio').then((r) => r.json()),
      fetch('/api/projects?category=All').then((r) => r.json())
    ])
      .then(([studio, proj]) => {
        setServices(studio.services || []);
        setTeam(TEAM_MEMBERS);
        setReviews(CLIENT_REVIEWS.length ? CLIENT_REVIEWS : studio.reviews || []);
        setAllProjects(PORTFOLIO_PROJECTS.length ? PORTFOLIO_PROJECTS : proj || []);
      })
      .catch((err) => console.error('Failed to load studio data:', err));
  }, []);

  const visibleProjects = allProjects.filter(
    (project) => activeFilter === 'All' || project.category === activeFilter
  );

  useEffect(() => {
    if (team.length <= 1) return undefined;
    const t = setInterval(() => {
      setActiveMemberIdx((prev) => (prev + 1) % team.length);
    }, 4500);
    return () => clearInterval(t);
  }, [team.length]);

  useEffect(() => {
    if (allProjects.length <= 1) return undefined;
    const t = setInterval(() => {
      setFeaturedWorkIdx((prev) => (prev + 1) % allProjects.length);
    }, 5500);
    return () => clearInterval(t);
  }, [allProjects.length]);

  async function handleContactSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg({ type: '', text: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setStatusMsg({ type: 'success', text: data.message });
      setForm({ name: '', email: '', service: 'Web & Design', message: '' });
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  const featuredWork = allProjects[featuredWorkIdx] || allProjects[0];

  return (
    <div id="top" className="page-shell">
      {/* Floating Warm Glass Pill Navigation */}
      <div className="nav-wrap">
        <nav className="floating-nav">
          <a href="#top" className="wordmark">
            <span className="wordmark-badge">O</span>
            <span>{BRAND.name}</span>
          </a>

          <ul className="nav-links">
            <li><a href="#work">Work</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#process">Process</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <a href="#contact" className="btn btn-warm">
            Start a Project <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>

      <main>
        {/* Bright Warm Bento Hero */}
        <section className="bento-hero">
          <div className="container">
            <div className="hero-top-center">
              <div className="status-pill">
                <span className="status-dot" />
                {BRAND.name} • Web, Design &amp; AI
              </div>
              <h1>
                Digital products &amp; <span>modern brands</span> built to stand out.
              </h1>
              <p className="hero-lead">
                We design and build websites, brand systems, and AI-powered products — with Node.js,
                React, Next.js, and Django at the core.
              </p>
              <div className="hero-cta-group">
                <a href="#work" className="btn btn-warm btn-lg">
                  Explore Portfolio <ArrowUpRight size={17} />
                </a>
                <a href="#reviews" className="btn btn-outline btn-lg">
                  Client Reviews
                </a>
              </div>
            </div>

            {/* Asymmetric Bento Showcase */}
            <div className="bento-grid">
              {/* Large Live Portfolio Tile */}
              {featuredWork && (
                <div
                  className="bento-tile bento-featured-work"
                  onClick={() => setSelectedProject(featuredWork)}
                >
                  <img
                    key={featuredWork.id}
                    src={featuredWork.image}
                    alt={featuredWork.title}
                    className="bento-featured-img"
                  />
                  <div className="bento-featured-overlay">
                    <span className="bento-tag" style={{ color: '#d6d3d1' }}>
                      Featured {featuredWork.category}
                    </span>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        gap: 16
                      }}
                    >
                      <div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 500, letterSpacing: '-0.01em', color: '#fff', marginBottom: 4 }}>
                          {featuredWork.title}
                        </h3>
                        <p
                          style={{
                            fontSize: '0.9rem',
                            color: 'rgba(255,255,255,0.82)',
                            maxWidth: 480
                          }}
                        >
                          {featuredWork.summary}
                        </p>
                      </div>
                      <span
                        className="btn"
                        style={{
                          flexShrink: 0,
                          background: 'rgba(255,255,255,0.16)',
                          color: '#fff',
                          borderColor: 'rgba(255,255,255,0.35)'
                        }}
                      >
                        Inspect <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Live Auto-Rotating Team Bento Tile */}
              {team.length > 0 && (
                <div className="bento-tile bento-team-tile">
                  {(() => {
                    const member = team[activeMemberIdx] || team[0];
                    const profile = MEMBER_PROFILES[member.id] || {
                      intro: member.specialty,
                      focus: [member.specialty]
                    };
                    return (
                      <>
                        <div className="team-roster-head">
                          <span className="bento-tag">Introducing</span>
                          <span className="team-count">
                            {activeMemberIdx + 1} / {team.length}
                          </span>
                        </div>
                        <div className="team-spotlight">
                          <img
                            key={member.id}
                            src={member.photo}
                            alt={member.name}
                            className="team-portrait"
                          />
                          <div>
                            <p className="team-kicker">{member.specialty}</p>
                            <h3>{member.name}</h3>
                            <p className="team-role">{member.role}</p>
                            <Stars count={member.stars || 5} />
                          </div>
                        </div>
                        <p className="team-bio">{profile.intro}</p>
                        <div className="team-focus">
                          {profile.focus.map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                        <div className="team-switcher">
                          {team.map((person, idx) => (
                            <button
                              key={person.id}
                              type="button"
                              className={idx === activeMemberIdx ? 'active' : ''}
                              onClick={() => setActiveMemberIdx(idx)}
                              title={person.name}
                            >
                              <img src={person.photo} alt="" />
                            </button>
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}

            </div>

            <div className="skill-band" aria-label="Studio skills">
              <article className="skill-card skill-card-stack">
                <div className="skill-card-top">
                  <span className="skill-index">01</span>
                  <span className="skill-icon">
                    <Code2 size={18} />
                  </span>
                </div>
                <ul className="skill-stack">
                  <li>
                    <Code2 size={16} />
                    <span>Node + React</span>
                  </li>
                  <li>
                    <Layers size={16} />
                    <span>Next.js</span>
                  </li>
                  <li>
                    <Server size={16} />
                    <span>Django</span>
                  </li>
                </ul>
              </article>
              <article className="skill-card">
                <div className="skill-card-top">
                  <span className="skill-index">02</span>
                  <span className="skill-icon">
                    <Layout size={18} />
                  </span>
                </div>
                <h3>Web</h3>
                <p>Sites and product platforms with a clear structure and fast pages.</p>
                <div className="skill-tags">
                  <span>Sites</span>
                  <span>Apps</span>
                  <span>Platforms</span>
                </div>
              </article>
              <article className="skill-card">
                <div className="skill-card-top">
                  <span className="skill-index">03</span>
                  <span className="skill-icon">
                    <Palette size={18} />
                  </span>
                </div>
                <h3>Design</h3>
                <p>Brands, interfaces, and visual systems with a calm, considered feel.</p>
                <div className="skill-tags">
                  <span>Brand</span>
                  <span>UI</span>
                  <span>Identity</span>
                </div>
              </article>
              <article className="skill-card">
                <div className="skill-card-top">
                  <span className="skill-index">04</span>
                  <span className="skill-icon">
                    <Sparkles size={18} />
                  </span>
                </div>
                <h3>AI</h3>
                <p>Useful product intelligence, placed inside the experience itself.</p>
                <div className="skill-tags">
                  <span>Product AI</span>
                  <span>Flows</span>
                  <span>Assist</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Portfolio Gallery */}
        <section id="work" className="section section-warm">
          <div className="container">
            <div className="section-head-row">
              <div>
                <span className="eyebrow">Selected Work</span>
                <h2>Studio Portfolio</h2>
              </div>

              <div className="filter-pills" role="tablist" aria-label="Filter projects">
                {FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === cat}
                    className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                    onClick={() => setActiveFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="portfolio-grid">
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="work-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="work-thumb">
                    <img src={project.image} alt={project.title} />
                  </div>
                  <div className="work-body">
                    <div className="work-meta">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="chip-row">
                      {project.deliverables.map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Services & Capabilities */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-head-row">
              <div>
                <span className="eyebrow">Capabilities</span>
                <h2>Web &amp; Design Services</h2>
                <p className="section-sub">
                  Design and engineering under one roof — built for clarity, speed, and visual
                  impact.
                </p>
              </div>
            </div>

            <div className="service-stage">
              {services.map((srv) => {
                const Icon = srv.id === 'web' ? Code2 : Palette;
                return (
                  <article key={srv.id} className="service-panel">
                    <div className="service-panel-top">
                      <span className="service-num">{srv.number}</span>
                      <span className="skill-icon">
                        <Icon size={18} />
                      </span>
                    </div>
                    <h3>{srv.title}</h3>
                    <p>{srv.summary}</p>
                    <ol className="service-points">
                      {srv.capabilities.map((cap, index) => (
                        <li key={cap}>
                          <span>{String(index + 1).padStart(2, '0')}</span>
                          {cap}
                        </li>
                      ))}
                    </ol>
                  </article>
                );
              })}
            </div>

            <div className="offer-board">
              {CAPABILITIES.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="offer-cell">
                    <div className="offer-cell-top">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <Icon size={16} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Visual Process Section */}
        <section id="process" className="section section-warm">
          <div className="container">
            <div className="section-head-row">
              <div>
                <span className="eyebrow">How We Work</span>
                <h2>From Concept to Launch</h2>
                <p className="section-sub">
                  Weekly live previews, direct collaboration with builders, and clean delivery.
                </p>
              </div>
            </div>

            <div className="grid-3">
              {PROCESS_STEPS.map((step) => (
                <div key={step.num} className="process-card">
                  <div className="process-img-wrap">
                    <img src={step.image} alt={step.title} />
                    <span className="step-pill">{step.num}</span>
                  </div>
                  <div style={{ padding: '22px 24px 26px' }}>
                    <h3 style={{ fontSize: '1.18rem', marginBottom: 8 }}>{step.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Reviews Section */}
        <section id="reviews" className="section">
          <div className="container">
            <div className="section-head-row">
              <div>
                <span className="eyebrow">Client Reviews</span>
                <h2>What Our Clients Say</h2>
                <p className="section-sub">
                  Notes from founders and teams who hired {BRAND.name} for web and design work.
                </p>
              </div>
            </div>

            <div className="grid-3">
              {reviews.map((rev) => (
                <div key={rev.id} className="review-card">
                  <div>
                    <Stars count={rev.rating || 5} />
                    <p style={{ color: 'var(--text)', fontSize: '0.96rem', lineHeight: 1.65, marginTop: 14 }}>
                      “{rev.quote}”
                    </p>
                  </div>

                  <div className="review-author">
                    <img src={rev.photo} alt={rev.name} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--text)' }}>
                        {rev.name}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {rev.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Bento */}
        <section id="contact" className="section section-warm">
          <div className="container contact-bento">
            <div>
              <span className="eyebrow">Start a Project</span>
              <h2>Let’s build something remarkable together.</h2>
              <p className="section-sub" style={{ marginBottom: 24 }}>
                Share your website, app, or brand design idea and our studio will reply with a clear
                plan and timeline.
              </p>
              <a href={`mailto:${BRAND.email}`} style={{ color: 'var(--warm-coral)', fontWeight: 600 }}>
                {BRAND.email}
              </a>
            </div>

            <form className="warm-card" onSubmit={handleContactSubmit}>
              <div className="field">
                <label>Your Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Doe"
                />
              </div>
              <div className="field">
                <label>Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                />
              </div>
              <div className="field">
                <label>Service Needed</label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option>Web &amp; Design</option>
                  <option>Web Development</option>
                  <option>Design</option>
                </select>
              </div>
              <div className="field">
                <label>Project Details</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your project, goals, and timeline..."
                />
              </div>

              {statusMsg.text && (
                <div
                  style={{
                    marginBottom: 14,
                    padding: '10px 14px',
                    borderRadius: 10,
                    fontSize: '0.86rem',
                    background: statusMsg.type === 'success' ? '#ecfdf5' : '#fef2f2',
                    color: statusMsg.type === 'success' ? '#065f46' : '#991b1b'
                  }}
                >
                  {statusMsg.text}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-warm btn-lg"
                style={{ width: '100%' }}
                disabled={submitting}
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Warm Footer */}
      <footer className="studio-footer">
        <div className="container footer-row">
          <div className="wordmark" style={{ fontSize: '1.08rem' }}>
            <span className="wordmark-badge">O</span>
            <span>{BRAND.name}</span>
          </div>
          <div>© {new Date().getFullYear()} {BRAND.name} • Web &amp; Design Studio</div>
          <a href={`mailto:${BRAND.email}`} style={{ color: 'var(--warm-coral)', fontWeight: 600 }}>
            {BRAND.email}
          </a>
        </div>
      </footer>

      {/* Project Lightbox Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close"
              onClick={() => setSelectedProject(null)}
            >
              <X size={18} />
            </button>
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              style={{
                width: '100%',
                maxHeight: 460,
                objectFit: 'contain',
                background: '#f3f4f5',
                display: 'block'
              }}
            />
            <div style={{ padding: 28 }}>
              <div className="work-meta">
                <span>{selectedProject.category}</span>
                <span>{selectedProject.year}</span>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 500, letterSpacing: '-0.01em', color: 'var(--text)', marginBottom: 10 }}>
                {selectedProject.title}
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
                {selectedProject.summary}
              </p>
              <div className="chip-row">
                {selectedProject.deliverables.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
