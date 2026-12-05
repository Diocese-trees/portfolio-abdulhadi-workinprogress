import { TEARDOWNS } from '../data/portfolio-registry.js';

export default function TeardownGrid() {
  return (
    <div className="g3">
      {TEARDOWNS.map((item) => (
        <article className="surface-panel card teardown-card" key={item.id}>
          <span className="tag">{item.tag}</span>
          <h3 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 18 }}>{item.project}</h3>

          <div className="teardown-step">
            <span className="mono teardown-label">BEFORE</span>
            <p className="muted" style={{ fontSize: 14 }}>{item.before}</p>
          </div>

          <div className="teardown-step">
            <span className="mono teardown-label">WHAT I CHANGED</span>
            <p style={{ fontSize: 14 }}>{item.changed}</p>
          </div>

          <div className="teardown-step result">
            <span className="mono teardown-label">RESULT</span>
            <p className="mono" style={{ fontSize: 13.5, color: 'var(--dc-emerald)', fontWeight: 600 }}>
              {item.result}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
