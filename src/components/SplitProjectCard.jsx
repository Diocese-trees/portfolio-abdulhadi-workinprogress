import { memo, useId, useState } from 'react';

const GOLD_HEXES = new Set(['#D4AF37', '#C89B3C']);

function resolveMatrixAccent(hex) {
  if (!hex || GOLD_HEXES.has(hex.toUpperCase())) return '#FF1E38';
  return hex;
}

function CardEmbossPattern({ project }) {
  const id = project?.id || 'default';

  if (id === 'brandvegen') {
    return (
      <svg className="visa-emboss" viewBox="0 0 260 170" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
        <polygon points="150,0 205,0 178,48" fill="#FFFFFF" opacity="0.11" />
        <polygon points="205,0 260,0 232,48" fill="#C1A4D2" opacity="0.13" />
        <polygon points="178,48 232,48 205,0" fill="#FFFFFF" opacity="0.06" />
        <polygon points="178,48 232,48 205,96" fill="#C1A4D2" opacity="0.09" />
        <polygon points="232,48 260,48 260,96" fill="#FFFFFF" opacity="0.10" />
        <polygon points="205,96 260,96 232,144" fill="#FFFFFF" opacity="0.05" />
      </svg>
    );
  }

  if (id === 'emplowise' || id === 'emplowstart') {
    return (
      <svg className="visa-emboss" viewBox="0 0 260 170" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
        <g fill="#5EEAD4">
          <rect x="155" y="10" width="28" height="10" opacity="0.11" />
          <rect x="190" y="10" width="60" height="10" opacity="0.14" />
          <rect x="172" y="28" width="46" height="10" opacity="0.09" />
          <rect x="224" y="28" width="26" height="10" opacity="0.13" />
          <rect x="190" y="46" width="60" height="10" opacity="0.10" />
          <rect x="210" y="64" width="40" height="10" opacity="0.07" />
        </g>
        <rect x="145" y="10" width="4" height="64" fill="#FFFFFF" opacity="0.09" />
      </svg>
    );
  }

  if (id === 'tcn') {
    return (
      <svg className="visa-emboss" viewBox="0 0 260 170" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
        <g fill="none" stroke="#FFFFFF">
          <circle cx="236" cy="24" r="36" strokeWidth="1.5" opacity="0.12" />
          <circle cx="236" cy="24" r="62" strokeWidth="1" opacity="0.09" />
          <circle cx="236" cy="24" r="90" strokeWidth="1" opacity="0.07" />
          <line x1="130" y1="24" x2="260" y2="24" strokeWidth="0.8" opacity="0.08" />
          <line x1="236" y1="0" x2="236" y2="130" strokeWidth="0.8" opacity="0.08" />
        </g>
        <circle cx="236" cy="24" r="6" fill="#FFFFFF" opacity="0.13" />
      </svg>
    );
  }

  if (id === 'elite') {
    return (
      <svg className="visa-emboss" viewBox="0 0 260 170" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
        <g fill="none" stroke="#FFFFFF">
          <polygon points="215,6 250,41 215,76 180,41" strokeWidth="1.4" opacity="0.13" />
          <polygon points="215,18 238,41 215,64 192,41" strokeWidth="1" opacity="0.09" />
          <line x1="215" y1="0" x2="215" y2="120" strokeWidth="1" opacity="0.08" />
          <line x1="168" y1="0" x2="168" y2="90" strokeWidth="0.8" opacity="0.06" />
        </g>
      </svg>
    );
  }

  if (id === 'abdul-hadi') {
    return (
      <svg className="visa-emboss" viewBox="0 0 260 170" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
        <polygon points="145,0 185,0 165,36" fill="#00FF41" opacity="0.14" />
        <polygon points="185,0 225,0 205,36" fill="#FFFFFF" opacity="0.11" />
        <polygon points="225,0 260,0 245,36" fill="#00FF41" opacity="0.16" />
        <polygon points="165,36 205,36 185,72" fill="#FFFFFF" opacity="0.08" />
        <polygon points="205,36 245,36 225,72" fill="#00FF41" opacity="0.12" />
        <polygon points="225,72 260,72 245,108" fill="#FFFFFF" opacity="0.07" />
      </svg>
    );
  }

  if (id === 'alfaaz-commons') {
    return (
      <svg className="visa-emboss" viewBox="0 0 260 170" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
        <path d="M135 28 C168 4, 212 44, 255 18" fill="none" stroke="#E08E55" strokeWidth="10" strokeLinecap="round" opacity="0.15" />
        <path d="M150 56 C185 32, 220 72, 258 46" fill="none" stroke="#F3D5B5" strokeWidth="6" strokeLinecap="round" opacity="0.12" />
        <circle cx="222" cy="86" r="14" fill="#E08E55" opacity="0.10" />
      </svg>
    );
  }

  return (
    <svg className="visa-emboss" viewBox="0 0 260 170" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
      <polygon points="150,0 190,0 170,35" fill="#FFFFFF" opacity="0.10" />
      <polygon points="190,0 230,0 210,35" fill="#FFFFFF" opacity="0.06" />
      <polygon points="230,0 260,0 250,35" fill="#FFFFFF" opacity="0.12" />
      <polygon points="170,35 210,35 190,70" fill="#FFFFFF" opacity="0.08" />
      <polygon points="210,35 250,35 230,70" fill="#FFFFFF" opacity="0.11" />
      <polygon points="210,70 250,70 230,105" fill="#FFFFFF" opacity="0.05" />
    </svg>
  );
}

export function BrandMark({ project, size = 'card' }) {
  const accent = project.brandAccent || '#00FF41';
  const surface = project.logoSurface || project.brandColor || '#0B192C';
  const isModal = size === 'modal';

  if (project.logoType === 'svg-emplowise') {
    return (
      <div className="visa-logo-lockup">
        <div
          className={isModal ? 'modal-logo-frame' : 'visa-logo-square'}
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
        {!isModal && <span className="visa-wordmark mono" dir="ltr">{project.name.toUpperCase()}</span>}
      </div>
    );
  }

  if (isModal) {
    const modalImg = project.modalLogo || project.logo;
    const modalBg = project.modalLogoSurface || surface;
    if (modalImg) {
      return (
        <div
          className={project.modalLogo ? 'modal-logo-banner' : 'modal-logo-frame'}
          style={{ background: modalBg, borderColor: 'rgba(255,255,255,0.22)' }}
        >
          <img src={modalImg} alt={`${project.name} logo`} loading="eager" decoding="async" />
        </div>
      );
    }
  }

  if (!isModal && project.logo) {
    if (project.logoMode === 'wordmark') {
      return (
        <div className="visa-logo-wordmark" style={{ background: surface }}>
          <img src={project.logo} alt={`${project.name} logo`} loading="lazy" decoding="async" />
        </div>
      );
    }

    if (project.logoMode === 'circle') {
      return (
        <div className="visa-logo-lockup">
          <div className={`visa-logo-circle${project.id === 'discreet' ? ' circle-zoom' : ''}`} style={{ background: surface }}>
            <img src={project.logo} alt={`${project.name} logo`} loading="lazy" decoding="async" />
          </div>
          <span className="visa-wordmark mono" dir="ltr">{project.name.toUpperCase()}</span>
        </div>
      );
    }

    return (
      <div className="visa-logo-lockup">
        <div className="visa-logo-icon" style={{ background: surface }}>
          <img src={project.logo} alt={`${project.name} logo`} loading="lazy" decoding="async" />
        </div>
        <span className="visa-wordmark mono" dir="ltr">{project.id === 'brandvegen' ? 'ADVEGEN' : project.name.toUpperCase()}</span>
      </div>
    );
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

function EmvChipSvg() {
  const gradId = useId();
  return (
    <svg className="visa-chip" viewBox="0 0 50 38" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3F4F6" />
          <stop offset="48%" stopColor="#D1D5DB" />
          <stop offset="100%" stopColor="#6B7280" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="48" height="36" rx="5" fill={`url(#${gradId})`} stroke="#4B5563" strokeWidth="1.2" />
      <rect x="7" y="8" width="36" height="22" rx="2.5" fill="none" stroke="#374151" strokeWidth="1.1" />
      <line x1="18" y1="1" x2="18" y2="37" stroke="#374151" strokeWidth="1.2" />
      <line x1="32" y1="1" x2="32" y2="37" stroke="#374151" strokeWidth="1.2" />
      <line x1="1" y1="13" x2="18" y2="13" stroke="#374151" strokeWidth="1.2" />
      <line x1="32" y1="13" x2="49" y2="13" stroke="#374151" strokeWidth="1.2" />
      <line x1="1" y1="25" x2="18" y2="25" stroke="#374151" strokeWidth="1.2" />
      <line x1="32" y1="25" x2="49" y2="25" stroke="#374151" strokeWidth="1.2" />
      <rect x="21" y="15" width="8" height="8" rx="1.5" fill="#9CA3AF" stroke="#374151" strokeWidth="1" />
    </svg>
  );
}

function ContactlessSvg() {
  return (
    <svg className="visa-nfc" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.5 16.5a6.5 6.5 0 0 0 0-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M11.5 18.5a9.5 9.5 0 0 0 0-13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M15.5 20.5a12.5 12.5 0 0 0 0-17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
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
  sigName: 'Abdul Hadi — Marketer',
};

const SplitProjectCard = memo(function SplitProjectCard({
  project,
  onOpen,
  onSound,
  kind = 'current',
  index = 0,
  labels = DEFAULT_CARD_LABELS,
}) {
  const [flipped, setFlipped] = useState(false);

  const bg = project.brandColor || '#111318';
  const secondary = project.brandSecondary || bg;
  const brandAccent = project.brandAccent || '#00FF41';
  const matrixBleed = resolveMatrixAccent(brandAccent);

  const midDigits = `${String(Math.min(99, project.progress ?? 99)).padStart(2, '0')}00`;
  const lastDigits = String(index + 1).padStart(4, '0');
  const cardNumber = `4096  ${midDigits}  2026  ${lastDigits}`;
  const secCode = String(project.progress ?? 100).padStart(3, '0');

  const statusLabel = kind === 'current' ? labels.active : kind === 'past' ? labels.completed : labels.open;
  const statusColor = kind === 'current' ? '#FF1E38' : kind === 'past' ? '#00FF41' : '#FFFFFF';
  const firstDetail = (project.details || [])[0];

  const flipCard = (nextState) => {
    setFlipped((prev) => (typeof nextState === 'boolean' ? nextState : !prev));
    if (onSound) onSound('flip');
  };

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
      >
        {/* FRONT FACE: Clicking anywhere on card front or using the dedicated Flip button flips cleanly */}
        <div
          className="visa-face visa-front"
          aria-hidden={flipped}
          inert={flipped ? '' : undefined}
          onClick={() => flipCard(true)}
        >
          <CardEmbossPattern project={project} />

          <div className="visa-top-row">
            <BrandMark project={project} size="card" />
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
                <span className="visa-slash" />
                <span className="mono">MATRIX</span>
              </div>
              <span className="mono visa-subtier" dir="ltr">
                <span className="visa-status-dot" style={{ background: statusColor }} />
                {typeof project.progress === 'number' ? `${project.progress}% ${statusLabel}` : statusLabel}
              </span>
            </div>
          </div>

          {typeof project.progress === 'number' && (
            <div className="visa-edge-progress" aria-hidden="true">
              <div
                className="visa-edge-fill"
                style={{
                  width: `${Math.min(100, project.progress)}%`,
                  background: `linear-gradient(90deg, ${matrixBleed} 0%, #00FF41 100%)`,
                }}
              />
            </div>
          )}
        </div>

        {/* BACK FACE */}
        <div
          className="visa-face visa-back"
          aria-hidden={!flipped}
          inert={!flipped ? '' : undefined}
          onClick={() => flipCard(false)}
        >
          <div className="visa-magstripe">
            <div className="visa-mag-redline" />
          </div>

          <div className="visa-sig-row">
            <div className="visa-sig-band mono">{labels.sigName}</div>
            <div className="visa-cvv" dir="ltr">
              <span className="mono visa-cvv-label">SEC</span>
              <span className="mono visa-cvv-code">{secCode}</span>
            </div>
          </div>

          <div className="visa-back-body">
            <div className="visa-back-title-row">
              <span className="mono" dir="ltr" style={{ color: '#FFFFFF', fontSize: 12, fontWeight: 700, letterSpacing: '0.08em' }}>
                {cardNumber}
              </span>
              <span className="mono" dir="ltr" style={{ color: '#9CA3AF', fontSize: 11 }}>
                {labels.valid} {project.period}
              </span>
            </div>
            <p className="visa-back-summary">{project.summary}</p>
            {firstDetail && <p className="visa-back-detail">• {firstDetail}</p>}
          </div>

          <div className="visa-back-actions">
            <button
              type="button"
              className="visa-action-btn primary mono"
              tabIndex={flipped ? 0 : -1}
              onClick={(e) => {
                e.stopPropagation();
                onOpen(project);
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
      </article>
    </div>
  );
});

export default SplitProjectCard;
