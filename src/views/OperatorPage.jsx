'use client';

import ImageSlot from '../components/ImageSlot.jsx';
import DelayedQuote from '../components/DelayedQuote.jsx';
import { CONTENT_PILLARS, IDENTITY, WHO_DATA } from '../data/portfolio-registry.js';
import { MEDIA_SLOTS } from '../data/media-slots.js';

export default function OperatorPage({ t, quote, onRollQuote }) {
  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">{t.operator.eyebrow}</span>
        <h1>{t.operator.title}</h1>
        <p>{t.operator.subtitle}</p>
      </div>

      <section className="section section-flush">
        <div className="container">
          <div className="who-grid">
            <div id="operator-bio" className="surface-panel card">
              <span className="tag">{t.operator.bioHeading || 'MY STORY'}</span>
              <div className="bio-lines">
                {WHO_DATA.bioLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div id="operator-creds" className="dossier-block">
                <span className="label">{t.operator.credentialsHeading || 'TRACK RECORD & CREDENTIALS'}</span>
                <ul className="muted card-sub row-gap-sm" style={{ listStyle: 'none', display: 'grid', gap: 8 }}>
                  {WHO_DATA.credentials.map((c) => <li key={c}>• {c}</li>)}
                </ul>
              </div>
            </div>

            <div id="operator-portraits" style={{ display: 'grid', gap: 16 }}>
              {IDENTITY.portraits.map((p) => (
                <div className="surface-panel card" key={p.src}>
                  <div className="portrait-frame">
                    <img src={p.src} alt={p.alt} decoding="async" />
                  </div>
                  <span className="mono muted card-sub">{p.caption}</span>
                </div>
              ))}
              <ImageSlot slot={MEDIA_SLOTS.whoEvent} compact labels={t.common} />
              <ImageSlot slot={MEDIA_SLOTS.whoTeam} compact labels={t.common} />
            </div>
          </div>

          <div className="sec-subhead row-gap-xl">
            <span>Content Strategy &amp; Playbook Pillars</span>
            <span className="label">3 CORE PILLARS</span>
          </div>
          <div className="g3">
            {CONTENT_PILLARS.map((pillar) => (
              <div className="surface-panel card" key={pillar.id}>
                <span className="tag">{pillar.metric}</span>
                <h3 className="card-h2">{pillar.title}</h3>
                <p className="muted card-sub">{pillar.summary}</p>
              </div>
            ))}
          </div>

          <div className="sec-subhead row-gap-xl">
            <span>{t.operator.problemsHeading}</span>
            <span className="label">{t.operator.problemsSub}</span>
          </div>
          <div className="g2">
            {t.operator.problems.map((item) => (
              <div className="surface-panel card" key={item.title}>
                <h3 className="card-h2">{item.title}</h3>
                <p className="muted card-sub">{item.detail}</p>
              </div>
            ))}
          </div>

          <DelayedQuote
            pageKey="OPERATOR"
            quote={quote}
            onRoll={onRollQuote}
            heading={t.menu.quoteHeading}
            rollLabel={t.menu.newQuote}
          />
        </div>
      </section>
    </div>
  );
}
