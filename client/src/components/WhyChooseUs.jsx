import React, { useState } from 'react';
import { PlayCircle, X } from 'lucide-react';
import { BRAND } from '../config.js';

const STORIES = [
  {
    id: 'bridgestone',
    company: 'Bridgestone',
    title: 'Building a Next-Gen Global Mobility Platform',
    summary: 'How Bridgestone scaled its full-stack engineering velocity by 3x in 60 days.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=450&fit=crop'
  },
  {
    id: 'cavaliers',
    company: 'Cleveland Cavaliers',
    title: 'Reimagining the Fan Digital Experience',
    summary: 'Deploying top mobile and React engineers ahead of a championship season.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&h=450&fit=crop'
  },
  {
    id: 'csr',
    company: 'CSR Enterprise',
    title: 'Accelerating Cloud & AI Analytics',
    summary: 'From legacy monolith to real-time cloud architecture with zero downtime.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&h=450&fit=crop'
  },
  {
    id: 'usc',
    company: 'University of Southern California',
    title: 'Modernizing Research & Learning Systems',
    summary: 'Partnering with principal designers and Node.js engineers for campus-wide scale.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&h=450&fit=crop'
  },
  {
    id: 'calm',
    company: 'Wellness Tech Leader',
    title: 'Scaling Personalization with Machine Learning',
    summary: 'Shipping AI-powered recommendations to millions of daily active subscribers.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&h=450&fit=crop'
  },
  {
    id: 'fintech',
    company: 'Global FinTech',
    title: 'Launching Real-Time Payments Across 40 Markets',
    summary: 'Delivering SOC 2 compliant infrastructure on an aggressive enterprise timeline.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=450&fit=crop'
  }
];

export default function WhyChooseUs() {
  const [activeStory, setActiveStory] = useState(null);

  return (
    <section id="clients" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Why Organizations Choose {BRAND.name}</h2>
          <p>
            Discover the many ways in which our clients have embraced the benefits of working with{' '}
            {BRAND.name}.
          </p>
        </div>

        <div className="grid-3">
          {STORIES.map((story) => (
            <div
              key={story.id}
              className="video-card"
              style={{ backgroundImage: `url(${story.image})` }}
              onClick={() => setActiveStory(story)}
            >
              <div style={{ fontSize: '0.78rem', fontWeight: 700, opacity: 0.85, textTransform: 'uppercase' }}>
                {story.company}
              </div>
              <h3 style={{ fontSize: '1.12rem', marginTop: 4 }}>{story.title}</h3>
              <div className="play-badge">
                <PlayCircle size={18} /> Watch the video
              </div>
            </div>
          ))}
        </div>

        <blockquote
          style={{
            marginTop: 44,
            padding: '28px 32px',
            background: 'var(--blue-50)',
            borderLeft: '4px solid var(--blue-600)',
            borderRadius: '0 var(--radius-md) var(--radius-md) 0',
            fontSize: '1.15rem',
            fontWeight: 500,
            color: 'var(--navy-950)'
          }}
        >
          “We’re known as a high-skilled marketplace, and we see an acute pain point within that
          area — {BRAND.name} consistently delivers top-tier execution.”
        </blockquote>
      </div>

      {activeStory && (
        <div className="modal-backdrop" onClick={() => setActiveStory(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close"
              onClick={() => setActiveStory(null)}
            >
              <X size={18} />
            </button>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--blue-600)' }}>
              CLIENT STORY • {activeStory.company}
            </div>
            <h3 style={{ fontSize: '1.35rem', margin: '8px 0 14px' }}>{activeStory.title}</h3>
            <img
              src={activeStory.image}
              alt={activeStory.title}
              style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 10, marginBottom: 16 }}
            />
            <p style={{ color: 'var(--slate-700)' }}>{activeStory.summary}</p>
          </div>
        </div>
      )}
    </section>
  );
}
