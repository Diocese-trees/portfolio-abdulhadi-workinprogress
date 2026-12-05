import ImageSlot from '../components/ImageSlot.jsx';
import DelayedQuote from '../components/DelayedQuote.jsx';
import { IDENTITY, WHO_DATA } from '../data/portfolio-registry.js';
import { MEDIA_SLOTS } from '../data/media-slots.js';

export default function OperatorPage({ t, quote, onRollQuote }) {
  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">{t.operator.eyebrow}</span>
        <h1>{t.operator.title}</h1>
        <p>{t.operator.subtitle}</p>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="who-grid">
            <div id="operator-bio" className="surface-panel card" style={{ gap: 18 }}>
              <span className="tag">{t.operator.bioTag}</span>
              <div className="bio-lines">
                {WHO_DATA.bioLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div id="operator-creds" style={{ borderTop: '1px solid var(--dc-border)', paddingTop: 16 }}>
                <span className="label">{t.operator.credsLabel}</span>
                <ul style={{ listStyle: 'none', display: 'grid', gap: 8, marginTop: 10, fontSize: 15, color: 'var(--dc-muted)' }}>
                  {WHO_DATA.credentials.map((c) => <li key={c}>• {c}</li>)}
                </ul>
              </div>
            </div>

            <div id="operator-portraits" style={{ display: 'grid', gap: 16 }}>
              {IDENTITY.portraits.map((p) => (
                <div className="surface-panel card" style={{ padding: 16 }} key={p.src}>
                  <div className="portrait-frame">
                    <img src={p.src} alt={p.alt} decoding="async" />
                  </div>
                  <span className="mono muted" style={{ fontSize: 12 }}>{p.caption}</span>
                </div>
              ))}
              <ImageSlot slot={MEDIA_SLOTS.whoEvent} compact labels={t.common} />
              <ImageSlot slot={MEDIA_SLOTS.whoTeam} compact labels={t.common} />
            </div>
          </div>

          <div style={{ marginTop: 36 }}>
            <div className="sec-subhead" style={{ marginTop: 0 }}>
              <span>{t.operator.problemsHead}</span>
              <span className="label">{t.operator.problemsSub}</span>
            </div>
            <div className="g2">
              {t.operator.problems.map((item) => (
                <div className="surface-panel card" key={item.title}>
                  <h3 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 17 }}>{item.title}</h3>
                  <p className="muted" style={{ fontSize: 14.5 }}>{item.detail}</p>
                </div>
              ))}
            </div>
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
