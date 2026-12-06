import { memo, useId, useState } from 'react';
import DecipherLogo from './DecipherLogo.jsx';
import { TrophyPlaceholderIcon } from './AchievementGrid.jsx';

const GOLD_HEXES = new Set(['#D4AF37', '#C89B3C']);

function resolveCardAccent(hex) {
  if (!hex || GOLD_HEXES.has(hex.toUpperCase())) return '#CBD5E1';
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

  if (id === 'mamas-nuggets') {
    return (
      <svg className="visa-emboss" viewBox="0 0 260 170" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
        <g fill="#FBBF24">
          <polygon points="212,12 216,24 228,28 216,32 212,44 208,32 196,28 208,24" opacity="0.18" />
          <polygon points="242,46 244,54 252,56 244,58 242,66 240,58 232,56 240,54" opacity="0.14" />
          <polygon points="184,48 186,54 192,56 186,58 184,64 182,58 176,56 182,54" opacity="0.12" />
        </g>
        <path d="M148 16 C184 36, 220 12, 256 32" fill="none" stroke="#FEF3C7" strokeWidth="5" strokeLinecap="round" opacity="0.10" />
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

export function BrandMark({ project, size = 'card', theme = 'dark' }) {
  const accent = project.brandAccent || '#00FF41';
  const surface = project.logoSurface || project.brandColor || '#0B192C';
  const isModal = size === 'modal';

  if (isModal) {
    if (project.isAchievement) {
      if (project.badgeAsset) {
        return (
          <div className="modal-logo-banner" style={{ background: surface, borderColor: 'rgba(255,255,255,0.22)' }}>
            <img src={project.badgeAsset} alt={`${project.name} badge`} loading="eager" decoding="async" />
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
          <img src={modalImg} alt={`${project.name} logo`} loading="eager" decoding="async" />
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
          <img src={project.logo} alt={`${project.name} logo`} loading="lazy" decoding="async" />
        </div>
      );
    }

    if (project.logoMode === 'full-lockup') {
      return (
        <div className="visa-logo-lockup">
          <div className="visa-logo-transparent-mark">
            <img src={project.logo} alt={`${project.name} logo`} loading="lazy" decoding="async" />
          </div>
          <span className="visa-wordmark mono" dir="ltr">{project.id === 'brandvegen' ? 'ADVEGEN' : project.name.toUpperCase()}</span>
        </div>
      );
    }

    if (project.logoMode === 'wordmark') {
      return (
        <div className="visa-logo-wordmark" style={{ background: surface }}>
          <img src={project.logo} alt={`${project.name} logo`} loading="lazy" decoding="async" />
        </div>
      );
    }

    if (project.logoMode === 'emblem') {
      return (
        <div className="visa-logo-lockup">
          <div className="visa-logo-emblem" style={{ background: surface }}>
            <img src={project.logo} alt={`${project.name} mark`} loading="lazy" decoding="async" />
          </div>
          <span className="visa-wordmark mono" dir="ltr">{project.name.toUpperCase()}</span>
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
  const uid = useId();
  const gradId = `chip-metal-${uid}`;
  const grainId = `chip-grain-${uid}`;
  return (
    <svg className="visa-chip" viewBox="0 0 54 40" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="28%" stopColor="#CBD5E1" />
          <stop offset="52%" stopColor="#E2E8F0" />
          <stop offset="80%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
        <pattern id={grainId} width="54" height="2" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="54" y2="0" stroke="#FFFFFF" strokeWidth="0.6" strokeOpacity="0.16" />
        </pattern>
      </defs>
      {/* Recessed card socket */}
      <rect x="0.6" y="0.6" width="52.8" height="38.8" rx="6.5" fill="rgba(0,0,0,0.45)" />
      {/* Brushed palladium plate */}
      <rect x="1.5" y="1.5" width="51" height="37" rx="5.5" fill={`url(#${gradId})`} stroke="#475569" strokeWidth="1" />
      <rect x="1.5" y="1.5" width="51" height="37" rx="5.5" fill={`url(#${grainId})`} />
      {/* Top-left metallic catchlight */}
      <path d="M 7 2 H 47 A 5 5 0 0 1 52 7" fill="none" stroke="rgba(255,255,255,0.68)" strokeWidth="0.9" />
      {/* Embossed bright bevel trace */}
      <g fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="0.65" transform="translate(0.5,0.5)">
        <rect x="18.5" y="9.5" width="17" height="21" rx="5" />
        <path d="M 1.5 14 H 18.5 M 1.5 26 H 18.5 M 35.5 14 H 52.5 M 35.5 26 H 52.5" />
        <path d="M 11.5 1.5 Q 18.5 5 18.5 10.5 M 11.5 38.5 Q 18.5 35 18.5 29.5" />
        <path d="M 42.5 1.5 Q 35.5 5 35.5 10.5 M 42.5 38.5 Q 35.5 35 35.5 29.5" />
        <path d="M 27 1.5 V 9.5 M 27 30.5 V 38.5" />
      </g>
      {/* Etched ISO-7816 contact pad grooves */}
      <g fill="none" stroke="#1E293B" strokeWidth="1.15" strokeOpacity="0.68">
        <rect x="18.5" y="9.5" width="17" height="21" rx="5" />
        <path d="M 1.5 14 H 18.5 M 1.5 26 H 18.5 M 35.5 14 H 52.5 M 35.5 26 H 52.5" />
        <path d="M 11.5 1.5 Q 18.5 5 18.5 10.5 M 11.5 38.5 Q 18.5 35 18.5 29.5" />
        <path d="M 42.5 1.5 Q 35.5 5 35.5 10.5 M 42.5 38.5 Q 35.5 35 35.5 29.5" />
        <path d="M 27 1.5 V 9.5 M 27 30.5 V 38.5" />
        <rect x="22" y="13.5" width="10" height="13" rx="3" strokeOpacity="0.45" strokeWidth="0.9" />
      </g>
    </svg>
  );
}

function ContactlessSvg() {
  return (
    <svg className="visa-nfc" viewBox="0 0 28 28" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.05" strokeLinecap="round">
        <path d="M 5.45 11.11 A 4.5 4.5 0 0 1 5.45 16.89" />
        <path d="M 8.51 8.54 A 8.5 8.5 0 0 1 8.51 19.46" />
        <path d="M 11.58 5.97 A 12.5 12.5 0 0 1 11.58 22.03" />
        <path d="M 14.64 3.39 A 16.5 16.5 0 0 1 14.64 24.61" />
      </g>
    </svg>
  );
}

function DecipherNetworkMark() {
  return (
    <div className="visa-brand-mark" aria-hidden="true" dir="ltr">
      <DecipherLogo size="network" />
    </div>
  );
}

function DecipherHologramSvg({ accent }) {
  const uid = useId();
  const foilId = `holo-${uid}`;
  return (
    <svg className="visa-holo-badge" viewBox="0 0 36 24" aria-hidden="true">
      <defs>
        <linearGradient id={foilId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.92" />
          <stop offset="45%" stopColor={accent} stopOpacity="0.85" />
          <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <rect x="0.8" y="0.8" width="34.4" height="22.4" rx="4" fill={`url(#${foilId})`} stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" />
      <polygon points="18,4 28,12 18,20 8,12" fill="none" stroke="rgba(15,23,42,0.55)" strokeWidth="1.1" />
      <circle cx="18" cy="12" r="3" fill="rgba(15,23,42,0.42)" />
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
  issuedBy: 'DECIPHER NETWORK',
  sigName: 'Abdul Hadi — Marketer',
};

const SplitProjectCard = memo(function SplitProjectCard({
  project,
  onOpen,
  onSound,
  kind = 'current',
  index = 0,
  theme = 'dark',
  labels = DEFAULT_CARD_LABELS,
}) {
  const [flipped, setFlipped] = useState(false);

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

  return (
    <div className="visa-scene">
      <article
        className={`visa-card${flipped ? ' is-flipped' : ''}${isAbdulLight ? ' is-abdul-light' : ''}`}
        style={{
          '--brand-bg': bg,
          '--brand-secondary': secondary,
          '--brand-accent': brandAccent,
          '--card-accent-safe': safeAccent,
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
              <DecipherNetworkMark />
              <div className="visa-telemetry" dir="ltr">
                {hasPct && (
                  <span className="visa-micro-meter" aria-hidden="true">
                    <span
                      className="visa-micro-fill"
                      style={{
                        width: `${clampedPct}%`,
                        background: safeAccent,
                      }}
                    />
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

        {/* BACK FACE */}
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
        </div>
      </article>
    </div>
  );
});

export default SplitProjectCard;
