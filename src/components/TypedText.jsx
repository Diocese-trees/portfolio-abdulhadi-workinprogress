'use client';

import { useEffect, useState } from 'react';

export default function TypedText({ text = '', speed = 34 }) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setShown(text);
      return undefined;
    }

    let idx = 0;
    setShown('');
    const timer = window.setInterval(() => {
      idx += 1;
      setShown(text.slice(0, idx));
      if (idx >= text.length) {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <span>
      {shown}
      <span className="mono" aria-hidden="true" style={{ opacity: 0.7 }}>
        _
      </span>
    </span>
  );
}
