import React from 'react';
import { Cpu, Layers, TrendingUp, Briefcase } from 'lucide-react';
import { BRAND } from '../config.js';

const SOLUTIONS = [
  {
    icon: Cpu,
    title: 'AI & Technology Solutions',
    desc: 'End-to-end engineering, LLM integration, cloud architecture, and modernization led by principal engineers.'
  },
  {
    icon: Layers,
    title: 'Product & Experience Design',
    desc: 'From zero-to-one product discovery to enterprise design systems that accelerate conversion and adoption.'
  },
  {
    icon: TrendingUp,
    title: 'Growth & Marketing Execution',
    desc: 'Performance media, SEO, brand strategy, and revenue operations tailored to measurable business outcomes.'
  },
  {
    icon: Briefcase,
    title: 'Management Consulting',
    desc: 'M&A advisory, FP&A modeling, market entry, and operational transformation from former MBB leaders.'
  }
];

export default function Solutions({ onOpenHire }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>High-impact Solutions Executed by World-class Leadership and Talent</h2>
          <p>
            {BRAND.name} solves complex business challenges with outcome-oriented services and
            solutions tailored to your needs. From technology to marketing to management
            consulting, we offer everything you need to achieve your goals.
          </p>
        </div>

        <div className="grid-4">
          {SOLUTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="card">
                <div className="icon-box">
                  <Icon size={24} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <button type="button" className="btn btn-blue" onClick={onOpenHire}>
            Explore Tailored Solutions
          </button>
        </div>
      </div>
    </section>
  );
}
