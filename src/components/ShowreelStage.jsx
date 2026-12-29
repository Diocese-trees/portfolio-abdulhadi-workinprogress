'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Pause, Play, Sparkles } from 'lucide-react';
import { IDENTITY, WHEN_DATA } from '../data/portfolio-registry.js';
import { MEDIA_SLOTS } from '../data/media-slots.js';
import { isSafeUrl } from '../utils/security.js';

const REEL_CHAPTERS = [
  {
    id: 'hvp-reel',
    code: 'REEL 01',
    title: 'HVP 2025 Viral Reel (1st Place)',
    metric: '1st Place · HWIT Inter-University',
    caption: 'High-retention short-form pacing engineered for immediate 3-second viewer hook lock.',
    accent: '#00FF41',
    slot: MEDIA_SLOTS.whenVideoReel,
  },
  {
    id: 'content-kitchen',
    code: 'REEL 02',
    title: 'Content Kitchen Organic Engine',
    metric: '11,000+ Views · $0 Ad Spend',
    caption: 'Rapid 3-second opening variation tests driving unpaid discovery and bio-link conversion.',
    accent: '#FB923C',
    slot: MEDIA_SLOTS.whenSample1,
  },
  {
    id: 'absolutely-ai',
    code: 'REEL 03',
    title: '60s AI Short Film (Brisbane)',
    metric: 'Award-Nominated · Runway & Kling',
    caption: 'Storyboarded and produced an AI-native narrative short film under tight weekly sprints.',
    accent: '#F472B6',
    slot: MEDIA_SLOTS.whenVideoAiFilm,
  },
  {
    id: 'naqsh-founder',
    code: 'REEL 04',
    title: 'Naqsh Media Founder Scripts',
    metric: '20,000+ Organic Views',
    caption: 'Daily founder storytelling scripts turning offline insights into consistent audience reach.',
    accent: '#818CF8',
    slot: MEDIA_SLOTS.whenSample2,
  },
];

export default function ShowreelStage({ onOpenCampaign, theme = 'crimson' }) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const canvasRef = useRef(null);

  const chapter = REEL_CHAPTERS[chapterIdx] || REEL_CHAPTERS[0];
  const waveStroke = theme === 'crimson' ? '#FFFFFF' : chapter.accent;
  const subStroke = theme === 'crimson' ? 'rgba(255, 255, 255, 0.32)' : 'rgba(0, 255, 65, 0.25)';
  const hasRealVideo = Boolean(MEDIA_SLOTS.codSplashVideo?.src) && isSafeUrl(MEDIA_SLOTS.codSplashVideo.src);
  const hasChapterImage = Boolean(chapter.slot?.src) && isSafeUrl(chapter.slot.src);

  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setInterval(() => {
      setChapterIdx((cur) => (cur + 1) % REEL_CHAPTERS.length);
    }, 4800);
    return () => clearInterval(id);
  }, [playing]);

  // Procedural 60fps kinetic waveform + particle motion reel canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    let phase = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(160, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = () => {
      const w = canvas.clientWidth || 600;
      const h = canvas.clientHeight || 260;
      ctx.clearRect(0, 0, w, h);

      // Animated equalizer waves
      for (let layer = 0; layer < 3; layer += 1) {
        ctx.beginPath();
        const amp = 16 + layer * 10;
        const freq = 0.012 + layer * 0.005;
        const yBase = h * (0.48 + layer * 0.08);
        for (let x = 0; x <= w; x += 8) {
          const y = yBase + Math.sin(x * freq + phase * (1 + layer * 0.35)) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = layer === 0 ? waveStroke : subStroke;
        ctx.lineWidth = layer === 0 ? 2.2 : 1.1;
        ctx.stroke();
      }

      // Orbiting signal nodes
      for (let i = 0; i < 6; i += 1) {
        const px = ((phase * 38 + i * (w / 6)) % (w + 40)) - 20;
        const py = h * 0.32 + Math.cos(phase * 1.4 + i) * 28;
        ctx.fillStyle = i % 2 === 0 ? waveStroke : '#FFFFFF';
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (playing && !reduced) {
        phase += 0.032;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [waveStroke, subStroke, playing]);

  const visualAssets = [
    ...IDENTITY.portraits.map((p) => ({ name: 'Abdul Hadi Portrait', src: p.src, tag: 'OPERATOR' })),
    ...WHEN_DATA.currentProjects
      .filter((p) => p.logo)
      .map((p) => ({ name: p.name, src: p.logo, tag: p.role })),
  ];

  return (
    <motion.section
      className="showreel-stage container"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      aria-label="Kinetic Video Showreel and Visual Showcase"
    >
      <div className="showreel-grid">
        <div className="showreel-viewport">
          {hasRealVideo && (
            <video
              className="showreel-video-el"
              src={MEDIA_SLOTS.codSplashVideo.src}
              autoPlay
              muted
              loop
              playsInline
            />
          )}
          {hasChapterImage && (
            <img className="showreel-video-el" src={chapter.slot.src} alt={chapter.title} />
          )}
          <canvas ref={canvasRef} className="showreel-canvas" aria-hidden="true" />

          <div className="showreel-overlay">
            <div className="showreel-top-hud mono">
              <span className="showreel-live-pill">
                <Film size={13} aria-hidden="true" />
                {chapter.code}
              </span>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause Showreel' : 'Play Showreel'}
              >
                {playing ? <Pause size={13} /> : <Play size={13} />}
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={chapter.id}
                className="showreel-caption-box"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <span className="label">{chapter.metric}</span>
                <h2>{chapter.title}</h2>
                <p>{chapter.caption}</p>
              </motion.div>
            </AnimatePresence>

            <div className="showreel-chapters">
              {REEL_CHAPTERS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`chapter-chip mono${idx === chapterIdx ? ' active' : ''}`}
                  onClick={() => {
                    setChapterIdx(idx);
                    setPlaying(false);
                  }}
                >
                  {item.code}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="showreel-aside">
          <span className="label showreel-kicker">
            <Sparkles size={13} aria-hidden="true" />
            PRESS PLAY · ENTER PORTFOLIO
          </span>
          <h3>Story, Short-Form Video, Copy &amp; Live Turnout</h3>
          <p className="muted">
            Built like a Matrix game loading screen in crisp White on Red. Meet me, test the
            audit tool, read my hosted PDFs, or visit my live websites.
          </p>
          <div className="showreel-actions">
            <button type="button" className="btn btn-primary" onClick={onOpenCampaign}>
              Press Play · Open Work &amp; Websites
            </button>
          </div>
        </div>
      </div>

      {/* Continuous Animated Visual Asset Marquee */}
      <div className="marquee-shell" aria-label="Brand Marks and Portrait Gallery">
        <motion.div
          className="marquee-track"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 28 }}
        >
          {[...visualAssets, ...visualAssets].map((item, i) => (
            <button
              type="button"
              key={`${item.name}-${i}`}
              className="marquee-card"
              onClick={onOpenCampaign}
              title={item.name}
            >
              <img src={item.src} alt={item.name} loading="eager" />
              <span className="mono marquee-meta">{item.name}</span>
            </button>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
