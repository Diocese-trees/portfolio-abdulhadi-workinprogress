'use client';

import { useState } from 'react';
import { BookOpen, Download, ExternalLink, Eye, FileText, Minus, Plus, X } from 'lucide-react';
import { WRITING_ENTRIES } from '../../data/writing-entries.js';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'blog', label: 'Blogs' },
  { id: 'article', label: 'Articles' },
  { id: 'poetry', label: 'Poetry' },
];

export default function WritingPage() {
  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState(WRITING_ENTRIES[0]?.id || '');
  const [viewFormat, setViewFormat] = useState('html'); // 'html' | 'pdf'
  const [readerOpen, setReaderOpen] = useState(false);
  const [readerFontSize, setReaderFontSize] = useState(19);

  const entries = filter === 'all' ? WRITING_ENTRIES : WRITING_ENTRIES.filter((e) => e.type === filter);
  const activeEntry = entries.find((e) => e.id === activeId) || entries[0] || WRITING_ENTRIES[0];

  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">Writing</span>
        <h1>Blogs, articles &amp; poetry</h1>
        <p>Read hosted pieces cleanly in HTML, inline PDF, or distraction-free Reader Mode.</p>
      </div>

      <section className="section section-flush">
        <div className="container" style={{ display: 'grid', gap: 28 }}>
          <div role="tablist" aria-label="Filter writing" className="work-tabs" style={{ marginBottom: 0 }}>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={`ctrl-btn${filter === f.id ? ' on' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {entries.length === 0 ? (
            <div className="surface-panel card">
              <p className="muted">No entries published in this category yet.</p>
            </div>
          ) : (
            <div className="g2">
              {entries.map((entry) => {
                const isSelected = activeEntry?.id === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setActiveId(entry.id)}
                    className="surface-panel audience-pill"
                    style={{
                      textAlign: 'left',
                      gap: 12,
                      borderColor: isSelected ? 'var(--dc-emerald)' : 'var(--dc-border)',
                    }}
                  >
                    <div className="media-frame-image">
                      {entry.thumbnail ? (
                        <img
                          src={entry.thumbnail}
                          alt={entry.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : (
                        <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
                          <BookOpen size={22} strokeWidth={1.5} aria-hidden="true" />
                          <span>{entry.title}</span>
                          <span className="mono" style={{ fontSize: 11, opacity: 0.7 }}>{entry.readTime}</span>
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'grid', gap: 4 }}>
                      <strong style={{ fontWeight: 500 }}>{entry.title}</strong>
                      <span className="muted" style={{ fontSize: 14 }}>{entry.excerpt}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {activeEntry && (
            <article className="surface-panel" style={{ padding: 28, display: 'grid', gap: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <span className="mono muted" style={{ fontSize: 12 }}>
                    {activeEntry.type} · {activeEntry.date} · {activeEntry.readTime}
                  </span>
                  <h2 style={{ fontFamily: 'var(--dc-font-serif)', fontSize: 28, fontWeight: 500, marginTop: 4 }}>
                    {activeEntry.title}
                  </h2>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button
                    type="button"
                    className={`ctrl-btn${viewFormat === 'html' ? ' on' : ''}`}
                    onClick={() => setViewFormat('html')}
                  >
                    <FileText size={14} strokeWidth={1.5} aria-hidden="true" /> HTML
                  </button>
                  <button
                    type="button"
                    className={`ctrl-btn${viewFormat === 'pdf' ? ' on' : ''}`}
                    onClick={() => setViewFormat('pdf')}
                  >
                    PDF
                  </button>
                  <button
                    type="button"
                    className="ctrl-btn on"
                    onClick={() => setReaderOpen(true)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <Eye size={14} strokeWidth={1.5} aria-hidden="true" /> Reader Mode
                  </button>
                  <a
                    href={activeEntry.pdfUrl}
                    download
                    className="ctrl-btn"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <Download size={14} strokeWidth={1.5} aria-hidden="true" /> Download PDF
                  </a>
                  <a
                    href={activeEntry.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ctrl-btn"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" /> Open PDF
                  </a>
                </div>
              </div>

              {viewFormat === 'html' ? (
                <div style={{ display: 'grid', gap: 16, maxWidth: '72ch', lineHeight: 1.75 }}>
                  {(activeEntry.htmlSections || []).map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}

                  {activeEntry.researchFacts?.length > 0 && (
                    <div style={{ paddingTop: 16, borderTop: '1px solid var(--dc-border)', display: 'grid', gap: 10 }}>
                      <h3 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 13 }}>
                        Research &amp; Data Addendum
                      </h3>
                      {activeEntry.researchFacts.map((fact) => (
                        <p key={fact} className="muted" style={{ fontSize: 14, borderLeft: '2px solid var(--dc-emerald)', paddingLeft: 12 }}>
                          {fact}
                        </p>
                      ))}
                    </div>
                  )}

                  {activeEntry.references?.length > 0 && (
                    <div style={{ paddingTop: 14, borderTop: '1px solid var(--dc-border)', display: 'grid', gap: 6 }}>
                      <h3 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 13 }}>
                        Supporting Evidence &amp; References
                      </h3>
                      {activeEntry.references.map((ref) => (
                        <span key={ref} className="mono muted" style={{ fontSize: 12 }}>{ref}</span>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="pdf-frame-wrap">
                  <object
                    data={`${activeEntry.pdfUrl}#view=FitH`}
                    type="application/pdf"
                    className="pdf-embed-frame"
                    aria-label={`${activeEntry.title} PDF`}
                  >
                    <p className="muted" style={{ padding: 20 }}>
                      Unable to display inline PDF.{' '}
                      <a href={activeEntry.pdfUrl} target="_blank" rel="noopener noreferrer" className="hero-text-link">
                        Open PDF
                      </a>
                    </p>
                  </object>
                </div>
              )}
            </article>
          )}
        </div>
      </section>

      {readerOpen && activeEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeEntry.title} Reader Mode`}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background: 'var(--dc-bg)',
            color: 'var(--dc-text)',
            overflowY: 'auto',
            paddingBlock: 40,
          }}
        >
          <div className="container" style={{ maxWidth: 740, display: 'grid', gap: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 16, borderBottom: '1px solid var(--dc-border)' }}>
              <span className="mono muted" style={{ fontSize: 12 }}>Reader Mode · {activeEntry.readTime}</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="ctrl-btn"
                  aria-label="Decrease text size"
                  onClick={() => setReaderFontSize((s) => Math.max(15, s - 2))}
                >
                  <Minus size={14} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="ctrl-btn"
                  aria-label="Increase text size"
                  onClick={() => setReaderFontSize((s) => Math.min(26, s + 2))}
                >
                  <Plus size={14} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button type="button" className="ctrl-btn on" onClick={() => setReaderOpen(false)}>
                  <X size={14} strokeWidth={1.5} aria-hidden="true" /> Close
                </button>
              </div>
            </div>

            <h1 style={{ fontFamily: 'var(--dc-font-serif)', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 500, lineHeight: 1.2 }}>
              {activeEntry.title}
            </h1>

            <div style={{ display: 'grid', gap: 18, fontSize: readerFontSize, lineHeight: 1.85 }}>
              {(activeEntry.htmlSections || []).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              {activeEntry.researchFacts?.length > 0 && (
                <div style={{ paddingTop: 20, borderTop: '1px solid var(--dc-border)', display: 'grid', gap: 12 }}>
                  <strong className="mono" style={{ fontSize: 14 }}>Research &amp; Data Addendum</strong>
                  {activeEntry.researchFacts.map((fact) => (
                    <p key={fact} className="muted" style={{ fontSize: Math.max(14, readerFontSize - 2) }}>{fact}</p>
                  ))}
                </div>
              )}
              {activeEntry.references?.length > 0 && (
                <div style={{ paddingTop: 16, borderTop: '1px solid var(--dc-border)', display: 'grid', gap: 6 }}>
                  <strong className="mono" style={{ fontSize: 14 }}>References</strong>
                  {activeEntry.references.map((ref) => (
                    <span key={ref} className="mono muted" style={{ fontSize: 12 }}>{ref}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
