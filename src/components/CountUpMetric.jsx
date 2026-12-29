'use client';

import CountUp from './react-bits/CountUp.jsx';

/**
 * Counts up numeric prefixes (e.g. "31,000+" or "700+") using React Bits CountUp
 * while preserving suffixes/formatting.
 */
export default function CountUpMetric({ value }) {
  const match = String(value || '').match(/^([\d,]+)(.*)$/);
  const targetNum = match ? Number(match[1].replace(/,/g, '')) : null;
  const suffix = match ? match[2] : '';

  if (targetNum === null || Number.isNaN(targetNum)) {
    return <>{value}</>;
  }

  return (
    <>
      <CountUp from={0} to={targetNum} separator="," duration={1.1} />
      {suffix}
    </>
  );
}
