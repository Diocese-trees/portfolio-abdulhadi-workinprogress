'use client';

import { useEffect, useRef } from 'react';

const GLYPHS = '01ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテトナニヌネノ';

export default function MatrixRain({ speed = 1, enabled = true, theme = 'dark' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const fontSize = 15;
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops = [];
    let rafId = 0;
    let lastTime = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.max(1, Math.floor(width / fontSize));
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -40));
    };

    resize();
    window.addEventListener('resize', resize);

    const frameInterval = Math.max(16, Math.round(52 / Math.max(0.25, Number(speed) || 1)));

    const drawFrame = () => {
      const fadeColor =
        theme === 'light'
          ? 'rgba(255, 255, 255, 0.14)'
          : theme === 'crimson'
            ? 'rgba(107, 11, 20, 0.14)'
            : 'rgba(5, 8, 6, 0.11)';

      const glyphColor =
        theme === 'light'
          ? '#DC2626'
          : theme === 'crimson'
            ? 'rgba(255, 255, 255, 0.52)'
            : '#00FF41';

      ctx.fillStyle = fadeColor;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = glyphColor;
      ctx.font = `${fontSize}px "Share Tech Mono", "Courier Prime", monospace`;

      for (let i = 0; i < drops.length; i += 1) {
        const text = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        if (y > 0) {
          ctx.fillText(text, x, y);
        }

        if (y > height && Math.random() > 0.975) {
          drops[i] = Math.floor(Math.random() * -20);
        } else {
          drops[i] += 1;
        }
      }
    };

    const loop = (now) => {
      if (now - lastTime >= frameInterval) {
        lastTime = now;
        drawFrame();
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [speed, enabled, theme]);

  if (!enabled) return null;

  return (
    <div
      className="bg-stage"
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}
    >
      <canvas
        ref={canvasRef}
        className="matrix-canvas"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: theme === 'light' ? 0.08 : 0.28,
        }}
      />
      <div className="grid-overlay" />
    </div>
  );
}
