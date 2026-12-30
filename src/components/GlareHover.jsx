'use client';

import { useState } from 'react';

export default function GlareHover({ children, className = '', style = {} }) {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y, active: true });
  };

  return (
    <div
      className={`dc-glare-hover ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      style={{
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      {children}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: pos.active ? 1 : 0,
          transition: 'opacity 0.25s ease',
          background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(255, 255, 255, 0.26), transparent 58%)`,
        }}
      />
    </div>
  );
}
