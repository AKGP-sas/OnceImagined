import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { BRAND } from '../config.js';

export default function Hero({ heroTalent, onOpenHire }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const featured = heroTalent[activeIndex] || heroTalent[0];

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <h1>
              Hire the <span>Top 3%</span> of Freelance Talent
            </h1>
            <p className="hero-sub">
              {BRAND.name} is an exclusive network of the top freelance AI experts, software
              developers, designers, marketing experts, management consultants, product managers,
              and project managers in the world. Top companies hire {BRAND.name} freelancers for
              their most important projects.
            </p>
            <div className="hero-cta-row">
              <button type="button" className="btn btn-primary btn-lg" onClick={onOpenHire}>
                Hire Top Talent <ArrowRight size={18} />
              </button>
              <a href="#meet-talent" className="btn btn-outline btn-lg">
                Browse Network
              </a>
            </div>
          </div>

          {featured && (
            <div className="hero-featured-card">
              <div className="hero-card-top">
                <img src={featured.avatar} alt={featured.name} className="hero-avatar" />
                <div>
                  <span className="verified-badge">
                    <CheckCircle2 size={14} /> Verified Expert in {featured.verifiedField}
                  </span>
                  <h3>{featured.name}</h3>
                  <div className="hero-role">{featured.role}</div>
                </div>
              </div>
              <p className="hero-bio">{featured.bio}</p>
              <div className="prev-at">
                <span>Previously at</span>
                <strong>{featured.previousCompany}</strong>
              </div>
            </div>
          )}
        </div>

        <div className="hero-talent-strip" role="tablist" aria-label="Featured talent">
          {heroTalent.map((person, idx) => (
            <button
              key={person.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`talent-pill ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              <img src={person.avatar} alt={person.name} />
              <div>
                <div className="talent-pill-name">{person.name}</div>
                <div className="talent-pill-role">{person.role}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="trusted-bar">
          <span className="trusted-label">Trusted by leading brands and startups</span>
          <div className="trusted-logos">
            <span>KraftHeinz</span>
            <span>Bridgestone</span>
            <span>Duolingo</span>
            <span>Shopify</span>
            <span>USC</span>
            <span>Cleveland Cavaliers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
