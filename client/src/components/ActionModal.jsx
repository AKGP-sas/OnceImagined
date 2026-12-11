import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../config.js';

export default function ActionModal({ mode, defaultRole, onClose }) {
  const isHire = mode === 'hire';
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    roleNeeded: defaultRole || 'Full-Stack Node.js + React Developer',
    commitment: 'Full-time (40 hrs/wk)',
    details: '',
    primarySkill: 'Node.js & React Engineering',
    yearsExperience: '5–8 years',
    portfolioUrl: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const endpoint = isHire ? '/api/hire' : '/api/apply';
      const payload = isHire
        ? {
            name: form.name,
            email: form.email,
            company: form.company,
            roleNeeded: form.roleNeeded,
            commitment: form.commitment,
            details: form.details
          }
        : {
            name: form.name,
            email: form.email,
            primarySkill: form.primarySkill,
            yearsExperience: form.yearsExperience,
            portfolioUrl: form.portfolioUrl
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Submission failed');
      }
      setSuccessMsg(data.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
          <X size={18} />
        </button>

        {successMsg ? (
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <CheckCircle2 size={48} color="var(--green-500)" style={{ marginBottom: 14 }} />
            <h3 style={{ fontSize: '1.35rem', marginBottom: 10 }}>Request Confirmed</h3>
            <p style={{ color: 'var(--slate-700)', marginBottom: 24 }}>{successMsg}</p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <h3 style={{ fontSize: '1.4rem', marginBottom: 6, color: 'var(--navy-950)' }}>
              {isHire ? `Hire the Top 3% with ${BRAND.name}` : `Apply to Join ${BRAND.name}`}
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--slate-500)', marginBottom: 22 }}>
              {isHire
                ? 'Tell us about your project and we will match you with vetted talent in under 24 hours.'
                : 'Join an exclusive global network of senior engineers, designers, and consultants.'}
            </p>

            {error && (
              <div
                style={{
                  background: '#fef2f2',
                  color: '#b91c1c',
                  padding: '10px 14px',
                  borderRadius: 8,
                  fontSize: '0.88rem',
                  marginBottom: 16
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Morgan"
                />
              </div>

              <div className="form-group">
                <label>{isHire ? 'Work Email *' : 'Email Address *'}</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@company.com"
                />
              </div>

              {isHire ? (
                <>
                  <div className="form-group">
                    <label>Company Name</label>
                    <input
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Acme Corp"
                    />
                  </div>
                  <div className="form-group">
                    <label>Role / Skill Needed *</label>
                    <input
                      required
                      value={form.roleNeeded}
                      onChange={(e) => setForm({ ...form, roleNeeded: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Engagement Type</label>
                    <select
                      value={form.commitment}
                      onChange={(e) => setForm({ ...form, commitment: e.target.value })}
                    >
                      <option>Full-time (40 hrs/wk)</option>
                      <option>Part-time (20 hrs/wk)</option>
                      <option>Hourly / Advisory</option>
                      <option>Managed Team</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Project Details</label>
                    <textarea
                      rows={3}
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      placeholder="Briefly describe your goals, timeline, and tech stack..."
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="form-group">
                    <label>Primary Skill *</label>
                    <input
                      required
                      value={form.primarySkill}
                      onChange={(e) => setForm({ ...form, primarySkill: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Years of Experience</label>
                    <select
                      value={form.yearsExperience}
                      onChange={(e) => setForm({ ...form, yearsExperience: e.target.value })}
                    >
                      <option>3–5 years</option>
                      <option>5–8 years</option>
                      <option>8–12 years</option>
                      <option>12+ years</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>LinkedIn / GitHub / Portfolio URL</label>
                    <input
                      value={form.portfolioUrl}
                      onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                      placeholder="https://github.com/username"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                style={{ width: '100%', marginTop: 6 }}
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : isHire ? 'Get Matched With Talent' : 'Submit Application'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
