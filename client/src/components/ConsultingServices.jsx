import React from 'react';
import { Cloud, Database, Compass, BarChart3, Shield, Smartphone } from 'lucide-react';

const SERVICES = [
  {
    icon: Smartphone,
    title: 'Application Services & Modernization',
    desc: 'Full-stack Node.js, React, and mobile engineering to build or modernize mission-critical products.'
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps Transformation',
    desc: 'AWS, GCP, Azure migrations, Kubernetes orchestration, and automated CI/CD pipelines.'
  },
  {
    icon: Database,
    title: 'Data & Analytics Engineering',
    desc: 'Modern data warehouses, real-time streaming, BI dashboards, and enterprise governance.'
  },
  {
    icon: Compass,
    title: 'Digital Strategy & Product Innovation',
    desc: 'Roadmapping, market validation, and agile delivery led by seasoned product leaders.'
  },
  {
    icon: BarChart3,
    title: 'Marketing & Revenue Consulting',
    desc: 'Full-funnel acquisition, attribution modeling, and CRM optimization for sustainable growth.'
  },
  {
    icon: Shield,
    title: 'Cybersecurity & Compliance',
    desc: 'Zero-trust architecture, penetration testing, SOC 2 readiness, and cloud security audits.'
  }
];

export default function ConsultingServices({ onOpenHire }) {
  return (
    <section id="consulting" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Explore Our Consulting &amp; Services</h2>
          <p>
            We offer a comprehensive, customizable portfolio of services that help you solve your
            business challenges and achieve your strategic goals.
          </p>
        </div>

        <div className="grid-3">
          {SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <div key={srv.title} className="card">
                <div className="icon-box">
                  <Icon size={24} />
                </div>
                <h3>{srv.title}</h3>
                <p style={{ marginBottom: 18 }}>{srv.desc}</p>
                <button
                  type="button"
                  className="nav-text-btn"
                  style={{ padding: 0, color: 'var(--blue-600)', fontWeight: 600 }}
                  onClick={() => onOpenHire(srv.title)}
                >
                  Request Consultation →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
