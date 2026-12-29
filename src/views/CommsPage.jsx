'use client';

import ProtocolContact from '../components/ProtocolContact.jsx';
import CrtKarachiMap from '../components/CrtKarachiMap.jsx';
import ImageSlot from '../components/ImageSlot.jsx';
import DelayedQuote from '../components/DelayedQuote.jsx';
import { IDENTITY } from '../data/portfolio-registry.js';
import { MEDIA_SLOTS } from '../data/media-slots.js';
import { isSafeUrl } from '../utils/security.js';

export default function CommsPage({ t, quote, onRollQuote, preselectedSubject, prefilledMessage }) {
  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">{t.comms.eyebrow}</span>
        <h1>{t.comms.title}</h1>
        <p>{t.comms.subtitle}</p>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div id="comms-form">
            <ProtocolContact
              key={`${preselectedSubject}-${prefilledMessage}`}
              preselectedOffer={preselectedSubject}
              prefilledMessage={prefilledMessage}
              copy={t.comms}
            />
          </div>

          <div className="g2" style={{ marginTop: 24 }}>
            <div className="surface-panel card" style={{ gap: 16 }}>
              <span className="tag">{t.comms.linksTag}</span>
              <h2 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 22 }}>{t.comms.linksTitle}</h2>
              <div style={{ display: 'grid', gap: 10 }}>
                {IDENTITY.socials
                  .filter((s) => isSafeUrl(s.url))
                  .map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="doc-row"
                    >
                      <span className="mono" style={{ color: 'var(--dc-emerald)', fontSize: 12 }}>{s.label}</span>
                      <span className="mono" dir="ltr" style={{ fontSize: 14 }}>{s.handle}</span>
                    </a>
                  ))}
              </div>
            </div>

            <CrtKarachiMap copy={t.comms} />
          </div>

          <div style={{ marginTop: 24 }}>
            <ImageSlot slot={MEDIA_SLOTS.whereScene} labels={t.common} />
          </div>

          <DelayedQuote
            pageKey="COMMS"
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
