import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Search, Volume2, VolumeX, Wrench } from 'lucide-react';
import { IDENTITY } from '../data/portfolio-registry.js';
import CountUpMetric from './CountUpMetric.jsx';
import ShowreelStage from './ShowreelStage.jsx';
import WebsiteShowcase from './WebsiteShowcase.jsx';

export default function GameMenuShell({
  t,
  theme,
  themeLabel,
  soundOn,
  quote,
  onSelectPage,
  onCycleTheme,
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
            <Search size={12} aria-hidden="true" /> {t.jump.btnLabel}
          </button>
          <button type="button" className="ctrl-btn on" onClick={onCycleTheme} aria-label={`Switch visual theme (${theme})`}>
            {themeLabel}
          </button>
          <button type="button" className="ctrl-btn" onClick={() => onSelectPage('MISSIONS')}>
            <Wrench size={12} aria-hidden="true" /> Audit Tool
          </button>
          <button type="button" className="ctrl-btn" onClick={() => onSelectPage('INTEL')}>
            <FileText size={12} aria-hidden="true" /> Hosted PDF
          </button>
          <button type="button" className={`ctrl-btn${soundOn ? ' on' : ''}`} onClick={onToggleSound}>
            {soundOn ? <Volume2 size={12} aria-hidden="true" /> : <VolumeX size={12} aria-hidden="true" />}
            {soundOn ? t.menu.soundOn : t.menu.soundOff}
          </button>
        </div>
      </div>

      {/* Kinetic Video Showreel & Animated Brand/Portrait Marquee */}
      <ShowreelStage theme={theme} onOpenCampaign={() => onSelectPage('CAMPAIGN')} />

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
                  {isSelected && (
                    <motion.span
                      layoutId="gm-active-pill"
                      className="gm-active-indicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      aria-hidden="true"
                    />
                  )}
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

        {/* Right Preview Panel with Framer Motion spring transitions */}
        <section className="surface-panel gm-preview" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="gm-preview-inner"
            >
              <div className="gm-preview-head">
                <span className="tag" dir="ltr">{selected.code}</span>
                <button
                  type="button"
                  className="btn btn-primary"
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
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="gm-metrics-box">
            <span className="label">{t.menu.metricsTitle}</span>
            <div className="g2 row-gap-sm">
              {IDENTITY.proofMetrics.map((m) => (
                <div className="surface-panel gm-stat" key={m.label}>
                  <strong className="mono"><CountUpMetric value={m.value} /></strong>
                  <span className="muted">{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          {quote && (
            <div className="gm-quote-box">
              <div className="gm-preview-head">
                <span className="label">{t.menu.quoteHeading} · {quote.theme}</span>
                <button type="button" className="ctrl-btn" onClick={onRollQuote}>
                  {t.menu.newQuote}
                </button>
              </div>
              <p className="serif gm-quote-text">“{quote.text}”</p>
              <span className="mono muted">{quote.cite}</span>
            </div>
          )}
        </section>
      </div>

      {/* Dedicated Websites Showcase with Thumbnails & Direct Links */}
      <WebsiteShowcase />
    </div>
  );
}
