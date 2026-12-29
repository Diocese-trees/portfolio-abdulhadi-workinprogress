'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { DOSSIER_DOCS } from '../data/portfolio-registry.js';
import { isSafeUrl } from '../utils/security.js';

export default function PdfDeckViewer() {
  const allPdfs = [
    ...DOSSIER_DOCS.cvs.map((d) => ({
      id: d.id,
      label: d.title,
      subtitle: d.subtitle,
      pdfUrl: d.pdfUrl,
      filename: d.filename,
    })),
    ...DOSSIER_DOCS.resumes.map((r) => ({
      id: r.id,
      label: r.title,
      subtitle: r.focus,
      pdfUrl: r.pdfUrl,
      filename: `${r.id}_Abdul_Hadi.pdf`,
    })),
  ].filter((doc) => isSafeUrl(doc.pdfUrl));

  const [selectedId, setSelectedId] = useState(allPdfs[0]?.id || '');
  const activeDoc = allPdfs.find((d) => d.id === selectedId) || allPdfs[0];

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
          <span className="tag">HOSTED PDF VIEWER</span>
          <h2 className="card-h2 row-gap-sm">Interactive CV &amp; Resume Reader</h2>
          <p className="muted card-sub">{activeDoc.subtitle}</p>
        </div>

        <div className="dock-btns">
          <a
            className="ctrl-btn on"
            href={activeDoc.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={13} aria-hidden="true" /> Open Tab
          </a>
          <a className="ctrl-btn" href={activeDoc.pdfUrl} download={activeDoc.filename}>
            <Download size={13} aria-hidden="true" /> Download PDF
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
              onClick={() => setSelectedId(doc.id)}
            >
              <FileText size={12} aria-hidden="true" /> {doc.label}
            </button>
          );
        })}
      </div>

      <div className="pdf-frame-wrap">
        <iframe
          key={activeDoc.id}
          className="pdf-embed-frame"
          title={`${activeDoc.label} PDF Viewer`}
          src={`${activeDoc.pdfUrl}#view=FitH`}
        />
      </div>
    </motion.section>
  );
}
