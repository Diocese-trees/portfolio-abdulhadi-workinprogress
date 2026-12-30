'use client';

import { memo, useEffect, useRef, useState } from 'react';
import DecipherLogo from './DecipherLogo.jsx';
import { TrophyPlaceholderIcon } from './AchievementGrid.jsx';
import {
  CardEmbossPattern,
  ContactlessSvg,
  DecipherHologramSvg,
  EmvChipSvg,
} from './CardArtwork.jsx';
import { useReveal } from '../utils/useReveal.js';
import { withBasePath } from '../utils/base-path.js';

const GOLD_HEXES = new Set(['#D4AF37', '#C89B3C']);

function resolveCardAccent(hex) {
  if (!hex || GOLD_HEXES.has(hex.toUpperCase())) return '#CBD5E1';
  return hex;
}

export function BrandMark({ project, size = 'card', theme = 'dark' }) {
  const accent = project.brandAccent || '#00FF41';
  const surface = project.logoSurface || project.brandColor || '#0B192C';
  const isModal = size === 'modal';

  if (isModal) {
    if (project.isAchievement) {
      if (project.badgeAsset) {
        return (
          <div className="modal-logo-banner" style={{ background: surface, borderColor: 'rgba(255,255,255,0.22)' }}>
            <img src={withBasePath(project.badgeAsset)} alt={`${project.name} badge`} loading="eager" decoding="async" />
          </div>
        );
      }
      return (
        <div className="modal-trophy-banner" style={{ '--trophy-accent': accent }}>
          <div className="trophy-medallion is-modal">
            <TrophyPlaceholderIcon index={0} accent="currentColor" />
          </div>
          <div className="mono" style={{ display: 'grid', gap: 4 }}>
            <span className="trophy-tier" dir="ltr">{project.tier}</span>
            <span style={{ fontSize: 12, color: 'var(--dc-muted)' }} dir="ltr">{project.stat}</span>
          </div>
        </div>
      );
    }

    if (project.id === 'abdul-hadi') {
      return (
        <div className="modal-logo-banner is-decipher-plaque" style={{ background: '#050806', borderColor: '#00FF41' }}>
          <DecipherLogo size="hero" />
        </div>
      );
    }

    const modalImg = project.modalLogo || project.logo;
    const modalBg = project.modalLogoSurface || surface;
    if (modalImg) {
      return (
        <div
          className={project.modalLogo ? 'modal-logo-banner' : 'modal-logo-frame'}
          style={{ background: modalBg, borderColor: 'rgba(255,255,255,0.22)' }}
        >
          <img src={withBasePath(modalImg)} alt={`${project.name} logo`} loading="eager" decoding="async" />
        </div>
      );
    }
  }

  if (!isModal && project.id === 'abdul-hadi') {
    const isLight = theme === 'light';
    return (
      <div className={isLight ? 'visa-decipher-light-pill' : 'visa-decipher-hero'}>
        <DecipherLogo size="hero" />
      </div>
    );
  }

  if (!isModal && project.logo) {
    if (project.logoMode === 'full-banner') {
      return (
        <div className="visa-logo-full">
          <img src={withBasePath(project.logo)} alt={`${project.name} logo`} loading="lazy" decoding="async" />
        </div>
      );
    }

    if (project.logoMode === 'full-lockup') {
      return (
        <div className="visa-logo-lockup">
          <div className="visa-logo-transparent-mark">
            <img src={withBasePath(project.logo)} alt={`${project.name} logo`} loading="lazy" decoding="async" />
          </div>
          <span className="visa-wordmark mono" dir="ltr">{project.id === 'brandvegen' ? 'ADVEGEN' : project.name.toUpperCase()}</span>
        </div>
      );
    }
  }

  return (
    <div className="visa-logo-lockup">
      <span className="visa-monogram-lg mono" style={{ borderColor: accent, color: accent }} dir="ltr">
        {project.name.slice(0, 2).toUpperCase()}
      </span>
      {!isModal && <span className="visa-wordmark mono" dir="ltr">{project.name.toUpperCase()}</span>}
    </div>
  );
}

const DEFAULT_CARD_LABELS = {
  active: 'Active',
  completed: 'Completed',
  open: 'Open',
  flip: 'Flip',
  fullDetails: 'Full Details',
  flipFront: 'Flip Front',
  valid: 'VALID',
  issuedBy: 'DECIPHER NETWORK',
  sigName: 'Abdul Hadi · Marketer',
};

const SplitProjectCard = memo(function SplitProjectCard({
  project,
  onOpen,
  onInspect,
  onSound,
  kind = 'current',
  index = 0,
  theme = 'dark',
  labels = DEFAULT_CARD_LABELS,
}) {
  const [flipped, setFlipped] = useState(false);
  const tiltRef = useRef(null);
  const touchStartRef = useRef(null);
  const swipeFlipRef = useRef(false);
  const rafRef = useRef(0);
  const { ref: revealRef, revealClass, revealStyle } = useReveal((index % 6) * 40);

  const isAbdulLight = project.id === 'abdul-hadi' && theme === 'light';
  const bg = isAbdulLight ? '#E2E8F0' : (project.brandColor || '#111318');
  const secondary = isAbdulLight ? '#CBD5E1' : (project.brandSecondary || bg);
  const brandAccent = isAbdulLight ? '#059669' : (project.brandAccent || '#00FF41');
  const safeAccent = resolveCardAccent(brandAccent);

  const hasPct = typeof project.progress === 'number';
  const clampedPct = hasPct ? Math.min(100, project.progress) : 0;
  const midDigits = `${String(Math.min(99, project.progress ?? 99)).padStart(2, '0')}00`;
  const lastDigits = String(index + 1).padStart(4, '0');
  const cardNumber = `4096  ${midDigits}  2026  ${lastDigits}`;
  const secCode = hasPct ? String(project.progress).padStart(3, '0') : 'TGT';

  const statusLabel = kind === 'current' ? labels.active : kind === 'past' ? labels.completed : labels.open;
  const firstDetail = (project.details || [])[0];
  const paletteDots = (project.palette || []).slice(0, 4);

  const flipCard = (nextState) => {
    setFlipped((prev) => (typeof nextState === 'boolean' ? nextState : !prev));
    if (onSound) onSound('flip');
  };

  // Subtle mobile viewport scroll glare
  useEffect(() => {
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const el = tiltRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        if (rect.bottom < 0 || rect.top > vh) return;
        const ratio = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
        el.style.setProperty('--gx', `${Math.round(20 + ratio * 60)}%`);
        el.style.setProperty('--gy', `${Math.round(18 + ratio * 55)}%`);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !tiltRef.current) return;
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const { clientX, clientY } = e;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = tiltRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
      const py = Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height)));
      el.style.setProperty('--rx', `${((0.5 - py) * 9).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${((px - 0.5) * 11).toFixed(2)}deg`);
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    });
  };

  const resetTilt = () => {
    cancelAnimationFrame(rafRef.current);
    if (tiltRef.current) {
      tiltRef.current.style.setProperty('--rx', '0deg');
      tiltRef.current.style.setProperty('--ry', '0deg');
      tiltRef.current.style.setProperty('--gx', '50%');
      tiltRef.current.style.setProperty('--gy', '25%');
    }
  };

  return (
    <div ref={revealRef} className={`visa-scene ${revealClass}`} style={revealStyle}>
      <div
        ref={tiltRef}
        className="visa-tilt-wrap"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onTouchStart={(e) => {
          const pt = e.touches[0];
          swipeFlipRef.current = false;
          if (pt) touchStartRef.current = { x: pt.clientX, y: pt.clientY };
        }}
        onTouchEnd={(e) => {
          const start = touchStartRef.current;
          const pt = e.changedTouches[0];
          touchStartRef.current = null;
          if (!start || !pt) return;
          const dx = pt.clientX - start.x;
          const dy = pt.clientY - start.y;
          if (Math.abs(dx) > 55 && Math.abs(dy) < 35) {
            swipeFlipRef.current = true;
            flipCard();
          }
        }}
      >
        <article
          className={`visa-card${flipped ? ' is-flipped' : ''}${isAbdulLight ? ' is-abdul-light' : ''}`}
          style={{
            '--brand-bg': bg,
            '--brand-secondary': secondary,
            '--brand-accent': brandAccent,
            '--card-accent-safe': safeAccent,
          }}
        >
          <div
            className="visa-face visa-front"
            aria-hidden={flipped}
            inert={flipped ? '' : undefined}
            onClick={() => {
              if (swipeFlipRef.current) {
                swipeFlipRef.current = false;
                return;
              }
              flipCard(true);
            }}
          >
            <div className="visa-glare" aria-hidden="true" />
            <CardEmbossPattern project={project} />

          <div className="visa-top-row">
            <BrandMark project={project} size="card" theme={theme} />
            <button
              type="button"
              className="mono visa-flip-cue"
              tabIndex={flipped ? -1 : 0}
              aria-label={`${project.name}: ${labels.flip}`}
              onClick={(e) => {
                e.stopPropagation();
                flipCard(true);
              }}
            >
              {labels.flip}
            </button>
          </div>

          <div className="visa-chip-nfc-row">
            <EmvChipSvg />
            <ContactlessSvg />
          </div>

          <div className="visa-bottom-band">
            <div className="visa-holder-block">
              <h3 className="visa-holder-name mono" dir="ltr">{project.name.toUpperCase()}</h3>
              <p className="visa-holder-role mono">{project.role}</p>
            </div>

            <div className="visa-network-block">
              <div className="visa-brand-mark" aria-hidden="true" dir="ltr">
                <DecipherLogo size="network" />
              </div>
              <div className="visa-telemetry" dir="ltr">
                {hasPct && (
                  <span className="visa-micro-meter" aria-hidden="true">
                    <span className="visa-micro-fill" style={{ width: `${clampedPct}%`, background: safeAccent }} />
                  </span>
                )}
                <span className="mono visa-subtier">
                  {hasPct ? `${project.progress}% · ${statusLabel}` : statusLabel}
                </span>
              </div>
            </div>
          </div>

          {hasPct && (
            <div className="visa-edge-progress" aria-hidden="true">
              <div
                className="visa-edge-fill"
                style={{
                  width: `${clampedPct}%`,
                  background: `linear-gradient(90deg, rgba(255,255,255,0.22) 0%, ${safeAccent} 100%)`,
                }}
              />
            </div>
          )}
        </div>

        <div
          className="visa-face visa-back"
          aria-hidden={!flipped}
          inert={!flipped ? '' : undefined}
          onClick={() => flipCard(false)}
        >
          <div className="visa-back-microline" dir="ltr">
            <span className="mono">{labels.issuedBy || 'DECIPHER NETWORK'} · {project.name.toUpperCase()}</span>
            <span className="mono">{project.period}</span>
          </div>

          <div className="visa-magstripe" aria-hidden="true">
            <div className="visa-mag-sheen" />
            <div className="visa-mag-accent" style={{ background: safeAccent }} />
          </div>

          <div className="visa-sig-row">
            <div className="visa-sig-band mono">{labels.sigName}</div>
            <div className="visa-cvv" dir="ltr">
              <span className="mono visa-cvv-label">SEC</span>
              <span className="mono visa-cvv-code">{secCode}</span>
            </div>
            <DecipherHologramSvg accent={safeAccent} />
          </div>

          <div className="visa-back-body">
            <div className="visa-back-title-row">
              <span className="mono visa-back-pan" dir="ltr">{cardNumber}</span>
              <span className="mono visa-back-valid" dir="ltr">{labels.valid} {project.period}</span>
            </div>
            <p className="visa-back-summary">{project.summary}</p>
            {firstDetail && <p className="visa-back-detail">• {firstDetail}</p>}
          </div>

          <div className="visa-back-actions">
            <div className="visa-back-kit" aria-hidden="true">
              {paletteDots.map((sw) => (
                <span key={sw.hex} className="visa-back-swatch" style={{ background: sw.hex }} title={sw.name} />
              ))}
            </div>
            <div className="visa-back-btns">
              <button
                type="button"
                className="visa-action-btn primary mono"
                tabIndex={flipped ? 0 : -1}
                onClick={(e) => {
                  e.stopPropagation();
                  const openFn = onOpen || onInspect;
                  if (typeof openFn === 'function') {
                    openFn(project);
                  } else if (typeof window !== 'undefined' && project?.id) {
                    window.location.href = withBasePath(`/work/${project.id}`);
                  }
                }}
              >
                {labels.fullDetails}
              </button>
              <button
                type="button"
                className="visa-action-btn ghost mono"
                tabIndex={flipped ? 0 : -1}
                onClick={(e) => {
                  e.stopPropagation();
                  flipCard(false);
                }}
              >
                {labels.flipFront}
              </button>
            </div>
          </div>
        </div>
      </article>
      </div>
    </div>
  );
});

export default SplitProjectCard;
