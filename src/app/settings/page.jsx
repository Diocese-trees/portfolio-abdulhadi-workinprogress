'use client';

import { useEffect, useState } from 'react';
import { Flame, Moon, MousePointerClick, RotateCcw, Sparkles, Sun, Volume2, VolumeX } from 'lucide-react';
import { readStorage, writeStorage } from '../../utils/security.js';
import { safeRun } from '../../utils/safeInit.js';

const THEMES = [
  { id: 'dark', label: 'Matrix Dark', desc: 'Black ground with Signal Green accents', icon: Moon },
  { id: 'crimson', label: 'White on Red', desc: 'Signature crimson dossier', icon: Flame },
  { id: 'light', label: 'Clean Light', desc: 'High-contrast paper white', icon: Sun },
];

const RAIN_SPEEDS = [
  { value: 0.5, label: '0.5x Slow' },
  { value: 1, label: '1x Normal' },
  { value: 1.8, label: '1.8x Fast' },
  { value: 2.6, label: '2.6x Hyper' },
];

function emitPrefsUpdate(detail) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('decipher-prefs-change', { detail }));
  }
}

export default function SettingsPage() {
  const [theme, setTheme] = useState('dark');
  const [rainOn, setRainOn] = useState(true);
  const [rainSpeed, setRainSpeed] = useState(1);
  const [cursorOn, setCursorOn] = useState(true);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    safeRun('settings-init', () => {
      setTheme(readStorage('ah_theme', 'dark') || 'dark');
      setRainOn(readStorage('ah_rain', true) !== false);
      const savedSpeed = Number(readStorage('ah_rain_speed', 1));
      setRainSpeed(Number.isFinite(savedSpeed) && savedSpeed > 0 ? savedSpeed : 1);
      setCursorOn(readStorage('ah_cursor', true) !== false);
      setSoundOn(Boolean(readStorage('ah_sound', false)));
    });
  }, []);

  const selectTheme = (next) => {
    setTheme(next);
    safeRun('save-theme', () => {
      document.documentElement.setAttribute('data-theme', next);
      writeStorage('ah_theme', next);
      emitPrefsUpdate({ theme: next });
    });
  };

  const toggleRain = () => {
    const next = !rainOn;
    setRainOn(next);
    safeRun('save-rain', () => {
      writeStorage('ah_rain', next);
      emitPrefsUpdate({ rainOn: next });
    });
  };

  const selectRainSpeed = (speed) => {
    setRainSpeed(speed);
    safeRun('save-rain-speed', () => {
      writeStorage('ah_rain_speed', speed);
      emitPrefsUpdate({ rainSpeed: speed });
    });
  };

  const toggleCursor = () => {
    const next = !cursorOn;
    setCursorOn(next);
    safeRun('save-cursor', () => {
      writeStorage('ah_cursor', next);
      emitPrefsUpdate({ cursorOn: next });
    });
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    safeRun('save-sound', () => {
      writeStorage('ah_sound', next);
      emitPrefsUpdate({ soundOn: next });
    });
  };

  const replayIntro = () => {
    safeRun('replay-splash', () => {
      window.sessionStorage.removeItem('ah_splash_seen');
      emitPrefsUpdate({ replaySplash: true });
    });
  };

  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">Settings</span>
        <h1>Interface preferences</h1>
        <p>Customize theme polarity, live Matrix rain, custom cursor, and UI audio.</p>
      </div>

      <section className="section section-flush">
        <div className="container" style={{ display: 'grid', gap: 24 }}>
          <div className="surface-panel" style={{ padding: 28, display: 'grid', gap: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 500 }}>Theme polarity</h2>
            <div className="g3">
              {THEMES.map((item) => {
                const Icon = item.icon;
                const active = theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`surface-panel card${active ? ' settings-active' : ''}`}
                    style={{
                      textAlign: 'left',
                      display: 'grid',
                      gap: 8,
                      borderColor: active ? 'var(--dc-border-strong)' : 'var(--dc-border)',
                    }}
                    onClick={() => selectTheme(item.id)}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                      <strong>{item.label}</strong>
                    </span>
                    <span className="muted" style={{ fontSize: 14 }}>{item.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="surface-panel" style={{ padding: 28, display: 'grid', gap: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 500 }}>Experience controls</h2>
            <div className="g2">
              <button
                type="button"
                className={`ctrl-btn${rainOn ? ' on' : ''}`}
                style={{ justifyContent: 'space-between', display: 'flex', padding: '14px 18px' }}
                onClick={toggleRain}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Sparkles size={16} strokeWidth={1.5} aria-hidden="true" /> Live Matrix rain
                </span>
                <span className="mono">{rainOn ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                className={`ctrl-btn${cursorOn ? ' on' : ''}`}
                style={{ justifyContent: 'space-between', display: 'flex', padding: '14px 18px' }}
                onClick={toggleCursor}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <MousePointerClick size={16} strokeWidth={1.5} aria-hidden="true" /> Custom cursor (desktop)
                </span>
                <span className="mono">{cursorOn ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                className={`ctrl-btn${soundOn ? ' on' : ''}`}
                style={{ justifyContent: 'space-between', display: 'flex', padding: '14px 18px' }}
                onClick={toggleSound}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  {soundOn ? <Volume2 size={16} strokeWidth={1.5} aria-hidden="true" /> : <VolumeX size={16} strokeWidth={1.5} aria-hidden="true" />}
                  UI sound effects
                </span>
                <span className="mono">{soundOn ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                className="ctrl-btn"
                style={{ justifyContent: 'space-between', display: 'flex', padding: '14px 18px' }}
                onClick={replayIntro}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" /> Replay COD intro loader
                </span>
                <span className="mono">RUN</span>
              </button>
            </div>
            <div style={{ display: 'grid', gap: 10, paddingTop: 12, borderTop: '1px solid var(--dc-border)' }}>
              <span className="mono muted" style={{ fontSize: 12 }}>Matrix texture animation speed</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {RAIN_SPEEDS.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    className={`ctrl-btn${rainSpeed === s.value ? ' on' : ''}`}
                    onClick={() => selectRainSpeed(s.value)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
