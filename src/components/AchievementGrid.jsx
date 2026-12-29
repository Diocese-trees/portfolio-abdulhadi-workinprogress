'use client';

import { useState } from 'react';
import { WHEN_DATA } from '../data/portfolio-registry.js';

export function TrophyPlaceholderIcon({ index = 0, accent = '#00FF41' }) {
  const variant = index % 4;
  if (variant === 0) {
    // 1st-place Trophy Cup
    return (
      <svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">
        <path
          d="M14 9h20v11c0 6-4.5 11-10 11s-10-5-10-11V9Zm-6 3h6v8c-3.5 0-6-2.5-6-6v-2Zm32 0h-6v8c3.5 0 6-2.5 6-6v-2ZM24 31v7m-7 4h14"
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
    // Tactical Shield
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
    // Hexagon Rank Medal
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
  // Crest Ribbon
  return (
    <svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">
      <circle cx="24" cy="20" r="11" fill="none" stroke={accent} strokeWidth="2.2" />
      <path d="M17 29.5 15 42l9-4.5 9 4.5-2-12.5" fill="none" stroke={accent} strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="24" cy="20" r="4" fill={accent} opacity="0.85" />
    </svg>
  );
}

const CATEGORIES = [
  { id: 'all', labelKey: 'filterAll' },
  { id: 'events', labelKey: 'filterEvents' },
  { id: 'marketing', labelKey: 'filterMarketing' },
  { id: 'campus', labelKey: 'filterCampus' },
];

export default function AchievementGrid({ labels, onOpenBadge, onSound }) {
  const [filter, setFilter] = useState('all');
  const badges = WHEN_DATA.achievements || [];
  const filtered = filter === 'all' ? badges : badges.filter((b) => b.category === filter);

  return (
    <div className="trophy-section">
      <div className="trophy-toolbar">
        <div className="trophy-progress-box">
          <span className="mono trophy-count" dir="ltr">
            {badges.length} / {badges.length} {labels.unlockedLabel}
          </span>
          <div className="trophy-progress-track" aria-hidden="true">
            <div className="trophy-progress-fill" style={{ width: '100%' }} />
          </div>
        </div>

        <div className="filter-row" role="group" aria-label={labels.filterGroupLabel}>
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
              {labels[cat.labelKey]}
            </button>
          ))}
        </div>
      </div>

      <div key={filter} className="trophy-grid trophy-sheen-in">
        {filtered.map((badge, idx) => {
          const safeAccent = badge.brandAccent || 'var(--dc-emerald)';
          return (
            <article
              key={badge.id}
              className="surface-panel trophy-card"
              style={{ '--trophy-accent': safeAccent }}
            >
              <div className="trophy-head">
                <div className="trophy-medallion" title={badge.badgeAsset ? badge.name : `${labels.assetSlot}: ${badge.expectedAsset}`}>
                  {badge.badgeAsset ? (
                    <img src={badge.badgeAsset} alt={`${badge.name} badge`} loading="lazy" decoding="async" />
                  ) : (
                    <>
                      <TrophyPlaceholderIcon index={idx} accent="currentColor" />
                      <span className="mono trophy-slot-tag" dir="ltr">{labels.assetPending}</span>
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
                    onOpenBadge({ ...badge, isAchievement: true });
                  }}
                >
                  {labels.inspectBtn}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
