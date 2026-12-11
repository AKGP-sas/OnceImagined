import React from 'react';
import { BRAND } from '../config.js';

export default function Footer({ onOpenHire, onOpenApply }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ color: '#fff', marginBottom: 14 }}>
              <span className="brand-mark">T</span>
              <span>{BRAND.name}</span>
            </div>
            <p style={{ fontSize: '0.9rem', maxWidth: 320, marginBottom: 20 }}>
              The world’s top talent, on demand. Vetted software engineers, AI experts, designers,
              marketing specialists, and management consultants.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={onOpenHire}>
                Hire Top Talent
              </button>
              <button type="button" className="btn btn-outline-light" onClick={onOpenApply}>
                Apply as a Freelancer
              </button>
            </div>
          </div>

          <div>
            <h4>Hire Talent</h4>
            <ul>
              <li><a href="#meet-talent">Hire Freelance Developers</a></li>
              <li><a href="#meet-talent">Hire Freelance Designers</a></li>
              <li><a href="#meet-talent">Hire Marketing Experts</a></li>
              <li><a href="#meet-talent">Hire Management Consultants</a></li>
              <li><a href="#meet-talent">Hire Project Managers</a></li>
              <li><a href="#meet-talent">Hire Product Managers</a></li>
            </ul>
          </div>

          <div>
            <h4>Featured Skills</h4>
            <ul>
              <li><a href="#meet-talent">Node.js Developers</a></li>
              <li><a href="#meet-talent">React.js Developers</a></li>
              <li><a href="#ai-talent">AI &amp; LLM Engineers</a></li>
              <li><a href="#meet-talent">Python &amp; Data Engineers</a></li>
              <li><a href="#meet-talent">UI/UX Product Designers</a></li>
              <li><a href="#consulting">Cloud &amp; DevOps Architects</a></li>
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#top-3">Top 3% Screening</a></li>
              <li><a href="#consulting">Consulting &amp; Services</a></li>
              <li><a href="#clients">Client Stories</a></li>
              <li><a href="#collaborations">Engineering Blog</a></li>
              <li><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} {BRAND.legalName} All rights reserved.</div>
          <div style={{ display: 'flex', gap: 20 }}>
            <a href="#top">Privacy Policy</a>
            <a href="#top">Website Terms</a>
            <a href="#top">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
