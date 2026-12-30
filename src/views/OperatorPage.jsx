'use client';

import { CONTENT_PILLARS, WHO_DATA } from '../data/portfolio-registry.js';
import { UI_COPY } from '../data/i18n.js';
import { PHILOSOPHER_QUOTES } from '../data/philosopher-quotes.js';

const ABOUT_IMAGE_SLOTS = [
  { id: 'story-portrait', title: 'Abdul Hadi · Karachi', subtitle: '16:9 story portrait slot' },
  { id: 'story-event', title: 'Live Event & Speaking', subtitle: '16:9 event activation slot' },
  { id: 'story-team', title: 'Community & Team', subtitle: '16:9 team collaboration slot' },
];

export default function OperatorPage() {
  const t = UI_COPY.en;

  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">About me</span>
        <h1>{t.operator.title}</h1>
        <p>{t.operator.subtitle}</p>
      </div>

      <section className="section section-flush">
        <div className="container" style={{ display: 'grid', gap: 36 }}>
          <div className="surface-panel card" style={{ padding: 32, display: 'grid', gap: 20 }}>
            <h2 style={{ fontFamily: 'var(--dc-font-serif)', fontSize: 26, fontWeight: 500 }}>
              My story
            </h2>
            <div className="bio-lines" style={{ maxWidth: '72ch', display: 'grid', gap: 14, lineHeight: 1.75 }}>
              {WHO_DATA.bioLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div style={{ paddingTop: 16, borderTop: '1px solid var(--dc-border)' }}>
              <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 10 }}>Track record</h3>
              <ul className="muted card-sub" style={{ listStyle: 'none', display: 'grid', gap: 8 }}>
                {WHO_DATA.credentials.map((c) => <li key={c}>• {c}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 16 }}>
            <div className="sec-subhead">
              <span>Moments &amp; photography</span>
            </div>
            <div className="g3">
              {ABOUT_IMAGE_SLOTS.map((slot) => (
                <div key={slot.id} className="media-frame-image">
                  <div>
                    <strong style={{ color: 'var(--dc-text)', fontWeight: 500 }}>{slot.title}</strong>
                    <div style={{ marginTop: 6 }}>{slot.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gap: 16 }}>
            <div className="sec-subhead">
              <span>Core philosophies &amp; strategy pillars</span>
            </div>
            <div className="g3">
              {CONTENT_PILLARS.map((pillar) => (
                <div className="surface-panel card" key={pillar.title}>
                  <h3 className="card-h2">{pillar.title}</h3>
                  <p className="muted card-sub">{pillar.summary}</p>
                  <ul className="muted card-sub" style={{ listStyle: 'none', display: 'grid', gap: 6, marginTop: 8 }}>
                    {(pillar.points || []).map((pt) => <li key={pt}>• {pt}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <div className="g2">
              {PHILOSOPHER_QUOTES.slice(0, 2).map((q) => (
                <blockquote key={q.id} className="surface-panel card" style={{ gap: 8 }}>
                  <p className="muted" style={{ fontSize: 15, lineHeight: 1.6 }}>
                    &ldquo;{q.text}&rdquo;
                  </p>
                  <footer className="mono" style={{ fontSize: 12 }}>{q.author}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
