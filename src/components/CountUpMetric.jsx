import { useEffect, useState } from 'react';

/**
 * Counts up numeric prefixes (e.g. "31,000+" or "700+") cleanly over ~700ms
 * while preserving suffixes/formatting and honoring prefers-reduced-motion.
 */
export default function CountUpMetric({ value }) {
  const match = String(value || '').match(/^([\d,]+)(.*)$/);
  const targetNum = match ? Number(match[1].replace(/,/g, '')) : null;
  const suffix = match ? match[2] : '';

  const [displayNum, setDisplayNum] = useState(targetNum ?? 0);

  useEffect(() => {
    if (targetNum === null || Number.isNaN(targetNum)) return undefined;
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplayNum(targetNum);
      return undefined;
    }

    let raf = 0;
    const start = performance.now();
    const duration = 720;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayNum(Math.round(eased * targetNum));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    setDisplayNum(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [targetNum]);

  if (targetNum === null || Number.isNaN(targetNum)) {
    return <>{value}</>;
  }

  return (
    <>
      {displayNum.toLocaleString('en-US')}
      {suffix}
    </>
  );
}
