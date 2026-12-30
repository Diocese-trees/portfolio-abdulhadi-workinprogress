'use client';

import { useEffect, useMemo, useState } from 'react';
import { WHEN_DATA } from '../data/portfolio-registry.js';

const SECTION_ENTRIES = [
  { key: 'route-home', kind: 'route', badge: 'Page', title: 'Home', sub: 'Showreel, proof metrics, live websites & quick links', href: '/' },
  { key: 'route-work', kind: 'route', badge: 'Page', title: 'Work & Websites', sub: 'Ongoing projects, completed cards, badges & live sites', href: '/work' },
  { key: 'route-about', kind: 'route', badge: 'Page', title: 'About & Pillars', sub: 'Story, 3 content pillars, tool stack & credentials', href: '/about' },
  { key: 'route-tool', kind: 'route', badge: 'Framework', title: 'Audit Framework', sub: 'Self, Social, Short-Form & Founder audit questionnaires', href: '/framework' },
  { key: 'route-pdf', kind: 'route', badge: 'Docs', title: 'Hosted PDFs & Resumes', sub: 'Read CVs and resumes inline or download', href: '/pdf' },
  { key: 'route-contact', kind: 'route', badge: 'Contact', title: 'Contact & Availability', sub: 'Direct email, Karachi hours & honest inquiry form', href: '/contact' },
];

export default function CommandJump({ isOpen, onClose, onNavigate }) {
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
    const ongoing = (WHEN_DATA.currentProjects || []).map((item) => ({
      key: `ongoing-${item.id}`,
      kind: 'item',
      badge: 'Ongoing',
      title: item.name,
      sub: `${item.role} · ${item.period}`,
      href: `/work/${item.id}`,
    }));
    const past = (WHEN_DATA.pastProjects || []).map((item) => ({
      key: `past-${item.id}`,
      kind: 'item',
      badge: 'Card',
      title: item.name,
      sub: `${item.role} · ${item.period}`,
      href: `/work/${item.id}`,
    }));
    const badges = (WHEN_DATA.achievements || []).map((item) => ({
      key: `badge-${item.id}`,
      kind: 'item',
      badge: 'Badge',
      title: item.name,
      sub: `${item.role} · ${item.period}`,
      href: `/work/${item.id}`,
    }));
    return [...SECTION_ENTRIES, ...ongoing, ...past, ...badges];
  }, []);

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
    onNavigate(entry.href);
    onClose();
  };

  return (
    <div
      className="jump-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick jump search"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="surface-panel jump-modal">
        <div className="jump-head">
          <span className="label">Quick jump</span>
          <button type="button" className="ctrl-btn" onClick={onClose}>
            Esc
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
          placeholder="Search pages, brands, projects or badges"
          aria-label="Search pages, brands, projects or badges"
        />

        <div className="jump-results">
          {filtered.length === 0 ? (
            <p className="muted mono" style={{ padding: 14, fontSize: 13 }}>
              No matching pages or projects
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
