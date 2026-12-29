'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SplitProjectCard, { BrandMark } from '../../components/SplitProjectCard.jsx';
import AchievementGrid from '../../components/AchievementGrid.jsx';
import TeardownGrid from '../../components/TeardownGrid.jsx';
import WebsiteShowcase from '../../components/WebsiteShowcase.jsx';
import ImageSlot from '../../components/ImageSlot.jsx';
import { UI_COPY } from '../../data/i18n.js';
import { WHEN_DATA } from '../../data/portfolio-registry.js';
import { buildProjectPreviewSlot } from '../../data/media-slots.js';
import { isSafeUrl } from '../../utils/security.js';

export default function WorkPage() {
  const t = UI_COPY.en;
  const [activeItem, setActiveItem] = useState(null);
  const previewSlot = activeItem ? buildProjectPreviewSlot(activeItem) : null;

  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">{t.campaign.eyebrow}</span>
        <h1>{t.campaign.title}</h1>
        <p>{t.campaign.subtitle}</p>
      </div>

      <section className="section section-flush">
        <div className="container">
          <div id="campaign-current" className="sec-subhead">
            <span>{t.campaign.currentHead} ({WHEN_DATA.currentProjects.length})</span>
            <span className="label">{t.campaign.currentSub}</span>
          </div>
          <div className="split-grid">
            {WHEN_DATA.currentProjects.map((p, idx) => (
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

          <div id="campaign-teardowns" className="sec-subhead row-gap-xl">
            <span>{t.campaign.teardownHead}</span>
            <span className="label">{t.campaign.teardownSub}</span>
          </div>
          <TeardownGrid labels={t.campaign} />

          <div id="campaign-past" className="sec-subhead row-gap-xl">
            <span>{t.campaign.pastHead} ({WHEN_DATA.pastProjects.length})</span>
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

          <div id="campaign-achievements" className="sec-subhead row-gap-xl">
            <span>{t.campaign.achievementHead} ({WHEN_DATA.achievements.length})</span>
            <span className="label">{t.campaign.achievementSub}</span>
          </div>
          <AchievementGrid labels={t.achievements} onOpenBadge={setActiveItem} onSound={() => {}} />

          <div className="row-gap-xl">
            <WebsiteShowcase />
          </div>

          <div id="campaign-target" className="sec-subhead row-gap-xl">
            <span>{t.campaign.targetHead} ({WHEN_DATA.targetBrands.length})</span>
          </div>
          <div className="split-grid">
            {WHEN_DATA.targetBrands.map((p, idx) => (
              <SplitProjectCard
                key={p.id}
                project={p}
                index={idx}
                kind="target"
                theme="crimson"
                onOpen={setActiveItem}
                onSound={() => {}}
                labels={t.card}
              />
            ))}
          </div>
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
              <BrandMark project={activeItem} size="modal" theme="crimson" />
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
              {activeItem.url && isSafeUrl(activeItem.url) && (
                <a className="btn btn-primary" href={activeItem.url} target="_blank" rel="noopener noreferrer">
                  {t.common.openLink}
                </a>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
