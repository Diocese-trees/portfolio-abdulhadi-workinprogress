import { useEffect, useRef } from 'react';

const GLYPHS =
  'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const DEPTH_LAYERS = [
  { size: 10, speed: 0.55, alpha: 0.35 },
  { size: 15, speed: 0.9, alpha: 0.65 },
  { size: 22, speed: 1.35, alpha: 0.95 },
];

export default function MatrixRain({
  enabled = true,
  theme = 'dark',
  speed = 1,
  zoom = 1,
  direction = 'down',
  waveX = false,
  waveY = false,
  color = '#00FF41',
}) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !enabled) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let streams = [];
    let raf = 0;
    let last = 0;
    let tick = 0;

    const buildStreams = () => {
      streams = [];
      DEPTH_LAYERS.forEach((layer) => {
        const fontSize = Math.max(8, Math.round(layer.size * zoom));
        const isHoriz = direction === 'left' || direction === 'right';
        const span = isHoriz ? height : width;
        const count = Math.max(8, Math.floor(span / (fontSize * 1.35)));
        for (let i = 0; i < count; i += 1) {
          const lane = i * fontSize * 1.35 + (Math.random() * fontSize * 0.4);
          const maxAxis = isHoriz ? width : height;
          streams.push({
            lane,
            pos: Math.random() * maxAxis,
            fontSize,
            speed: layer.speed * (0.85 + Math.random() * 0.45),
            alpha: layer.alpha,
            phase: Math.random() * Math.PI * 2,
          });
        }
      });
    };

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      buildStreams();
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (now) => {
      if (!reduced) raf = requestAnimationFrame(draw);
      if (!reduced && (document.hidden || now - last < 34)) return; // ~30 fps cap
      last = now;
      tick += 0.06;

      // Smooth fade trail adapted to dark or white mode
      ctx.fillStyle = theme === 'light' ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.09)';
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < streams.length; i += 1) {
        const s = streams[i];
        const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const step = s.fontSize * 0.52 * s.speed * speed;
        const wOffX = waveX ? Math.sin(tick + s.phase) * s.fontSize * 0.7 : 0;
        const wOffY = waveY ? Math.cos(tick + s.phase) * s.fontSize * 0.7 : 0;

        let x = s.lane + wOffX;
        let y = s.pos + wOffY;

        if (direction === 'up') {
          y = height - s.pos + wOffY;
        } else if (direction === 'right') {
          x = s.pos + wOffX;
          y = s.lane + wOffY;
        } else if (direction === 'left') {
          x = width - s.pos + wOffX;
          y = s.lane + wOffY;
        }

        ctx.font = `600 ${s.fontSize}px "JetBrains Mono", monospace`;

        // Leading glyph
        ctx.globalAlpha = Math.min(1, s.alpha + 0.15);
        ctx.fillStyle = theme === 'light' ? '#0B0F0D' : '#FFFFFF';
        ctx.fillText(char, x, y);

        // Trailing colored glyph right behind head
        const trailChar = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = theme === 'light' && color === '#00FF41' ? '#047857' : color;
        if (direction === 'down') ctx.fillText(trailChar, x, y - s.fontSize);
        else if (direction === 'up') ctx.fillText(trailChar, x, y + s.fontSize);
        else if (direction === 'right') ctx.fillText(trailChar, x - s.fontSize, y);
        else ctx.fillText(trailChar, x + s.fontSize, y);

        s.pos += step;
        const limit = direction === 'left' || direction === 'right' ? width + s.fontSize * 4 : height + s.fontSize * 4;
        if (s.pos > limit && Math.random() > 0.92) {
          s.pos = -s.fontSize * 2;
        }
      }
      ctx.globalAlpha = 1;
    };

    if (reduced) {
      for (let f = 0; f < 6; f += 1) draw(performance.now() + f * 40);
      return () => window.removeEventListener('resize', resize);
    }

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [enabled, theme, speed, zoom, direction, waveX, waveY, color]);

  if (!enabled) return null;
  return <canvas ref={ref} className="matrix-canvas" aria-hidden="true" />;
}
