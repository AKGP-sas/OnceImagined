import React from 'react';
import { CheckCircle2, Sparkles, ExternalLink } from 'lucide-react';
import { BRAND } from '../config.js';

export default function AITalent({ aiTalent, onOpenHire }) {
  return (
    <section id="ai-talent" className="section section-navy">
      <div className="container">
        <div className="section-header">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              color: 'var(--green-500)',
              fontWeight: 700,
              fontSize: '0.84rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: 12
            }}
          >
            <Sparkles size={16} /> Artificial Intelligence Network
          </div>
          <h2>Top Talent from Leading AI Companies</h2>
          <p>
            {BRAND.name} has talent that hail from AI leaders like OpenAI, Anthropic, DeepMind,
            and Palantir.
          </p>
        </div>

        <div
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.16)',
            borderRadius: 'var(--radius-md)',
            padding: '22px 28px',
            marginBottom: 40,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16
          }}
        >
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--green-500)', fontWeight: 700 }}>
              FORBES • AUG 5, 2026
            </div>
            <div style={{ fontSize: '1.12rem', fontWeight: 600, marginTop: 4 }}>
              4 Top Google AI Minds Just Left—Their Next Move Defines The Talent War
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline-light"
            onClick={() => onOpenHire('AI / LLM Engineer')}
          >
            Hire AI Talent <ExternalLink size={16} />
          </button>
        </div>

        <div className="grid-4">
          {aiTalent.map((person) => (
            <div key={person.id} className="card talent-card">
              <div>
                <div className="talent-card-header">
                  <img src={person.avatar} alt={person.name} />
                  <div>
                    <span className="verified-badge">
                      <CheckCircle2 size={13} /> Verified Expert
                    </span>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: 2 }}>{person.name}</h3>
                    <div style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.72)' }}>
                      {person.role}
                    </div>
                  </div>
                </div>

                <div className="skill-tags">
                  {person.skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="prev-at"
                style={{ borderTopColor: 'rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.65)' }}
              >
                <span>Previously at</span>
                <strong style={{ color: '#fff' }}>{person.previousCompany}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
