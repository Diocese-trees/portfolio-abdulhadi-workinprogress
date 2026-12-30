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

const LEAP_SKILLS_PROJECT = {
  id: 'leap-skills',
  name: 'Leap Skills',
  role: 'Strategic Partner · Career & Youth Growth',
  period: '2026 – Present',
  logo: '/assets/leap-skills.jpg',
  modalLogo: '/assets/leap-skills.jpg',
  summary: 'Career counselling & youth skills initiatives partnered through The Creative Nexus.',
  details: ['Partnered through The Creative Nexus', 'Youth skill-building & regional campaign alignment'],
};

const YOUR_BRAND_CARDS = [
  { id: 'yb-crimson', label: 'Your Brand · Crimson Edition', accent: '#6B0B14', ink: '#FFFFFF', tier: '01 // STRATEGY' },
  { id: 'yb-emerald', label: 'Your Brand · Matrix Edition', accent: '#063B1D', ink: '#00FF41', tier: '02 // CONTENT' },
  { id: 'yb-gold', label: 'Your Brand · Executive Gold', accent: '#422E06', ink: '#FDE68A', tier: '03 // FOUNDER' },
  { id: 'yb-obsidian', label: 'Your Brand · Obsidian Edition', accent: '#111827', ink: '#F8FAFC', tier: '04 // LAUNCH' },
];

const TABS = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'proof', label: 'Proof of work' },
  { id: 'awards', label: 'Achievements & awards' },
];

export default function WorkPage() {
  const t = UI_COPY.en;
  const [activeTab, setActiveTab] = useState('work');
  const [activeItem, setActiveItem] = useState(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const previewSlot = activeItem ? buildProjectPreviewSlot(activeItem) : null;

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
          <div role="tablist" aria-label="Work sections" className="work-tabs">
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
                <span>Your Brand (Reserve a Slot)</span>
              </div>
              <div className="g2">
                {YOUR_BRAND_CARDS.map((card) => (
                  <Link
                    key={card.id}
                    href="/contact"
                    className="your-brand-credit-card"
                    style={{ background: card.accent, color: card.ink }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11 }} className="mono">
                      <span>{card.tier}</span>
                      <span>DECIPHER PARTNER</span>
                    </div>
                    <div style={{ marginBlock: 16 }}>
                      <strong style={{ fontSize: 22, fontFamily: 'var(--dc-font-serif)', fontWeight: 500 }}>
                        {card.label}
                      </strong>
                      <p style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>
                        Click to claim this slot for your brand or campaign
                      </p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, opacity: 0.8 }} className="mono">
                      <span>XXXX · XXXX · XXXX · 2026</span>
                      <span>AVAILABLE</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div>
              <div id="campaign-current" className="sec-subhead">
                <span>Ongoing builds &amp; ventures ({WHEN_DATA.currentProjects.length + 1})</span>
                <span className="label">{t.campaign.currentSub}</span>
              </div>
              <div className="split-grid">
                {[...WHEN_DATA.currentProjects, LEAP_SKILLS_PROJECT].map((p, idx) => (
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

          {activeTab === 'proof' && (
            <div style={{ display: 'grid', gap: 28 }}>
              <div className="sec-subhead">
                <span>Video proof placeholders (16:9 rectangle)</span>
                <span className="label">Reels · AI films · Showcases</span>
              </div>
              <div className="g2">
                <div className="media-frame-video">
                  <div>
                    <strong style={{ color: 'var(--dc-text)', fontWeight: 500 }}>Video slot · 16:9</strong>
                    <div style={{ marginTop: 6 }}>Naqsh Media / Freelancers Baithak 2.0 reel</div>
                  </div>
                </div>
                <div className="media-frame-video">
                  <div>
                    <strong style={{ color: 'var(--dc-text)', fontWeight: 500 }}>Video slot · 16:9</strong>
                    <div style={{ marginTop: 6 }}>Absolutely AI · 12-second generative film</div>
                  </div>
                </div>
              </div>

              <div className="sec-subhead">
                <span>Image proof placeholders (1:1 square)</span>
                <span className="label">Analytics · Carousels · Events</span>
              </div>
              <div className="g3">
                <div className="media-frame-image">
                  <div>
                    <strong style={{ color: 'var(--dc-text)', fontWeight: 500 }}>Image slot · 1:1</strong>
                    <div style={{ marginTop: 6 }}>Content Kitchen analytics</div>
                  </div>
                </div>
                <div className="media-frame-image">
                  <div>
                    <strong style={{ color: 'var(--dc-text)', fontWeight: 500 }}>Image slot · 1:1</strong>
                    <div style={{ marginTop: 6 }}>Mama&apos;s Nuggets activation</div>
                  </div>
                </div>
                <div className="media-frame-image">
                  <div>
                    <strong style={{ color: 'var(--dc-text)', fontWeight: 500 }}>Image slot · 1:1</strong>
                    <div style={{ marginTop: 6 }}>Campaign copy deck</div>
                  </div>
                </div>
              </div>

              <div id="campaign-teardowns" className="sec-subhead">
                <span>{t.campaign.teardownHead}</span>
                <span className="label">{t.campaign.teardownSub}</span>
              </div>
              <TeardownGrid labels={t.campaign} />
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
                <Link className="ctrl-btn on" href={`/work/${activeItem.id}`}>
                  Open case study
                </Link>
                {activeItem.url && isSafeUrl(activeItem.url) && (
                  <a className="btn btn-primary" href={activeItem.url} target="_blank" rel="noopener noreferrer">
                    {t.common.openLink}
                  </a>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
