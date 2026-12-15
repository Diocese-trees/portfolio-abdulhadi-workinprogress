import { useState } from 'react';
import { IDENTITY } from '../data/portfolio-registry.js';
import CountUpMetric from './CountUpMetric.jsx';

export default function GameMenuShell({
  t,
  lang,
  theme,
  themeLabel,
  soundOn,
  quote,
  onSelectPage,
  onCycleTheme,
  onToggleLang,
  onToggleSound,
  onOpenJump,
  onRollQuote,
  onPlaySound,
}) {
  const sections = t.menu.sections;
  const [selectedId, setSelectedId] = useState(sections[0].id);

  const selected = sections.find((s) => s.id === selectedId) || sections[0];
  const selectedIndex = sections.findIndex((s) => s.id === selected.id);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = sections[(selectedIndex + 1) % sections.length];
      setSelectedId(next.id);
      onPlaySound('hover');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = sections[(selectedIndex - 1 + sections.length) % sections.length];
      setSelectedId(prev.id);
      onPlaySound('hover');
    } else if (e.key === 'Enter') {
      e.preventDefault();
      onPlaySound('click');
      onSelectPage(selected.id);
    }
  };

  return (
    <div className="gm-wrap container">
      {/* Top static menu utility bar (no floating header) */}
      <div className="gm-topbar">
        <div className="gm-brand-group">
          <span className="brand-dot" aria-hidden="true" />
          <strong className="mono gm-brand-name">{t.brandName}</strong>
          <span className="muted mono gm-role-pill">{t.designation}</span>
        </div>

        <div className="gm-controls">
          <button type="button" className="ctrl-btn" onClick={onOpenJump}>
            {t.jump.btnLabel}
          </button>
          <button type="button" className="ctrl-btn on" onClick={onCycleTheme} aria-label={`Switch visual theme (${theme})`}>
            {themeLabel}
          </button>
          <button type="button" className="ctrl-btn" onClick={onToggleLang}>
            {lang === 'en' ? 'اردو (UR)' : 'English (EN)'}
          </button>
          <button type="button" className={`ctrl-btn${soundOn ? ' on' : ''}`} onClick={onToggleSound}>
            {soundOn ? t.menu.soundOn : t.menu.soundOff}
          </button>
        </div>
      </div>

      {/* Main 2-column Game Menu grid */}
      <div className="gm-grid">
        <nav className="gm-rail" aria-label={t.menu.title} onKeyDown={handleKeyDown}>
          <div className="gm-rail-head">
            <span className="label">{t.menu.eyebrow}</span>
            <h1>{t.menu.title}</h1>
            <p className="muted">{t.menu.subtitle}</p>
          </div>

          <div className="gm-list">
            {sections.map((sec, idx) => {
              const isSelected = sec.id === selected.id;
              return (
                  <button
                    type="button"
                    key={sec.id}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`gm-item${isSelected ? ' active' : ''}`}
                  onMouseEnter={() => {
                    if (selectedId !== sec.id) {
                      setSelectedId(sec.id);
                      onPlaySound('hover');
                    }
                  }}
                  onFocus={() => setSelectedId(sec.id)}
                  onClick={() => {
                    setSelectedId(sec.id);
                    onPlaySound('click');
                    onSelectPage(sec.id);
                  }}
                >
                  <span className="mono gm-num" dir="ltr">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="gm-item-text">
                    <span className="mono gm-code" dir="ltr">{sec.code}</span>
                    <span className="gm-plain">{sec.plainTitle}</span>
                    <span className="gm-mobile-desc muted">{sec.shortDesc}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        <section className="surface-panel gm-preview" aria-live="polite">
          <div className="gm-preview-head">
            <span className="tag" dir="ltr">{selected.code}</span>
            <button
              type="button"
              className="btn btn-signal"
              onClick={() => {
                onPlaySound('click');
                onSelectPage(selected.id);
              }}
            >
              {selected.cta}
            </button>
          </div>

          <div className="gm-preview-body">
            <h2>{selected.plainTitle}</h2>
            <p className="gm-preview-desc">{selected.shortDesc}</p>

            <div className="gm-metrics-box">
              <span className="label">{t.menu.metricsTitle}</span>
              <div className="g2" style={{ gap: 10, marginTop: 10 }}>
                {IDENTITY.proofMetrics.map((m) => (
                  <div className="surface-panel gm-stat" key={m.label}>
                    <b className="mono" dir="ltr" style={{ fontSize: 18, color: 'var(--dc-emerald)' }}>
                      <CountUpMetric value={m.value} />
                    </b>
                    <span className="muted" style={{ fontSize: 13 }}>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {quote && (
            <div className="gm-quote-box">
              <div className="dq-meta">
                <span className="label">{t.menu.quoteHeading} · {quote.theme}</span>
                <button type="button" className="ctrl-btn" onClick={onRollQuote}>
                  {t.menu.newQuote}
                </button>
              </div>
              <p className="serif gm-quote-text">“{quote.text}”</p>
              <span className="mono muted" style={{ fontSize: 12 }}>{quote.cite}</span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
