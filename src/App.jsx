import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import MatrixRain from './components/MatrixRain.jsx';
import DualLanding from './components/DualLanding.jsx';
import GameMenuShell from './components/GameMenuShell.jsx';
import { BrandMark } from './components/SplitProjectCard.jsx';
import ImageSlot from './components/ImageSlot.jsx';
import { buildProjectPreviewSlot } from './data/media-slots.js';
import { isSafeUrl, readStorage, writeStorage } from './utils/security.js';
import { playUiTone } from './utils/sound.js';
import { UI_COPY } from './data/i18n.js';
import { IDENTITY, STOIC_QUOTES, rollStoicQuote } from './data/portfolio-registry.js';

const CodSplashLoader = lazy(() => import('./components/CodSplashLoader.jsx'));
const CampaignPage = lazy(() => import('./pages/CampaignPage.jsx'));
const OperatorPage = lazy(() => import('./pages/OperatorPage.jsx'));
const MissionsPage = lazy(() => import('./pages/MissionsPage.jsx'));
const IntelPage = lazy(() => import('./pages/IntelPage.jsx'));
const CommsPage = lazy(() => import('./pages/CommsPage.jsx'));
const SettingsPage = lazy(() => import('./pages/SettingsPage.jsx'));

const HASH_TO_ROUTE = {
  '#CAMPAIGN': { stage: 'page', page: 'CAMPAIGN' },
  '#WHEN': { stage: 'page', page: 'CAMPAIGN' },
  '#OPERATOR': { stage: 'page', page: 'OPERATOR' },
  '#WHO': { stage: 'page', page: 'OPERATOR' },
  '#MISSIONS': { stage: 'page', page: 'MISSIONS' },
  '#INTEL': { stage: 'page', page: 'INTEL' },
  '#COMMS': { stage: 'page', page: 'COMMS' },
  '#WHERE': { stage: 'page', page: 'COMMS' },
  '#HOW': { stage: 'page', page: 'COMMS' },
  '#SETTINGS': { stage: 'page', page: 'SETTINGS' },
  '#MENU': { stage: 'menu', page: 'CAMPAIGN' },
  '#HUB': { stage: 'menu', page: 'CAMPAIGN' },
};

function resolveInitialRoute() {
  const hash = window.location.hash.toUpperCase();
  if (HASH_TO_ROUTE[hash]) return HASH_TO_ROUTE[hash];
  try {
    if (window.sessionStorage.getItem('ah_intro_seen') === '1') {
      return { stage: 'menu', page: 'CAMPAIGN' };
    }
  } catch {
    /* sessionStorage unavailable */
  }
  return { stage: 'doors', page: 'CAMPAIGN' };
}

export default function App() {
  const initial = useMemo(resolveInitialRoute, []);
  const [stage, setStage] = useState(initial.stage);
  const [page, setPage] = useState(initial.page);
  const [theme, setTheme] = useState(() => readStorage('ah_theme', 'light'));
  const [lang, setLang] = useState(() => readStorage('ah_lang', 'en'));
  const [soundOn, setSoundOn] = useState(() => Boolean(readStorage('ah_sound', false)));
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
  }, [theme]);

  useEffect(() => {
    writeStorage('ah_sound', soundOn);
  }, [soundOn]);

  useEffect(() => {
    const onHash = () => {
      const next = HASH_TO_ROUTE[window.location.hash.toUpperCase()];
      if (next) {
        setStage(next.stage);
        setPage(next.page);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activeProject]);

  const soundTrigger = useCallback((type) => playUiTone(type, soundOn), [soundOn]);
  const handleRollQuote = useCallback(() => {
    setQuote((prev) => rollStoicQuote(prev?.id));
    soundTrigger('click');
  }, [soundTrigger]);

  const projectPreviewSlot = useMemo(
    () => (activeProject ? buildProjectPreviewSlot(activeProject) : null),
    [activeProject]
  );

  const finishLoaderToMenu = useCallback(() => {
    try {
      window.sessionStorage.setItem('ah_intro_seen', '1');
    } catch {
      /* ignore */
    }
    setStage('menu');
    window.history.replaceState(null, '', '#menu');
  }, []);

  const handlePickDoor = (doorTheme) => {
    setTheme(doorTheme);
    playUiTone('boot', soundOn);
    setStage('loading');
  };

  const openPage = useCallback((targetPage, subject, msg) => {
    if (subject) setPreselectedSubject(subject);
    if (typeof msg === 'string') setPrefilledMessage(msg);
    setPage(targetPage);
    setStage('page');
    window.history.replaceState(null, '', `#${targetPage.toLowerCase()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const backToMenu = useCallback(() => {
    soundTrigger('click');
    setStage('menu');
    window.history.replaceState(null, '', '#menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [soundTrigger]);

  if (stage === 'doors') {
    return (
      <DualLanding
        t={t}
        lang={lang}
        onSelectLang={setLang}
        onPickDoor={handlePickDoor}
        onSkipToMenu={finishLoaderToMenu}
      />
    );
  }

  if (stage === 'loading') {
    return (
      <Suspense fallback={null}>
        <CodSplashLoader
          t={t}
          quote={quote}
          onComplete={finishLoaderToMenu}
          onSkip={finishLoaderToMenu}
        />
      </Suspense>
    );
  }

  const currentSectionMeta = t.menu.sections.find((s) => s.id === page) || t.menu.sections[0];

  return (
    <>
      <div className="bg-stage" aria-hidden="true">
        {theme === 'dark' && <MatrixRain enabled theme="dark" speed={1} color="#00FF41" />}
        <div className="grid-overlay" />
      </div>

      <div className="app-shell">
        <a className="skip" href="#main-content">Skip to content</a>

        <main id="main-content">
          {stage === 'menu' && (
            <GameMenuShell
              t={t}
              lang={lang}
              theme={theme}
              soundOn={soundOn}
              quote={quote}
              onSelectPage={(id) => openPage(id)}
              onToggleLang={() => setLang((c) => (c === 'en' ? 'ur' : 'en'))}
              onToggleTheme={() => setTheme((c) => (c === 'light' ? 'dark' : 'light'))}
              onToggleSound={() => setSoundOn((s) => !s)}
              onSwitchDoors={() => setStage('doors')}
              onRollQuote={handleRollQuote}
              onPlaySound={soundTrigger}
            />
          )}

          {stage === 'page' && (
            <>
              <div className="page-dock-bar">
                <div className="container page-dock-inner">
                  <button type="button" className="btn btn-ghost" onClick={backToMenu}>
                    {t.common.backToMenu}
                  </button>
                  <span className="mono label" dir="ltr">{currentSectionMeta.code}</span>
                  <div className="gm-controls">
                    <button type="button" className="ctrl-btn" onClick={() => setLang((c) => (c === 'en' ? 'ur' : 'en'))}>
                      {lang === 'en' ? 'اردو (UR)' : 'English (EN)'}
                    </button>
                    <button
                      type="button"
                      className={`ctrl-btn${theme === 'dark' ? ' on' : ''}`}
                      onClick={() => setTheme((c) => (c === 'light' ? 'dark' : 'light'))}
                    >
                      {theme === 'light' ? t.menu.themeLight : t.menu.themeDark}
                    </button>
                  </div>
                </div>
              </div>

              <Suspense fallback={null}>
                {page === 'CAMPAIGN' && (
                  <CampaignPage
                    t={t}
                    quote={quote}
                    onRollQuote={handleRollQuote}
                    onOpenProject={setActiveProject}
                    onSound={soundTrigger}
                  />
                )}
                {page === 'OPERATOR' && (
                  <OperatorPage t={t} quote={quote} onRollQuote={handleRollQuote} />
                )}
                {page === 'MISSIONS' && (
                  <MissionsPage
                    t={t}
                    quote={quote}
                    onRollQuote={handleRollQuote}
                    onSendGapsToComms={(msg) => openPage('COMMS', t.comms.subjects[2], msg)}
                    onOpenResourceComms={(sub) => openPage('COMMS', sub)}
                  />
                )}
                {page === 'INTEL' && (
                  <IntelPage t={t} quote={quote} onRollQuote={handleRollQuote} />
                )}
                {page === 'COMMS' && (
                  <CommsPage
                    t={t}
                    quote={quote}
                    onRollQuote={handleRollQuote}
                    preselectedSubject={preselectedSubject}
                    prefilledMessage={prefilledMessage}
                  />
                )}
                {page === 'SETTINGS' && (
                  <SettingsPage
                    t={t}
                    lang={lang}
                    theme={theme}
                    soundOn={soundOn}
                    onSelectLang={setLang}
                    onSelectTheme={setTheme}
                    onToggleSound={() => setSoundOn((s) => !s)}
                    onReplayDoors={() => setStage('doors')}
                    onReplayLoader={() => setStage('loading')}
                  />
                )}
              </Suspense>
            </>
          )}
        </main>

        <footer className="footer no-print">
          <div className="container footer-inner">
            <span>{t.fullName} — {t.designation}</span>
            <span>{IDENTITY.location}</span>
          </div>
        </footer>
      </div>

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
              <span className="tag" dir="ltr">{activeProject.period}</span>
              <button type="button" className="ctrl-btn" onClick={() => setActiveProject(null)}>
                {t.common.close}
              </button>
            </div>

            <BrandMark project={activeProject} size="modal" />

            <ImageSlot slot={projectPreviewSlot} compact labels={t.common} />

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
                <h4>{t.common.brandKit}</h4>
                {activeProject.palette && (
                  <div className="brand-swatch-row">
                    {activeProject.palette.map((c) => (
                      <span className="brand-swatch" key={c.hex}>
                        <span className="brand-swatch-dot" style={{ background: c.hex }} />
                        <span>{c.name}</span>
                        <span className="muted" dir="ltr">{c.hex}</span>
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
              <h4>{t.common.keyPoints}</h4>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 8, fontSize: 15, color: 'var(--dc-muted)' }}>
                {(activeProject.details || []).map((d) => <li key={d}>• {d}</li>)}
              </ul>
            </div>

            {isSafeUrl(activeProject.url) && (
              <div className="dossier-block">
                <a className="btn btn-signal" href={activeProject.url} target="_blank" rel="noopener noreferrer">
                  {t.common.openProject}
                </a>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
