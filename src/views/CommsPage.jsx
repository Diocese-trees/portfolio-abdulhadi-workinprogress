'use client';

import { useState } from 'react';
import Link from 'next/link';
import ProtocolContact from '../components/ProtocolContact.jsx';
import DecipherLogo from '../components/DecipherLogo.jsx';
import { IDENTITY } from '../data/portfolio-registry.js';
import { UI_COPY } from '../data/i18n.js';

export default function CommsPage() {
  const t = UI_COPY.en;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">Contact</span>
        <h1>Get in touch</h1>
        <p>Send a direct message below or use my digital business card.</p>
      </div>

      <section className="section section-flush">
        <div className="container" style={{ maxWidth: 720, display: 'grid', gap: 32 }}>
          <ProtocolContact copy={t.comms} />

          <article
            aria-label="Abdul Hadi DECIPHER Business Card"
            className="surface-panel inspect-3d-card"
            style={{
              padding: 28,
              display: 'grid',
              gap: 18,
              background: '#6B0B14',
              color: '#FFFFFF',
              borderColor: 'rgba(255,255,255,0.28)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ width: 180 }}>
                <DecipherLogo size="network" />
              </div>
              <span className="mono" style={{ fontSize: 11, opacity: 0.85 }}>
                DIGITAL BUSINESS CARD
              </span>
            </div>

            <div style={{ display: 'grid', gap: 4 }}>
              <strong style={{ fontSize: 22, fontFamily: 'var(--dc-font-serif)', fontWeight: 500 }}>
                {IDENTITY.fullName}
              </strong>
              <span style={{ fontSize: 14, color: '#FDE2E4' }}>
                Market Strategist · AI Product Designer · Content Strategist
              </span>
            </div>

            <div
              className="mono"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: 12,
                paddingTop: 14,
                borderTop: '1px solid rgba(255,255,255,0.24)',
                fontSize: 12,
              }}
            >
              <span>{IDENTITY.email}</span>
              <span>+92 320 0283269 · Karachi, PK</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                onClick={copyEmail}
                className="ctrl-btn"
                style={{ borderColor: '#FFFFFF', color: '#FFFFFF' }}
              >
                {copied ? 'Email copied' : 'Copy email'}
              </button>
              <Link
                href="/connect"
                className="ctrl-btn"
                style={{ borderColor: 'rgba(255,255,255,0.45)', color: '#FFFFFF' }}
              >
                All social links
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
