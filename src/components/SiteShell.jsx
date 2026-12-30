'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Flame,
  Menu,
  X,
  Settings,
  MessageCircle,
  Mail,
} from 'lucide-react';
import { Instagram, Linkedin, Github } from './BrandIcons.jsx';
import DecipherLogo from './DecipherLogo.jsx';
import MatrixRain from './MatrixRain.jsx';
import GlitchPreloader from './GlitchPreloader.jsx';
import SoundtrackPlayer from './SoundtrackPlayer.jsx';
import { IDENTITY, INSTANT_DM } from '../data/portfolio-registry.js';
import { playUiTone } from '../utils/sound.js';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/proof', label: 'Proof' },
  { href: '/framework', label: 'Framework' },
  { href: '/writing', label: 'Writing' },
  { href: '/about', label: 'About' },
  { href: '/pdf', label: 'CV' },
  { href: '/connect', label: 'Connect' },
  { href: '/contact', label: 'Contact' },
];

const THEMES = ['dark', 'crimson', 'light'];

export default function SiteShell({ children }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState('dark');
  const [soundOn, setSoundOn] = useState(false);
  const [matrixSpeed, setMatrixSpeed] = useState(1);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('dc-theme') || 'dark';
    const savedSpeed = Number(window.localStorage.getItem('dc-matrix-speed') || '1');
    const savedSound = window.localStorage.getItem('dc-sound') === '1';
    setTheme(THEMES.includes(savedTheme) ? savedTheme : 'dark');
    setMatrixSpeed(Number.isFinite(savedSpeed) ? savedSpeed : 1);
    setSoundOn(savedSound);

    const onSpeedUpdate = (e) => {
      const next = Number(e?.detail ?? window.localStorage.getItem('dc-matrix-speed') ?? 1);
      if (Number.isFinite(next)) setMatrixSpeed(next);
    };
    const onThemeUpdate = (e) => {
      const next = e?.detail;
      if (THEMES.includes(next)) setTheme(next);
    };
    const onSoundUpdate = (e) => {
      if (typeof e?.detail === 'boolean') setSoundOn(e.detail);
    };
    window.addEventListener('dc-matrix-speed-change', onSpeedUpdate);
    window.addEventListener('dc-theme-change', onThemeUpdate);
    window.addEventListener('dc-sound-change', onSoundUpdate);
    return () => {
      window.removeEventListener('dc-matrix-speed-change', onSpeedUpdate);
      window.removeEventListener('dc-theme-change', onThemeUpdate);
      window.removeEventListener('dc-sound-change', onSoundUpdate);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('dc-theme', theme);
  }, [theme]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const cycleTheme = () => {
    playUiTone('click', soundOn);
    setTheme((prev) => {
      const next = THEMES[(THEMES.indexOf(prev) + 1) % THEMES.length];
      window.dispatchEvent(new CustomEvent('dc-theme-change', { detail: next }));
      return next;
    });
  };

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      window.localStorage.setItem('dc-sound', next ? '1' : '0');
      window.dispatchEvent(new CustomEvent('dc-sound-change', { detail: next }));
      if (next) playUiTone('ping', true);
      return next;
    });
  };

  const isConnectPage = pathname === '/connect';

  return (
    <>
      <GlitchPreloader soundOn={soundOn} />
      {!isConnectPage && <MatrixRain speed={matrixSpeed} enabled theme={theme} />}

      <div className="app-shell" style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <a href="#main-content" className="skip">Skip to content</a>

        <header
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 40,
            background: 'var(--dc-header-bg)',
            borderBottom: '1px solid var(--dc-border)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              minHeight: '64px',
            }}
          >
            {/* Exact Existing DECIPHER Logo */}
            <Link
              href="/"
              aria-label="DECIPHER Home"
              onClick={() => playUiTone('click', soundOn)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}
            >
              <DecipherLogo compact />
            </Link>

            <nav aria-label="Primary Navigation" className="dc-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => playUiTone('click', soundOn)}
                    style={{
                      fontFamily: 'var(--dc-font-mono)',
                      fontSize: '13px',
                      color: active ? 'var(--dc-accent)' : 'var(--dc-muted)',
                      borderBottom: active ? '2px solid var(--dc-accent)' : '2px solid transparent',
                      paddingBlock: '4px',
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
              <button
                type="button"
                onClick={cycleTheme}
                aria-label={`Switch theme (current: ${theme})`}
                title={`Theme: ${theme}`}
                style={{
                  padding: '6px 10px',
                  border: '1px solid var(--dc-border)',
                  background: 'var(--dc-surface)',
                  color: 'var(--dc-text)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--dc-font-mono)',
                  fontSize: '12px',
                }}
              >
                {theme === 'dark' ? <Moon size={14} /> : theme === 'crimson' ? <Flame size={14} /> : <Sun size={14} />}
                <span>{theme === 'crimson' ? 'B&W' : theme.toUpperCase()}</span>
              </button>

              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}
                title={soundOn ? 'Sound: On' : 'Sound: Off'}
                style={{
                  padding: '6px 8px',
                  border: '1px solid var(--dc-border)',
                  background: 'var(--dc-surface)',
                  color: 'var(--dc-text)',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
              </button>

              <Link
                href="/settings"
                onClick={() => playUiTone('click', soundOn)}
                aria-label="Portfolio Settings"
                title="Settings (Theme, Matrix Speed & Preloader)"
                style={{
                  padding: '6px 8px',
                  border: `1px solid ${pathname === '/settings' ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
                  background: 'var(--dc-surface)',
                  color: pathname === '/settings' ? 'var(--dc-accent)' : 'var(--dc-text)',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <Settings size={14} />
              </Link>

              <button
                type="button"
                className="dc-mobile-menu-btn"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                style={{
                  padding: '6px 8px',
                  border: '1px solid var(--dc-border)',
                  background: 'var(--dc-surface)',
                  color: 'var(--dc-text)',
                  display: 'none',
                  alignItems: 'center',
                }}
              >
                {mobileOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <nav
              aria-label="Mobile Navigation"
              style={{
                borderTop: '1px solid var(--dc-border)',
                background: 'var(--dc-bg)',
                padding: '16px 20px',
                display: 'grid',
                gap: '12px',
              }}
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => playUiTone('click', soundOn)}
                  style={{
                    fontFamily: 'var(--dc-font-mono)',
                    fontSize: '14px',
                    color: pathname === item.href ? 'var(--dc-accent)' : 'var(--dc-text)',
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/settings"
                onClick={() => playUiTone('click', soundOn)}
                style={{
                  fontFamily: 'var(--dc-font-mono)',
                  fontSize: '14px',
                  color: pathname === '/settings' ? 'var(--dc-accent)' : 'var(--dc-text)',
                }}
              >
                Settings
              </Link>
            </nav>
          )}
        </header>

        <main id="main-content" style={{ flex: 1 }}>
          {children}
        </main>

        {/* Solid, non-transparent 2027 footer (consistent site-wide) */}
        <footer
          style={{
            position: 'relative',
            zIndex: 10,
            backgroundColor: 'var(--dc-footer-bg, #080D0A)',
            borderTop: '1px solid var(--dc-border)',
            padding: '22px 0',
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '12px',
              color: 'var(--dc-muted)',
            }}
          >
            <span>© 2027 {IDENTITY.name} · All Rights Reserved</span>
            <span>MIT License</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <a href={INSTANT_DM.whatsapp.url} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp DM">
                <MessageCircle size={16} />
              </a>
              <a href={INSTANT_DM.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
                <Instagram size={16} />
              </a>
              <a href="https://www.linkedin.com/in/abdulhadi-lakhpatwala/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
                <Linkedin size={16} />
              </a>
              <a href="https://github.com/Diocese-trees" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
                <Github size={16} />
              </a>
              <a href={INSTANT_DM.email.url} aria-label="Email" title="Email">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </footer>
      </div>
      <SoundtrackPlayer soundOn={soundOn} />
    </>
  );
}
