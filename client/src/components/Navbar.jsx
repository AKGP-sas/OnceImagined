import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../config.js';

export default function Navbar({ onOpenHire, onOpenApply }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#" className="brand-logo">
          <span className="brand-mark">T</span>
          <span>{BRAND.name}</span>
        </a>

        <ul className="nav-links">
          <li><a href="#top-3">Top 3%</a></li>
          <li><a href="#talent-categories">Hire Talent</a></li>
          <li><a href="#consulting">Consulting &amp; Services</a></li>
          <li><a href="#clients">Clients</a></li>
          <li><a href="#collaborations">Blog</a></li>
          <li><a href="#ai-talent">AI Talent</a></li>
        </ul>

        <div className="nav-actions">
          <button type="button" className="nav-text-btn" onClick={onOpenApply}>
            Apply as a Freelancer
          </button>
          <button type="button" className="btn btn-primary" onClick={onOpenHire}>
            Hire Top Talent
          </button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          style={{
            background: '#fff',
            borderTop: '1px solid var(--slate-200)',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}
        >
          <a href="#top-3" onClick={() => setMobileOpen(false)}>Top 3%</a>
          <a href="#talent-categories" onClick={() => setMobileOpen(false)}>Hire Talent</a>
          <a href="#consulting" onClick={() => setMobileOpen(false)}>Consulting &amp; Services</a>
          <a href="#clients" onClick={() => setMobileOpen(false)}>Clients</a>
          <a href="#collaborations" onClick={() => setMobileOpen(false)}>Blog</a>
          <a href="#ai-talent" onClick={() => setMobileOpen(false)}>AI Talent</a>
          <hr style={{ border: 'none', borderTop: '1px solid var(--slate-200)' }} />
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setMobileOpen(false);
              onOpenApply();
            }}
          >
            Apply as a Freelancer
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setMobileOpen(false);
              onOpenHire();
            }}
          >
            Hire Top Talent
          </button>
        </div>
      )}
    </header>
  );
}
