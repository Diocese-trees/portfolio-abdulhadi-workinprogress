import { useEffect, useMemo, useState } from 'react';
import { ALL_CATALOG_ITEMS } from '../utils/navigation.js';

export default function CommandJump({ isOpen, t, onClose, onSelectSection, onSelectItem }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const entries = useMemo(() => {
    const sections = (t.menu.sections || []).map((sec) => ({
      key: `sec-${sec.id}`,
      kind: 'section',
      badge: t.jump.typeSection,
      title: `${sec.code} · ${sec.plainTitle}`,
      sub: sec.shortDesc,
      payload: sec.id,
    }));

    const items = ALL_CATALOG_ITEMS.map((item) => ({
      key: `item-${item.id}`,
      kind: 'item',
      badge: item.isAchievement ? t.jump.typeBadge : t.jump.typeCard,
      title: item.name,
      sub: `${item.role} · ${item.period}`,
      payload: item,
    }));

    return [...sections, ...items];
  }, [t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10);
    return entries.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.sub.toLowerCase().includes(q) ||
        entry.badge.toLowerCase().includes(q)
    );
  }, [entries, query]);

  if (!isOpen) return null;

  const activate = (entry) => {
    if (!entry) return;
    if (entry.kind === 'section') {
      onSelectSection(entry.payload);
    } else {
      onSelectItem(entry.payload);
    }
    onClose();
  };

  return (
    <div
      className="jump-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t.jump.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="surface-panel jump-modal">
        <div className="jump-head">
          <span className="label">{t.jump.title}</span>
          <button type="button" className="ctrl-btn" onClick={onClose}>
            {t.common.close}
          </button>
        </div>

        <input
          type="search"
          autoFocus
          className="jump-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && filtered.length > 0) {
              e.preventDefault();
              activate(filtered[0]);
            }
          }}
          placeholder={t.jump.placeholder}
          aria-label={t.jump.placeholder}
        />

        <div className="jump-results">
          {filtered.length === 0 ? (
            <p className="muted mono" style={{ padding: 14, fontSize: 13 }}>
              {t.jump.empty}
            </p>
          ) : (
            filtered.map((entry) => (
              <button
                type="button"
                key={entry.key}
                className="jump-row"
                onClick={() => activate(entry)}
              >
                <span className="mono jump-kind" dir="ltr">{entry.badge}</span>
                <span className="jump-row-text">
                  <strong>{entry.title}</strong>
                  <span className="muted">{entry.sub}</span>
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
