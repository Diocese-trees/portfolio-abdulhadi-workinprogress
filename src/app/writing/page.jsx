'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  FileText,
  X,
  Plus,
  Minus,
  Download,
  MessageCircle,
  Lock,
} from 'lucide-react';
import { Instagram } from '../../components/BrandIcons.jsx';
import { withBasePath } from '../../utils/base-path.js';
import { WRITING_ENTRIES } from '../../data/writing-entries.js';
import { INSTANT_DM } from '../../data/portfolio-registry.js';
import { playUiTone } from '../../utils/sound.js';

const TYPE_FILTERS = [
  { id: 'all', label: 'All Entries' },
  { id: 'article', label: 'Articles' },
  { id: 'blog', label: 'Blogs' },
  { id: 'poetry', label: 'Poetry' },
];

export default function WritingPage() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [viewMode, setViewMode] = useState('reader'); // 'reader' | 'pdf'
  const [fontSize, setFontSize] = useState(18);

  const isSoundEnabled = () =>
    typeof window !== 'undefined' && window.localStorage.getItem('dc-sound') === '1';

  const visibleEntries = useMemo(() => {
    if (filter === 'all') return WRITING_ENTRIES;
    return WRITING_ENTRIES.filter((entry) => entry.type === filter);
  }, [filter]);

  const openEntry = (entry, mode = 'reader') => {
    playUiTone('click', isSoundEnabled());
    setSelected(entry);
    setViewMode(mode);
  };

  const closeEntry = () => {
    playUiTone('click', isSoundEnabled());
    setSelected(null);
  };

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeEntry();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <div className="container" style={{ paddingBlock: '48px 88px', display: 'grid', gap: '48px' }}>
      {/* Header */}
      <header style={{ display: 'grid', gap: '16px', maxWidth: '72ch' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
            05 // HOSTED WRITING HUB
          </span>
          <span
            className="mono"
            style={{
              fontSize: '11px',
              color: 'var(--dc-muted)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Lock size={11} color="var(--dc-accent)" /> VERBATIM AUTHOR COPY
          </span>
        </div>

        <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: 'clamp(30px, 4.5vw, 46px)', lineHeight: 1.08 }}>
          Articles, Essays & Notes
        </h1>

        <p style={{ fontSize: '16px', color: 'var(--dc-muted)', lineHeight: 1.65 }}>
          Original writing published in my own voice without AI smoothing. Open any piece in distraction-free Reader Mode with adjustable text size, or inspect the archived PDF when available.
        </p>

        {/* Type Filter Bar */}
        <div role="tablist" aria-label="Filter writing by type" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '4px' }}>
          {TYPE_FILTERS.map((f) => {
            const active = filter === f.id;
            const count =
              f.id === 'all'
                ? WRITING_ENTRIES.length
                : WRITING_ENTRIES.filter((e) => e.type === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  playUiTone('click', isSoundEnabled());
                  setFilter(f.id);
                }}
                style={{
                  padding: '7px 12px',
                  fontFamily: 'var(--dc-font-mono)',
                  fontSize: '12px',
                  border: `1px solid ${active ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
                  background: active ? 'var(--dc-accent)' : 'var(--dc-surface)',
                  color: active ? 'var(--dc-accent-ink)' : 'var(--dc-text)',
                }}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>
      </header>

      {/* Writing Grid */}
      {visibleEntries.length > 0 ? (
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '20px' }}>
          {visibleEntries.map((entry) => (
            <article
              key={entry.id}
              style={{
                padding: '24px',
                background: 'var(--dc-surface)',
                border: '1px solid var(--dc-border)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '20px',
              }}
            >
              <div style={{ display: 'grid', gap: '12px' }}>
                {/* Clean Optional 16:9 Thumbnail Frame */}
                {entry.thumbnail && (
                  <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', border: '1px solid var(--dc-border)', background: 'var(--dc-bg)' }}>
                    <img src={withBasePath(entry.thumbnail)} alt={entry.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>
                    {entry.archiveId} · {entry.type.toUpperCase()}
                  </span>
                  <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>
                    {entry.readTime}
                  </span>
                </div>

                <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '20px', lineHeight: 1.25 }}>
                  {entry.title}
                </h2>

                <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>{entry.date}</span>

                <p style={{ fontSize: '14px', color: 'var(--dc-muted)', lineHeight: 1.65 }}>
                  {entry.excerpt}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => openEntry(entry, 'reader')}
                  style={{
                    padding: '10px 14px',
                    background: 'var(--dc-accent)',
                    color: 'var(--dc-accent-ink)',
                    fontFamily: 'var(--dc-font-mono)',
                    fontSize: '12px',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <BookOpen size={14} /> Reader Mode
                </button>

                {entry.pdfUrl && (
                  <button
                    type="button"
                    onClick={() => openEntry(entry, 'pdf')}
                    style={{
                      padding: '10px 14px',
                      border: '1px solid var(--dc-border)',
                      color: 'var(--dc-text)',
                      fontFamily: 'var(--dc-font-mono)',
                      fontSize: '12px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <FileText size={14} /> Inline PDF
                  </button>
                )}
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section style={{ padding: '28px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '8px' }}>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>ARCHIVE SLOT READY</span>
          <p style={{ fontSize: '14px', color: 'var(--dc-muted)' }}>
            No entries published under this category yet. Add new pieces directly to <code>src/data/writing-entries.js</code>.
          </p>
        </section>
      )}

      {/* Reader Response Strip */}
      <section
        style={{
          padding: '26px 28px',
          background: 'var(--dc-surface-2)',
          border: '1px solid var(--dc-border-strong)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div style={{ display: 'grid', gap: '6px' }}>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '20px' }}>
            Want to debate an essay or commission sharp brand copy?
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--dc-muted)' }}>
            Send a direct note on WhatsApp or Instagram, or check my CVs and work samples.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <a
            href={INSTANT_DM.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '10px 16px',
              background: 'var(--dc-accent)',
              color: 'var(--dc-accent-ink)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '12px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <MessageCircle size={14} /> WhatsApp DM
          </a>
          <a
            href={INSTANT_DM.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '10px 14px',
              border: '1px solid var(--dc-border)',
              color: 'var(--dc-text)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Instagram size={14} /> Instagram DM
          </a>
          <Link href="/work" style={{ padding: '10px 14px', border: '1px solid var(--dc-border)', color: 'var(--dc-muted)', fontFamily: 'var(--dc-font-mono)', fontSize: '12px' }}>
            View Work →
          </Link>
        </div>
      </section>

      {/* Fullscreen Distraction-Free Reader / Inline PDF Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 75,
            background: 'var(--dc-bg)',
            overflowY: 'auto',
            padding: '24px 20px 72px',
          }}
        >
          <div style={{ maxWidth: '780px', marginInline: 'auto', display: 'grid', gap: '24px' }}>
            {/* Reader Toolbar */}
            <div
              style={{
                position: 'sticky',
                top: 0,
                background: 'var(--dc-bg)',
                paddingBlock: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                borderBottom: '1px solid var(--dc-border)',
                flexWrap: 'wrap',
                zIndex: 5,
              }}
            >
              <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>
                {selected.archiveId} · {viewMode.toUpperCase()}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                {viewMode === 'reader' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setFontSize((s) => Math.max(14, s - 2))}
                      aria-label="Decrease text size"
                      style={{ padding: '6px 8px', border: '1px solid var(--dc-border)' }}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="mono" style={{ fontSize: '12px', minWidth: '38px', textAlign: 'center' }}>
                      {fontSize}px
                    </span>
                    <button
                      type="button"
                      onClick={() => setFontSize((s) => Math.min(26, s + 2))}
                      aria-label="Increase text size"
                      style={{ padding: '6px 8px', border: '1px solid var(--dc-border)' }}
                    >
                      <Plus size={14} />
                    </button>
                  </>
                )}

                {selected.pdfUrl && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        playUiTone('click', isSoundEnabled());
                        setViewMode((m) => (m === 'reader' ? 'pdf' : 'reader'));
                      }}
                      style={{
                        padding: '6px 10px',
                        border: '1px solid var(--dc-border)',
                        fontFamily: 'var(--dc-font-mono)',
                        fontSize: '12px',
                      }}
                    >
                      {viewMode === 'reader' ? 'Switch to PDF' : 'Switch to Reader'}
                    </button>
                    <a
                      href={withBasePath(selected.pdfUrl)}
                      download
                      style={{
                        padding: '6px 10px',
                        border: '1px solid var(--dc-border)',
                        fontFamily: 'var(--dc-font-mono)',
                        fontSize: '12px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Download size={13} /> PDF
                    </a>
                  </>
                )}

                <button
                  type="button"
                  onClick={closeEntry}
                  aria-label="Close reader"
                  style={{
                    padding: '6px 10px',
                    border: '1px solid var(--dc-border-strong)',
                    color: 'var(--dc-accent)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontFamily: 'var(--dc-font-mono)',
                    fontSize: '12px',
                  }}
                >
                  <X size={14} /> Close (Esc)
                </button>
              </div>
            </div>

            {viewMode === 'pdf' && selected.pdfUrl ? (
              <iframe
                src={withBasePath(selected.pdfUrl)}
                title={selected.title}
                style={{ width: '100%', height: '80vh', border: '1px solid var(--dc-border)', background: '#FFFFFF' }}
              />
            ) : (
              <article style={{ display: 'grid', gap: '20px' }}>
                <header style={{ display: 'grid', gap: '10px' }}>
                  <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: 'clamp(24px, 3.5vw, 34px)', lineHeight: 1.2 }}>
                    {selected.title}
                  </h2>
                  <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)' }}>
                    {selected.date} · {selected.readTime}
                  </span>
                </header>

                <div style={{ display: 'grid', gap: '18px', fontSize: `${fontSize}px`, lineHeight: 1.8 }}>
                  {selected.htmlSections.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                {selected.researchFacts?.length > 0 && (
                  <div style={{ padding: '20px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '10px' }}>
                    <h3 className="mono" style={{ fontSize: '13px', color: 'var(--dc-accent)' }}>RESEARCH FACTS</h3>
                    <ul style={{ paddingLeft: '18px', display: 'grid', gap: '8px', fontSize: '14px', color: 'var(--dc-muted)', lineHeight: 1.6 }}>
                      {selected.researchFacts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selected.references?.length > 0 && (
                  <div style={{ display: 'grid', gap: '8px', borderTop: '1px solid var(--dc-border)', paddingTop: '16px' }}>
                    <h3 className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)' }}>REFERENCES</h3>
                    {selected.references.map((ref) => (
                      <p key={ref} className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)', lineHeight: 1.55 }}>{ref}</p>
                    ))}
                  </div>
                )}
              </article>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
