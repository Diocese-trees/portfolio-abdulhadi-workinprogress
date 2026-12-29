'use client';

import { useEffect, useState } from 'react';

export default function DelayedQuote({
  pageKey,
  quote,
  onRoll,
  heading = 'Marcus Aurelius',
  rollLabel = 'New Quote',
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const timer = setTimeout(() => setVisible(true), 1400);
    return () => clearTimeout(timer);
  }, [pageKey]);

  if (!quote) return null;

  return (
    <aside
      className={`delayed-quote${visible ? ' show' : ''}`}
      aria-live="polite"
      aria-hidden={!visible}
      inert={!visible ? '' : undefined}
    >
      <div className="dq-inner">
        <div className="dq-meta">
          <span className="label">{heading} · {quote.theme}</span>
          <button type="button" className="ctrl-btn" onClick={onRoll}>
            {rollLabel}
          </button>
        </div>
        <p className="serif dq-text">“{quote.text}”</p>
        <span className="mono muted dq-cite">· {quote.cite}</span>
      </div>
    </aside>
  );
}
