import { useEffect, useState } from 'react';

export default function DelayedQuote({ pageKey, quote, onRoll }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const timer = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(timer);
  }, [pageKey]);

  if (!quote) return null;

  return (
    <aside
      className={`delayed-quote${visible ? ' show' : ''}`}
      aria-live="polite"
      aria-hidden={!visible}
    >
      <div className="dq-inner">
        <div className="dq-meta">
          <span className="label">Marcus Aurelius · {quote.theme}</span>
          <button
            type="button"
            className="ctrl-btn"
            onClick={onRoll}
            title="Roll another Marcus Aurelius quote"
          >
            New Quote
          </button>
        </div>
        <p className="serif dq-text">“{quote.text}”</p>
        <span className="mono muted dq-cite">— {quote.cite}</span>
      </div>
    </aside>
  );
}
