import { useEffect, useState } from 'react';
import MatrixRain from './MatrixRain.jsx';

export default function Preloader3D({ quote, onComplete, onSkip }) {
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;
    let raf = 0;

    const tick = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  const handleMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    setTilt({
      rx: Math.max(-9, Math.min(9, -y * 8)),
      ry: Math.max(-9, Math.min(9, x * 8)),
    });
  };

  return (
    <div
      className="preloader-screen"
      onMouseMove={handleMove}
      role="region"
      aria-label="Interactive 3D Preloader"
    >
      <div className="gate-bg" aria-hidden="true">
        <MatrixRain enabled theme="dark" speed={0.9} color="#00FF41" />
      </div>

      <button type="button" className="gate-skip" onClick={onSkip}>
        [SKIP]
      </button>

      <div
        className="parallax-stage"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <div
          className="parallax-bg-layer"
          style={{ backgroundImage: "url('./assets/matrix-corridor.jpg')" }}
          aria-hidden="true"
        />
        <div className="parallax-grid-layer" aria-hidden="true" />

        <div className="parallax-hud">
          <div className="hud-top">
            <span className="mono">PORTFOLIO // MATRIX</span>
            <span className="mono">ABDUL HADI · MARKETER</span>
          </div>

          {quote && (
            <blockquote className="boot-quote flicker-boot">
              <span className="stoic-tag">[MARCUS AURELIUS // {quote.theme}]</span>
              <p className="serif">“{quote.text}”</p>
              <footer>— {quote.cite}</footer>
            </blockquote>
          )}

          <div className="boot-loader">
            <div className="boot-bar-meta">
              <span>LOADING PORTFOLIO</span>
              <span>{progress}%</span>
            </div>
            <div className="boot-bar-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className="boot-bar-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
