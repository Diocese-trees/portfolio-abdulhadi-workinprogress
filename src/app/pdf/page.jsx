'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Download,
  FileText,
  ExternalLink,
  Code2,
  Eye,
  Lock,
  MessageCircle,
} from 'lucide-react';
import { DOSSIER_DOCS, INSTANT_DM } from '../../data/portfolio-registry.js';
import { playUiTone } from '../../utils/sound.js';
import { withBasePath } from '../../utils/base-path.js';

const ALL_DOCS = [
  ...DOSSIER_DOCS.cvs.map((d) => ({ ...d, group: 'CV' })),
  ...DOSSIER_DOCS.resumes.map((d) => ({ ...d, group: 'Role Resume' })),
];

export default function PdfPage() {
  const [selected, setSelected] = useState(ALL_DOCS[0]);
  const [mode, setMode] = useState('pdf'); // 'pdf' | 'summary'

  const isSoundEnabled = () =>
    typeof window !== 'undefined' && window.localStorage.getItem('dc-sound') === '1';

  const handleSelect = (doc) => {
    playUiTone('click', isSoundEnabled());
    setSelected(doc);
    if (!doc.mdPreview && mode === 'summary') {
      setMode('pdf');
    }
  };

  return (
    <div className="container" style={{ paddingBlock: '48px 88px', display: 'grid', gap: '36px' }}>
      <header style={{ display: 'grid', gap: '12px', maxWidth: '70ch' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
            07 // HOSTED CV & RESUME VIEWER
          </span>
          <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Lock size={11} color="var(--dc-accent)" /> ORIGINAL PDF FILES
          </span>
        </div>
        <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: 'clamp(30px, 4.5vw, 44px)', lineHeight: 1.08 }}>
          Read or Download My CVs
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--dc-muted)', lineHeight: 1.65 }}>
          Select a full CV or role-specific resume to inspect directly in the browser, toggle a quick text preview, or download the original PDF.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', alignItems: 'start' }}>
        {/* Left: Document Selector */}
        <aside style={{ display: 'grid', gap: '10px' }}>
          <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)', letterSpacing: '0.08em' }}>
            AVAILABLE DOSSIERS ({ALL_DOCS.length})
          </span>
          {ALL_DOCS.map((doc) => {
            const active = selected.id === doc.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => handleSelect(doc)}
                style={{
                  textAlign: 'left',
                  padding: '16px',
                  background: active ? 'var(--dc-surface-2)' : 'var(--dc-surface)',
                  border: `1px solid ${active ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
                  display: 'grid',
                  gap: '6px',
                }}
              >
                <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>
                  {doc.group.toUpperCase()}
                </span>
                <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '16px' }}>
                  {doc.title}
                </strong>
                <span style={{ fontSize: '13px', color: 'var(--dc-muted)', lineHeight: 1.45 }}>
                  {doc.subtitle || doc.focus}
                </span>
              </button>
            );
          })}

          <div style={{ padding: '16px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '10px', marginTop: '6px' }}>
            <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>HIRING OR SHORTLISTING?</span>
            <p style={{ fontSize: '13px', color: 'var(--dc-muted)', lineHeight: 1.5 }}>
              Skip email back-and-forth and message me directly on WhatsApp or visit the contact terminal.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <a
                href={INSTANT_DM.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '8px 12px',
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
                <MessageCircle size={13} /> WhatsApp DM
              </a>
              <Link
                href="/contact"
                style={{
                  padding: '8px 12px',
                  border: '1px solid var(--dc-border)',
                  color: 'var(--dc-text)',
                  fontFamily: 'var(--dc-font-mono)',
                  fontSize: '12px',
                }}
              >
                Contact Form
              </Link>
            </div>
          </div>
        </aside>

        {/* Right: Inline PDF Viewer / Quick Text Preview */}
        <section
          style={{
            gridColumn: 'span 2',
            background: 'var(--dc-surface)',
            border: '1px solid var(--dc-border-strong)',
            padding: '18px',
            display: 'grid',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={16} color="var(--dc-accent)" />
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '16px' }}>
                {selected.title}
              </strong>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {selected.mdPreview && (
                <button
                  type="button"
                  onClick={() => {
                    playUiTone('click', isSoundEnabled());
                    setMode((m) => (m === 'pdf' ? 'summary' : 'pdf'));
                  }}
                  style={{
                    padding: '8px 12px',
                    border: '1px solid var(--dc-border)',
                    color: 'var(--dc-text)',
                    fontFamily: 'var(--dc-font-mono)',
                    fontSize: '12px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {mode === 'pdf' ? <Code2 size={14} /> : <Eye size={14} />}
                  <span>{mode === 'pdf' ? 'Quick Text' : 'Inline PDF'}</span>
                </button>
              )}

              <a
                href={withBasePath(selected.pdfUrl)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '8px 12px',
                  border: '1px solid var(--dc-border)',
                  color: 'var(--dc-text)',
                  fontFamily: 'var(--dc-font-mono)',
                  fontSize: '12px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <ExternalLink size={14} /> New Tab
              </a>

              <a
                href={withBasePath(selected.pdfUrl)}
                download
                style={{
                  padding: '8px 14px',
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
                <Download size={14} /> Download PDF
              </a>
            </div>
          </div>

          {mode === 'summary' && selected.mdPreview ? (
            <pre
              style={{
                margin: 0,
                padding: '22px',
                background: 'var(--dc-bg)',
                border: '1px solid var(--dc-border)',
                color: 'var(--dc-text)',
                fontFamily: 'var(--dc-font-sans)',
                fontSize: '14px',
                lineHeight: 1.7,
                whiteSpace: 'pre-wrap',
                minHeight: '56vh',
                overflowX: 'auto',
              }}
            >
              {selected.mdPreview}
            </pre>
          ) : (
            <iframe
              key={selected.pdfUrl}
              src={withBasePath(selected.pdfUrl)}
              title={selected.title}
              style={{
                width: '100%',
                height: '76vh',
                border: '1px solid var(--dc-border)',
                background: '#FFFFFF',
              }}
            />
          )}
        </section>
      </div>
    </div>
  );
}
