'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Filter, X, MessageCircle, Layers } from 'lucide-react';
import { Instagram } from '../../components/BrandIcons.jsx';
import { WHEN_DATA, TEARDOWNS, INSTANT_DM } from '../../data/portfolio-registry.js';
import SplitProjectCard from '../../components/SplitProjectCard.jsx';
import AchievementGrid from '../../components/AchievementGrid.jsx';

const WORK_TABS = [
  { id: 'all', label: 'All Work' },
  { id: 'active', label: 'Active Brands (9)' },
  { id: 'past', label: 'Past Campaigns (4)' },
  { id: 'open', label: 'Want To Work With (3)' },
];

const TROPHY_FILTERS = [
  { id: 'all', label: 'All Trophies' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'events', label: 'Events' },
  { id: 'campus', label: 'Campus' },
];

export default function WorkPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [trophyFilter, setTrophyFilter] = useState('all');
  const [inspected, setInspected] = useState(null);

  const filteredTrophies = useMemo(() => {
    if (trophyFilter === 'all') return WHEN_DATA.achievements;
    return WHEN_DATA.achievements.filter((item) => item.category === trophyFilter);
  }, [trophyFilter]);

  return (
    <div className="container" style={{ paddingBlock: '48px 88px', display: 'grid', gap: '64px' }}>
      <header style={{ display: 'grid', gap: '16px', maxWidth: '72ch' }}>
        <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
          02 // WORK, BRAND CARDS & TROPHIES
        </span>
        <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: 'clamp(30px, 4.5vw, 48px)', lineHeight: 1.08 }}>
          Active Brands, Campaigns & Track Record
        </h1>
        <p style={{ fontSize: '16px', color: 'var(--dc-muted)', lineHeight: 1.65 }}>
          Real brands, live communities, and verifiable campaign results. Inspect any brand card for palette rules, open full case studies, or filter achievement trophies.
        </p>

        <div role="tablist" aria-label="Filter work sections" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', paddingTop: '8px' }}>
          {WORK_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '8px 14px',
                  fontFamily: 'var(--dc-font-mono)',
                  fontSize: '12px',
                  border: `1px solid ${isActive ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
                  background: isActive ? 'var(--dc-accent)' : 'var(--dc-surface)',
                  color: isActive ? 'var(--dc-accent-ink)' : 'var(--dc-text)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Active Brand Credit Cards (LOCKED FEATURE) */}
      {(activeTab === 'all' || activeTab === 'active') && (
        <section style={{ display: 'grid', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>ACTIVE BRAND CREDIT CARDS</span>
              <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', marginTop: '4px' }}>
                What I Am Building Now
              </h2>
            </div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)' }}>
              {WHEN_DATA.currentProjects.length} active ventures
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {WHEN_DATA.currentProjects.map((project) => (
              <div key={project.id} style={{ display: 'grid', gap: '8px' }}>
                <SplitProjectCard project={project} onInspect={() => setInspected(project)} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', paddingInline: '2px' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <button
                      type="button"
                      onClick={() => setInspected(project)}
                      className="mono"
                      style={{ fontSize: '12px', color: 'var(--dc-accent)', textDecoration: 'underline' }}
                    >
                      Quick Inspect
                    </button>
                    <Link
                      href={`/work/${project.id}`}
                      className="mono"
                      style={{ fontSize: '12px', color: 'var(--dc-text)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    >
                      <Layers size={12} /> Case Study
                    </Link>
                  </div>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono"
                      style={{ fontSize: '12px', color: 'var(--dc-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    >
                      Live Site <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Past Campaigns */}
      {(activeTab === 'all' || activeTab === 'past') && (
        <section style={{ display: 'grid', gap: '20px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>COMPLETED CAMPAIGNS</span>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', marginTop: '4px' }}>
              Past Agency & Client Work
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '16px' }}>
            {WHEN_DATA.pastProjects.map((item) => (
              <article
                key={item.id}
                style={{
                  padding: '22px',
                  background: 'var(--dc-surface)',
                  border: '1px solid var(--dc-border)',
                  borderTop: `3px solid ${item.brandAccent || 'var(--dc-accent)'}`,
                  display: 'grid',
                  gap: '12px',
                  alignContent: 'start',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
                  <h3 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>{item.name}</h3>
                  <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>{item.period}</span>
                </div>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>{item.role}</span>
                <p style={{ fontSize: '14px', color: 'var(--dc-text)', lineHeight: 1.6 }}>{item.summary}</p>
                <ul style={{ paddingLeft: '18px', display: 'grid', gap: '6px', fontSize: '13px', color: 'var(--dc-muted)' }}>
                  {item.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <Link href={`/work/${item.id}`} className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', textDecoration: 'underline' }}>
                  Open Case Study →
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Before / Changed / Result Teardowns */}
      {activeTab === 'all' && (
        <section style={{ display: 'grid', gap: '20px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>PROOF TEARDOWNS</span>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', marginTop: '4px' }}>
              Before, Changed, Result
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {TEARDOWNS.map((td) => (
              <article key={td.id} style={{ padding: '22px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '12px' }}>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>{td.tag}</span>
                <h3 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>{td.project}</h3>
                <div style={{ display: 'grid', gap: '8px', fontSize: '14px' }}>
                  <p><strong className="mono" style={{ color: 'var(--dc-muted)' }}>Before:</strong> {td.before}</p>
                  <p><strong className="mono" style={{ color: 'var(--dc-text)' }}>Changed:</strong> {td.changed}</p>
                  <p style={{ color: 'var(--dc-accent)' }}><strong className="mono">Result:</strong> {td.result}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Achievements & Trophies (LOCKED FEATURE) */}
      <section id="achievements" style={{ display: 'grid', gap: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>ACHIEVEMENTS & TROPHIES</span>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', marginTop: '4px' }}>
              Verified Milestones ({filteredTrophies.length})
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <Filter size={14} color="var(--dc-muted)" />
            {TROPHY_FILTERS.map((f) => {
              const active = trophyFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTrophyFilter(f.id)}
                  style={{
                    padding: '6px 12px',
                    fontFamily: 'var(--dc-font-mono)',
                    fontSize: '12px',
                    border: `1px solid ${active ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
                    background: active ? 'var(--dc-surface-2)' : 'transparent',
                    color: active ? 'var(--dc-accent)' : 'var(--dc-muted)',
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <AchievementGrid items={filteredTrophies} />
      </section>

      {/* Who I Want To Work With */}
      {(activeTab === 'all' || activeTab === 'open') && (
        <section style={{ display: 'grid', gap: '20px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>WHO I WANT TO WORK WITH</span>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '26px', marginTop: '4px' }}>
              Teams I Can Help Right Now
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {WHEN_DATA.targetBrands.map((tb) => (
              <article key={tb.id} style={{ padding: '22px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '10px' }}>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>{tb.role}</span>
                <h3 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>{tb.name}</h3>
                <p style={{ fontSize: '14px', color: 'var(--dc-muted)' }}>{tb.summary}</p>
                <ul style={{ paddingLeft: '18px', display: 'grid', gap: '6px', fontSize: '13px', color: 'var(--dc-text)' }}>
                  {tb.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Direct Conversion Strip */}
      <section
        style={{
          padding: '28px 32px',
          background: 'var(--dc-surface-2)',
          border: '1px solid var(--dc-border-strong)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div style={{ display: 'grid', gap: '6px' }}>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '22px' }}>
            Ready to cut agency fluff and ship work that converts?
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--dc-muted)' }}>
            Message me directly on WhatsApp or Instagram, or run the 60-second popup audit.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <a
            href={INSTANT_DM.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '10px 16px',
              background: 'var(--dc-accent)',
              color: 'var(--dc-accent-ink)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '13px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <MessageCircle size={14} /> WhatsApp DM
          </a>
          <a
            href={INSTANT_DM.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '10px 16px',
              border: '1px solid var(--dc-border)',
              color: 'var(--dc-text)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '13px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Instagram size={14} /> Instagram DM
          </a>
          <Link
            href="/framework"
            style={{
              padding: '10px 16px',
              border: '1px solid var(--dc-border)',
              color: 'var(--dc-muted)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '13px',
            }}
          >
            Run Audit
          </Link>
        </div>
      </section>

      {/* Quick Inspect Brand Specs Modal */}
      {inspected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Inspect ${inspected.name}`}
          onClick={() => setInspected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'rgba(0, 0, 0, 0.80)',
            display: 'grid',
            placeItems: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(640px, 100%)',
              maxHeight: '88vh',
              overflowY: 'auto',
              background: 'var(--dc-drawer-bg)',
              border: '1px solid var(--dc-border-strong)',
              padding: '28px',
              display: 'grid',
              gap: '18px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
              <div>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>
                  {inspected.role} · {inspected.period}
                </span>
                <h3 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '24px', marginTop: '4px' }}>
                  {inspected.name}
                </h3>
              </div>
              <button type="button" onClick={() => setInspected(null)} aria-label="Close inspect modal" style={{ padding: '6px', border: '1px solid var(--dc-border)' }}>
                <X size={16} />
              </button>
            </div>

            {inspected.tagline && (
              <p className="mono" style={{ fontSize: '13px', color: 'var(--dc-accent)' }}>"{inspected.tagline}"</p>
            )}

            <p style={{ fontSize: '15px', color: 'var(--dc-text)', lineHeight: 1.6 }}>{inspected.summary}</p>

            {inspected.details?.length > 0 && (
              <ul style={{ paddingLeft: '18px', display: 'grid', gap: '6px', fontSize: '14px', color: 'var(--dc-muted)' }}>
                {inspected.details.map((d) => <li key={d}>{d}</li>)}
              </ul>
            )}

            {inspected.palette?.length > 0 && (
              <div style={{ display: 'grid', gap: '8px' }}>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>BRAND PALETTE</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {inspected.palette.map((swatch) => (
                    <div key={swatch.hex} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 10px', border: '1px solid var(--dc-border)', fontSize: '12px' }}>
                      <span style={{ width: '14px', height: '14px', background: swatch.hex, border: '1px solid rgba(255,255,255,0.25)' }} />
                      <span className="mono">{swatch.name} ({swatch.hex})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {inspected.brandRules && (
              <div style={{ padding: '12px 14px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', fontSize: '13px', color: 'var(--dc-muted)' }}>
                <strong className="mono" style={{ color: 'var(--dc-text)' }}>Brand Rules: </strong>
                {inspected.brandRules}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', paddingTop: '6px' }}>
              <Link href={`/work/${inspected.id}`} className="mono" style={{ padding: '10px 14px', border: '1px solid var(--dc-border-strong)', color: 'var(--dc-accent)', fontSize: '12px' }}>
                Open Full Case Study →
              </Link>
              <div style={{ display: 'flex', gap: '10px' }}>
                {inspected.url && (
                  <a
                    href={inspected.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '10px 16px',
                      background: 'var(--dc-accent)',
                      color: 'var(--dc-accent-ink)',
                      fontFamily: 'var(--dc-font-mono)',
                      fontSize: '12px',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    Visit Live Site <ArrowUpRight size={14} />
                  </a>
                )}
                <button type="button" onClick={() => setInspected(null)} style={{ padding: '10px 16px', border: '1px solid var(--dc-border)', fontFamily: 'var(--dc-font-mono)', fontSize: '12px' }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
