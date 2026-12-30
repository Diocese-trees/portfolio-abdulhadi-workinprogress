'use client';

import { withBasePath } from '../utils/base-path.js';

const WORKED_WITH_LOGOS = [
  { name: 'Advegen', logo: '/assets/advegen-mark-white.png' },
  { name: 'Emplowise', logo: '/assets/emplowise-full-white.png' },
  { name: 'Emplowstart', logo: '/assets/emplostart-full-white.png' },
  { name: 'The Creative Nexus', logo: '/assets/tcn-full-transparent.png' },
  { name: 'ELITE', logo: '/assets/elite-full-transparent.png' },
  { name: 'DISCREET', logo: '/assets/discreet-seal-clean.png' },
  { name: 'Alfaaz Commons', logo: '/assets/alfaaz-full-transparent.png' },
  { name: "Mama's Nuggets", logo: '/assets/mamas-nuggets-transparent.png' },
  { name: 'Leap Skills', logo: '/assets/leap-skills.jpg' },
];

const WANT_TO_WORK_WITH = [
  { name: 'Growing Fintech Apps', tag: 'TRUST & COPY' },
  { name: 'AI Video & Software Teams', tag: 'AI STORYTELLING' },
  { name: 'Consumer & D2C Brands', tag: 'SHORT-FORM + EVENTS' },
  { name: 'B2B SaaS Founders', tag: 'FOUNDER AUTHORITY' },
  { name: 'EdTech & Youth Ecosystems', tag: 'COMMUNITY GROWTH' },
  { name: 'Esports & Creator Studios', tag: 'ACTIVATION OPS' },
  { name: 'Media & Publishing Houses', tag: 'EDITORIAL SYSTEMS' },
];

export default function LogoMarqueeStrips() {
  return (
    <section aria-label="Brand Logo Strips" style={{ display: 'grid', gap: '20px' }}>
      {/* Strip 1: Who I Have Worked With (Scrolls Left) */}
      <div style={{ background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', paddingBlock: '16px', overflow: 'hidden', display: 'grid', gap: '12px' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)', letterSpacing: '0.1em' }}>
            WHO I HAVE WORKED WITH & BUILT
          </span>
          <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>VERIFIED LOGOS</span>
        </div>

        <div className="dc-marquee-viewport">
          <div className="dc-marquee-track dc-marquee-left">
            {[...WORKED_WITH_LOGOS, ...WORKED_WITH_LOGOS].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '8px 18px',
                  border: '1px solid var(--dc-border)',
                  background: 'var(--dc-bg)',
                  flexShrink: 0,
                  minHeight: '48px',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '4px 8px',
                    background: item.logo.endsWith('.jpg') ? '#FFFFFF' : '#080D0A',
                    border: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  <img
                    src={withBasePath(item.logo)}
                    alt={item.name}
                    style={{ height: '22px', width: 'auto', maxWidth: '88px', objectFit: 'contain' }}
                  />
                </span>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-text)', whiteSpace: 'nowrap' }}>
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Strip 2: Who I Want To Work With (Scrolls Right) */}
      <div style={{ background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', paddingBlock: '16px', overflow: 'hidden', display: 'grid', gap: '12px' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)', letterSpacing: '0.1em' }}>
            WHO I WANT TO WORK WITH NEXT
          </span>
          <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>OPEN TRACKS</span>
        </div>

        <div className="dc-marquee-viewport">
          <div className="dc-marquee-track dc-marquee-right">
            {[...WANT_TO_WORK_WITH, ...WANT_TO_WORK_WITH].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 18px',
                  border: '1px solid var(--dc-border-strong)',
                  background: 'var(--dc-bg)',
                  flexShrink: 0,
                }}
              >
                <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)', whiteSpace: 'nowrap' }}>
                  {item.tag}
                </span>
                <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '13px', color: 'var(--dc-text)', whiteSpace: 'nowrap' }}>
                  {item.name}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
