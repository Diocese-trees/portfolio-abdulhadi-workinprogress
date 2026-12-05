import { memo, useState } from 'react';

const GOLD_HEXES = new Set(['#D4AF37', '#C89B3C']);

function resolveMatrixAccent(hex) {
  if (!hex || GOLD_HEXES.has(hex.toUpperCase())) return '#FF1E38';
  return hex;
}

export function BrandMark({ project, size = 'card' }) {
  const accent = project.brandAccent || '#00FF41';
  const surface = project.logoSurface || project.brandColor || '#0B192C';
  const isModal = size === 'modal';

  if (project.logoType === 'svg-advegen') {
    return (
      <div
        className={isModal ? 'modal-logo-frame' : 'split-logo-frame'}
        style={{ background: surface, borderColor: 'rgba(255,255,255,0.22)' }}
        aria-label={`${project.name} mark`}
      >
        <svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true">
          <polygon points="20,5 34,34 27.5,34 20,17 12.5,34 6,34" fill="#FFFFFF" />
          <rect x="14" y="24" width="12" height="3.5" fill="#C1A4D2" />
        </svg>
      </div>
    );
  }

  if (project.logoType === 'svg-emplowise') {
    return (
      <div
        className={isModal ? 'modal-logo-frame' : 'split-logo-frame'}
        style={{ background: surface, borderColor: 'rgba(255,255,255,0.22)' }}
        aria-label={`${project.name} mark`}
      >
        <svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true">
          <polygon points="9,7 31,7 27,13 9,13" fill="#FFFFFF" />
          <polygon points="9,17 26,17 22,23 9,23" fill="#5EEAD4" />
          <polygon points="9,27 31,27 27,33 9,33" fill="#FFFFFF" />
          <rect x="9" y="7" width="6" height="26" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  const imgSrc = isModal && project.modalLogo ? project.modalLogo : project.logo;
  if (imgSrc) {
    return (
      <div
        className={isModal && project.modalLogo ? 'modal-logo-banner' : isModal ? 'modal-logo-frame' : 'split-logo-frame'}
        style={{ background: surface, borderColor: 'rgba(255,255,255,0.22)' }}
      >
        <img src={imgSrc} alt={`${project.name} logo`} loading={isModal ? 'eager' : 'lazy'} decoding="async" />
      </div>
    );
  }

  return (
    <span className="split-monogram" style={{ borderColor: accent, color: accent }}>
      {project.name.slice(0, 2).toUpperCase()}
    </span>
  );
}

function EmvChipSvg() {
  return (
    <svg className="visa-chip" viewBox="0 0 46 34" aria-hidden="true">
      <rect x="1" y="1" width="44" height="32" rx="4" fill="#D1D5DB" stroke="#6B7280" strokeWidth="1.5" />
      <rect x="6" y="7" width="34" height="20" rx="2" fill="#9CA3AF" stroke="#374151" strokeWidth="1" />
      <line x1="17" y1="1" x2="17" y2="33" stroke="#374151" strokeWidth="1.2" />
      <line x1="29" y1="1" x2="29" y2="33" stroke="#374151" strokeWidth="1.2" />
      <line x1="1" y1="12" x2="17" y2="12" stroke="#374151" strokeWidth="1.2" />
      <line x1="29" y1="12" x2="45" y2="12" stroke="#374151" strokeWidth="1.2" />
      <line x1="1" y1="22" x2="17" y2="22" stroke="#374151" strokeWidth="1.2" />
      <line x1="29" y1="22" x2="45" y2="22" stroke="#374151" strokeWidth="1.2" />
      <rect x="19" y="13" width="8" height="8" rx="1" fill="#111827" stroke="#00FF41" strokeWidth="1" />
      <circle cx="23" cy="17" r="1.5" fill="#00FF41" />
    </svg>
  );
}

function ContactlessSvg() {
  return (
    <svg className="visa-nfc" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.5 16.5a6.5 6.5 0 0 0 0-9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 18.5a9.5 9.5 0 0 0 0-13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M15.5 20.5a12.5 12.5 0 0 0 0-17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="5.5" cy="12" r="1.3" fill="currentColor" />
    </svg>
  );
}

const SplitProjectCard = memo(function SplitProjectCard({ project, onOpen, kind = 'current', index = 0 }) {
  const [flipped, setFlipped] = useState(false);

  const bg = project.brandColor || '#111318';
  const secondary = project.brandSecondary || bg;
  const brandAccent = project.brandAccent || '#00FF41';
  const matrixBleed = resolveMatrixAccent(brandAccent);

  const midDigits = `${String(project.progress ?? 99).padStart(2, '0')}00`;
  const lastDigits = String(index + 1).padStart(4, '0');
  const cardNumber = `4096  ${midDigits}  2026  ${lastDigits}`;
  const secCode = String(project.progress ?? 100).padStart(3, '0');

  const statusLabel = kind === 'current' ? 'BUILDING' : kind === 'past' ? 'DONE' : 'OPEN';
  const statusColor = kind === 'current' ? '#FF1E38' : kind === 'past' ? '#00FF41' : '#FFFFFF';
  const firstDetail = (project.details || [])[0];

  const handleToggle = () => setFlipped((prev) => !prev);

  return (
    <div className="visa-scene">
      <article
        className={`visa-card${flipped ? ' is-flipped' : ''}`}
        style={{
          '--brand-bg': bg,
          '--brand-secondary': secondary,
          '--brand-accent': brandAccent,
          '--matrix-bleed': matrixBleed,
        }}
        onClick={handleToggle}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${project.name} card — click to ${flipped ? 'show front' : 'flip for details'}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggle();
          }
        }}
      >
        {/* FRONT FACE: 50/50 Brand Kit + EMV Chip & Matrix Visa Terminal */}
        <div className="visa-face visa-front" aria-hidden={flipped}>
          <div className="visa-front-left" style={{ background: bg }}>
            <div className="split-brand-top">
              <BrandMark project={project} size="card" />
              <ContactlessSvg />
            </div>

            <div className="visa-chip-row">
              <EmvChipSvg />
              <span className="mono visa-tier">NO. {lastDigits}</span>
            </div>

            <div>
              <h3 className="split-title">{project.name}</h3>
              <p className="split-role" style={{ color: brandAccent }}>
                {project.role}
              </p>
              {project.tagline && <p className="split-tagline">{project.tagline}</p>}
            </div>
          </div>

          {/* Center Matrix Bleed Seam (no gold) */}
          <div className="visa-seam" aria-hidden="true" />

          <div className="visa-front-right">
            <div className="visa-status-row">
              <span className="mono visa-status-pill">
                <span className="visa-status-dot" style={{ background: statusColor }} />
                {statusLabel}
              </span>
              <span className="mono visa-flip-cue">Flip</span>
            </div>

            <div className="mono visa-number">{cardNumber}</div>

            <div className="visa-meta-row">
              <div>
                <span className="mono visa-meta-k">VALID THRU</span>
                <span className="mono visa-meta-v">{project.period}</span>
              </div>
              <div>
                <span className="mono visa-meta-k">HOLDER</span>
                <span className="mono visa-meta-v">ABDUL HADI</span>
              </div>
            </div>

            {typeof project.progress === 'number' ? (
              <div className="split-progress">
                <div className="split-progress-meta">
                  <span className="mono">PROGRESS</span>
                  <span className="mono" style={{ color: '#00FF41' }}>{project.progress}%</span>
                </div>
                <div className="split-bar-track">
                  <div
                    className="split-bar-fill"
                    style={{
                      width: `${project.progress}%`,
                      background: `linear-gradient(90deg, ${matrixBleed} 0%, #00FF41 100%)`,
                    }}
                  />
                </div>
              </div>
            ) : (
              <div className="split-action-line mono">Tap card to flip</div>
            )}

            <div className="visa-brand-mark" aria-hidden="true">
              <span className="visa-slash" />
              <span className="mono">MATRIX</span>
            </div>
          </div>
        </div>

        {/* BACK FACE: Pure Industrial Matrix Visa Card Back (no gold) */}
        <div className="visa-face visa-back" aria-hidden={!flipped}>
          <div className="visa-magstripe">
            <div className="visa-mag-redline" />
          </div>

          <div className="visa-sig-row">
            <div className="visa-sig-band mono">Abdul Hadi — Marketer</div>
            <div className="visa-cvv">
              <span className="mono visa-cvv-label">SEC</span>
              <span className="mono visa-cvv-code">{secCode}</span>
            </div>
          </div>

          <div className="visa-back-body">
            <div className="visa-back-title-row">
              <span className="mono" style={{ color: '#00FF41', fontSize: 12, fontWeight: 700 }}>
                {project.name}
              </span>
              <span className="mono" style={{ color: '#9CA3AF', fontSize: 11 }}>
                {project.period}
              </span>
            </div>
            <p className="visa-back-summary">{project.summary}</p>
            {firstDetail && <p className="visa-back-detail">• {firstDetail}</p>}
          </div>

          <div className="visa-back-actions">
            <button
              type="button"
              className="visa-action-btn primary mono"
              onClick={(e) => {
                e.stopPropagation();
                onOpen(project);
              }}
            >
              Full Details
            </button>
            <button
              type="button"
              className="visa-action-btn ghost mono"
              onClick={(e) => {
                e.stopPropagation();
                setFlipped(false);
              }}
            >
              Flip Front
            </button>
          </div>
        </div>
      </article>
    </div>
  );
});

export default SplitProjectCard;
