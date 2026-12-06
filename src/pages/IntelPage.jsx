import { useState } from 'react';
import ImageSlot from '../components/ImageSlot.jsx';
import DelayedQuote from '../components/DelayedQuote.jsx';
import { DOSSIER_DOCS } from '../data/portfolio-registry.js';
import { MEDIA_SLOTS } from '../data/media-slots.js';
import { isSafeUrl } from '../utils/security.js';

export default function IntelPage({ t, quote, onRollQuote }) {
  const [previewId, setPreviewId] = useState(null);

  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">{t.intel.eyebrow}</span>
        <h1>{t.intel.title}</h1>
        <p>{t.intel.subtitle}</p>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="g2">
            <div className="surface-panel card">
              <span className="tag">PDF</span>
              <h2 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 20 }}>{t.intel.cvsHeading}</h2>
              <div className="doc-list">
                {DOSSIER_DOCS.cvs.map((cv) => (
                  <div className="doc-row" key={cv.id}>
                    <div>
                      <strong>{cv.title}</strong>
                      <p className="muted" style={{ fontSize: 13 }}>{cv.subtitle}</p>
                    </div>
                    {isSafeUrl(cv.pdfUrl) && (
                      <a
                        className="ctrl-btn on"
                        href={cv.pdfUrl}
                        download={cv.filename}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.intel.downloadPdf}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-panel card">
              <span className="tag">PDF + MARKDOWN</span>
              <h2 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 20 }}>{t.intel.resumesHeading}</h2>
              <div className="doc-list">
                {DOSSIER_DOCS.resumes.map((res) => (
                  <div className="doc-card" key={res.id}>
                    <div className="doc-row" style={{ border: 0, padding: 0 }}>
                      <div>
                        <strong>{res.title}</strong>
                        <p className="muted" style={{ fontSize: 13 }}>{res.focus}</p>
                      </div>
                      <div className="dock-btns">
                        {isSafeUrl(res.pdfUrl) && (
                          <a
                            className="ctrl-btn on"
                            href={res.pdfUrl}
                            download={`${res.id}_Abdul_Hadi.pdf`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            .PDF
                          </a>
                        )}
                        {isSafeUrl(res.mdUrl) && (
                          <a
                            className="ctrl-btn"
                            href={res.mdUrl}
                            download={`${res.id}_Abdul_Hadi.md`}
                          >
                            .MD
                          </a>
                        )}
                        <button
                          type="button"
                          className={`ctrl-btn${previewId === res.id ? ' on' : ''}`}
                          onClick={() => setPreviewId((cur) => (cur === res.id ? null : res.id))}
                        >
                          {previewId === res.id ? t.intel.hideBtn : t.intel.readBtn}
                        </button>
                      </div>
                    </div>

                    {previewId === res.id && (
                      <pre className="md-preview" dir="ltr">{res.mdPreview}</pre>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sec-subhead" style={{ marginTop: 40 }}>
            <span>{t.intel.videosHead}</span>
            <span className="label">{t.common.imageSlots}</span>
          </div>
          <div className="g2">
            <ImageSlot slot={MEDIA_SLOTS.whenVideoReel} labels={t.common} />
            <ImageSlot slot={MEDIA_SLOTS.whenVideoAiFilm} labels={t.common} />
          </div>

          <div className="sec-subhead" style={{ marginTop: 40 }}>
            <span>{t.intel.samplesHead}</span>
            <span className="label">{t.common.imageSlots}</span>
          </div>
          <div className="g2">
            <ImageSlot slot={MEDIA_SLOTS.whenSample1} labels={t.common} />
            <ImageSlot slot={MEDIA_SLOTS.whenSample2} labels={t.common} />
          </div>
          <div className="g2" style={{ marginTop: 20 }}>
            <ImageSlot slot={MEDIA_SLOTS.hubBanner} labels={t.common} />
            <ImageSlot slot={MEDIA_SLOTS.howBanner} labels={t.common} />
          </div>

          <DelayedQuote
            pageKey="INTEL"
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
