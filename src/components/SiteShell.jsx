'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Flame, LayoutGrid, Moon, RotateCcw, Search, Settings, Sparkles, Sun, Volume2, VolumeX } from 'lucide-react';
import MatrixRain from './MatrixRain.jsx';
import CommandJump from './CommandJump.jsx';
import CodSplashLoader from './CodSplashLoader.jsx';
import CustomCursor from './CustomCursor.jsx';
import { IDENTITY } from '../data/portfolio-registry.js';
import { readStorage, writeStorage } from '../utils/security.js';
import { safeRun } from '../utils/safeInit.js';
import { playUiTone } from '../utils/sound.js';

const NAV_LINKS = [
  { href: '/', code: '01', label: 'Home' },
  { href: '/work', code: '02', label: 'Work' },
  { href: '/proof', code: '03', label: 'Proof' },
  { href: '/writing', code: '04', label: 'Writing' },
  { href: '/about', code: '05', label: 'About' },
  { href: '/framework', code: '06', label: 'Framework' },
  { href: '/pdf', code: '07', label: 'PDF' },
  { href: '/contact', code: '08', label: 'Contact' },
];

const VALID_THEMES = new Set(['dark', 'crimson', 'light']);

export default function SiteShell({ children }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [theme, setTheme] = useState('dark');
  const [rainOn, setRainOn] = useState(true);
  const [rainSpeed, setRainSpeed] = useState(1);
  const [cursorOn, setCursorOn] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const [jumpOpen, setJumpOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(false);
  const [forceReplay, setForceReplay] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    safeRun('init-prefs', () => {
      const savedTheme = readStorage('ah_theme', 'dark');
      const nextTheme = VALID_THEMES.has(savedTheme) ? savedTheme : 'dark';
      setTheme(nextTheme);
      document.documentElement.setAttribute('data-theme', nextTheme);

      setRainOn(readStorage('ah_rain', true) !== false);
      const savedSpeed = Number(readStorage('ah_rain_speed', 1));
      setRainSpeed(Number.isFinite(savedSpeed) && savedSpeed > 0 ? savedSpeed : 1);
      setCursorOn(readStorage('ah_cursor', true) !== false);
      setSoundOn(Boolean(readStorage('ah_sound', false)));

      if (typeof window !== 'undefined' && pathname === '/') {
        const seen = window.sessionStorage.getItem('ah_splash_seen');
        if (!seen) {
          setShowSplash(true);
        }
      }
    });
  }, [pathname]);

  useEffect(() => {
    const onPrefs = (e) => {
      const d = e.detail || {};
      if (d.theme && VALID_THEMES.has(d.theme)) setTheme(d.theme);
      if (typeof d.rainOn === 'boolean') setRainOn(d.rainOn);
      if (typeof d.rainSpeed === 'number') setRainSpeed(d.rainSpeed);
      if (typeof d.cursorOn === 'boolean') setCursorOn(d.cursorOn);
      if (typeof d.soundOn === 'boolean') setSoundOn(d.soundOn);
      if (d.replaySplash) {
        setForceReplay(true);
        setShowSplash(true);
      }
    };
    window.addEventListener('decipher-prefs-change', onPrefs);
    return () => window.removeEventListener('decipher-prefs-change', onPrefs);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setJumpOpen((cur) => !cur);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!soundOn) return undefined;
    const onDocClick = (e) => {
      if (e.target?.closest?.('a, button, [role="tab"]')) {
        playUiTone('click', true);
      }
    };
    document.addEventListener('click', onDocClick, true);
    return () => document.removeEventListener('click', onDocClick, true);
  }, [soundOn]);

  const dismissSplash = useCallback(() => {
    setShowSplash(false);
    setForceReplay(false);
    safeRun('save-splash', () => {
      window.sessionStorage.setItem('ah_splash_seen', '1');
    });
  }, []);

  const replaySplash = useCallback(() => {
    setForceReplay(true);
    setShowSplash(true);
  }, []);

  const cycleTheme = useCallback(() => {
    setTheme((cur) => {
      const next = cur === 'dark' ? 'crimson' : cur === 'crimson' ? 'light' : 'dark';
      safeRun('save-theme', () => {
        document.documentElement.setAttribute('data-theme', next);
        writeStorage('ah_theme', next);
      });
      playUiTone('click', soundOn);
      return next;
    });
  }, [soundOn]);

  const toggleRain = useCallback(() => {
    setRainOn((cur) => {
      const next = !cur;
      safeRun('save-rain', () => writeStorage('ah_rain', next));
      playUiTone('click', soundOn);
      return next;
    });
  }, [soundOn]);

  const toggleSound = useCallback(() => {
    setSoundOn((cur) => {
      const next = !cur;
      safeRun('save-sound', () => writeStorage('ah_sound', next));
      playUiTone('click', next);
      return next;
    });
  }, []);

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'crimson' ? Flame : Sun;
  const themeLabel =
    theme === 'dark' ? 'Matrix Dark' : theme === 'crimson' ? 'White on Red' : 'Clean Light';

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor enabled={cursorOn} />
      <motion.div className="scroll-progress-bar no-print" style={{ scaleX }} aria-hidden="true" />
      <div className="bg-stage no-print" aria-hidden="true">
        {rainOn && (theme === 'dark' || theme === 'crimson') && (
          <MatrixRain
            enabled
            theme="dark"
            speed={rainSpeed}
            color={theme === 'crimson' ? '#FFFFFF' : '#00FF41'}
          />
        )}
        <div className="grid-overlay" />
      </div>

      <div className="app-shell">
        <a className="skip" href="#main-content">Skip to content</a>

        <header className="site-topbar no-print">
          <div className="container gm-topbar">
            <Link href="/" className="gm-brand-group">
              <span className="brand-dot" aria-hidden="true" />
              <strong className="mono gm-brand-name">ABDUL HADI</strong>
              <span className="muted mono gm-role-pill">DECIPHER</span>
            </Link>

            <div className="gm-controls">
              <button
                type="button"
                className="taskbar-icon-link"
                onClick={replaySplash}
                aria-label="Replay intro loader"
                title="Replay intro loader"
              >
                <RotateCcw size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="taskbar-icon-link"
                onClick={() => setJumpOpen(true)}
                aria-label="Open quick jump search (Ctrl+K)"
                title="Quick jump (Ctrl+K)"
              >
                <Search size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={`taskbar-icon-link${rainOn ? ' is-on' : ''}`}
                onClick={toggleRain}
                aria-label="Toggle Matrix rain background"
                title="Matrix rain background"
              >
                <Sparkles size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="taskbar-icon-link is-on"
                onClick={cycleTheme}
                aria-label={`Switch visual theme (${themeLabel})`}
                title={`Theme: ${themeLabel}`}
              >
                <ThemeIcon size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <Link
                href="/settings"
                className={`taskbar-icon-link${pathname === '/settings' ? ' is-on' : ''}`}
                aria-label="Settings"
                title="Settings"
              >
                <Settings size={15} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className={`taskbar-icon-link${soundOn ? ' is-on' : ''}`}
                onClick={toggleSound}
                aria-label="Toggle UI Sound"
                title="UI Sound"
              >
                {soundOn ? <Volume2 size={15} strokeWidth={1.5} aria-hidden="true" /> : <VolumeX size={15} strokeWidth={1.5} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </header>

        <main id="main-content">{children}</main>

        <footer className="footer no-print">
          <div className="container footer-inner">
            <span className="muted" style={{ fontSize: 13 }}>
              {IDENTITY.fullName} · {IDENTITY.location}
            </span>
            <Link href="/connect" className="footer-connect-link">
              Connect
            </Link>
          </div>
        </footer>

        <nav className="win-taskbar no-print" aria-label="Bottom Taskbar Navigation">
          <div className="container win-taskbar-inner">
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                className={`win-start-link${menuOpen ? ' is-on' : ''}`}
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
              >
                <LayoutGrid size={15} strokeWidth={1.5} aria-hidden="true" />
                <span>Menu</span>
              </button>

              {menuOpen && (
                <div className="win-start-menu surface-panel">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="win-start-item"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="mono muted" style={{ fontSize: 11 }}>{item.code}</span>
                      <span>{item.label}</span>
                    </Link>
                  ))}
                  <Link href="/connect" className="win-start-item" onClick={() => setMenuOpen(false)}>
                    <span className="mono muted" style={{ fontSize: 11 }}>09</span>
                    <span>Connect</span>
                  </Link>
                </div>
              )}
            </div>

            <div className="win-taskbar-links">
              {NAV_LINKS.map((item) => {
                const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`win-taskbar-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="mono" style={{ opacity: 0.55, marginRight: 5, fontSize: 11 }}>
                      {item.code}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      </div>

      <CommandJump
        isOpen={jumpOpen}
        onClose={() => setJumpOpen(false)}
        onNavigate={(href) => router.push(href)}
      />

      {showSplash && (
        <CodSplashLoader forceReplay={forceReplay} onComplete={dismissSplash} />
      )}
    </MotionConfig>
  );
}
