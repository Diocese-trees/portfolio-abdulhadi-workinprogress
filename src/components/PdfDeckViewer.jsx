'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { DOSSIER_DOCS } from '../data/portfolio-registry.js';
import { isSafeUrl } from '../utils/security.js';

function normalizeAssetUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/')) {
    return url;
  }
  return `/${url.replace(/^\.\//, '')}`;
}

export default function PdfDeckViewer() {
  const allPdfs = [
    ...DOSSIER_DOCS.cvs.map((d) => ({
      id: d.id,
      label: d.title,
      subtitle: d.subtitle,
      pdfUrl: normalizeAssetUrl(d.pdfUrl),
      mdUrl: '',
      filename: d.filename,
    })),
    ...DOSSIER_DOCS.resumes.map((r) => ({
      id: r.id,
      label: r.title,
      subtitle: r.focus,
      pdfUrl: normalizeAssetUrl(r.pdfUrl),
      mdUrl: normalizeAssetUrl(r.mdUrl),
      filename: `${r.id}_Abdul_Hadi.pdf`,
    })),
  ].filter((doc) => isSafeUrl(doc.pdfUrl));

  const [selectedId, setSelectedId] = useState(allPdfs[0]?.id || '');
  const [viewMode, setViewMode] = useState('pdf'); // 'pdf' | 'text'
  const [mdText, setMdText] = useState('');

  const activeDoc = allPdfs.find((d) => d.id === selectedId) || allPdfs[0];

  useEffect(() => {
    if (!activeDoc?.mdUrl) {
      setMdText('');
      return undefined;
    }
    let cancelled = false;
    fetch(activeDoc.mdUrl)
      .then((res) => (res.ok ? res.text() : ''))
      .then((txt) => {
        if (!cancelled) setMdText(txt);
      })
      .catch(() => {
        if (!cancelled) setMdText('');
      });
    return () => {
      cancelled = true;
    };
  }, [activeDoc?.mdUrl]);

  if (!activeDoc) return null;

  return (
    <motion.section
      className="surface-panel card pdf-deck-box"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      aria-label="Hosted Interactive PDF Viewer"
    >
      <div className="pdf-deck-head">
        <div>
          <span className="tag">Hosted PDF viewer</span>
          <h2 className="card-h2 row-gap-sm">{activeDoc.label}</h2>
          <p className="muted card-sub">{activeDoc.subtitle}</p>
        </div>

        <div className="dock-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {activeDoc.mdUrl && (
            <button
              type="button"
              className={`ctrl-btn${viewMode === 'text' ? ' on' : ''}`}
              onClick={() => setViewMode((v) => (v === 'pdf' ? 'text' : 'pdf'))}
            >
              {viewMode === 'text' ? 'Show PDF' : 'Inline Text View'}
            </button>
          )}
          <a
            className="ctrl-btn on"
            href={activeDoc.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" /> Open PDF
          </a>
          <a className="ctrl-btn" href={activeDoc.pdfUrl} download={activeDoc.filename}>
            <Download size={14} strokeWidth={1.5} aria-hidden="true" /> Download
          </a>
        </div>
      </div>

      <div className="filter-row" role="tablist" aria-label="Select hosted PDF document">
        {allPdfs.map((doc) => {
          const isOn = doc.id === activeDoc.id;
          return (
            <button
              key={doc.id}
              type="button"
              role="tab"
              aria-selected={isOn}
              className={`filter-btn${isOn ? ' on' : ''}`}
              onClick={() => {
                setSelectedId(doc.id);
                if (!doc.mdUrl) setViewMode('pdf');
              }}
            >
              <FileText size={14} strokeWidth={1.5} aria-hidden="true" /> {doc.label}
            </button>
          );
        })}
      </div>

      {viewMode === 'text' && mdText ? (
        <pre
          className="surface-panel"
          style={{
            padding: 24,
            whiteSpace: 'pre-wrap',
            fontFamily: 'var(--dc-font-sans)',
            fontSize: 15,
            lineHeight: 1.7,
            maxHeight: 600,
            overflowY: 'auto',
          }}
        >
          {mdText}
        </pre>
      ) : (
        <div className="pdf-frame-wrap" style={{ position: 'relative' }}>
          <iframe
            key={activeDoc.id}
            className="pdf-embed-frame"
            title={`${activeDoc.label} PDF Viewer`}
            src={activeDoc.pdfUrl}
          />
        </div>
      )}
    </motion.section>
  );
}
