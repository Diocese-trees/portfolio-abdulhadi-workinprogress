import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import MatrixRain from './components/MatrixRain.jsx';
import BootGate from './components/BootGate.jsx';
import DelayedQuote from './components/DelayedQuote.jsx';
import SplitProjectCard, { BrandMark } from './components/SplitProjectCard.jsx';
import ImageSlot from './components/ImageSlot.jsx';
import { MEDIA_SLOTS, buildProjectPreviewSlot } from './data/media-slots.js';

const Preloader3D = lazy(() => import('./components/Preloader3D.jsx'));
const CrtKarachiMap = lazy(() => import('./components/CrtKarachiMap.jsx'));
const DiceDossierDrawer = lazy(() => import('./components/DiceDossierDrawer.jsx'));
const ProtocolContact = lazy(() => import('./components/ProtocolContact.jsx'));
const TeardownGrid = lazy(() => import('./components/TeardownGrid.jsx'));
const BrandCheckup = lazy(() => import('./components/BrandCheckup.jsx'));
import { isSafeUrl, readStorage, writeStorage } from './utils/security.js';
import { LANGUAGES, UI_COPY } from './data/i18n.js';
import {
  FREE_RESOURCES,
  IDENTITY,
  STOIC_QUOTES,
  WHEN_DATA,
  WHO_DATA,
  rollStoicQuote,
} from './data/portfolio-registry.js';

const getInitialPage = () => {
  const h = window.location.hash.replace('#', '').toUpperCase();
  return ['HUB', 'WHO', 'WHERE', 'WHEN', 'HOW'].includes(h) ? h : 'HUB';
};

export default function App() {
  const [stage, setStage] = useState(() => {
    try {
      if (window.sessionStorage.getItem('ah_boot_seen') === '1') return 'hub';
      if (['#WHO', '#WHERE', '#WHEN', '#HOW'].includes(window.location.hash.toUpperCase())) return 'hub';
    } catch {
      /* sessionStorage unavailable */
    }
    return 'boot';
  });

  const [theme, setTheme] = useState(() => readStorage('ah_theme', 'light'));
  const [lang, setLang] = useState(() => readStorage('ah_lang', 'en'));
  const [langOpen, setLangOpen] = useState(false);
  const [hubAwake, setHubAwake] = useState(() => readStorage('ah_theme', 'light') === 'dark');
  const [idlePulse, setIdlePulse] = useState(false);
  const [page, setPage] = useState(getInitialPage);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quote, setQuote] = useState(() => STOIC_QUOTES[1]);
  const [activeProject, setActiveProject] = useState(null);
  const [preselectedSubject, setPreselectedSubject] = useState('Discovery Call');
  const [prefilledMessage, setPrefilledMessage] = useState('');

  const t = UI_COPY[lang] || UI_COPY.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    writeStorage('ah_lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStorage('ah_theme', theme);
    if (theme === 'dark') setHubAwake(true);
  }, [theme]);

  useEffect(() => {
    if (stage !== 'hub' || theme !== 'light' || hubAwake) {
      setIdlePulse(false);
      return undefined;
    }
    const timer = setTimeout(() => setIdlePulse(true), 2500);
    return () => clearTimeout(timer);
  }, [stage, theme, hubAwake]);

  useEffect(() => {
    const onHash = () => setPage(getInitialPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!menuOpen && !activeProject && !langOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setActiveProject(null);
        setLangOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen, activeProject, langOpen]);

  const finishBoot = () => {
    try {
      window.sessionStorage.setItem('ah_boot_seen', '1');
    } catch {
      /* ignore */
    }
    setStage('hub');
  };

  const navigate = (targetPage, anchorId, subject) => {
    if (subject) setPreselectedSubject(subject);
    setPage(targetPage);
    setHubAwake(true);
    setMenuOpen(false);
    setLangOpen(false);
    window.history.replaceState(null, '', `#${targetPage.toLowerCase()}`);
    if (anchorId) {
      setTimeout(() => document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' }), 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRollQuote = useCallback(() => setQuote((prev) => rollStoicQuote(prev?.id)), []);
  const projectPreviewSlot = useMemo(
    () => (activeProject ? buildProjectPreviewSlot(activeProject) : null),
    [activeProject]
  );

  if (stage === 'boot') {
    return <BootGate onNext={() => setStage('preloader')} onSkip={finishBoot} />;
  }
  if (stage === 'preloader') {
    return (
      <Suspense fallback={null}>
        <Preloader3D quote={quote} onComplete={finishBoot} onSkip={finishBoot} />
      </Suspense>
    );
  }

  const showNav = theme === 'dark' || hubAwake || page !== 'HUB';
  const showDice = ['WHO', 'WHEN', 'HOW'].includes(page);

  return (
    <>
      <div className="bg-stage" aria-hidden="true">
        {theme === 'dark' && <MatrixRain enabled theme="dark" speed={1} color="#00FF41" />}
        <div className="grid-overlay" />
      </div>

      <div className="app-shell">
        <a className="skip" href="#main-content">Skip to content</a>

        <header className="header">
          <div className="container header-inner">
            <button
              type="button"
              className="brand-link"
              onClick={() => navigate('HUB')}
              aria-label="Abdul Hadi Home"
            >
              <span className="brand-dot" aria-hidden="true" />
              <span>{t.brandName}</span>
            </button>

            {showNav && (
              <nav className="pillar-nav" aria-label="Main Menu">
                {t.pillars.map((p) => (
                  <div className="pillar-item" key={p.id}>
                    <button
                      type="button"
                      className={`pillar-btn${page === p.id ? ' active' : ''}`}
                      onClick={() => navigate(p.id)}
                    >
                      {p.label}
                    </button>
                    <div className="pillar-sub" role="menu">
                      {p.subs.map(([aid, alabel]) => (
                        <button key={aid} type="button" onClick={() => navigate(p.id, aid)}>
                          {alabel}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </nav>
            )}

            <div className="header-controls">
              <div className="lang-wrap hide-sm">
                <button
                  type="button"
                  className="ctrl-btn"
                  onClick={() => setLangOpen((o) => !o)}
                  aria-expanded={langOpen}
                  aria-label="Language options"
                >
                  Language: {lang.toUpperCase()}
                </button>
                {langOpen && (
                  <div className="lang-menu" role="menu">
                    {LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        className={`lang-opt${lang === l.code ? ' active' : ''}`}
                        disabled={!l.ready}
                        onClick={() => {
                          if (l.ready) setLang(l.code);
                          setLangOpen(false);
                        }}
                      >
                        <span>{l.name}</span>
                        <span>{lang === l.code ? 'ACTIVE' : l.ready ? 'SELECT' : 'SOON'}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                className={`ctrl-btn${theme === 'dark' ? ' on' : ''}`}
                onClick={() => setTheme((cur) => (cur === 'light' ? 'dark' : 'light'))}
              >
                {theme === 'light' ? 'Light Mode' : 'Matrix Mode'}
              </button>

              {showNav && (
                <button
                  type="button"
                  className="burger"
                  aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((o) => !o)}
                >
                  {menuOpen ? '×' : '≡'}
                </button>
              )}
            </div>
          </div>
        </header>

        {menuOpen && (
          <div className="mobile-drawer" role="dialog" aria-label="Mobile Menu">
            {t.pillars.map((p) => (
              <div className="m-group" key={p.id}>
                <div className="m-head-row">
                  <button
                    type="button"
                    className={`m-link${page === p.id ? ' active' : ''}`}
                    onClick={() => navigate(p.id)}
                  >
                    {p.label}
                  </button>
                </div>
                <div className="m-sub">
                  {p.subs.map(([aid, alabel]) => (
                    <button key={aid} type="button" onClick={() => navigate(p.id, aid)}>
                      {alabel}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="m-group" style={{ paddingTop: 8 }}>
              <span className="label" style={{ display: 'block', marginBottom: 8 }}>LANGUAGE</span>
              <div className="filter-row">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    className={`filter-btn${lang === l.code ? ' on' : ''}`}
                    disabled={!l.ready}
                    onClick={() => {
                      if (l.ready) setLang(l.code);
                      setMenuOpen(false);
                    }}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <main id="main-content">
          <Suspense fallback={null}>
          {/* 1.0 DORMANT LIGHT HUB */}
          {page === 'HUB' && !showNav && (
            <div
              className="dormant-hub"
              onClick={() => setHubAwake(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setHubAwake(true);
              }}
              aria-label="Open Abdul Hadi Portfolio"
            >
              <div>
                <h1 className="dormant-name">{t.brandName}</h1>
                <p className={`dormant-pulse${idlePulse ? ' show' : ''}`}>
                  {t.dormantHint}
                </p>
              </div>
            </div>
          )}

          {/* 1.0 ACTIVE HUB */}
          {page === 'HUB' && showNav && (
            <div className="page-view">
              <section className="section">
                <div className="container">
                  <div className="surface-panel hub-hero">
                    <div style={{ display: 'grid', gap: 16 }}>
                      <span className="label">{t.hubEyebrow}</span>
                      <h1 className="hub-title-expressive">{IDENTITY.name}</h1>
                      <p className="muted" style={{ fontSize: 19, maxWidth: '50ch' }}>
                        {t.hubThesis}
                      </p>
                      <div className="btn-row">
                        <button type="button" className="btn btn-signal" onClick={() => navigate('WHEN')}>
                          {t.hubPrimaryCta}
                        </button>
                        <button type="button" className="btn btn-ghost" onClick={() => navigate('HOW')}>
                          {t.hubSecondaryCta}
                        </button>
                      </div>
                    </div>

                    <div className="g2" style={{ gap: 12 }}>
                      {IDENTITY.proofMetrics.map((m) => (
                        <div className="surface-panel card" style={{ padding: 18 }} key={m.label}>
                          <b className="mono" style={{ fontSize: 24, color: 'var(--dc-emerald)' }}>{m.value}</b>
                          <span className="muted" style={{ fontSize: 13.5 }}>{m.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hub-pillars">
                    {t.pillars.map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        className="surface-panel hub-tile"
                        onClick={() => navigate(p.id)}
                      >
                        <span className="label">SECTION</span>
                        <h3>{p.label}</h3>
                        <p className="muted" style={{ fontSize: 14 }}>{p.desc}</p>
                      </button>
                    ))}
                  </div>

                  <div style={{ marginTop: 32 }}>
                    <div className="sec-subhead" style={{ marginTop: 0 }}>
                      <span>FEATURED VISUAL</span>
                      <span className="label">IMAGE SLOT</span>
                    </div>
                    <ImageSlot slot={MEDIA_SLOTS.hubBanner} />
                  </div>

                  <div style={{ marginTop: 32 }}>
                    <div className="sec-subhead" style={{ marginTop: 0 }}>
                      <span>FREE RESOURCES &amp; AUDITS</span>
                      <span className="label">START HERE</span>
                    </div>
                    <div className="g3">
                      {FREE_RESOURCES.map((res) => (
                        <div className="surface-panel card" key={res.title}>
                          <span className="tag">{res.tag}</span>
                          <h3 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 18 }}>{res.title}</h3>
                          <p className="muted" style={{ fontSize: 14.5 }}>{res.summary}</p>
                          <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                            {isSafeUrl(res.url) ? (
                              <a className="ctrl-btn on" href={res.url} target="_blank" rel="noopener noreferrer">
                                {res.actionLabel}
                              </a>
                            ) : (
                              <button
                                type="button"
                                className="ctrl-btn on"
                                onClick={() => navigate('HOW', 'how-form', res.targetSubject)}
                              >
                                {res.actionLabel}
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <DelayedQuote pageKey="HUB" quote={quote} onRoll={handleRollQuote} />
                </div>
              </section>
            </div>
          )}

          {/* 2.0 WHO */}
          {page === 'WHO' && (
            <div className="page-view">
              <div className="container page-header">
                <span className="label">{t.who.eyebrow}</span>
                <h1>{t.who.title}</h1>
                <p>{IDENTITY.fullName} ({IDENTITY.alias}) — {IDENTITY.designation}.</p>
              </div>

              <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                  <div className="who-grid">
                    <div id="who-bio" className="surface-panel card" style={{ gap: 18 }}>
                      <span className="tag">{t.who.bioTag}</span>
                      <div className="bio-lines">
                        {WHO_DATA.bioLines.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>

                      <div id="who-creds" style={{ borderTop: '1px solid var(--dc-border)', paddingTop: 16 }}>
                        <span className="label">{t.who.credsLabel}</span>
                        <ul style={{ listStyle: 'none', display: 'grid', gap: 8, marginTop: 10, fontSize: 15, color: 'var(--dc-muted)' }}>
                          {WHO_DATA.credentials.map((c) => <li key={c}>• {c}</li>)}
                        </ul>
                      </div>
                    </div>

                    <div id="who-portraits" style={{ display: 'grid', gap: 16 }}>
                      {IDENTITY.portraits.map((p) => (
                        <div className="surface-panel card" style={{ padding: 16 }} key={p.src}>
                          <div className="portrait-frame">
                            <img src={p.src} alt={p.alt} decoding="async" />
                          </div>
                          <span className="mono muted" style={{ fontSize: 12 }}>{p.caption}</span>
                        </div>
                      ))}
                      <ImageSlot slot={MEDIA_SLOTS.whoEvent} compact />
                      <ImageSlot slot={MEDIA_SLOTS.whoTeam} compact />
                    </div>
                  </div>

                  <DelayedQuote pageKey="WHO" quote={quote} onRoll={handleRollQuote} />
                </div>
              </section>
            </div>
          )}

          {/* 3.0 WHERE (No Dice trigger) */}
          {page === 'WHERE' && (
            <div className="page-view">
              <div className="container page-header">
                <span className="label">{t.where.eyebrow}</span>
                <h1>{t.where.title}</h1>
                <p>{t.where.subtitle}</p>
              </div>

              <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                  <div className="g2">
                    <div id="where-links" className="surface-panel card" style={{ gap: 16 }}>
                      <span className="tag">{t.where.linksTag}</span>
                      <h2 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 22 }}>{t.where.linksTitle}</h2>
                      <div style={{ display: 'grid', gap: 10 }}>
                        {IDENTITY.socials
                          .filter((s) => isSafeUrl(s.url))
                          .map((s) => (
                            <a
                              key={s.label}
                              href={s.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="doc-row"
                            >
                              <span className="mono" style={{ color: 'var(--dc-emerald)', fontSize: 12 }}>{s.label}</span>
                              <span className="mono" style={{ fontSize: 14 }}>{s.handle}</span>
                            </a>
                          ))}
                      </div>
                    </div>

                    <div id="where-crt">
                      <CrtKarachiMap />
                    </div>
                  </div>

                  <div style={{ marginTop: 24 }}>
                    <ImageSlot slot={MEDIA_SLOTS.whereScene} />
                  </div>

                  <DelayedQuote pageKey="WHERE" quote={quote} onRoll={handleRollQuote} />
                </div>
              </section>
            </div>
          )}

          {/* 4.0 WHEN */}
          {page === 'WHEN' && (
            <div className="page-view">
              <div className="container page-header">
                <span className="label">{t.when.eyebrow}</span>
                <h1>{t.when.title}</h1>
                <p>{t.when.subtitle}</p>
              </div>

              <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                  <div id="when-current" className="sec-subhead">
                    <span>{t.when.currentHead} ({WHEN_DATA.currentProjects.length})</span>
                    <span className="label">{t.when.currentSub}</span>
                  </div>
                  <div className="split-grid">
                    {WHEN_DATA.currentProjects.map((p, idx) => (
                      <SplitProjectCard key={p.id} project={p} index={idx} kind="current" onOpen={setActiveProject} />
                    ))}
                  </div>

                  <div id="when-samples" className="sec-subhead" style={{ marginTop: 42 }}>
                    <span>CAMPAIGN &amp; SAMPLE VISUALS</span>
                    <span className="label">IMAGE SLOTS</span>
                  </div>
                  <div className="g2">
                    <ImageSlot slot={MEDIA_SLOTS.whenSample1} />
                    <ImageSlot slot={MEDIA_SLOTS.whenSample2} />
                  </div>

                  <div id="when-teardowns" className="sec-subhead" style={{ marginTop: 42 }}>
                    <span>BEFORE &amp; AFTER TEARDOWNS</span>
                    <span className="label">CASE PROOF</span>
                  </div>
                  <TeardownGrid />

                  <div id="when-videos" className="sec-subhead" style={{ marginTop: 42 }}>
                    <span>VIDEO &amp; REEL HIGHLIGHTS</span>
                    <span className="label">IMAGE SLOTS</span>
                  </div>
                  <div className="g2">
                    <ImageSlot slot={MEDIA_SLOTS.whenVideoReel} />
                    <ImageSlot slot={MEDIA_SLOTS.whenVideoAiFilm} />
                  </div>

                  <div id="when-past" className="sec-subhead" style={{ marginTop: 42 }}>
                    <span>{t.when.pastHead} ({WHEN_DATA.pastProjects.length})</span>
                  </div>
                  <div className="split-grid">
                    {WHEN_DATA.pastProjects.map((p, idx) => (
                      <SplitProjectCard key={p.id} project={p} index={idx} kind="past" onOpen={setActiveProject} />
                    ))}
                  </div>

                  <div id="when-target" className="sec-subhead" style={{ marginTop: 42 }}>
                    <span>{t.when.targetHead} ({WHEN_DATA.targetBrands.length})</span>
                  </div>
                  <div className="split-grid">
                    {WHEN_DATA.targetBrands.map((p, idx) => (
                      <SplitProjectCard key={p.id} project={p} index={idx} kind="target" onOpen={setActiveProject} />
                    ))}
                  </div>

                  <DelayedQuote pageKey="WHEN" quote={quote} onRoll={handleRollQuote} />
                </div>
              </section>
            </div>
          )}

          {/* 5.0 HOW */}
          {page === 'HOW' && (
            <div className="page-view">
              <div className="container page-header">
                <span className="label">{t.how.eyebrow}</span>
                <h1>{t.how.title}</h1>
                <p>{t.how.subtitle}</p>
              </div>

              <section className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                  <BrandCheckup
                    onSendGaps={(gapsMsg) => {
                      setPreselectedSubject('Free Marketing Audit');
                      setPrefilledMessage(gapsMsg);
                      requestAnimationFrame(() => {
                        document.getElementById('how-form')?.scrollIntoView({ behavior: 'smooth' });
                      });
                    }}
                  />
                  <div id="how-form">
                    <ProtocolContact
                      key={`${preselectedSubject}-${prefilledMessage}`}
                      preselectedOffer={preselectedSubject}
                      prefilledMessage={prefilledMessage}
                    />
                  </div>
                  <div style={{ marginTop: 24 }}>
                    <ImageSlot slot={MEDIA_SLOTS.howBanner} />
                  </div>
                  <DelayedQuote pageKey="HOW" quote={quote} onRoll={handleRollQuote} />
                </div>
              </section>
            </div>
          )}
          </Suspense>
        </main>

        <footer className="footer no-print">
          <div className="container footer-inner">
            <span>{IDENTITY.name} — {IDENTITY.designation}</span>
            <span>{IDENTITY.location}</span>
          </div>
        </footer>
      </div>

      {showDice && (
        <Suspense fallback={null}>
          <DiceDossierDrawer onRollQuote={handleRollQuote} />
        </Suspense>
      )}

      {activeProject && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.name} Details`}
          onClick={(e) => e.target === e.currentTarget && setActiveProject(null)}
        >
          <aside className="dossier-drawer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <span className="tag">{activeProject.period}</span>
              <button type="button" className="ctrl-btn" onClick={() => setActiveProject(null)}>
                Close
              </button>
            </div>

            <BrandMark project={activeProject} size="modal" />

            <ImageSlot slot={projectPreviewSlot} compact />

            <div>
              <h3 style={{ fontFamily: 'var(--dc-font-mono)', fontSize: 24 }}>{activeProject.name}</h3>
              <p className="mono muted" style={{ fontSize: 13, marginTop: 4 }}>{activeProject.role}</p>
              {activeProject.tagline && (
                <p style={{ fontSize: 14, color: 'var(--dc-emerald)', marginTop: 6 }}>{activeProject.tagline}</p>
              )}
            </div>

            <p>{activeProject.summary}</p>

            {(activeProject.palette || activeProject.brandRules) && (
              <div className="dossier-block">
                <h4>BRAND KIT</h4>
                {activeProject.palette && (
                  <div className="brand-swatch-row">
                    {activeProject.palette.map((c) => (
                      <span className="brand-swatch" key={c.hex}>
                        <span className="brand-swatch-dot" style={{ background: c.hex }} />
                        <span>{c.name}</span>
                        <span className="muted">{c.hex}</span>
                      </span>
                    ))}
                  </div>
                )}
                {activeProject.brandRules && (
                  <p style={{ fontSize: 13.5, color: 'var(--dc-muted)' }}>{activeProject.brandRules}</p>
                )}
              </div>
            )}

            <div className="dossier-block">
              <h4>KEY POINTS</h4>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 8, fontSize: 15, color: 'var(--dc-muted)' }}>
                {(activeProject.details || []).map((d) => <li key={d}>• {d}</li>)}
              </ul>
            </div>

            {isSafeUrl(activeProject.url) && (
              <div className="dossier-block">
                <a className="btn btn-signal" href={activeProject.url} target="_blank" rel="noopener noreferrer">
                  Open Project
                </a>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
