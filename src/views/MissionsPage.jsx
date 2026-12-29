'use client';

import BrandCheckup from '../components/BrandCheckup.jsx';
import DelayedQuote from '../components/DelayedQuote.jsx';
import { FREE_RESOURCES } from '../data/portfolio-registry.js';
import { isSafeUrl } from '../utils/security.js';

export default function MissionsPage({ t, quote, onRollQuote, onSendGapsToComms, onOpenResourceComms }) {
  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">{t.missions.eyebrow}</span>
        <h1>{t.missions.title}</h1>
        <p>{t.missions.subtitle}</p>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sec-subhead" style={{ marginTop: 0 }}>
            <span>{t.missions.pipelineHead}</span>
            <span className="label">{t.missions.pipelineSub}</span>
          </div>
          <div className="g4" style={{ marginBottom: 34 }}>
            {t.missions.pipeline.map((p) => (
              <div className="surface-panel card" key={p.step}>
                <span className="tag" dir="ltr">{p.step}</span>
                <h3 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 16 }}>{p.title}</h3>
                <p className="muted" style={{ fontSize: 14 }}>{p.desc}</p>
              </div>
            ))}
          </div>

          <BrandCheckup copy={t.checkup} onSendGaps={onSendGapsToComms} />

          <div style={{ marginTop: 32 }}>
            <div className="sec-subhead" style={{ marginTop: 0 }}>
              <span>{t.missions.resourcesHead}</span>
              <span className="label">{t.missions.resourcesSub}</span>
            </div>
            <div className="g3">
              {FREE_RESOURCES.map((res) => (
                <div className="surface-panel card" key={res.title}>
                  <span className="tag">{res.tag}</span>
                  <h3 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 18 }}>{res.title}</h3>
                  <p className="muted" style={{ fontSize: 14.5 }}>{res.summary}</p>
                  <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                    {isSafeUrl(res.url) ? (
                      <a className="ctrl-btn on" href={res.url} target="_blank" rel="noopener noreferrer">
                        {res.actionLabel}
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="ctrl-btn on"
                        onClick={() => onOpenResourceComms(res.targetSubject)}
                      >
                        {res.actionLabel}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <DelayedQuote
            pageKey="MISSIONS"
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
