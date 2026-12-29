'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import MatrixRain from './MatrixRain.jsx';
import { IDENTITY } from '../data/portfolio-registry.js';
import { readStorage, writeStorage } from '../utils/security.js';
import { safeRun } from '../utils/safeInit.js';
import { playUiTone } from '../utils/sound.js';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work & Websites' },
  { href: '/about', label: 'About & Pillars' },
  { href: '/tool', label: 'Audit Tool' },
  { href: '/pdf', label: 'Hosted PDF' },
  { href: '/contact', label: 'Contact' },
];

const VALID_THEMES = new Set(['crimson', 'dark', 'light']);

export default function SiteShell({ children }) {
  const pathname = usePathname() || '/';
  const [theme, setTheme] = useState('crimson');
  const [soundOn, setSoundOn] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    safeRun('init-prefs', () => {
      const savedTheme = readStorage('ah_theme', 'crimson');
      const nextTheme = VALID_THEMES.has(savedTheme) ? savedTheme : 'crimson';
      setTheme(nextTheme);
      document.documentElement.setAttribute('data-theme', nextTheme);

      const savedSound = Boolean(readStorage('ah_sound', false));
      setSoundOn(savedSound);
    });
  }, []);

  const cycleTheme = useCallback(() => {
    setTheme((cur) => {
      const next = cur === 'crimson' ? 'dark' : cur === 'dark' ? 'light' : 'crimson';
      safeRun('save-theme', () => {
        document.documentElement.setAttribute('data-theme', next);
        writeStorage('ah_theme', next);
      });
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

  const themeLabel =
    theme === 'crimson' ? 'White on Red' : theme === 'dark' ? 'Matrix Dark' : 'Clean Light';

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress-bar no-print" style={{ scaleX }} aria-hidden="true" />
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

        <header className="site-topbar no-print">
          <div className="container gm-topbar">
            <Link href="/" className="gm-brand-group">
              <span className="brand-dot" aria-hidden="true" />
              <strong className="mono gm-brand-name">ABDUL HADI</strong>
              <span className="muted mono gm-role-pill">DECIPHER</span>
            </Link>

            <nav className="nav-pills" aria-label="Primary Navigation">
              {NAV_LINKS.map((item) => {
                const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`ctrl-btn${isActive ? ' on' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="gm-controls">
              <button
                type="button"
                className="ctrl-btn on"
                onClick={cycleTheme}
                aria-label={`Switch visual theme (${theme})`}
              >
                {themeLabel}
              </button>
              <button
                type="button"
                className={`ctrl-btn${soundOn ? ' on' : ''}`}
                onClick={toggleSound}
                aria-label="Toggle UI Sound"
              >
                {soundOn ? <Volume2 size={13} aria-hidden="true" /> : <VolumeX size={13} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </header>

        <main id="main-content">{children}</main>

        <footer className="footer no-print">
          <div className="container footer-inner">
            <span>{IDENTITY.fullName} · {IDENTITY.designation}</span>
            <span>{IDENTITY.location}</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
