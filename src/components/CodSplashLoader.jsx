'use client';

import { useEffect, useState } from 'react';
import { PHILOSOPHER_QUOTES } from '../data/philosopher-quotes.js';

const STAGES = ['Loading', 'Entering', 'Welcome'];

export default function CodSplashLoader({ onComplete, forceReplay = false }) {
  const [stageIdx, setStageIdx] = useState(0);
  const [inverted, setInverted] = useState(false); // false = White on Black, true = Black on White
  const [quoteIdx] = useState(() => Math.floor(Math.random() * PHILOSOPHER_QUOTES.length));

  useEffect(() => {
    const reduced =
      !forceReplay &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return undefined;
    }

    const t1 = window.setTimeout(() => setStageIdx(1), 850);
    const t2 = window.setTimeout(() => setStageIdx(2), 1700);
    const t3 = window.setTimeout(() => onComplete(), 2600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete, forceReplay]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onComplete]);

  const quote = PHILOSOPHER_QUOTES[quoteIdx] || PHILOSOPHER_QUOTES[0];
  const bg = inverted ? '#FFFFFF' : '#000000';
  const fg = inverted ? '#000000' : '#FFFFFF';
  const muted = inverted ? '#52525B' : '#A1A1AA';
  const border = inverted ? 'rgba(0,0,0,0.16)' : 'rgba(255,255,255,0.18)';

  return (
    <div
      className="cod-loader-screen"
      role="region"
      aria-label="Loading DECIPHER portfolio"
      style={{
        background: bg,
        color: fg,
        transition: 'background-color 0.2s ease, color 0.2s ease',
      }}
    >
      <div
        className="container"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBlock: 32,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <span className="mono" style={{ fontSize: 12, color: muted }}>
            DECIPHER
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              onClick={() => setInverted((v) => !v)}
              style={{
                border: `1px solid ${border}`,
                padding: '6px 12px',
                fontSize: 12,
                fontFamily: 'var(--dc-font-mono)',
                color: fg,
              }}
            >
              {inverted ? 'White on Black' : 'Black on White'}
            </button>
            <button
              type="button"
              onClick={onComplete}
              style={{
                border: `1px solid ${border}`,
                padding: '6px 12px',
                fontSize: 12,
                fontFamily: 'var(--dc-font-mono)',
                color: fg,
              }}
            >
              Skip [Esc]
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 28, justifyItems: 'center', textAlign: 'center', paddingBlock: 32 }}>
          <h2
            style={{
              fontFamily: 'var(--dc-font-serif)',
              fontSize: 'clamp(36px, 6vw, 64px)',
              fontWeight: 400,
              letterSpacing: '0.02em',
            }}
          >
            {STAGES[stageIdx]}
          </h2>

          <blockquote style={{ maxWidth: '54ch', display: 'grid', gap: 8 }}>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: muted }}>
              &ldquo;{quote.text}&rdquo;
            </p>
            <footer className="mono" style={{ fontSize: 12, color: fg }}>
              {quote.author}
            </footer>
          </blockquote>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: muted }} className="mono">
          <span>{stageIdx + 1} / {STAGES.length}</span>
          <span>{STAGES[stageIdx]}...</span>
        </div>
      </div>
    </div>
  );
}
