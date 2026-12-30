'use client';

import { useEffect, useRef } from 'react';

// Based on winterbe/github-matrix-screensaver: classic column-drop Matrix stream with fade trails
const GLYPHS =
  'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function MatrixRain({
  enabled = true,
  speed = 1,
  zoom = 1,
  color = '#00FF41',
}) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !enabled) return undefined;

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const fontSize = Math.max(13, Math.round(16 * zoom));
    let width = 0;
    let height = 0;
    let drops = [];
    let raf = 0;
    let lastTick = 0;

    const init = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width > 0 ? rect.width : window.innerWidth;
      height = rect.height > 0 ? rect.height : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.max(10, Math.floor(width / fontSize));
      const maxRows = Math.ceil(height / fontSize);
      drops = Array.from({ length: cols }, () => Math.floor(Math.random() * maxRows));
      ctx.clearRect(0, 0, width, height);
    };

    const drawFrame = () => {
      // Classic winterbe fade veil so previous glyphs leave glowing trails
      ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `600 ${fontSize}px 'JetBrains Mono', monospace`;
      ctx.textBaseline = 'top';

      for (let i = 0; i < drops.length; i += 1) {
        const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillStyle = color;
        ctx.fillText(ch, x, y);

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        } else {
          drops[i] += 1;
        }
      }
    };

    init();

    if (reduced) {
      for (let step = 0; step < 18; step += 1) drawFrame();
      return undefined;
    }

    const intervalMs = Math.max(16, Math.round(42 / Math.max(0.25, speed)));
    const loop = (now) => {
      if (now - lastTick >= intervalMs) {
        lastTick = now;
        drawFrame();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onResize = () => init();
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [enabled, speed, zoom, color]);

  if (!enabled) return null;

  return <canvas ref={ref} className="matrix-canvas" aria-hidden="true" />;
}
