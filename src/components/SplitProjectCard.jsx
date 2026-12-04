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
        <img src={imgSrc} alt={`${project.name} logo`} loading={isModal ? 'eager' : 'lazy'} />
      </div>
    );
  }

  return (
    <span className="split-monogram" style={{ borderColor: accent, color: accent }}>
      {project.name.slice(0, 2).toUpperCase()}
    </span>
  );
}

export default function SplitProjectCard({ project, onOpen, kind = 'current' }) {
  const bg = project.brandColor || '#1E293B';
  const secondary = project.brandSecondary || bg;
  const accent = project.brandAccent || '#00FF41';

  return (
    <article
      className="split-card"
      style={{ '--brand-bg': bg, '--brand-secondary': secondary, '--brand-accent': accent }}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      aria-label={`Inspect ${project.name}`}
    >
      {/* Left 50%: Authentic Brand Identity */}
      <div className="split-left" style={{ background: bg }}>
        <div className="split-brand-top">
          <BrandMark project={project} size="card" />
          <span className="mono split-period" style={{ color: accent }}>
            {project.period}
          </span>
        </div>

        <div>
          <h3 className="split-title">{project.name}</h3>
          <p className="split-role" style={{ color: accent }}>
            {project.role}
          </p>
          {project.tagline && <p className="split-tagline">{project.tagline}</p>}
        </div>
      </div>

      {/* Center Brand-to-Matrix Pixel Bleed Seam */}
      <div className="split-seam" aria-hidden="true" />

      {/* Right 50%: Matrix Terminal Assimilation with Brand Color Bleed */}
      <div className="split-right">
        <div className="split-right-head">
          <span className="mono split-tag">
            {kind === 'current' ? 'BUILDING NOW' : kind === 'past' ? 'DONE' : 'WOULD LOVE TO HELP'}
          </span>
          <span className="mono split-open">READ →</span>
        </div>

        <p className="split-summary">{project.summary}</p>

        {typeof project.progress === 'number' ? (
          <div className="split-progress">
            <div className="split-progress-meta">
              <span className="mono">PROGRESS</span>
              <span className="mono" style={{ color: accent }}>{project.progress}%</span>
            </div>
            <div className="split-bar-track">
              <div
                className="split-bar-fill"
                style={{
                  width: `${project.progress}%`,
                  background: `linear-gradient(90deg, ${accent} 0%, #00FF41 100%)`,
                }}
              />
            </div>
          </div>
        ) : (
          <div className="split-action-line mono">
            {kind === 'target' ? '[ SEE HOW I WOULD HELP ]' : '[ READ THE FULL STORY ]'}
          </div>
        )}
      </div>
    </article>
  );
}
