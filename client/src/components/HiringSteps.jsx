import React from 'react';

const STEPS = [
  {
    num: '1',
    title: 'Talk to One of Our Industry Experts',
    desc: 'An expert on our team will work with you to understand your goals, technical needs, and team dynamics.'
  },
  {
    num: '2',
    title: 'Work With Hand-Selected Talent',
    desc: "Within days, we'll introduce you to the right talent for your project. Average time to match is under 24 hours."
  },
  {
    num: '3',
    title: 'The Right Fit, Guaranteed',
    desc: 'Work with your new team member on a trial basis (pay only if satisfied), ensuring you hire the right people for the job.'
  }
];

export default function HiringSteps({ onOpenHire }) {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Hiring Made Easy</h2>
          <p>Three streamlined steps to go from requirements to a world-class team.</p>
        </div>

        <div className="grid-3">
          {STEPS.map((step) => (
            <div key={step.num} className="card step-card">
              <div className="step-circle">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button type="button" className="btn btn-primary btn-lg" onClick={onOpenHire}>
            Start Hiring Today
          </button>
        </div>
      </div>
    </section>
  );
}
