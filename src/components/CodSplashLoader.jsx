'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import MatrixRain from './MatrixRain.jsx';
import DecipherLogo from './DecipherLogo.jsx';
import { playUiTone } from '../utils/sound.js';

const TIPS = [
  'Press Ctrl+K anytime to jump directly to any page, brand card, or badge.',
  'Switch between White on Red, Matrix Dark, and Clean Light in the top bar.',
  'Every project card, resume PDF, and proof metric stays accessible without waiting.',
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
      const delta = dt * (100 / 2600) + boostRef.current;
      boostRef.current = 0;

      const nextPct = Math.min(100, progressRef.current + delta);
      progressRef.current = nextPct;
      const rounded = Math.round(nextPct);
      setProgress(rounded);

      if (rounded < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        doneTimer = window.setTimeout(finishOnce, 180);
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <span className="mono" style={{ fontSize: 12, color: 'var(--dc-muted)' }}>
            Abdul Hadi Lakhpatwala · Karachi
          </span>
          <button type="button" className="ctrl-btn on" onClick={finishOnce}>
            Skip
          </button>
        </div>

        <div style={{ display: 'grid', gap: 20, justifyItems: 'center', textAlign: 'center' }}>
          <DecipherLogo size="hero" />
          <p className="mono" style={{ fontSize: 13, color: 'var(--dc-muted)', maxWidth: '54ch' }}>
            {TIPS[tipIndex]}
          </p>
        </div>

        <div style={{ display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <span className="mono" style={{ fontSize: 12, color: 'var(--dc-muted)' }}>
              Initializing portfolio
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
