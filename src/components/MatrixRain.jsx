'use client';

import { useEffect, useRef } from 'react';

const GLYPHS =
  'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

export default function MatrixRain({
  enabled = true,
  theme = 'dark',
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

    const fontSize = Math.max(12, Math.round(16 * zoom));
    const colStep = Math.round(fontSize * 1.18);
    const rowStep = Math.round(fontSize * 1.22);

    let width = 0;
    let height = 0;
    let maxRows = 0;
    let columns = [];
    let raf = 0;
    let last = 0;
    let resizeTimer = 0;

    const buildColumns = () => {
      const count = Math.max(8, Math.floor(width / colStep));
      maxRows = Math.max(12, Math.ceil(height / rowStep));
      columns = [];
      for (let i = 0; i < count; i += 1) {
        const trailLen = 10 + Math.floor(Math.random() * 13);
        const headRow = Math.random() * (maxRows + 12);
        const chars = Array.from({ length: trailLen }, randomGlyph);
        columns.push({
          x: i * colStep + 2,
          headRow,
          lastHeadInt: Math.floor(headRow),
          trailLen,
          speed: 0.28 + Math.random() * 0.34,
          brightness: 0.55 + Math.random() * 0.45,
          chars,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width > 0 ? rect.width : window.innerWidth;
      height = rect.height > 0 ? rect.height : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.textBaseline = 'top';
      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
      buildColumns();
    };

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    };

    resize();
    window.addEventListener('resize', handleResize);

    const trailColor = theme === 'light' && color === '#00FF41' ? '#047857' : color;
    const headColor = theme === 'light' ? '#0B0F0D' : '#FFFFFF';

    const draw = (now) => {
      if (!reduced) {
        if (document.hidden) {
          raf = 0;
          return;
        }
        raf = requestAnimationFrame(draw);
        if (now - last < 34) return;
      }
      last = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < columns.length; i += 1) {
        const col = columns[i];
        if (!reduced) {
          col.headRow += col.speed * speed;
        }
        const headInt = Math.floor(col.headRow);

        while (col.lastHeadInt < headInt) {
          col.chars.pop();
          col.chars.unshift(randomGlyph());
          col.lastHeadInt += 1;
        }

        if (!reduced && Math.random() < 0.08 && col.trailLen > 2) {
          const mutIdx = 1 + Math.floor(Math.random() * (col.trailLen - 1));
          col.chars[mutIdx] = randomGlyph();
        }

        for (let t = 0; t < col.trailLen; t += 1) {
          const y = (headInt - t) * rowStep;
          if (y < -rowStep || y > height) continue;

          if (t === 0) {
            ctx.globalAlpha = col.brightness;
            ctx.fillStyle = headColor;
          } else {
            ctx.globalAlpha = col.brightness * (1 - t / col.trailLen) * 0.85;
            ctx.fillStyle = trailColor;
          }
          ctx.fillText(col.chars[t], col.x, y);
        }

        if (headInt - col.trailLen > maxRows) {
          col.headRow = -Math.random() * 8;
          col.lastHeadInt = Math.floor(col.headRow);
        }
      }
      ctx.globalAlpha = 1;
    };

    const handleVisibility = () => {
      if (reduced) return;
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) {
        last = 0;
        raf = requestAnimationFrame(draw);
      }
    };

    if (reduced) {
      draw(performance.now());
      return () => {
        clearTimeout(resizeTimer);
        window.removeEventListener('resize', handleResize);
      };
    }

    document.addEventListener('visibilitychange', handleVisibility);
    if (!document.hidden) {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      clearTimeout(resizeTimer);
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [enabled, theme, speed, zoom, color]);

  if (!enabled) return null;
  return <canvas ref={ref} className="matrix-canvas" aria-hidden="true" />;
}
