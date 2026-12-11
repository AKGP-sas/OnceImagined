import React from 'react';
import { Star } from 'lucide-react';
import { BRAND } from '../config.js';

export default function ClientSatisfaction({ testimonials, onOpenHire }) {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Our Clients’ Satisfaction is Our Top Priority</h2>
          <p>
            We have a reputation for helping clients around the world find success on their most
            important projects.
          </p>
        </div>

        <div className="stats-band">
          <div className="card">
            <div className="stat-value">140+</div>
            <div className="stat-label">Countries Served</div>
          </div>
          <div className="card">
            <div className="stat-value">35,000+</div>
            <div className="stat-label">Clients Served</div>
          </div>
          <div className="card">
            <div className="stat-value">4.9 / 5</div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 4,
                color: '#f59e0b',
                marginTop: 6
              }}
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={18} fill="#f59e0b" />
              ))}
            </div>
            <div className="stat-label">
              Clients rate {BRAND.name} based on 43,344 reviews
            </div>
          </div>
        </div>

        <div className="grid-3">
          {testimonials.map((item) => (
            <div key={item.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <p style={{ color: 'var(--slate-700)', fontSize: '0.96rem', marginBottom: 22 }}>
                “{item.quote}”
              </p>
              <div style={{ borderTop: '1px solid var(--slate-200)', paddingTop: 14 }}>
                <div style={{ fontWeight: 700, color: 'var(--navy-950)' }}>{item.author}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--slate-500)' }}>{item.title}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <button type="button" className="btn btn-primary btn-lg" onClick={onOpenHire}>
            Hire the Top 3% Now
          </button>
        </div>
      </div>
    </section>
  );
}
