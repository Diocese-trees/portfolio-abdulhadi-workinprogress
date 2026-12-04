export default function SplitProjectCard({ project, onOpen, kind = 'current' }) {
  const bg = project.brandColor || '#1E293B';
  const accent = project.brandAccent || '#00FF41';

  return (
    <article
      className="split-card"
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
      <div className="split-left" style={{ background: bg, borderColor: accent }}>
        <div className="split-brand-top">
          {project.logo ? (
            <img src={project.logo} alt={`${project.name} logo`} className="split-logo" loading="lazy" />
          ) : (
            <span className="split-monogram" style={{ borderColor: accent, color: accent }}>
              {project.name.slice(0, 2).toUpperCase()}
            </span>
          )}
          <span className="mono split-period" style={{ color: accent }}>
            {project.period}
          </span>
        </div>

        <div>
          <h3 className="split-title">{project.name}</h3>
          <p className="split-role" style={{ color: accent }}>
            {project.role}
          </p>
        </div>
      </div>

      {/* Center Glitch Seam */}
      <div className="split-seam" aria-hidden="true" />

      {/* Right 50%: Matrix Terminal Assimilation */}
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
              <div className="split-bar-fill" style={{ width: `${project.progress}%`, background: accent }} />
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
