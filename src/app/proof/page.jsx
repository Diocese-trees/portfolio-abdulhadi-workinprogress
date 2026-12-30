'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  RotateCw,
  Maximize,
  LayoutGrid,
  MonitorPlay,
  MessageCircle,
  Film,
  Image as ImageIcon,
} from 'lucide-react';
import { Instagram } from '../../components/BrandIcons.jsx';
import { withBasePath } from '../../utils/base-path.js';
import { PROOF_CLIPS } from '../../data/proof-clips.js';
import { INSTANT_DM } from '../../data/portfolio-registry.js';
import { playUiTone } from '../../utils/sound.js';

const FILTERS = [
  { id: 'all', label: 'All Proof' },
  { id: 'short-form', label: 'Short-Form (9:16)' },
  { id: 'founder', label: 'Founder Reels' },
  { id: 'ai-film', label: 'AI Film (16:9)' },
  { id: 'images', label: 'Proof Images' },
];

const PROOF_IMAGES = [
  { id: 'img-01', code: 'IMG-01', title: 'Organic Reach & Analytics Capture', caption: 'Add verified screenshot at public/assets/media/work/proof-analytics.webp' },
  { id: 'img-02', code: 'IMG-02', title: 'Event Turnout & Stage Capture', caption: 'Add verified photo at public/assets/media/work/proof-event.webp' },
  { id: 'img-03', code: 'IMG-03', title: 'Brand Campaign Creative Proof', caption: 'Add verified creative at public/assets/media/work/proof-campaign.webp' },
  { id: 'img-04', code: 'IMG-04', title: 'Community Growth Milestone', caption: 'Add verified screenshot at public/assets/media/work/proof-community.webp' },
];

export default function ProofPage() {
  const [viewMode, setViewMode] = useState('single'); // 'single' | 'grid'
  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState(PROOF_CLIPS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const visibleClips = useMemo(() => {
    if (filter === 'all' || filter === 'images') return PROOF_CLIPS;
    return PROOF_CLIPS.filter((c) => c.category === filter);
  }, [filter]);

  const activeIndex = Math.max(
    0,
    visibleClips.findIndex((c) => c.id === activeId)
  );
  const activeClip = visibleClips[activeIndex] || visibleClips[0] || PROOF_CLIPS[0];

  const isSoundEnabled = () =>
    typeof window !== 'undefined' && window.localStorage.getItem('dc-sound') === '1';

  const selectClip = (clipId) => {
    playUiTone('click', isSoundEnabled());
    setActiveId(clipId);
    setIsPlaying(false);
    setViewMode('single');
  };

  const handlePrev = () => {
    playUiTone('click', isSoundEnabled());
    const nextIdx = (activeIndex - 1 + visibleClips.length) % visibleClips.length;
    setActiveId(visibleClips[nextIdx].id);
    setIsPlaying(false);
  };

  const handleNext = () => {
    playUiTone('click', isSoundEnabled());
    const nextIdx = (activeIndex + 1) % visibleClips.length;
    setActiveId(visibleClips[nextIdx].id);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    playUiTone('click', isSoundEnabled());
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const seekBy = (seconds) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(el.duration || 0, el.currentTime + seconds));
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (el && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  // Keyboard navigation in Single Player mode (Left/Right arrows, Space)
  useEffect(() => {
    if (viewMode !== 'single') return undefined;
    const onKey = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewMode, activeIndex, visibleClips]);

  return (
    <div className="container" style={{ paddingBlock: '48px 88px', display: 'grid', gap: '56px' }}>
      {/* Header + View Switcher */}
      <header style={{ display: 'grid', gap: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ display: 'grid', gap: '12px', maxWidth: '64ch' }}>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)', letterSpacing: '0.08em' }}>
              03 · VIDEO & IMAGE PROOF STAGE
            </span>
            <h1 style={{ fontFamily: 'var(--dc-font-display)', fontSize: 'clamp(30px, 4.5vw, 46px)', lineHeight: 1.08 }}>
              Hooks, Reels & AI Film Proof
            </h1>
            <p style={{ fontSize: '16px', color: 'var(--dc-muted)', lineHeight: 1.65 }}>
              Marketing in the age of AI comes down to how fast your hooks land. Inspect verified short-form reels, retention breakdowns, and AI video work.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={() => {
                playUiTone('click', isSoundEnabled());
                setViewMode('single');
              }}
              style={toggleBtnStyle(viewMode === 'single')}
            >
              <MonitorPlay size={14} /> Single Player
            </button>
            <button
              type="button"
              onClick={() => {
                playUiTone('click', isSoundEnabled());
                setViewMode('grid');
              }}
              style={toggleBtnStyle(viewMode === 'grid')}
            >
              <LayoutGrid size={14} /> Grid View
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div role="tablist" aria-label="Filter proof clips" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  playUiTone('click', isSoundEnabled());
                  setFilter(f.id);
                }}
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
      </header>

      {/* Main Stage: Images vs Single Player vs Grid View */}
      {filter === 'images' ? (
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {PROOF_IMAGES.map((img) => (
            <article
              key={img.id}
              style={{
                background: 'var(--dc-surface)',
                border: '1px solid var(--dc-border)',
                padding: '16px',
                display: 'grid',
                gap: '12px',
              }}
            >
              <div
                style={{
                  aspectRatio: '16 / 9',
                  background: 'var(--dc-bg)',
                  border: '1px solid var(--dc-border)',
                  display: 'grid',
                  placeItems: 'center',
                  gap: '6px',
                  padding: '16px',
                  textAlign: 'center',
                }}
              >
                <ImageIcon size={22} color="var(--dc-accent)" />
                <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>{img.code} · IMAGE SLOT</span>
              </div>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '15px' }}>{img.title}</strong>
              <p className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)', lineHeight: 1.5 }}>{img.caption}</p>
            </article>
          ))}
        </section>
      ) : viewMode === 'single' ? (
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', alignItems: 'start' }}>
          {/* Active Video Stage */}
          <div style={{ background: 'var(--dc-surface)', border: '1px solid var(--dc-border-strong)', padding: '20px', display: 'grid', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>
                {activeClip.code} · {activeClip.platform.toUpperCase()} · {activeClip.aspect}
              </span>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>
                {activeClip.ready ? 'LIVE MEDIA' : 'DROP-IN SLOT READY'}
              </span>
            </div>

            <div
              style={{
                aspectRatio: activeClip.aspect === '9 / 16' ? '9 / 16' : '16 / 9',
                maxHeight: '520px',
                marginInline: 'auto',
                width: '100%',
                background: 'var(--dc-bg)',
                border: '1px solid var(--dc-border)',
                display: 'grid',
                placeItems: 'center',
                overflow: 'hidden',
              }}
            >
              {activeClip.ready && activeClip.videoSrc ? (
                <video
                  ref={videoRef}
                  key={activeClip.id}
                  src={withBasePath(activeClip.videoSrc)}
                  poster={activeClip.posterSrc ? withBasePath(activeClip.posterSrc) : undefined}
                  playsInline
                  onEnded={() => setIsPlaying(false)}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              ) : (
                <div style={{ padding: '28px', textAlign: 'center', display: 'grid', justifyItems: 'center', gap: '12px' }}>
                  <div style={{ width: '48px', height: '48px', border: '1px solid var(--dc-accent)', display: 'grid', placeItems: 'center' }}>
                    <Film size={20} color="var(--dc-accent)" />
                  </div>
                  <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>{activeClip.title}</strong>
                  <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>{activeClip.metric}</span>
                  <p style={{ fontSize: '13px', color: 'var(--dc-muted)', maxWidth: '36ch', lineHeight: 1.55 }}>
                    Drop exported clip at <code>{activeClip.expectedVideo}</code> and poster at <code>{activeClip.expectedPoster}</code>, then set <code>ready: true</code> in <code>src/data/proof-clips.js</code>.
                  </p>
                </div>
              )}
            </div>

            {/* Tactical Player Controls */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
              <button type="button" onClick={handlePrev} aria-label="Previous clip" style={ctrlBtnStyle}>
                <SkipBack size={14} /> Prev
              </button>
              <button type="button" onClick={() => seekBy(-10)} aria-label="Rewind 10 seconds" style={ctrlBtnStyle}>
                <RotateCcw size={14} /> -10s
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                style={{
                  ...ctrlBtnStyle,
                  background: 'var(--dc-accent)',
                  color: 'var(--dc-accent-ink)',
                  borderColor: 'var(--dc-accent)',
                  fontWeight: 700,
                }}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />} {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button type="button" onClick={() => seekBy(10)} aria-label="Forward 10 seconds" style={ctrlBtnStyle}>
                <RotateCw size={14} /> +10s
              </button>
              <button type="button" onClick={handleNext} aria-label="Next clip" style={ctrlBtnStyle}>
                Next <SkipForward size={14} />
              </button>
              <button type="button" onClick={handleFullscreen} aria-label="Fullscreen" style={ctrlBtnStyle}>
                <Maximize size={14} />
              </button>
            </div>

            {/* Hook & Strategy Note */}
            <div style={{ padding: '14px 16px', background: 'var(--dc-bg)', border: '1px solid var(--dc-border)', display: 'grid', gap: '6px' }}>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>
                ROLE: {activeClip.role.toUpperCase()}
              </span>
              <p style={{ fontSize: '14px', color: 'var(--dc-text)', lineHeight: 1.55 }}>{activeClip.hookNote}</p>
            </div>
          </div>

          {/* Playlist Queue */}
          <aside style={{ display: 'grid', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-muted)' }}>PROOF QUEUE ({visibleClips.length})</span>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>← / → KEYS</span>
            </div>

            {visibleClips.map((clip) => {
              const selected = clip.id === activeClip.id;
              return (
                <button
                  key={clip.id}
                  type="button"
                  onClick={() => selectClip(clip.id)}
                  style={{
                    textAlign: 'left',
                    padding: '16px',
                    background: selected ? 'var(--dc-surface-2)' : 'var(--dc-surface)',
                    border: `1px solid ${selected ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
                    display: 'grid',
                    gap: '6px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                    <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>
                      {clip.code} · {clip.aspect}
                    </span>
                    <span className="mono" style={{ fontSize: '10px', color: 'var(--dc-muted)' }}>
                      {clip.ready ? 'LIVE' : 'SLOT READY'}
                    </span>
                  </div>
                  <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '15px' }}>{clip.title}</strong>
                  <span style={{ fontSize: '13px', color: 'var(--dc-muted)' }}>{clip.metric}</span>
                </button>
              );
            })}
          </aside>
        </section>
      ) : (
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {visibleClips.map((clip) => (
            <article
              key={clip.id}
              style={{
                background: 'var(--dc-surface)',
                border: '1px solid var(--dc-border)',
                padding: '16px',
                display: 'grid',
                gap: '12px',
                alignContent: 'space-between',
              }}
            >
              <div style={{ display: 'grid', gap: '10px' }}>
                <div
                  style={{
                    aspectRatio: '16 / 9',
                    background: 'var(--dc-bg)',
                    border: '1px solid var(--dc-border)',
                    display: 'grid',
                    placeItems: 'center',
                    overflow: 'hidden',
                  }}
                >
                  {clip.ready && clip.posterSrc ? (
                    <img src={withBasePath(clip.posterSrc)} alt={clip.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>
                      {clip.code} · {clip.aspect} SLOT
                    </span>
                  )}
                </div>
                <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>{clip.metric}</span>
                <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '16px' }}>{clip.title}</strong>
                <p style={{ fontSize: '13px', color: 'var(--dc-muted)', lineHeight: 1.5 }}>{clip.hookNote}</p>
              </div>

              <button
                type="button"
                onClick={() => selectClip(clip.id)}
                className="mono"
                style={{ fontSize: '12px', color: 'var(--dc-accent)', textAlign: 'left', textDecoration: 'underline' }}
              >
                Open in Single Player →
              </button>
            </article>
          ))}
        </section>
      )}

      {/* Image Proof Quick Bar */}
      {filter !== 'images' && (
        <section style={{ display: 'grid', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <h2 style={{ fontFamily: 'var(--dc-font-display)', fontSize: '20px' }}>Proof Images</h2>
            <button
              type="button"
              onClick={() => {
                playUiTone('click', isSoundEnabled());
                setFilter('images');
              }}
              className="mono"
              style={{
                padding: '7px 12px',
                border: '1px solid var(--dc-border-strong)',
                color: 'var(--dc-accent)',
                fontSize: '12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <ImageIcon size={14} /> Open Image Proof ({PROOF_IMAGES.length})
            </button>
          </div>
        </section>
      )}

      {/* Conversion Footer Strip */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', borderTop: '1px solid var(--dc-border)', paddingTop: '24px' }}>
        <Link href="/work" className="mono" style={{ fontSize: '13px', color: 'var(--dc-muted)' }}>← Back to Work</Link>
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
              fontSize: '12px',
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
              fontSize: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Instagram size={14} /> Instagram DM
          </a>
          <Link href="/framework" style={{ padding: '10px 16px', border: '1px solid var(--dc-border)', color: 'var(--dc-muted)', fontFamily: 'var(--dc-font-mono)', fontSize: '12px' }}>
            Run Short-Form Audit →
          </Link>
        </div>
      </div>
    </div>
  );
}

function toggleBtnStyle(active) {
  return {
    padding: '8px 14px',
    fontFamily: 'var(--dc-font-mono)',
    fontSize: '12px',
    border: `1px solid ${active ? 'var(--dc-accent)' : 'var(--dc-border)'}`,
    background: active ? 'var(--dc-accent)' : 'var(--dc-surface)',
    color: active ? 'var(--dc-accent-ink)' : 'var(--dc-text)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  };
}

const ctrlBtnStyle = {
  padding: '8px 12px',
  border: '1px solid var(--dc-border)',
  background: 'var(--dc-bg)',
  color: 'var(--dc-text)',
  fontFamily: 'var(--dc-font-mono)',
  fontSize: '12px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
};
