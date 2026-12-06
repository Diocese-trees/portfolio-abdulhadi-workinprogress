import { useEffect, useRef, useState } from 'react';

export function useReveal(delayMs = 0) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const el = ref.current;
    if (!el) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return {
    ref,
    revealClass: visible ? 'reveal-item is-revealed' : 'reveal-item',
    revealStyle: delayMs ? { '--reveal-delay': `${delayMs}ms` } : undefined,
  };
}
