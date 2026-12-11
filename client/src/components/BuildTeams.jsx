import React from 'react';
import { Zap, ShieldCheck, Rocket, Award } from 'lucide-react';
import { BRAND } from '../config.js';

const PILLARS = [
  {
    icon: Zap,
    title: 'Hire Quickly',
    desc: 'Hire in under 48 hours. Scale up or down, no strings attached. We offer flexible engagements from hourly to full-time.'
  },
  {
    icon: ShieldCheck,
    title: 'The Top 3%',
    desc: `Every applicant to the ${BRAND.name} network is rigorously tested and vetted. Our highly selective process leads to a 98% trial-to-hire success rate.`
  },
  {
    icon: Rocket,
    title: 'Leading the Future of Work',
    desc: 'Our network is ready for tomorrow’s business challenges by embracing advanced and specialized skills including blockchain and AI.'
  },
  {
    icon: Award,
    title: 'A Level Above',
    desc: 'Every single freelancer in our global network embodies the highest levels of integrity, professionalism, and communication.'
  }
];

export default function BuildTeams() {
  return (
    <section id="top-3" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Build Amazing Teams, On Demand</h2>
          <p>Quickly assemble the teams you need, exactly when you need them.</p>
        </div>

        <div className="grid-4">
          {PILLARS.map((item) => {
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
      </div>
    </section>
  );
}
