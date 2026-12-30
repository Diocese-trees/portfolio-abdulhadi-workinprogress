'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Sun,
  Moon,
  Flame,
  Volume2,
  VolumeX,
  RotateCcw,
  Gauge,
  Check,
  Sliders,
  Disc3,
  Play,
  Pause,
} from 'lucide-react';
import { playUiTone } from '../../utils/sound.js';
import { SOUNDTRACK_META } from '../../components/SoundtrackPlayer.jsx';

const THEMES = [
  { id: 'dark', label: 'Matrix Dark (Default)', desc: 'Obsidian #050806 + Signal Green #00FF41', icon: 'dark' },
  { id: 'crimson', label: 'B&W Matrix', desc: 'Pure Black #000000 + Stark White Monochrome', icon: 'crimson' },
  { id: 'light', label: 'Clean Light', desc: 'Editorial #F8F8F6 + Rounded Studio Language', icon: 'light' },
];

const SPEEDS = [
  { value: 0.5, label: '0.5x Slow' },
  { value: 1, label: '1x Normal' },
  { value: 1.8, label: '1.8x Fast' },
  { value: 2.6, label: '2.6x Hyper' },
];

export default function SettingsPage() {
  const [theme, setTheme] = useState('dark');
  const [speed, setSpeed] = useState(1);
  const [soundOn, setSoundOn] = useState(false);
  const [ostPlaying, setOstPlaying] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('dc-theme') || 'dark';
    const savedSpeed = Number(window.localStorage.getItem('dc-matrix-speed') || '1');
    const savedSound = window.localStorage.getItem('dc-sound') === '1';
    setTheme(savedTheme);
    setSpeed(Number.isFinite(savedSpeed) ? savedSpeed : 1);
    setSoundOn(savedSound);

    const onThemeSync = (e) => {
      if (e?.detail) setTheme(e.detail);
    };
    const onSoundSync = (e) => {
      if (typeof e?.detail === 'boolean') setSoundOn(e.detail);
    };
    const onOstState = (e) => {
      if (typeof e?.detail?.isPlaying === 'boolean') setOstPlaying(e.detail.isPlaying);
    };
    window.addEventListener('dc-theme-change', onThemeSync);
    window.addEventListener('dc-sound-change', onSoundSync);
    window.addEventListener('dc-ost-state', onOstState);
    return () => {
      window.removeEventListener('dc-theme-change', onThemeSync);
      window.removeEventListener('dc-sound-change', onSoundSync);
      window.removeEventListener('dc-ost-state', onOstState);
    };
  }, []);

  const applyTheme = (next) => {
    playUiTone('click', soundOn);
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    window.localStorage.setItem('dc-theme', next);
    window.dispatchEvent(new CustomEvent('dc-theme-change', { detail: next }));
  };

  const applySpeed = (next) => {
    playUiTone('click', soundOn);
    setSpeed(next);
    window.localStorage.setItem('dc-matrix-speed', String(next));
    window.dispatchEvent(new CustomEvent('dc-matrix-speed-change', { detail: next }));
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    window.localStorage.setItem('dc-sound', next ? '1' : '0');
    window.dispatchEvent(new CustomEvent('dc-sound-change', { detail: next }));
    if (next) playUiTone('ping', true);
  };

  const replayLoader = () => {
    playUiTone('boot', soundOn);
    window.sessionStorage.removeItem('dc-preloader-seen');
    window.dispatchEvent(new CustomEvent('dc-replay-loader'));
  };

  const resetDefaults = () => {
    applyTheme('dark');
    applySpeed(1);
    setSoundOn(false);
    window.localStorage.setItem('dc-sound', '0');
    window.dispatchEvent(new CustomEvent('dc-sound-change', { detail: false }));
    setResetNotice(true);
    window.setTimeout(() => setResetNotice(false), 2000);
  };

  return (
    <div className="container" style={{ paddingBlock: '48px 88px', display: 'grid', gap: '36px', maxWidth: '820px' }}>
      <header style={{ display: 'grid', gap: '12px' }}>
        <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Sliders size={13} /> 10 · DISPLAY & SYSTEM CONTROLS
        </span>
        <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: 'clamp(28px, 4.2vw, 42px)', lineHeight: 1.08 }}>
          Display & Motion Settings
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--dc-muted)', lineHeight: 1.65 }}>
          Tune theme polarity, live Matrix rain speed, opt-in tactical sound, or replay the multi-font glitch preloader on demand.
        </p>
      </header>

      {/* 1. Theme Polarity */}
      <section style={{ padding: '24px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '16px' }}>
        <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>Theme Mode</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
          {THEMES.map((t) => {
            const active = theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => applyTheme(t.id)}
                style={{
                  textAlign: 'left',
                  padding: '16px',
                  border: `1px solid ${active ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
                  background: active ? 'var(--dc-surface-2)' : 'var(--dc-bg)',
                  color: 'var(--dc-text)',
                  display: 'grid',
                  gap: '8px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: '12px', color: active ? 'var(--dc-accent)' : 'var(--dc-text)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    {t.icon === 'dark' ? <Moon size={14} /> : t.icon === 'crimson' ? <Flame size={14} /> : <Sun size={14} />}
                    {t.label}
                  </span>
                  {active && <Check size={14} color="var(--dc-accent)" />}
                </div>
                <span style={{ fontSize: '12px', color: 'var(--dc-muted)' }}>{t.desc}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Live Matrix Rain Speed */}
      <section style={{ padding: '24px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'grid', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Gauge size={18} color="var(--dc-accent)" /> Matrix Rain Speed
          </h2>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>CURRENT: {speed}x</span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {SPEEDS.map((s) => {
            const active = speed === s.value;
            return (
              <button
                key={s.value}
                type="button"
                onClick={() => applySpeed(s.value)}
                style={{
                  padding: '10px 16px',
                  fontFamily: 'var(--dc-font-mono)',
                  fontSize: '12px',
                  border: `1px solid ${active ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
                  background: active ? 'var(--dc-accent)' : 'var(--dc-bg)',
                  color: active ? 'var(--dc-accent-ink)' : 'var(--dc-text)',
                  fontWeight: active ? 700 : 400,
                }}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Opt-in UI Sound */}
      <section style={{ padding: '24px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'grid', gap: '4px' }}>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>Tactical UI Sound</h2>
          <p style={{ fontSize: '13px', color: 'var(--dc-muted)' }}>
            Muted by default. Enable subtle Web Audio API feedback on navigation and audit actions.
          </p>
        </div>
        <button
          type="button"
          onClick={toggleSound}
          style={{
            padding: '10px 16px',
            fontFamily: 'var(--dc-font-mono)',
            fontSize: '12px',
            border: '1px solid var(--dc-border-strong)',
            background: soundOn ? 'var(--dc-accent)' : 'var(--dc-bg)',
            color: soundOn ? 'var(--dc-accent-ink)' : 'var(--dc-text)',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <span>{soundOn ? 'SOUND: ON' : 'SOUND: OFF'}</span>
        </button>
      </section>

      {/* 4. Portfolio Soundtrack */}
      <section style={{ padding: '24px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'grid', gap: '4px' }}>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Disc3 size={18} color="var(--dc-accent)" /> Portfolio Soundtrack
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--dc-muted)' }}>
            {SOUNDTRACK_META.title} (Normalized -16 LUFS, opt-in playback, paused by default).
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('dc-ost-toggle'))}
            style={{
              padding: '10px 16px',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '12px',
              border: '1px solid var(--dc-border-strong)',
              background: ostPlaying ? 'var(--dc-accent)' : 'var(--dc-bg)',
              color: ostPlaying ? 'var(--dc-accent-ink)' : 'var(--dc-text)',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            {ostPlaying ? <Pause size={14} /> : <Play size={14} />}
            <span>{ostPlaying ? 'PAUSE OST' : 'PLAY OST'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('dc-ost-open'))}
            style={{
              padding: '10px 14px',
              border: '1px solid var(--dc-border)',
              color: 'var(--dc-muted)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '12px',
            }}
          >
            Open Deck
          </button>
        </div>
      </section>

      {/* 5. Glitch Preloader Replay & Reset */}
      <section style={{ padding: '24px', background: 'var(--dc-surface)', border: '1px solid var(--dc-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'grid', gap: '4px' }}>
          <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>Multi-Font Glitch Preloader</h2>
          <p style={{ fontSize: '13px', color: 'var(--dc-muted)' }}>
            Plays automatically once per browser session. Replay it anytime to preview the heartbeat wavelength and quote intro.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button
            type="button"
            onClick={replayLoader}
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
            <RotateCcw size={14} /> Replay Preloader
          </button>

          <button
            type="button"
            onClick={resetDefaults}
            style={{
              padding: '10px 14px',
              border: '1px solid var(--dc-border)',
              color: 'var(--dc-muted)',
              fontFamily: 'var(--dc-font-mono)',
              fontSize: '12px',
            }}
          >
            {resetNotice ? 'Defaults Restored' : 'Reset Defaults'}
          </button>
        </div>
      </section>

      <div>
        <Link href="/" className="mono" style={{ fontSize: '13px', color: 'var(--dc-accent)' }}>
          ← Return to Home
        </Link>
      </div>
    </div>
  );
}
