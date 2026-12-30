'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import SplitProjectCard, { BrandMark } from '../../components/SplitProjectCard.jsx';
import AchievementGrid from '../../components/AchievementGrid.jsx';
import WebsiteShowcase from '../../components/WebsiteShowcase.jsx';
import ImageSlot from '../../components/ImageSlot.jsx';
import { UI_COPY } from '../../data/i18n.js';
import { WHEN_DATA } from '../../data/portfolio-registry.js';
import { buildProjectPreviewSlot } from '../../data/media-slots.js';
import { isSafeUrl } from '../../utils/security.js';

const TABS = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'awards', label: 'Achievements & awards' },
];

const LEAP_SKILLS_PROJECT = {
  id: 'leap-skills',
  name: 'Leap Skills',
  role: 'Strategic Partner · Career & Youth Growth',
  period: '2026 – Present',
  cardNumber: '4532 · 9012 · 7741 · 2026',
  cardNetwork: 'DECIPHER',
  brandColor: '#1E3A8A',
  brandAccent: '#FACC15',
  logo: '/assets/leap-skills.jpg',
  modalLogo: '/assets/leap-skills.jpg',
  logoMode: 'full-banner',
  logoSurface: '#FFFFFF',
  summary: 'Career counselling & youth skills initiatives partnered through The Creative Nexus.',
  details: ['Partnered through The Creative Nexus', 'Youth skill-building & regional campaign alignment'],
};

const YOUR_BRAND_CARDS = [
  {
    id: 'your-brand-crimson',
    name: 'Your Brand · Crimson',
    role: 'Brand & Content Strategy Slot',
    period: 'Available 2026',
    cardNumber: '4532 · 0001 · CRIM · 2026',
    brandColor: '#6B0B14',
    brandAccent: '#FFFFFF',
    summary: 'Positioning, commercial copy, and multi-channel content architecture tailored for your brand.',
    details: ['B2B or Founder positioning', 'Weekly editorial calendar & scripts', 'Reserve via /contact'],
    url: '/contact',
  },
  {
    id: 'your-brand-emerald',
    name: 'Your Brand · Matrix',
    role: 'Short-Form Video & Growth Slot',
    period: 'Available 2026',
    cardNumber: '4532 · 0002 · MTRX · 2026',
    brandColor: '#063B1D',
    brandAccent: '#00FF41',
    summary: 'Daily hooks, POV/BTS reels, and organic retention engines built on real data.',
    details: ['Short-form scripting & hooks', 'Organic growth workflows', 'Reserve via /contact'],
    url: '/contact',
  },
  {
    id: 'your-brand-sapphire',
    name: 'Your Brand · Cobalt',
    role: 'Founder Branding & AI Systems',
    period: 'Available 2026',
    cardNumber: '4532 · 0003 · CBLT · 2026',
    brandColor: '#1E3A8A',
    brandAccent: '#93C5FD',
    summary: 'Executive voice, narrative profiles, and repeatable AI-assisted production workflows.',
    details: ['Founder LinkedIn & copy voice', 'AI prompt & workflow systems', 'Reserve via /contact'],
    url: '/contact',
  },
  {
    id: 'your-brand-obsidian',
    name: 'Your Brand · Obsidian',
    role: 'Event Activation & Launch Slot',
    period: 'Available 2026',
    cardNumber: '4532 · 0004 · OBSN · 2026',
    brandColor: '#111827',
    brandAccent: '#F8FAFC',
    summary: 'On-ground creator activations, launch campaigns, and community operations.',
    details: ['Event vision & PR activations', 'Creator & partner management', 'Reserve via /contact'],
    url: '/contact',
  },
];

export default function WorkPage() {
  const t = UI_COPY.en;
  const [activeTab, setActiveTab] = useState('work');
  const [activeItem, setActiveItem] = useState(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const previewSlot = activeItem ? buildProjectPreviewSlot(activeItem) : null;

  const ongoingProjects = [...WHEN_DATA.currentProjects, LEAP_SKILLS_PROJECT];

  const onInspectMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-py * 12).toFixed(2)), ry: Number((px * 14).toFixed(2)) });
  };
  const onInspectLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">{t.campaign.eyebrow}</span>
        <h1>{t.campaign.title}</h1>
        <p>{t.campaign.subtitle}</p>
      </div>

      <section className="section section-flush">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
            <div role="tablist" aria-label="Work sections" className="work-tabs" style={{ marginBottom: 0 }}>
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`ctrl-btn${activeTab === tab.id ? ' on' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <Link href="/proof" className="hero-text-link">
              Open Proof of Work →
            </Link>
          </div>

          {activeTab === 'work' && (
            <div>
              <div id="campaign-past" className="sec-subhead">
                <span>Client &amp; agency work ({WHEN_DATA.pastProjects.length})</span>
                <span className="label">{t.campaign.pastSub}</span>
              </div>
              <div className="split-grid">
                {WHEN_DATA.pastProjects.map((p, idx) => (
                  <SplitProjectCard
                    key={p.id}
                    project={p}
                    index={idx}
                    kind="past"
                    theme="crimson"
                    onOpen={setActiveItem}
                    onSound={() => {}}
                    labels={t.card}
                  />
                ))}
              </div>

              <div id="campaign-target" className="sec-subhead row-gap-xl">
                <span>Your Brand · 4 Editions ({YOUR_BRAND_CARDS.length})</span>
              </div>
              <div className="split-grid">
                {YOUR_BRAND_CARDS.map((p, idx) => (
                  <SplitProjectCard
                    key={p.id}
                    project={p}
                    index={idx}
                    kind="target"
                    theme="dark"
                    onOpen={setActiveItem}
                    onSound={() => {}}
                    labels={t.card}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div>
              <div id="campaign-current" className="sec-subhead">
                <span>Ongoing builds &amp; ventures ({ongoingProjects.length})</span>
                <span className="label">{ongoingProjects.length} Active Projects</span>
              </div>
              <div className="split-grid">
                {ongoingProjects.map((p, idx) => (
                  <SplitProjectCard
                    key={p.id}
                    project={p}
                    index={idx}
                    kind="current"
                    theme="crimson"
                    onOpen={setActiveItem}
                    onSound={() => {}}
                    labels={t.card}
                  />
                ))}
              </div>

              <div className="row-gap-xl">
                <WebsiteShowcase />
              </div>
            </div>
          )}

          {activeTab === 'awards' && (
            <div style={{ display: 'grid', gap: 24 }}>
              <div id="campaign-achievements" className="sec-subhead">
                <span>Achievements, badges &amp; awards ({WHEN_DATA.achievements.length})</span>
                <span className="label">{t.campaign.achievementSub}</span>
              </div>
              <AchievementGrid labels={t.achievements} onOpenBadge={setActiveItem} onSound={() => {}} />
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="drawer-backdrop no-print"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.name} Details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && setActiveItem(null)}
          >
            <motion.aside
              className="dossier-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
              <div className="drawer-topbar">
                <span className="tag" dir="ltr">{activeItem.period}</span>
                <button type="button" className="ctrl-btn" onClick={() => setActiveItem(null)}>
                  {t.common.close}
                </button>
              </div>
              <div
                className="inspect-3d-stage"
                onMouseMove={onInspectMove}
                onMouseLeave={onInspectLeave}
              >
                <div
                  className="inspect-3d-surface"
                  style={{
                    transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  <BrandMark project={activeItem} size="modal" theme="crimson" />
                  <span className="mono muted" style={{ fontSize: 11, marginTop: 8, display: 'block' }}>
                    3D Inspect View · move pointer to tilt
                  </span>
                </div>
              </div>
              <ImageSlot slot={previewSlot} compact labels={t.common} />
              <div>
                <h3 className="card-h2">{activeItem.name}</h3>
                <p className="mono muted card-sub">{activeItem.role}</p>
              </div>
              <p>{activeItem.summary}</p>
              <div className="dossier-block">
                <h4>{t.common.keyPoints}</h4>
                <ul className="muted card-sub" style={{ listStyle: 'none', display: 'grid', gap: 8 }}>
                  {(activeItem.details || []).map((d) => <li key={d}>• {d}</li>)}
                </ul>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {!activeItem.id.startsWith('your-brand-') && (
                  <Link className="ctrl-btn on" href={`/work/${activeItem.id}`}>
                    Open case study
                  </Link>
                )}
                {activeItem.url && (activeItem.url.startsWith('/') || isSafeUrl(activeItem.url)) && (
                  activeItem.url.startsWith('/') ? (
                    <Link className="btn btn-primary" href={activeItem.url}>
                      Reserve Slot
                    </Link>
                  ) : (
                    <a className="btn btn-primary" href={activeItem.url} target="_blank" rel="noopener noreferrer">
                      {t.common.openLink}
                    </a>
                  )
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
