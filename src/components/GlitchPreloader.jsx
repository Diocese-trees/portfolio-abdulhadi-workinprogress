'use client';

import { useEffect, useState } from 'react';
import DecipherLogo from './DecipherLogo.jsx';
import { IDENTITY } from '../data/portfolio-registry.js';
import { PHILOSOPHER_QUOTES } from '../data/philosopher-quotes.js';
import { playUiTone } from '../utils/sound.js';

const FONT_CYCLE = [
  "'Orbitron', monospace",
  "'Courier Prime', monospace",
  "'Share Tech Mono', monospace",
  "Georgia, serif",
  "'Orbitron', monospace",
];

const STAGES = ['INITIALIZING SIGNAL', 'SYNCING PORTFOLIO', 'ENTERING DECIPHER'];

export default function GlitchPreloader({ soundOn = false }) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fontIdx, setFontIdx] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [glitchTick, setGlitchTick] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  const startSequence = () => {
    setProgress(0);
    setFontIdx(0);
    setFadingOut(false);
    setVisible(true);
    setQuoteIdx(Math.floor(Math.random() * PHILOSOPHER_QUOTES.length));
    playUiTone('boot', soundOn);
  };

  useEffect(() => {
    const alreadySeen = window.sessionStorage.getItem('dc-preloader-seen') === '1';

    if (!alreadySeen) {
      startSequence();
    }

    const onReplay = () => startSequence();
    window.addEventListener('dc-replay-loader', onReplay);
    return () => window.removeEventListener('dc-replay-loader', onReplay);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;

    const progressTimer = window.setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + 4);
        if (next >= 100) {
          window.clearInterval(progressTimer);
          setFadingOut(true);
          window.setTimeout(() => {
            window.sessionStorage.setItem('dc-preloader-seen', '1');
            setVisible(false);
          }, 340);
        }
        return next;
      });
    }, 68);

    const fontTimer = window.setInterval(() => {
      setFontIdx((prev) => (prev + 1) % FONT_CYCLE.length);
      setGlitchTick(true);
      window.setTimeout(() => setGlitchTick(false), 110);
    }, 240);

    return () => {
      window.clearInterval(progressTimer);
      window.clearInterval(fontTimer);
    };
  }, [visible]);

  const handleSkip = () => {
    window.sessionStorage.setItem('dc-preloader-seen', '1');
    setVisible(false);
  };

  if (!visible) return null;

  const activeStage = progress < 38 ? STAGES[0] : progress < 80 ? STAGES[1] : STAGES[2];
  const activeQuote = PHILOSOPHER_QUOTES[quoteIdx] || PHILOSOPHER_QUOTES[0];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading DECIPHER Portfolio"
      className={`dc-preloader ${fadingOut ? 'is-exiting' : ''}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,
        backgroundColor: '#050806',
        color: '#F8FAFC',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        transition: 'opacity 0.34s ease',
        opacity: fadingOut ? 0 : 1,
      }}
    >
      <div
        style={{
          width: 'min(640px, 100%)',
          display: 'grid',
          justifyItems: 'center',
          textAlign: 'center',
          gap: '22px',
        }}
      >
        {/* Exact Existing DECIPHER Logo */}
        <div style={{ transform: glitchTick ? 'translateX(2px) skewX(-3deg)' : 'none', transition: 'transform 0.08s linear' }}>
          <DecipherLogo />
        </div>

        {/* Multi-Font Glitch Name */}
        <div style={{ display: 'grid', gap: '6px' }}>
          <h1
            className={glitchTick ? 'dc-glitch-active' : ''}
            style={{
              fontFamily: FONT_CYCLE[fontIdx],
              fontSize: 'clamp(28px, 6vw, 48px)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              lineHeight: 1.1,
              color: glitchTick ? '#00FF41' : '#F8FAFC',
              textShadow: glitchTick ? '-2px 0 #FF1E38, 2px 0 #00FF41' : 'none',
            }}
          >
            {IDENTITY.name}
          </h1>
          <span className="mono" style={{ fontSize: '12px', color: '#A7B8AE', letterSpacing: '0.14em' }}>
            {activeStage} · {progress}%
          </span>
        </div>

        {/* Animated Heartbeat-Styled Wavelength */}
        <svg
          viewBox="0 0 420 56"
          width="420"
          height="56"
          fill="none"
          aria-hidden="true"
          style={{ width: 'min(420px, 92%)', height: 'auto', overflow: 'visible' }}
        >
          <path
            d="M0 28 H118 L134 28 L146 10 L158 46 L172 4 L186 52 L198 22 L210 28 H282 L294 18 L306 38 L318 28 H420"
            stroke="rgba(0, 255, 65, 0.22)"
            strokeWidth="2"
          />
          <path
            className="dc-heartbeat-line"
            d="M0 28 H118 L134 28 L146 10 L158 46 L172 4 L186 52 L198 22 L210 28 H282 L294 18 L306 38 L318 28 H420"
            stroke="#00FF41"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Progress Bar */}
        <div style={{ width: 'min(360px, 100%)', height: '3px', background: 'rgba(248, 250, 252, 0.14)' }}>
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: '#00FF41',
              transition: 'width 0.08s linear',
            }}
          />
        </div>

        {/* Quote Subtitle */}
        <figure style={{ maxWidth: '52ch', display: 'grid', gap: '6px' }}>
          <blockquote style={{ fontFamily: "'Courier Prime', monospace", fontSize: '14px', color: '#E2E8F0', lineHeight: 1.55 }}>
            "{activeQuote.text}"
          </blockquote>
          <figcaption className="mono" style={{ fontSize: '11px', color: '#00FF41', letterSpacing: '0.06em' }}>
            {activeQuote.author}
          </figcaption>
        </figure>

        {/* Non-blocking Skip Control */}
        <button
          type="button"
          onClick={handleSkip}
          className="mono"
          style={{
            marginTop: '4px',
            padding: '8px 16px',
            border: '1px solid rgba(248, 250, 252, 0.28)',
            color: '#A7B8AE',
            fontSize: '12px',
            letterSpacing: '0.08em',
          }}
        >
          SKIP INTRO
        </button>
      </div>
    </div>
  );
}
