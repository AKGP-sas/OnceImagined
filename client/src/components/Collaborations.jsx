import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Collaborations({ articles, onOpenHire }) {
  return (
    <section id="collaborations" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Collaborations With Leading Brands</h2>
          <p>
            We collaborate with a number of top-tier companies on imagining the future of work and
            publishing engineering &amp; leadership insights.
          </p>
        </div>

        <div className="grid-2" style={{ marginBottom: 40 }}>
          {articles.map((art) => (
            <article
              key={art.id}
              className="card"
              style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              <img
                src={art.image}
                alt={art.title}
                style={{ width: '100%', height: 220, objectFit: 'cover' }}
              />
              <div style={{ padding: 26 }}>
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--blue-600)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em'
                  }}
                >
                  {art.category} • {art.readTime}
                </span>
                <h3 style={{ marginTop: 8, marginBottom: 10 }}>{art.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)' }}>By {art.author}</p>
              </div>
            </article>
          ))}
        </div>

        <div
          style={{
            background: 'var(--navy-900)',
            color: '#fff',
            borderRadius: 'var(--radius-lg)',
            padding: '32px 36px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.45rem', marginBottom: 4 }}>Top talent is in high demand.</h3>
            <p style={{ color: 'rgba(255,255,255,0.78)' }}>
              Get matched with vetted Node.js, React, AI, and design experts in under 48 hours.
            </p>
          </div>
          <button type="button" className="btn btn-primary btn-lg" onClick={onOpenHire}>
            Start Hiring <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
