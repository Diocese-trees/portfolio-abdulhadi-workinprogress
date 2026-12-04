import { useEffect, useState } from 'react';
import { DOSSIER_DOCS } from '../data/portfolio-registry.js';

export default function DiceDossierDrawer({ onRollQuote }) {
  const [open, setOpen] = useState(false);
  const [rolling, setRolling] = useState(false);
  const [previewId, setPreviewId] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const handleDiceClick = () => {
    setRolling(true);
    setTimeout(() => {
      setRolling(false);
      setOpen(true);
    }, 260);
  };

  return (
    <>
      <div className="dice-anchor no-print">
        <button
          type="button"
          className={`dice-btn${rolling ? ' rolling' : ''}`}
          onClick={handleDiceClick}
          aria-expanded={open}
        >
          <span className="dice-cube" aria-hidden="true">⚄</span>
          <span className="mono">[ RESUMES &amp; CVs ]</span>
        </button>
      </div>

      {open && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Resumes and CVs"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <aside className="dossier-drawer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <span className="tag">RESUMES &amp; CVs</span>
              <button type="button" className="ctrl-btn" onClick={() => setOpen(false)}>
                CLOSE [ESC]
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <p className="muted" style={{ fontSize: 14.5 }}>
                Pick a CV (.pdf) or a role resume (.pdf or .md).
              </p>
              <button type="button" className="ctrl-btn on" onClick={onRollQuote}>
                ⚄ NEW QUOTE
              </button>
            </div>

            {/* Section 1: CVs (PDF only) */}
            <div className="dossier-block">
              <h4>01 // CURRICULUM VITAE (.PDF ONLY)</h4>
              <div className="doc-list">
                {DOSSIER_DOCS.cvs.map((cv) => (
                  <div className="doc-row" key={cv.id}>
                    <div>
                      <strong>{cv.title}</strong>
                      <p className="muted" style={{ fontSize: 13 }}>{cv.subtitle}</p>
                    </div>
                    <a
                      className="ctrl-btn on"
                      href={cv.pdfUrl}
                      download={cv.filename}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      PDF ↓
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Role-Specific Resumes (.PDF + .MD + Preview) */}
            <div className="dossier-block">
              <h4>02 // ROLE-SPECIFIC RESUMES (.PDF &amp; .MD)</h4>
              <div className="doc-list">
                {DOSSIER_DOCS.resumes.map((res) => (
                  <div className="doc-card" key={res.id}>
                    <div className="doc-row" style={{ border: 0, padding: 0 }}>
                      <div>
                        <strong>{res.title}</strong>
                        <p className="muted" style={{ fontSize: 13 }}>{res.focus}</p>
                      </div>
                      <div className="dock-btns">
                        <a
                          className="ctrl-btn on"
                          href={res.pdfUrl}
                          download={`${res.id}_Abdul_Hadi.pdf`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          .PDF
                        </a>
                        <a
                          className="ctrl-btn"
                          href={res.mdUrl}
                          download={`${res.id}_Abdul_Hadi.md`}
                        >
                          .MD
                        </a>
                        <button
                          type="button"
                          className={`ctrl-btn${previewId === res.id ? ' on' : ''}`}
                          onClick={() => setPreviewId((cur) => (cur === res.id ? null : res.id))}
                        >
                          {previewId === res.id ? 'HIDE' : 'READ'}
                        </button>
                      </div>
                    </div>

                    {previewId === res.id && (
                      <pre className="md-preview">{res.mdPreview}</pre>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
