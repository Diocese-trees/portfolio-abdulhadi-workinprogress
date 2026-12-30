'use client';

import { useRef, useState } from 'react';
import { Box, Brain, RotateCcw } from 'lucide-react';

export default function HeroAweStage() {
  const [mode, setMode] = useState('3d'); // '3d' | 'wordart'
  const [rot, setRot] = useState({ rx: -12, ry: 22 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, rx: -12, ry: 22 });

  const handlePointerDown = (e) => {
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, rx: rot.rx, ry: rot.ry };
    if (e.currentTarget.setPointerCapture) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setRot({
      rx: Math.max(-85, Math.min(85, Math.round(dragStart.current.rx - dy * 0.55))),
      ry: Math.round(dragStart.current.ry + dx * 0.65),
    });
  };

  const handlePointerUp = () => setDragging(false);

  const resetView = () => setRot({ rx: -12, ry: 22 });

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
          {mode === '3d' ? '3D CORE · STRATEGY ENGINE' : '2D WORD ART · MATRIX PSYCHOLOGY'}
        </span>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button type="button" onClick={() => setMode('3d')} style={modeBtnStyle(mode === '3d')}>
            <Box size={12} /> 3D Core
          </button>
          <button type="button" onClick={() => setMode('wordart')} style={modeBtnStyle(mode === 'wordart')}>
            <Brain size={12} /> Psychology Art
          </button>
          {mode === '3d' && (
            <button type="button" onClick={resetView} aria-label="Reset 3D box orientation" title="Reset angle" style={modeBtnStyle(false)}>
              <RotateCcw size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Mode 1: Moveable / Draggable 3D Core */}
      {mode === '3d' && (
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            position: 'relative',
            display: 'grid',
            placeItems: 'center',
            padding: '40px 28px',
            perspective: '960px',
            background: 'radial-gradient(circle at 50% 48%, rgba(0, 255, 65, 0.09), transparent 66%)',
            cursor: dragging ? 'grabbing' : 'grab',
            touchAction: 'none',
            userSelect: 'none',
          }}
        >
          <div
            className="dc-3d-stage"
            style={{
              width: '196px',
              height: '196px',
              position: 'relative',
              transformStyle: 'preserve-3d',
              transform: `rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)`,
              transition: dragging ? 'none' : 'transform 0.28s ease-out',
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
            <div style={cubeFaceStyle('translateZ(98px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>01 · STRATEGY</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '13.5px', lineHeight: 1.25 }}>MARKETING<br />STRATEGIST</strong>
            </div>
            <div style={cubeFaceStyle('rotateY(180deg) translateZ(98px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>02 · PEOPLE</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '13.5px', lineHeight: 1.25 }}>HUMAN<br />RESOURCE</strong>
            </div>
            <div style={cubeFaceStyle('rotateY(90deg) translateZ(98px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>03 · VOICE</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '12.5px', lineHeight: 1.25 }}>CORPORATE<br />COMMUNICATIONS</strong>
            </div>
            <div style={cubeFaceStyle('rotateY(-90deg) translateZ(98px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>04 · STORY</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '13.5px', lineHeight: 1.25 }}>CONTENT<br />STRATEGIST</strong>
            </div>
            <div style={cubeFaceStyle('rotateX(90deg) translateZ(98px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>05 · SYSTEM</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '14px' }}>PLAYBOOKS</strong>
            </div>
            <div style={cubeFaceStyle('rotateX(-90deg) translateZ(98px)')}>
              <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-accent)' }}>06 · CORE</span>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '15px' }}>DECIPHER</strong>
            </div>
          </div>

          <span className="mono" style={{ position: 'absolute', bottom: '10px', right: '14px', fontSize: '10px', color: 'var(--dc-muted)' }}>
            DRAG TO ROTATE 3D BOX
          </span>
        </div>
      )}

      {/* Mode 2: 2D Psychology Word Art */}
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

            <text x="24" y="42" fill="var(--dc-accent)" fontFamily="'Orbitron', monospace" fontSize="18" fontWeight="700" letterSpacing="2">FREE YOUR MIND</text>
            <text x="278" y="40" fill="var(--dc-muted)" fontFamily="'Share Tech Mono', monospace" fontSize="11">THERE IS NO SPOON</text>

            <text x="24" y="78" fill="var(--dc-text)" fontFamily="'Courier Prime', monospace" fontSize="14" fontWeight="700">STOICISM</text>
            <text x="128" y="78" fill="var(--dc-accent)" fontFamily="'Share Tech Mono', monospace" fontSize="12">MARCUS AURELIUS</text>
            <text x="282" y="78" fill="var(--dc-muted)" fontFamily="'Courier Prime', monospace" fontSize="13">ABSURDISM</text>

            <text x="230" y="126" textAnchor="middle" fill="var(--dc-text)" fontFamily="'Orbitron', monospace" fontSize="26" fontWeight="700" letterSpacing="4">PSYCHOLOGY</text>
            <text x="230" y="150" textAnchor="middle" fill="var(--dc-accent)" fontFamily="'Share Tech Mono', monospace" fontSize="12" letterSpacing="3">SIGNAL OVER NOISE · RED PILL COPY</text>

            <text x="24" y="186" fill="var(--dc-muted)" fontFamily="'Share Tech Mono', monospace" fontSize="12">SOCRATES</text>
            <text x="114" y="186" fill="var(--dc-text)" fontFamily="'Orbitron', monospace" fontSize="13" fontWeight="600">SUN TZU</text>
            <text x="206" y="186" fill="var(--dc-accent)" fontFamily="'Courier Prime', monospace" fontSize="14">DIOGENES</text>
            <text x="308" y="186" fill="var(--dc-muted)" fontFamily="'Share Tech Mono', monospace" fontSize="12">DOSTOEVSKY</text>

            <text x="24" y="218" fill="var(--dc-muted)" fontFamily="'Courier Prime', monospace" fontSize="12">RUMI · CAMUS · SHAH LATIF</text>
            <text x="266" y="218" fill="var(--dc-accent)" fontFamily="'Share Tech Mono', monospace" fontSize="11">KINDNESS · AUTHORITY</text>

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
        <span>MARKETING · HR · COMMS · CONTENT</span>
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
    padding: '12px',
    border: '1px solid var(--dc-border-strong)',
    background: 'var(--dc-surface)',
    color: 'var(--dc-text)',
    opacity: 0.96,
    display: 'grid',
    placeContent: 'center',
    textAlign: 'center',
    gap: '6px',
    transform,
    backfaceVisibility: 'visible',
  };
}
