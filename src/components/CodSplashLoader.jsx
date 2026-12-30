'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import MatrixRain from './MatrixRain.jsx';
import DecipherLogo from './DecipherLogo.jsx';
import { playUiTone } from '../utils/sound.js';

const TIPS = [
  'Press Ctrl+K anytime to jump directly to any page, project, or badge.',
  'Use the Work tabs to separate Client Work, Projects, Proof of Work, and Awards.',
  'Switch between White on Red, Matrix Dark, and Clean Light in the top bar.',
];

export default function CodSplashLoader({ soundOn = false, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [boosting, setBoosting] = useState(false);
  const completedRef = useRef(false);
  const boostRef = useRef(0);
  const progressRef = useRef(0);

  const finishOnce = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  const triggerBoost = useCallback(() => {
    boostRef.current += 34;
    setBoosting(true);
    playUiTone('ping', soundOn);
  }, [soundOn]);

  useEffect(() => {
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      finishOnce();
      return undefined;
    }

    let lastNow = performance.now();
    let raf = 0;
    let doneTimer = 0;

    const tick = (now) => {
      const dt = Math.min(80, now - lastNow);
      lastNow = now;
      const delta = dt * (100 / 2800) + boostRef.current;
      boostRef.current = 0;

      const nextPct = Math.min(100, progressRef.current + delta);
      progressRef.current = nextPct;
      const rounded = Math.round(nextPct);
      setProgress(rounded);

      if (rounded < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        doneTimer = window.setTimeout(finishOnce, 200);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(doneTimer);
    };
  }, [finishOnce]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        finishOnce();
      } else if (e.code === 'Space') {
        e.preventDefault();
        triggerBoost();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finishOnce, triggerBoost]);

  const tipIndex = Math.min(TIPS.length - 1, Math.floor((progress / 100) * TIPS.length));

  return (
    <div className="cod-loader-screen" role="region" aria-label="Loading DECIPHER portfolio">
      <div className="cod-loader-bg" aria-hidden="true">
        <MatrixRain enabled theme="dark" speed={1.1} color="#FFFFFF" />
        <div className="cod-loader-grid" />
      </div>

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBlock: 32,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
            paddingBottom: 16,
            borderBottom: '1px solid var(--dc-border)',
          }}
        >
          <span className="mono" style={{ fontSize: 12, color: 'var(--dc-text)' }}>
            DECIPHER // BRIEFING
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="ctrl-btn on" onClick={finishOnce}>
              Skip [Esc]
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 20, justifyItems: 'center', textAlign: 'center', paddingBlock: 24 }}>
          <DecipherLogo size="hero" />
          <div className="mono" style={{ display: 'grid', gap: 6, fontSize: 13, color: 'var(--dc-muted)' }}>
            <div><strong style={{ color: 'var(--dc-text)', fontWeight: 500 }}>ROLE:</strong> Marketer · Content Strategist · AI Systems</div>
            <div><strong style={{ color: 'var(--dc-text)', fontWeight: 500 }}>BASE:</strong> Karachi, Pakistan</div>
          </div>
          <p className="mono" style={{ fontSize: 13, color: 'var(--dc-muted)', maxWidth: '54ch', marginTop: 8 }}>
            MISSION TIP: {TIPS[tipIndex]}
          </p>
        </div>

        <div style={{ display: 'grid', gap: 12, paddingTop: 16, borderTop: '1px solid var(--dc-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: 12, color: 'var(--dc-muted)' }}>
              STATUS: Loading dossiers...
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button
                type="button"
                className={`ctrl-btn${boosting ? ' on' : ''}`}
                onClick={triggerBoost}
              >
                Boost (Space)
              </button>
              <span className="mono" dir="ltr" style={{ fontSize: 13 }}>
                {progress}%
              </span>
            </div>
          </div>
          <div
            className="boot-bar-track"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className={`boot-bar-fill${boosting ? ' boosted' : ''}`} style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
