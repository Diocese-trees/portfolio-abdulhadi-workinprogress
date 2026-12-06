import { useRef, useState } from 'react';
import MatrixRain from './MatrixRain.jsx';
import DecipherLogo from './DecipherLogo.jsx';

export default function DualLanding({ t, lang, onSelectLang, onPickDoor }) {
  const [hoveredDoor, setHoveredDoor] = useState(null);
  const gridRef = useRef(null);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !gridRef.current) return;
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = gridRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 20;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 14;
    gridRef.current.style.setProperty('--px', `${nx.toFixed(1)}px`);
    gridRef.current.style.setProperty('--py', `${ny.toFixed(1)}px`);
  };

  const resetParallax = () => {
    setHoveredDoor(null);
    if (gridRef.current) {
      gridRef.current.style.setProperty('--px', '0px');
      gridRef.current.style.setProperty('--py', '0px');
    }
  };

  return (
    <div className="doors-screen" role="region" aria-label={t.doors.heading}>
      <div className="doors-topbar container">
        <span className="mono doors-eyebrow">{t.doors.eyebrow}</span>
        <button
          type="button"
          className="ctrl-btn"
          onClick={() => onSelectLang(lang === 'en' ? 'ur' : 'en')}
        >
          {lang === 'en' ? 'اردو (Urdu)' : 'English'}
        </button>
      </div>

      <div className="doors-body container">
        <div className="doors-intro">
          <h1>{t.doors.heading}</h1>
          <p>{t.doors.subtitle}</p>
        </div>

        <div
          ref={gridRef}
          className={`doors-portal-grid${hoveredDoor ? ` focus-${hoveredDoor}` : ''}`}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetParallax}
        >
          {/* Left / Top Realm: Light Minimal Abstract Architectural Art */}
          <button
            type="button"
            className="door-card door-portal door-light"
            onMouseEnter={() => setHoveredDoor('light')}
            onFocus={() => setHoveredDoor('light')}
            onBlur={() => setHoveredDoor(null)}
            onClick={() => onPickDoor('light')}
          >
            <div className="door-abstract-bg" aria-hidden="true">
              <svg viewBox="0 0 420 340" className="door-abstract-svg" preserveAspectRatio="xMidYMid slice">
                <circle cx="310" cy="95" r="115" fill="none" stroke="rgba(5, 150, 105, 0.16)" strokeWidth="1.2" />
                <circle cx="310" cy="95" r="72" fill="none" stroke="rgba(15, 23, 42, 0.08)" strokeDasharray="4 6" />
                <path d="M -20 245 Q 90 195, 185 245 T 440 230" fill="none" stroke="rgba(5, 150, 105, 0.25)" strokeWidth="2" />
                <line x1="36" y1="0" x2="36" y2="340" stroke="rgba(15, 23, 42, 0.06)" />
                <line x1="0" y1="285" x2="420" y2="285" stroke="rgba(15, 23, 42, 0.06)" />
              </svg>
            </div>

            <div className="door-top">
              <span className="mono door-tag">{t.doors.lightTag}</span>
              <span className="door-swatch light" aria-hidden="true" />
            </div>
            <div className="door-mid">
              <h2>{t.doors.lightTitle}</h2>
              <p>{t.doors.lightDesc}</p>
            </div>
            <span className="mono door-cta">{t.doors.lightCta}</span>
          </button>

          {/* Center Axis Seal bridging the two realms */}
          <div className="doors-axis-seal" aria-hidden="true">
            <div className="doors-axis-badge">
              <DecipherLogo size="hero" />
              <span className="mono doors-axis-note">{t.doors.lockNote}</span>
            </div>
          </div>

          {/* Right / Bottom Realm: Matrix Tactical Abstract Digital Signal */}
          <button
            type="button"
            className="door-card door-portal door-matrix"
            onMouseEnter={() => setHoveredDoor('dark')}
            onFocus={() => setHoveredDoor('dark')}
            onBlur={() => setHoveredDoor(null)}
            onClick={() => onPickDoor('dark')}
          >
            <div className="door-abstract-bg door-matrix-canvas" aria-hidden="true">
              <MatrixRain enabled theme="dark" speed={0.75} color="#00FF41" />
              <svg viewBox="0 0 420 340" className="door-abstract-svg" preserveAspectRatio="xMidYMid slice">
                <circle cx="320" cy="110" r="88" fill="none" stroke="rgba(0, 255, 65, 0.22)" />
                <circle cx="320" cy="110" r="44" fill="none" stroke="rgba(0, 255, 65, 0.35)" strokeDasharray="3 4" />
                <polyline
                  points="0,255 95,255 114,240 130,268 148,215 166,282 184,245 200,255 420,255"
                  fill="none"
                  stroke="rgba(0, 255, 65, 0.36)"
                  strokeWidth="1.8"
                />
              </svg>
            </div>

            <div className="door-top">
              <span className="mono door-tag">{t.doors.matrixTag}</span>
              <span className="door-swatch matrix" aria-hidden="true" />
            </div>
            <div className="door-mid">
              <h2>{t.doors.matrixTitle}</h2>
              <p>{t.doors.matrixDesc}</p>
            </div>
            <span className="mono door-cta">{t.doors.matrixCta}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
