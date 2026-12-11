import React from 'react';
import { Award } from 'lucide-react';
import { BRAND } from '../config.js';

const RANKINGS = [
  { rank: '#1', label: 'Highest Ranked Across All Industries', type: 'all' },
  { rank: '#2', label: 'Global Enterprise Leader', type: 'all' },
  { rank: '#3', label: 'Fortune 500 Tech Innovator', type: 'all' },
  { rank: '#11', label: `${BRAND.name} — #1 Professional Services Firm`, type: 'highlight' },
  { rank: '#12', label: 'Leading Global Manufacturer', type: 'all' },
  { rank: '#33', label: 'Other Professional Services', type: 'peer' },
  { rank: '#39', label: 'Other Professional Services', type: 'peer' },
  { rank: '#66', label: 'Other Professional Services', type: 'peer' },
  { rank: '#80', label: 'Other Professional Services', type: 'peer' },
  { rank: '#101', label: 'Other Professional Services', type: 'peer' }
];

const METHODOLOGY = [
  {
    num: 1,
    title: 'Likelihood of Recommendation',
    desc: 'How likely the respondent is to recommend the selected company to others.'
  },
  {
    num: 2,
    title: 'Ease of Doing Business',
    desc: 'Measures the convenience of interaction with the company and efficiency of processes.'
  },
  {
    num: 3,
    title: 'Value for Money',
    desc: 'Measures the company’s cost-effectiveness and quality relative to price.'
  },
  {
    num: 4,
    title: 'Consistency of Deliverables',
    desc: 'Measures whether the company consistently meets or exceeds expectations in quality and timeliness of deliverables.'
  },
  {
    num: 5,
    title: 'Reputation for Dependability',
    desc: 'Measures the company’s ability to consistently fulfill commitments and maintain customer trust.'
  }
];

export default function ReliabilityRanking() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              color: 'var(--blue-600)',
              fontWeight: 700,
              fontSize: '0.86rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: 12
            }}
          >
            <Award size={18} /> Newsweek &amp; Statista 2026
          </div>
          <h2>{BRAND.name} Ranked #1 Most Reliable Professional Services Company in America</h2>
          <p>
            Newsweek and Statista’s rankings were based on an independent survey of more than 2,400
            decision-makers at Fortune 500s. Ranked #11 overall — the highest-ranked professional
            services firm.
          </p>
        </div>

        <div className="ranking-layout">
          <div className="ranking-board">
            <h3 style={{ marginBottom: 16, fontSize: '1.05rem', color: 'var(--navy-950)' }}>
              Most Reliable Companies in America 2026
            </h3>
            {RANKINGS.map((row) => (
              <div
                key={row.rank}
                className={`ranking-row ${row.type === 'highlight' ? 'highlight' : ''}`}
              >
                <div>
                  <span className="rank-num">{row.rank}</span>
                  <span>{row.label}</span>
                </div>
                {row.type === 'highlight' && (
                  <span
                    style={{
                      fontSize: '0.75rem',
                      background: 'var(--green-500)',
                      padding: '3px 9px',
                      borderRadius: 999
                    }}
                  >
                    #1 in Category
                  </span>
                )}
              </div>
            ))}
          </div>

          <div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: 24, color: 'var(--navy-950)' }}>
              Methodology for the Rankings
            </h3>
            {METHODOLOGY.map((m) => (
              <div key={m.num} className="methodology-item">
                <div className="methodology-num">{m.num}</div>
                <div>
                  <h4 style={{ fontSize: '1rem', marginBottom: 4, color: 'var(--navy-950)' }}>
                    {m.title}
                  </h4>
                  <p style={{ fontSize: '0.92rem', color: 'var(--slate-500)' }}>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
