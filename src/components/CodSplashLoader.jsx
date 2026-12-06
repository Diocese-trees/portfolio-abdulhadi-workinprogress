import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import MatrixRain from './MatrixRain.jsx';
import { IDENTITY } from '../data/portfolio-registry.js';
import { MEDIA_SLOTS } from '../data/media-slots.js';
import { isSafeUrl } from '../utils/security.js';
import { playUiTone } from '../utils/sound.js';

const RADAR_COORDS = [
  { x: 64, y: 66 },
  { x: 164, y: 58 },
  { x: 170, y: 150 },
  { x: 58, y: 158 },
  { x: 112, y: 42 },
];

export default function CodSplashLoader({ t, quote, soundOn = false, onComplete, onSkip }) {
  const [progress, setProgress] = useState(0);
  const [freq, setFreq] = useState(96.4);
  const [boosting, setBoosting] = useState(false);
  const [activeBlipIdx, setActiveBlipIdx] = useState(0);

  const completedRef = useRef(false);
  const boostRef = useRef(0);
  const holdingRef = useRef(false);
  const interactPauseRef = useRef(0);
  const progressRef = useRef(0);

  const videoSlot = MEDIA_SLOTS.codSplashVideo;
  const hasVideo = Boolean(videoSlot?.src) && isSafeUrl(videoSlot.src);
  const blips = t.loader.radarBlips || [];

  const finishOnce = useCallback((cb) => {
    if (completedRef.current) return;
    completedRef.current = true;
    cb();
  }, []);

  const triggerBoost = useCallback(() => {
    interactPauseRef.current = 0;
    boostRef.current += 28;
    setBoosting(true);
    playUiTone('ping', soundOn);
  }, [soundOn]);

  const holdForInteraction = useCallback(() => {
    interactPauseRef.current = performance.now() + 2800;
  }, []);

  useEffect(() => {
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let doneTimer = 0;

    if (reduced) {
      let intervalId = 0;
      intervalId = window.setInterval(() => {
        const now = performance.now();
        const isPaused = !holdingRef.current && now < interactPauseRef.current;
        const step = (isPaused ? 0 : 4.5) + boostRef.current;
        boostRef.current = 0;
        const nextPct = Math.min(100, progressRef.current + step);
        progressRef.current = nextPct;
        const rounded = Math.round(nextPct);
        setProgress(rounded);
        if (rounded >= 100) {
          clearInterval(intervalId);
          doneTimer = window.setTimeout(() => finishOnce(onComplete), 260);
        }
      }, 180);
      return () => {
        clearInterval(intervalId);
        clearTimeout(doneTimer);
      };
    }

    let lastNow = performance.now();
    let raf = 0;

    const tick = (now) => {
      const dt = Math.min(80, now - lastNow);
      lastNow = now;
      const isPausedForInteraction = !holdingRef.current && now < interactPauseRef.current;
      const baseRate = isPausedForInteraction ? 0 : holdingRef.current ? 100 / 950 : 100 / 5400;
      const delta = dt * baseRate + boostRef.current;
      boostRef.current = 0;

      const nextPct = Math.min(100, progressRef.current + delta);
      progressRef.current = nextPct;
      const rounded = Math.round(nextPct);
      setProgress(rounded);

      if (rounded < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        doneTimer = window.setTimeout(() => finishOnce(onComplete), 260);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(doneTimer);
    };
  }, [finishOnce, onComplete]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        triggerBoost();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [triggerBoost]);

  const wavePath = useMemo(() => {
    const cycles = 2.2 + ((freq - 88) / 20) * 3.8;
    const amp = 7 + ((freq - 88) / 20) * 6;
    const pts = [];
    for (let x = 0; x <= 180; x += 6) {
      const angle = (x / 180) * Math.PI * 2 * cycles;
      const y = 16 + Math.sin(angle) * amp;
      pts.push(`${x === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [freq]);

  const tips = t.loader.tips || [];
  const tipIndex = tips.length ? Math.min(tips.length - 1, Math.floor((progress / 100) * tips.length)) : 0;
  const activeBlip = blips[activeBlipIdx] || blips[0];

  return (
    <div
      className="cod-loader-screen"
      role="region"
      aria-label={t.loader.loadingText}
      data-video-slot={videoSlot.id}
      data-expected-path={videoSlot.expectedPath}
      data-slot-status={hasVideo ? 'filled' : 'empty'}
    >
      <div className="cod-loader-bg" aria-hidden="true">
        {hasVideo ? (
          <video className="cod-loader-video" src={videoSlot.src} autoPlay muted loop playsInline />
        ) : (
          <MatrixRain enabled theme="dark" speed={1.15} color="#00FF41" />
        )}
        <div className="cod-loader-grid" />
      </div>

      <button type="button" className="gate-skip" onClick={() => finishOnce(onSkip)}>
        {t.loader.skipBtn}
      </button>

      <div className="cod-brief-stage">
        <div className="cod-brief-top mono">
          <span className="cod-live-dot">
            <span className="cod-live-indicator" />
            {t.loader.sysTag}
          </span>
          <span dir="ltr">{IDENTITY.coordinates}</span>
        </div>

        <div className="cod-brief-main">
          <div className="cod-brief-copy">
            <span className="mono cod-video-badge">{t.loader.videoTag}: {videoSlot.expectedPath}</span>
            <h1 className="cod-brief-title">{t.loader.heading}</h1>
            <p className="cod-brief-role">{t.loader.roleLine}</p>

            {/* Interactive Frequency Tuner & Oscilloscope */}
            <div className="cod-tuner-strip">
              <label className="cod-tuner-label mono" dir="ltr">
                <span>{t.loader.freqLabel}: {freq.toFixed(1)} MHz</span>
                <input
                  type="range"
                  min="88"
                  max="108"
                  step="0.2"
                  value={freq}
                  aria-label={t.loader.freqLabel}
                  onChange={(e) => {
                    holdForInteraction();
                    setFreq(Number(e.target.value));
                  }}
                />
              </label>
              <svg className="cod-wave-svg" viewBox="0 0 180 32" aria-hidden="true">
                <path d={wavePath} fill="none" stroke="#00FF41" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>

            {quote && (
              <blockquote className="boot-quote" style={{ marginTop: 14 }}>
                <span className="stoic-tag">{t.menu.quoteHeading} · {quote.theme}</span>
                <p className="serif">“{quote.text}”</p>
                <footer>{quote.cite}</footer>
              </blockquote>
            )}
          </div>

          <div className="cod-radar-col">
            <div className="cod-radar-box">
              <div className="cod-radar-sweep" aria-hidden="true" />
              <svg viewBox="0 0 220 220" className="cod-radar-svg" aria-hidden="true">
                <circle cx="110" cy="110" r="96" fill="none" stroke="rgba(0,255,65,0.22)" strokeDasharray="4 4" />
                <circle cx="110" cy="110" r="62" fill="none" stroke="rgba(0,255,65,0.32)" />
                <circle cx="110" cy="110" r="28" fill="none" stroke="rgba(0,255,65,0.45)" />
                <line x1="10" y1="110" x2="210" y2="110" stroke="rgba(0,255,65,0.18)" />
                <line x1="110" y1="10" x2="110" y2="210" stroke="rgba(0,255,65,0.18)" />
                <circle cx="110" cy="110" r="5" fill="#00FF41" />
                <text x="120" y="106" fill="#FFFFFF" fontFamily="monospace" fontSize="9.5" fontWeight="700">KHI_PK</text>
              </svg>
              {blips.map((b, idx) => {
                const pos = RADAR_COORDS[idx] || RADAR_COORDS[0];
                const isActive = idx === activeBlipIdx;
                return (
                  <button
                    key={b.id}
                    type="button"
                    className={`cod-radar-blip${isActive ? ' active' : ''}`}
                    style={{ left: `${(pos.x / 220) * 100}%`, top: `${(pos.y / 220) * 100}%` }}
                    aria-label={`${b.label}: ${b.info}`}
                    onClick={() => {
                      holdForInteraction();
                      setActiveBlipIdx(idx);
                      playUiTone('ping', soundOn);
                    }}
                  >
                    <span className="cod-blip-dot" />
                    <span className="mono cod-blip-tag" dir="ltr">{b.label}</span>
                  </button>
                );
              })}
            </div>

            {activeBlip && (
              <div className="cod-blip-readout mono" aria-live="polite">
                <strong style={{ color: '#00FF41' }} dir="ltr">{activeBlip.label}:</strong> {activeBlip.info}
              </div>
            )}
            <span className="mono muted" style={{ fontSize: 10.5, textAlign: 'center' }}>
              {t.loader.radarPrompt}
            </span>
          </div>
        </div>

        <div className="cod-brief-bottom">
          <div className="cod-tip-row">
            <span className="mono cod-tip-label">{t.loader.tipsLabel}</span>
            <p className="cod-tip-text">{tips[tipIndex]}</p>
            <button
              type="button"
              className={`ctrl-btn on cod-boost-btn${boosting ? ' is-boosting' : ''}`}
              onPointerDown={() => {
                holdingRef.current = true;
                triggerBoost();
              }}
              onPointerUp={() => {
                holdingRef.current = false;
              }}
              onPointerLeave={() => {
                holdingRef.current = false;
              }}
              onClick={triggerBoost}
            >
              {holdingRef.current ? t.loader.boostActive : t.loader.boostBtn}
            </button>
          </div>

          <div className="boot-loader">
            <div className="boot-bar-meta">
              <span>{t.loader.loadingText}</span>
              <span dir="ltr">{progress}%</span>
            </div>
            <div className="boot-bar-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className={`boot-bar-fill${boosting ? ' boosted' : ''}`} style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
