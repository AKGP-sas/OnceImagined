import React from 'react';
import { CheckCircle2, Users } from 'lucide-react';
import { BRAND } from '../config.js';

const CATEGORIES = [
  'Developers',
  'Designers',
  'Marketing Experts',
  'Management Consultants',
  'Project Managers',
  'Product Managers',
  'Sales Experts'
];

export default function MeetTalent({
  selectedCategory,
  onSelectCategory,
  talentList,
  loading,
  onOpenHire
}) {
  return (
    <section id="meet-talent" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Meet Talent in Our Network</h2>
          <p>
            Explore verified specialists ready to join your team. Filter by discipline to view
            featured experts.
          </p>
        </div>

        <div className="tabs-row" role="tablist">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`tab-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--slate-500)', padding: '32px 0' }}>
            Loading verified talent...
          </p>
        ) : (
          <div className="grid-4">
            {talentList.map((person) => (
              <div key={person.id} className="card talent-card">
                <div>
                  <div className="talent-card-header">
                    <img src={person.avatar} alt={person.name} />
                    <div>
                      <span className="verified-badge">
                        <CheckCircle2 size={13} /> Verified Expert
                      </span>
                      <h3 style={{ fontSize: '1.05rem', marginBottom: 2 }}>{person.name}</h3>
                      <div style={{ fontSize: '0.84rem', color: 'var(--slate-500)' }}>
                        {person.role}
                      </div>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--slate-500)' }}>
                    EXPERTISE
                  </div>
                  <div className="skill-tags">
                    {person.skills.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="prev-at" style={{ marginBottom: 14 }}>
                    <span>Previously at</span>
                    <strong>{person.previousCompany}</strong>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ width: '100%' }}
                    onClick={() => onOpenHire(person.role)}
                  >
                    Hire {person.name.split(' ')[0]}
                  </button>
                </div>
              </div>
            ))}

            <div
              className="card"
              style={{
                background: 'linear-gradient(135deg, var(--navy-900), var(--blue-600))',
                color: '#fff',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center'
              }}
            >
              <Users size={38} style={{ marginBottom: 16, opacity: 0.9 }} />
              <h3 style={{ color: '#fff', marginBottom: 10 }}>
                Discover 30,000+ More Talent in the {BRAND.name} Network
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 22 }}>
                Tell us what you need and we will hand-select top candidates for your team.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => onOpenHire()}>
                Get Matched
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
