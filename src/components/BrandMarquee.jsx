'use client';

import { WHEN_DATA } from '../data/portfolio-registry.js';

export default function BrandMarquee() {
  const names = [
    ...(WHEN_DATA.currentProjects || []).map((p) => p.name),
    ...(WHEN_DATA.pastProjects || []).map((p) => p.name),
    ...(WHEN_DATA.achievements || []).map((a) => a.name),
  ];
  const doubled = [...names, ...names];

  return (
    <section aria-label="Brands and projects ticker" className="brand-marquee-wrap">
      <div className="brand-marquee-track">
        {doubled.map((name, idx) => (
          <span key={`${name}-${idx}`} className="brand-marquee-item">
            {name} <span style={{ opacity: 0.4, marginLeft: 40 }}>/</span>
          </span>
        ))}
      </div>
    </section>
  );
}
