'use client';

import { useEffect, useState } from 'react';

export default function CustomCursor({ enabled = true }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined;
    const fine = window.matchMedia?.('(pointer: fine)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return undefined;

    document.documentElement.classList.add('has-custom-cursor');

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setActive(true);
      const target = e.target;
      setHovering(Boolean(target?.closest?.('a, button, input, select, textarea, [role="button"], [role="tab"]')));
    };
    const onLeave = () => setActive(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled || !active) return null;

  return (
    <>
      <div
        className={`dc-cursor-dot${hovering ? ' is-hover' : ''}`}
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
        aria-hidden="true"
      />
      <div
        className={`dc-cursor-ring${hovering ? ' is-hover' : ''}`}
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
        aria-hidden="true"
      />
    </>
  );
}
