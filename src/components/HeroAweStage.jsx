'use client';

import { useState } from 'react';
import { Box, Brain } from 'lucide-react';

export default function HeroAweStage() {
  const [mode, setMode] = useState('3d'); // '3d' | 'wordart'
  const [tilt, setTilt] = useState({ rx: -10, ry: 18 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.round(-y * 28),
      ry: Math.round(x * 34),
    });
  };

  const resetTilt = () => setTilt({ rx: -10, ry: 18 });

  return (
    <div
      style={{
        background: 'var(--dc-bg)',
        border: '1px solid var(--dc-border-strong)',
        display: 'grid',
        gridTemplateRows: 'auto 1fr auto',
        overflow: 'hidden',
        minHeight: '380px',
      }}
    >
      {/* Mode Switcher */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 14px',
          borderBottom: '1px solid var(--dc-border)',
          background: 'var(--dc-surface)',
          flexWrap: 'wrap',
        }}
      >
        <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
          {mode === '3d' ? '3D CORE // STRATEGY ENGINE' : '2D WORD ART // MATRIX PSYCHOLOGY'}
        </span>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button type="button" onClick={() => setMode('3d')} style={modeBtnStyle(mode === '3d')}>
            <Box size={12} /> 3D Core
          </button>
          <button type="button" onClick={() => setMode('wordart')} style={modeBtnStyle(mode === 'wordart')}>
            <Brain size={12} /> Psychology Art
          </button>
        </div>
      </div>

      {/* Mode 1: 3D Core (Playbooks, Founder, CMO, Marketing, Copywriting, DECIPHER) */}
      {mode === '3d' && (
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          style={{
            position: 'relative',
            display: 'grid',
            placeItems: 'center',
            padding: '32px',
            perspective: '920px',
            background: 'radial-gradient(circle at 50% 48%, rgba(0, 255, 65, 0.11), transparent 66%)',
            cursor: 'crosshair',
          }}
        >
          <div
            className="dc-3d-stage"
            style={{
              width: '184px',
              height: '184px',
              position: 'relative',
              transformStyle: 'preserve-3d',
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 0.16s ease-out',
            }}
          >
            {/* Orbital Signal Ring */}
            <div
              style={{
                position: 'absolute',
                inset: '-30px',
                border: '1px dashed var(--dc-border-strong)',
                borderRadius: '50%',
                transform: 'rotateX(72deg)',
              }}
            />

            {/* 6 Faces of the Strategy Cube */}
            <div style={cubeFaceStyle('translateZ(92px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>01 // SYSTEM</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '15px' }}>PLAYBOOKS</strong>
            </div>
            <div style={cubeFaceStyle('rotateY(180deg) translateZ(92px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>02 // VOICE</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '15px' }}>COPYWRITING</strong>
            </div>
            <div style={cubeFaceStyle('rotateY(90deg) translateZ(92px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>03 // GROWTH</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '15px' }}>MARKETING</strong>
            </div>
            <div style={cubeFaceStyle('rotateY(-90deg) translateZ(92px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>04 // LEAD</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '15px' }}>FOUNDER</strong>
            </div>
            <div style={cubeFaceStyle('rotateX(90deg) translateZ(92px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>05 // EXEC</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '15px' }}>CMO</strong>
            </div>
            <div style={cubeFaceStyle('rotateX(-90deg) translateZ(92px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>06 // CORE</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '15px' }}>DECIPHER</strong>
            </div>
          </div>

          <span className="mono" style={{ position: 'absolute', bottom: '10px', right: '14px', fontSize: '10px', color: 'var(--dc-muted)' }}>
            MOVE CURSOR TO ROTATE 3D CORE
          </span>
        </div>
      )}

      {/* Mode 2: 2D Psychology Word Art (Matrix + Stoicism/Absurdism/Diogenes) */}
      {mode === 'wordart' && (
        <div style={{ padding: '18px', display: 'grid', placeItems: 'center' }}>
          <svg
            viewBox="0 0 460 280"
            width="460"
            height="280"
            fill="none"
            role="img"
            aria-label="Matrix and Philosophy Psychology Word Art"
            style={{ width: '100%', height: 'auto', maxWidth: '460px' }}
          >
            <rect x="6" y="6" width="448" height="268" stroke="var(--dc-border-strong)" strokeWidth="1" />
            <line x1="6" y1="140" x2="454" y2="140" stroke="var(--dc-border)" strokeDasharray="3 4" />

            {/* Top Matrix & Psychology Anchors */}
            <text x="24" y="42" fill="var(--dc-accent)" fontFamily="'Orbitron', monospace" fontSize="18" fontWeight="700" letterSpacing="2">FREE YOUR MIND</text>
            <text x="278" y="40" fill="var(--dc-muted)" fontFamily="'Share Tech Mono', monospace" fontSize="11">THERE IS NO SPOON</text>

            {/* Mid Layer: Philosophies */}
            <text x="24" y="78" fill="var(--dc-text)" fontFamily="'Courier Prime', monospace" fontSize="14" fontWeight="700">STOICISM</text>
            <text x="128" y="78" fill="var(--dc-accent)" fontFamily="'Share Tech Mono', monospace" fontSize="12">MARCUS AURELIUS</text>
            <text x="282" y="78" fill="var(--dc-muted)" fontFamily="'Courier Prime', monospace" fontSize="13">ABSURDISM</text>

            {/* Center Focal Word Art */}
            <text x="230" y="126" textAnchor="middle" fill="var(--dc-text)" fontFamily="'Orbitron', monospace" fontSize="26" fontWeight="700" letterSpacing="4">PSYCHOLOGY</text>
            <text x="230" y="150" textAnchor="middle" fill="var(--dc-accent)" fontFamily="'Share Tech Mono', monospace" fontSize="12" letterSpacing="3">SIGNAL OVER NOISE // RED PILL COPY</text>

            {/* Thinkers & Pillars */}
            <text x="24" y="186" fill="var(--dc-muted)" fontFamily="'Share Tech Mono', monospace" fontSize="12">SOCRATES</text>
            <text x="114" y="186" fill="var(--dc-text)" fontFamily="'Orbitron', monospace" fontSize="13" fontWeight="600">SUN TZU</text>
            <text x="206" y="186" fill="var(--dc-accent)" fontFamily="'Courier Prime', monospace" fontSize="14">DIOGENES</text>
            <text x="308" y="186" fill="var(--dc-muted)" fontFamily="'Share Tech Mono', monospace" fontSize="12">DOSTOEVSKY</text>

            <text x="24" y="218" fill="var(--dc-muted)" fontFamily="'Courier Prime', monospace" fontSize="12">RUMI · CAMUS · SHAH LATIF</text>
            <text x="266" y="218" fill="var(--dc-accent)" fontFamily="'Share Tech Mono', monospace" fontSize="11">KINDNESS · AUTHORITY</text>

            {/* Heartbeat Signal Bottom */}
            <path
              className="dc-heartbeat-line"
              d="M20 250 H140 L154 250 L164 236 L174 264 L186 228 L198 268 L210 244 L222 250 H440"
              stroke="var(--dc-accent)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      {/* Bottom Telemetry Strip */}
      <div
        className="mono"
        style={{
          padding: '10px 14px',
          borderTop: '1px solid var(--dc-border)',
          background: 'var(--dc-surface)',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '11px',
          color: 'var(--dc-muted)',
        }}
      >
        <span>PLAYBOOKS · CMO · FOUNDER · COPY</span>
        <span style={{ color: 'var(--dc-accent)' }}>SIGNAL LIVE</span>
      </div>
    </div>
  );
}

function modeBtnStyle(active) {
  return {
    padding: '4px 8px',
    fontFamily: 'var(--dc-font-mono)',
    fontSize: '11px',
    border: `1px solid ${active ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
    background: active ? 'var(--dc-accent)' : 'transparent',
    color: active ? 'var(--dc-accent-ink)' : 'var(--dc-muted)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
  };
}

function cubeFaceStyle(transform) {
  return {
    position: 'absolute',
    inset: 0,
    border: '1px solid var(--dc-border-strong)',
    background: 'var(--dc-surface)',
    color: 'var(--dc-text)',
    opacity: 0.94,
    display: 'grid',
    placeContent: 'center',
    textAlign: 'center',
    gap: '4px',
    transform,
    backfaceVisibility: 'visible',
  };
}
