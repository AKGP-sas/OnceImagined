import React from 'react';
import {
  Code2,
  Palette,
  Megaphone,
  LineChart,
  ClipboardCheck,
  Package,
  Handshake,
  Sparkles
} from 'lucide-react';

const CATEGORIES = [
  {
    icon: Code2,
    title: 'Developers',
    desc: 'Seasoned software engineers, coders, and architects with expertise across hundreds of technologies including Node.js, React, Python, and AI.'
  },
  {
    icon: Palette,
    title: 'Designers',
    desc: 'Expert UI, UX, Visual, and Interaction designers as well as a wide range of illustrators, animators, and design system leaders.'
  },
  {
    icon: Megaphone,
    title: 'Marketing Experts',
    desc: 'Experts in digital marketing, growth marketing, content creation, market research, brand strategy execution, social media, and more.'
  },
  {
    icon: LineChart,
    title: 'Management Consultants',
    desc: 'Finance experts, business strategists, M&A consultants, financial modelers, and more, with expertise ranging from market research to FP&A.'
  },
  {
    icon: ClipboardCheck,
    title: 'Project Managers',
    desc: 'Digital and technical project managers, scrum masters, and more with expertise in numerous PM tools, frameworks, and styles.'
  },
  {
    icon: Package,
    title: 'Product Managers',
    desc: 'Digital product managers, scrum product owners with expertise in numerous industries like banking, healthcare, ecommerce, and more.'
  },
  {
    icon: Handshake,
    title: 'Sales Experts',
    desc: 'Enterprise account executives, RevOps leaders, and sales strategists who build repeatable high-velocity revenue pipelines.'
  },
  {
    icon: Sparkles,
    title: 'Plus Thousands More Skills',
    desc: 'Whatever skill or specialization your business requires, we have the top talent to meet your needs.',
    highlight: true
  }
];

export default function TalentCategories({ onSelectCategory }) {
  return (
    <section id="talent-categories" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Leverage World-class Talent</h2>
          <p>
            We are the largest, globally distributed network of top business, design, and
            technology talent, ready to tackle your most important initiatives.
          </p>
        </div>

        <div className="grid-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="card"
                style={
                  cat.highlight
                    ? {
                        background: 'linear-gradient(135deg, var(--blue-600), var(--navy-900))',
                        color: '#fff',
                        borderColor: 'transparent',
                        cursor: 'pointer'
                      }
                    : { cursor: 'pointer' }
                }
                onClick={() => onSelectCategory(cat.highlight ? 'Developers' : cat.title)}
              >
                <div
                  className="icon-box"
                  style={
                    cat.highlight
                      ? { background: 'rgba(255,255,255,0.16)', color: '#fff' }
                      : undefined
                  }
                >
                  <Icon size={24} />
                </div>
                <h3 style={cat.highlight ? { color: '#fff' } : undefined}>{cat.title}</h3>
                <p style={cat.highlight ? { color: 'rgba(255,255,255,0.82)' } : undefined}>
                  {cat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
