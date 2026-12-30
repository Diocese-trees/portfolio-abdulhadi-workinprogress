'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { WHEN_DATA } from '../data/portfolio-registry.js';
import { withBasePath } from '../utils/base-path.js';

export function TrophyPlaceholderIcon({ index = 0, accent = '#00FF41' }) {
  const variant = index % 4;
  if (variant === 0) {
    return (
      <svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">
        <path
          d="M14 9h20v11c0 6-4.5 11-10 11s-10-5-10-11V9Zm-6 3h6v8c-3.5 0-6-2.5-6-6v-2Zm32 0h-6v8c3.5 0-6 2.5-6 6v2M34 12h6v2c0 3.5-2.5 6-6 6v-8ZM24 31v7m-7 4h14"
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">
        <path
          d="M24 6 39 12v11c0 9.5-6.4 16.4-15 19-8.6-2.6-15-9.5-15-19V12L24 6Z"
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polyline
          points="17,24 22,29 31,19"
          fill="none"
          stroke={accent}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">
        <polygon
          points="24,6 39,14.5 39,33.5 24,42 9,33.5 9,14.5"
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon
          points="24,14 27,20.5 34,21.5 29,26.5 30.2,33.5 24,30 17.8,33.5 19,26.5 14,21.5 21,20.5"
          fill="none"
          stroke={accent}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">
      <circle cx="24" cy="20" r="11" fill="none" stroke={accent} strokeWidth="2.2" />
      <path d="M17 29.5 15 42l9-4.5 9 4.5-2-12.5" fill="none" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="24" cy="20" r="4" fill={accent} opacity="0.85" />
    </svg>
  );
}

const DEFAULT_LABELS = {
  unlockedLabel: 'UNLOCKED',
  filterGroupLabel: 'Filter trophies by track',
  filterAll: 'All',
  filterEvents: 'Events',
  filterMarketing: 'Marketing',
  filterCampus: 'Campus',
  assetSlot: 'Badge slot',
  assetPending: 'VERIFIED',
  inspectBtn: 'Inspect',
};

const CATEGORIES = [
  { id: 'all', labelKey: 'filterAll' },
  { id: 'events', labelKey: 'filterEvents' },
  { id: 'marketing', labelKey: 'filterMarketing' },
  { id: 'campus', labelKey: 'filterCampus' },
];

export default function AchievementGrid({ items, labels = DEFAULT_LABELS, onOpenBadge, onSound }) {
  const [filter, setFilter] = useState('all');
  const [inspectedBadge, setInspectedBadge] = useState(null);
  const mergedLabels = { ...DEFAULT_LABELS, ...(labels || {}) };
  const hasExternalItems = Array.isArray(items);
  const badges = hasExternalItems ? items : (WHEN_DATA.achievements || []);
  const filtered = hasExternalItems || filter === 'all' ? badges : badges.filter((b) => b.category === filter);

  return (
    <div className="trophy-section">
      {!hasExternalItems && (
        <div className="trophy-toolbar">
          <div className="trophy-progress-box">
            <span className="mono trophy-count" dir="ltr">
              {badges.length} / {badges.length} {mergedLabels.unlockedLabel}
            </span>
            <div className="trophy-progress-track" aria-hidden="true">
              <div className="trophy-progress-fill" style={{ width: '100%' }} />
            </div>
          </div>

          <div className="filter-row" role="group" aria-label={mergedLabels.filterGroupLabel}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-btn${filter === cat.id ? ' on' : ''}`}
                onClick={() => {
                  setFilter(cat.id);
                  if (onSound) onSound('click');
                }}
              >
                {mergedLabels[cat.labelKey]}
              </button>
            ))}
          </div>
        </div>
      )}

      <div key={hasExternalItems ? badges.length : filter} className="trophy-grid trophy-sheen-in">
        {filtered.map((badge, idx) => {
          const safeAccent = badge.brandAccent || 'var(--dc-emerald)';
          return (
            <article
              key={badge.id}
              className="surface-panel trophy-card"
              style={{ '--trophy-accent': safeAccent }}
            >
              <div className="trophy-head">
                <div className="trophy-medallion" title={badge.badgeAsset ? badge.name : `${mergedLabels.assetSlot}: ${badge.expectedAsset || badge.id}`}>
                  {badge.badgeAsset ? (
                    <img src={withBasePath(badge.badgeAsset)} alt={`${badge.name} badge`} loading="lazy" decoding="async" />
                  ) : (
                    <>
                      <TrophyPlaceholderIcon index={idx} accent="currentColor" />
                      <span className="mono trophy-slot-tag" dir="ltr">{mergedLabels.assetPending}</span>
                    </>
                  )}
                </div>

                <div className="trophy-meta">
                  <div className="trophy-tier-row">
                    <span className="mono trophy-tier" dir="ltr">{badge.tier}</span>
                    <span className="mono trophy-stat" dir="ltr">{badge.stat}</span>
                  </div>
                  <h3 className="trophy-title">{badge.name}</h3>
                  <p className="mono muted trophy-role">{badge.role}</p>
                </div>
              </div>

              <p className="trophy-summary">{badge.summary}</p>

              <div className="trophy-foot">
                <span className="mono muted trophy-period" dir="ltr">{badge.period}</span>
                <button
                  type="button"
                  className="ctrl-btn"
                  onClick={() => {
                    if (onSound) onSound('click');
                    if (typeof onOpenBadge === 'function') {
                      onOpenBadge({ ...badge, isAchievement: true });
                    } else {
                      setInspectedBadge(badge);
                    }
                  }}
                >
                  {mergedLabels.inspectBtn}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {inspectedBadge && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${inspectedBadge.name} milestone details`}
          onClick={() => setInspectedBadge(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(5, 8, 6, 0.86)',
            display: 'grid',
            placeItems: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(560px, 100%)',
              background: 'var(--dc-surface)',
              border: '1px solid var(--dc-border-strong)',
              padding: '28px',
              display: 'grid',
              gap: '14px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
              <div>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>
                  {inspectedBadge.tier} · {inspectedBadge.stat} · {inspectedBadge.period}
                </span>
                <h3 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '22px', marginTop: '4px' }}>
                  {inspectedBadge.name}
                </h3>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)' }}>
                  {inspectedBadge.role}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setInspectedBadge(null)}
                aria-label="Close milestone dialog"
                style={{ padding: '6px', border: '1px solid var(--dc-border)' }}
              >
                <X size={16} />
              </button>
            </div>
            <p style={{ fontSize: '15px', color: 'var(--dc-text)', lineHeight: 1.6 }}>{inspectedBadge.summary}</p>
            {inspectedBadge.details?.length > 0 && (
              <ul style={{ paddingLeft: '18px', display: 'grid', gap: '6px', fontSize: '13.5px', color: 'var(--dc-muted)' }}>
                {inspectedBadge.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
