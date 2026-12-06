import SplitProjectCard from '../components/SplitProjectCard.jsx';
import AchievementGrid from '../components/AchievementGrid.jsx';
import TeardownGrid from '../components/TeardownGrid.jsx';
import DelayedQuote from '../components/DelayedQuote.jsx';
import { WHEN_DATA } from '../data/portfolio-registry.js';

export default function CampaignPage({ t, theme, quote, onRollQuote, onOpenProject, onSound }) {
  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">{t.campaign.eyebrow}</span>
        <h1>{t.campaign.title}</h1>
        <p>{t.campaign.subtitle}</p>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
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
                theme={theme}
                onOpen={onOpenProject}
                onSound={onSound}
                labels={t.card}
              />
            ))}
          </div>

          <div id="campaign-teardowns" className="sec-subhead" style={{ marginTop: 42 }}>
            <span>{t.campaign.teardownHead}</span>
            <span className="label">{t.campaign.teardownSub}</span>
          </div>
          <TeardownGrid labels={t.campaign} />

          <div id="campaign-past" className="sec-subhead" style={{ marginTop: 42 }}>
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
                theme={theme}
                onOpen={onOpenProject}
                onSound={onSound}
                labels={t.card}
              />
            ))}
          </div>

          <div id="campaign-achievements" className="sec-subhead" style={{ marginTop: 46 }}>
            <span>{t.campaign.achievementHead} ({WHEN_DATA.achievements.length})</span>
            <span className="label">{t.campaign.achievementSub}</span>
          </div>
          <AchievementGrid
            labels={t.achievements}
            onOpenBadge={onOpenProject}
            onSound={onSound}
          />

          <div id="campaign-target" className="sec-subhead" style={{ marginTop: 42 }}>
            <span>{t.campaign.targetHead} ({WHEN_DATA.targetBrands.length})</span>
          </div>
          <div className="split-grid">
            {WHEN_DATA.targetBrands.map((p, idx) => (
              <SplitProjectCard
                key={p.id}
                project={p}
                index={idx}
                kind="target"
                theme={theme}
                onOpen={onOpenProject}
                onSound={onSound}
                labels={t.card}
              />
            ))}
          </div>

          <DelayedQuote
            pageKey="CAMPAIGN"
            quote={quote}
            onRoll={onRollQuote}
            heading={t.menu.quoteHeading}
            rollLabel={t.menu.newQuote}
          />
        </div>
      </section>
    </div>
  );
}
