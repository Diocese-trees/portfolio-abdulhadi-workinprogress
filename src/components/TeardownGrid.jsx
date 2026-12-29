'use client';

import { TEARDOWNS } from '../data/portfolio-registry.js';
import { useReveal } from '../utils/useReveal.js';

function TeardownCard({ item, idx, beforeLabel, changedLabel, resultLabel }) {
  const { ref, revealClass, revealStyle } = useReveal(idx * 65);
  return (
    <article ref={ref} className={`surface-panel card teardown-card ${revealClass}`} style={revealStyle}>
      <span className="tag">{item.tag}</span>
      <h3 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 18 }}>{item.project}</h3>

      <div className="teardown-step">
        <span className="mono teardown-label">{beforeLabel}</span>
        <p className="muted" style={{ fontSize: 14 }}>{item.before}</p>
      </div>

      <div className="teardown-step">
        <span className="mono teardown-label">{changedLabel}</span>
        <p style={{ fontSize: 14 }}>{item.changed}</p>
      </div>

      <div className="teardown-step result">
        <span className="mono teardown-label">{resultLabel}</span>
        <p className="mono" style={{ fontSize: 13.5, color: 'var(--dc-emerald)', fontWeight: 600 }}>
          {item.result}
        </p>
      </div>
    </article>
  );
}

export default function TeardownGrid({ labels }) {
  const beforeLabel = labels?.teardownBefore || 'BEFORE';
  const changedLabel = labels?.teardownChanged || 'WHAT I CHANGED';
  const resultLabel = labels?.teardownResult || 'RESULT';

  return (
    <div className="g3">
      {TEARDOWNS.map((item, idx) => (
        <TeardownCard
          key={item.id}
          item={item}
          idx={idx}
          beforeLabel={beforeLabel}
          changedLabel={changedLabel}
          resultLabel={resultLabel}
        />
      ))}
    </div>
  );
}
