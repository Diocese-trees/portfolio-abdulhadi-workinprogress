import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import MatrixRain from './components/MatrixRain.jsx';
import DualLanding from './components/DualLanding.jsx';
import GameMenuShell from './components/GameMenuShell.jsx';
import DecipherLogo from './components/DecipherLogo.jsx';
import CommandJump from './components/CommandJump.jsx';
import { BrandMark } from './components/SplitProjectCard.jsx';
import ImageSlot from './components/ImageSlot.jsx';
import { buildProjectPreviewSlot } from './data/media-slots.js';
import { isSafeUrl, readStorage, writeStorage } from './utils/security.js';
import { safeRun } from './utils/safeInit.js';
import { playUiTone } from './utils/sound.js';
import {
  ALL_CATALOG_ITEMS,
  findCatalogItem,
  parseAppHash,
  runViewTransition,
} from './utils/navigation.js';
import { UI_COPY } from './data/i18n.js';
import { IDENTITY, STOIC_QUOTES, rollStoicQuote } from './data/portfolio-registry.js';

const CodSplashLoader = lazy(() => import('./components/CodSplashLoader.jsx'));
const CampaignPage = lazy(() => import('./pages/CampaignPage.jsx'));
const OperatorPage = lazy(() => import('./pages/OperatorPage.jsx'));
const MissionsPage = lazy(() => import('./pages/MissionsPage.jsx'));
const IntelPage = lazy(() => import('./pages/IntelPage.jsx'));
const CommsPage = lazy(() => import('./pages/CommsPage.jsx'));
const SettingsPage = lazy(() => import('./pages/SettingsPage.jsx'));

function resolveInitialRoute() {
  const parsed = parseAppHash(window.location.hash);
  if (parsed.matched) {
    return {
      stage: parsed.stage,
      page: parsed.page,
      item: findCatalogItem(parsed.itemId),
    };
  }
  return { stage: 'menu', page: 'CAMPAIGN', item: null };
}

function RouteSkeleton({ label }) {
  return (
    <div className="container route-skeleton" role="status" aria-live="polite">
      <div className="route-skeleton-box">
        <DecipherLogo size="hero" />
        <span className="mono label">{label}</span>
      </div>
    </div>
  );
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress-bar no-print" style={{ scaleX }} aria-hidden="true" />;
}

export default function App() {
  const initial = useMemo(resolveInitialRoute, []);
  const [stage, setStage] = useState(initial.stage);
  const [page, setPage] = useState(initial.page);
  const [theme, setTheme] = useState(() => {
    const stored = readStorage('ah_theme', 'crimson');
    return stored === 'crimson' || stored === 'dark' || stored === 'light' ? stored : 'crimson';
  });
  const [soundOn, setSoundOn] = useState(() => Boolean(readStorage('ah_sound', false)));
  const [quote, setQuote] = useState(() => STOIC_QUOTES[1]);
  const [activeProject, setActiveProject] = useState(initial.item);
  const [preselectedSubject, setPreselectedSubject] = useState('');
  const [prefilledMessage, setPrefilledMessage] = useState('');
  const [jumpOpen, setJumpOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const lastTriggerRef = useRef(null);
  const drawerTouchRef = useRef(null);
  const copyLinkTimerRef = useRef(0);

  const t = UI_COPY.en;

  useEffect(() => {
    safeRun('sync-theme', () => {
      document.documentElement.setAttribute('data-theme', theme);
      writeStorage('ah_theme', theme);
    });
  }, [theme]);

  const cycleTheme = useCallback(() => {
    setTheme((cur) => (cur === 'crimson' ? 'dark' : cur === 'dark' ? 'light' : 'crimson'));
  }, []);

  const themeButtonLabel =
    theme === 'crimson'
      ? (t.menu.themeCrimson || 'White on Red')
      : theme === 'dark'
        ? (t.menu.themeDark || 'Matrix Dark')
        : (t.menu.themeLight || 'Clean Light');

  useEffect(() => {
    writeStorage('ah_sound', soundOn);
  }, [soundOn]);

  useEffect(() => () => clearTimeout(copyLinkTimerRef.current), []);

  // Browser Back / Forward + deep link synchronization
  useEffect(() => {
    const syncFromUrl = () => {
      const parsed = parseAppHash(window.location.hash);
      if (parsed.matched) {
        setStage(parsed.stage);
        setPage(parsed.page);
        setActiveProject(findCatalogItem(parsed.itemId));
      } else {
        setActiveProject(null);
      }
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  // Global Quick Jump shortcut (Ctrl+K / Cmd+K) when stage is menu or page
  useEffect(() => {
    if (stage !== 'menu' && stage !== 'page') return undefined;
    const onGlobalKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setJumpOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [stage]);

  // Body scroll lock while drawer modal is open
  useEffect(() => {
    if (!activeProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeProject]);

  const soundTrigger = useCallback((type) => playUiTone(type, soundOn), [soundOn]);

  const activeIndex = useMemo(
    () => (activeProject ? ALL_CATALOG_ITEMS.findIndex((i) => i.id === activeProject.id) : -1),
    [activeProject]
  );

  const syncDrawerHash = useCallback(
    (item, targetPage = page) => {
      const baseHash = `#${targetPage.toLowerCase()}`;
      const nextHash = item ? `${baseHash}?item=${encodeURIComponent(item.id)}` : baseHash;
      window.history.replaceState(null, '', nextHash);
    },
    [page]
  );

  const closeModal = useCallback(() => {
    setActiveProject(null);
    setLinkCopied(false);
    syncDrawerHash(null);
    const prev = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (prev && typeof prev.focus === 'function') {
      requestAnimationFrame(() => prev.focus());
    }
  }, [syncDrawerHash]);

  const handleOpenProject = useCallback(
    (item) => {
      lastTriggerRef.current = document.activeElement;
      setLinkCopied(false);
      setActiveProject(item);
      syncDrawerHash(item);
    },
    [syncDrawerHash]
  );

  const stepDrawer = useCallback(
    (delta) => {
      if (activeIndex < 0 || !ALL_CATALOG_ITEMS.length) return;
      const nextIdx = (activeIndex + delta + ALL_CATALOG_ITEMS.length) % ALL_CATALOG_ITEMS.length;
      const nextItem = ALL_CATALOG_ITEMS[nextIdx];
      setLinkCopied(false);
      setActiveProject(nextItem);
      syncDrawerHash(nextItem);
      soundTrigger('click');
    },
    [activeIndex, soundTrigger, syncDrawerHash]
  );

  const copyShareLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      clearTimeout(copyLinkTimerRef.current);
      copyLinkTimerRef.current = window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }, []);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowRight') {
        stepDrawer(1);
      } else if (e.key === 'ArrowLeft') {
        stepDrawer(-1);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activeProject, closeModal, stepDrawer]);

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
    runViewTransition(() => {
      setStage('menu');
    });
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
    setActiveProject(null);
    runViewTransition(() => {
      setPage(targetPage);
      setStage('page');
    });
    const nextHash = `#${targetPage.toLowerCase()}`;
    if (window.location.hash.toLowerCase() !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openItemFromJump = useCallback(
    (item) => {
      runViewTransition(() => {
        setPage('CAMPAIGN');
        setStage('page');
      });
      setActiveProject(item);
      setLinkCopied(false);
      window.history.pushState(null, '', `#campaign?item=${encodeURIComponent(item.id)}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      soundTrigger('click');
    },
    [soundTrigger]
  );

  const backToMenu = useCallback(() => {
    soundTrigger('click');
    setActiveProject(null);
    runViewTransition(() => {
      setStage('menu');
    });
    if (window.location.hash.toLowerCase() !== '#menu') {
      window.history.pushState(null, '', '#menu');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [soundTrigger]);

  if (stage === 'doors') {
    return (
      <MotionConfig reducedMotion="user">
        <DualLanding
          t={t}
          onPickDoor={handlePickDoor}
          onSkipToMenu={finishLoaderToMenu}
        />
      </MotionConfig>
    );
  }

  if (stage === 'loading') {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<RouteSkeleton label={t.common.loadingView} />}>
          <CodSplashLoader
            t={t}
            quote={quote}
            soundOn={soundOn}
            onComplete={finishLoaderToMenu}
            onSkip={finishLoaderToMenu}
            onPlaySound={soundTrigger}
          />
        </Suspense>
      </MotionConfig>
    );
  }

  const currentSectionMeta = t.menu.sections.find((s) => s.id === page) || t.menu.sections[0];

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      <div className="bg-stage no-print" aria-hidden="true">
        {(theme === 'crimson' || theme === 'dark') && (
          <MatrixRain
            enabled
            theme="dark"
            speed={1}
            color={theme === 'crimson' ? '#FFFFFF' : '#00FF41'}
          />
        )}
        <div className="grid-overlay" />
      </div>

      <div className="app-shell">
        <a className="skip" href="#main-content">Skip to content</a>

        <main id="main-content">
          {stage === 'menu' && (
            <GameMenuShell
              t={t}
              theme={theme}
              themeLabel={themeButtonLabel}
              soundOn={soundOn}
              quote={quote}
              onSelectPage={(id) => openPage(id)}
              onCycleTheme={cycleTheme}
              onToggleSound={() => setSoundOn((s) => !s)}
              onOpenJump={() => setJumpOpen(true)}
              onRollQuote={handleRollQuote}
              onPlaySound={soundTrigger}
            />
          )}

          {stage === 'page' && (
            <>
              <div className="page-dock-bar no-print">
                <div className="container page-dock-inner">
                  <button type="button" className="btn btn-ghost" onClick={backToMenu}>
                    {t.common.backToMenu}
                  </button>
                  <span className="mono label" dir="ltr">{currentSectionMeta.code}</span>
                  <div className="gm-controls">
                    <button type="button" className="ctrl-btn" onClick={() => setJumpOpen(true)}>
                      {t.jump.btnLabel}
                    </button>
                    <button type="button" className="ctrl-btn on" onClick={cycleTheme}>
                      {themeButtonLabel}
                    </button>
                  </div>
                </div>
              </div>

              <Suspense fallback={<RouteSkeleton label={t.common.loadingView} />}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={page}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    {page === 'CAMPAIGN' && (
                      <CampaignPage
                        t={t}
                        theme={theme}
                        quote={quote}
                        onRollQuote={handleRollQuote}
                        onOpenProject={handleOpenProject}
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
                        preselectedSubject={preselectedSubject || t.comms.subjects[0]}
                        prefilledMessage={prefilledMessage}
                      />
                    )}
                    {page === 'SETTINGS' && (
                      <SettingsPage
                        t={t}
                        theme={theme}
                        soundOn={soundOn}
                        onSelectTheme={setTheme}
                        onToggleSound={() => setSoundOn((s) => !s)}
                        onReplayLoader={() => setStage('loading')}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </Suspense>
            </>
          )}
        </main>

        <footer className="footer no-print">
          <div className="container footer-inner">
            <span>{t.fullName} · {t.designation}</span>
            <span>{IDENTITY.location}</span>
          </div>
        </footer>
      </div>

      <CommandJump
        isOpen={jumpOpen}
        t={t}
        onClose={() => setJumpOpen(false)}
        onSelectSection={(id) => openPage(id)}
        onSelectItem={openItemFromJump}
      />

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="drawer-backdrop no-print"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.name} Details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && closeModal()}
          >
            <motion.aside
              className="dossier-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onTouchStart={(e) => {
              const pt = e.touches[0];
              if (pt) drawerTouchRef.current = { x: pt.clientX, y: pt.clientY };
            }}
            onTouchEnd={(e) => {
              const start = drawerTouchRef.current;
              const pt = e.changedTouches[0];
              drawerTouchRef.current = null;
              if (!start || !pt) return;
              const dx = pt.clientX - start.x;
              const dy = pt.clientY - start.y;
              if (Math.abs(dx) > 85 && Math.abs(dy) < 48) {
                closeModal();
              }
            }}
          >
            <div className="drawer-topbar">
              <span className="tag" dir="ltr">{activeProject.period}</span>
              <div className="drawer-nav-btns">
                <button type="button" className="ctrl-btn" onClick={() => stepDrawer(-1)}>
                  {t.common.prevItem}
                </button>
                <button type="button" className="ctrl-btn" onClick={() => stepDrawer(1)}>
                  {t.common.nextItem}
                </button>
                <button type="button" className={`ctrl-btn${linkCopied ? ' on' : ''}`} onClick={copyShareLink}>
                  {linkCopied ? t.common.copiedLink : t.common.copyLink}
                </button>
                <button type="button" autoFocus className="ctrl-btn" onClick={closeModal}>
                  {t.common.close}
                </button>
              </div>
            </div>

            <BrandMark project={activeProject} size="modal" theme={theme} />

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
                  {t.common.openLink || t.common.openProject}
                </a>
              </div>
            )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
