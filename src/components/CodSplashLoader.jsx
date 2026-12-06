import { useCallback, useEffect, useRef, useState } from 'react';
import MatrixRain from './MatrixRain.jsx';
import { IDENTITY } from '../data/portfolio-registry.js';
import { MEDIA_SLOTS } from '../data/media-slots.js';
import { isSafeUrl } from '../utils/security.js';

export default function CodSplashLoader({ t, quote, onComplete, onSkip }) {
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);
  const videoSlot = MEDIA_SLOTS.codSplashVideo;
  const hasVideo = Boolean(videoSlot?.src) && isSafeUrl(videoSlot.src);

  const finishOnce = useCallback(
    (cb) => {
      if (completedRef.current) return;
      completedRef.current = true;
      cb();
    },
    []
  );

  useEffect(() => {
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let doneTimer = 0;

    if (reduced) {
      setProgress(100);
      doneTimer = window.setTimeout(() => finishOnce(onComplete), 450);
      return () => clearTimeout(doneTimer);
    }

    const start = performance.now();
    const duration = 2600;
    let raf = 0;

    const tick = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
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

  const tips = t.loader.tips || [];
  const tipIndex = tips.length ? Math.min(tips.length - 1, Math.floor((progress / 100) * tips.length)) : 0;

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

            {quote && (
              <blockquote className="boot-quote" style={{ marginTop: 18 }}>
                <span className="stoic-tag">{t.menu.quoteHeading} · {quote.theme}</span>
                <p className="serif">“{quote.text}”</p>
                <footer>{quote.cite}</footer>
              </blockquote>
            )}
          </div>

          <div className="cod-radar-box" aria-hidden="true">
            <svg viewBox="0 0 220 220" className="cod-radar-svg">
              <circle cx="110" cy="110" r="96" fill="none" stroke="rgba(0,255,65,0.22)" strokeDasharray="4 4" />
              <circle cx="110" cy="110" r="62" fill="none" stroke="rgba(0,255,65,0.32)" />
              <circle cx="110" cy="110" r="28" fill="none" stroke="rgba(0,255,65,0.45)" />
              <line x1="10" y1="110" x2="210" y2="110" stroke="rgba(0,255,65,0.18)" />
              <line x1="110" y1="10" x2="110" y2="210" stroke="rgba(0,255,65,0.18)" />
              <line x1="110" y1="110" x2="182" y2="54" stroke="#00FF41" strokeWidth="2" />
              <circle cx="110" cy="110" r="5" fill="#00FF41" />
              <text x="122" y="106" fill="#FFFFFF" fontFamily="monospace" fontSize="10" fontWeight="700">KHI_PK</text>
            </svg>
          </div>
        </div>

        <div className="cod-brief-bottom">
          <div className="cod-tip-row">
            <span className="mono cod-tip-label">{t.loader.tipsLabel}</span>
            <p className="cod-tip-text">{tips[tipIndex]}</p>
          </div>

          <div className="boot-loader">
            <div className="boot-bar-meta">
              <span>{t.loader.loadingText}</span>
              <span dir="ltr">{progress}%</span>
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
