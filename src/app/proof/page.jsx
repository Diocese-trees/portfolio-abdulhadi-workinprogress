'use client';

import { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Grid,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
} from 'lucide-react';

const VIDEO_PROOFS = [
  {
    id: 'naqsh-reel',
    title: 'Naqsh Media · Freelancers Baithak 2.0 Reel',
    meta: '20,000+ organic views · 500+ event registrations',
    src: '',
  },
  {
    id: 'absolutely-ai-film',
    title: 'Absolutely AI · 12-Second Generative Film',
    meta: 'Midjourney + Kling · Weekly production cycle',
    src: '',
  },
  {
    id: 'content-kitchen-pov',
    title: 'Content Kitchen · POV & BTS Short-Form',
    meta: '11,000+ organic views · CapCut & Edits',
    src: '',
  },
];

const IMAGE_PROOFS = [
  { id: 'ck-analytics', title: 'Content Kitchen analytics', meta: 'Organic growth & conversion audit' },
  { id: 'mamas-nuggets', title: "Mama's Nuggets activation", meta: 'TEDxSMIU & FDMUN brand stall' },
  { id: 'copy-deck', title: 'Campaign copy deck', meta: 'B2B & founder personal branding' },
];

export default function ProofPage() {
  const [viewMode, setViewMode] = useState('player'); // 'player' | 'grid'
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const stageRef = useRef(null);

  const activeVideo = VIDEO_PROOFS[activeIdx] || VIDEO_PROOFS[0];

  const prevVideo = () => {
    setIsPlaying(false);
    setActiveIdx((i) => (i - 1 + VIDEO_PROOFS.length) % VIDEO_PROOFS.length);
  };

  const nextVideo = () => {
    setIsPlaying(false);
    setActiveIdx((i) => (i + 1) % VIDEO_PROOFS.length);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (el && activeVideo.src) {
      if (el.paused) {
        el.play().catch(() => {});
        setIsPlaying(true);
      } else {
        el.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((p) => !p);
  };

  const seekBy = (sec) => {
    const el = videoRef.current;
    if (el && activeVideo.src) {
      el.currentTime = Math.max(0, el.currentTime + sec);
    }
  };

  const toggleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  return (
    <div className="page-view">
      <div className="container page-header">
        <span className="label">Proof of work</span>
        <h1>Verified outputs &amp; media stage</h1>
        <p>Switch between focused single-video playback and the full 16:9 proof grid.</p>
      </div>

      <section className="section section-flush">
        <div className="container" style={{ display: 'grid', gap: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <span className="mono muted" style={{ fontSize: 13 }}>
              Video proof ({VIDEO_PROOFS.length})
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className={`ctrl-btn${viewMode === 'player' ? ' on' : ''}`}
                onClick={() => setViewMode('player')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <Film size={14} strokeWidth={1.5} aria-hidden="true" /> Single player
              </button>
              <button
                type="button"
                className={`ctrl-btn${viewMode === 'grid' ? ' on' : ''}`}
                onClick={() => setViewMode('grid')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <Grid size={14} strokeWidth={1.5} aria-hidden="true" /> Grid view
              </button>
            </div>
          </div>

          {viewMode === 'player' ? (
            <div ref={stageRef} className="surface-panel" style={{ padding: 20, display: 'grid', gap: 16 }}>
              <div className="media-frame-video">
                {activeVideo.src ? (
                  <video
                    ref={videoRef}
                    src={activeVideo.src}
                    controls={false}
                    playsInline
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
                    <Film size={28} strokeWidth={1.5} aria-hidden="true" />
                    <strong style={{ color: 'var(--dc-text)', fontWeight: 500, fontSize: 15 }}>
                      {activeVideo.title}
                    </strong>
                    <span className="muted" style={{ fontSize: 13 }}>{activeVideo.meta}</span>
                    <span className="mono" style={{ fontSize: 11, opacity: 0.75 }}>
                      {isPlaying ? 'Preview active · awaiting video file' : '16:9 video slot'}
                    </span>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button type="button" className="ctrl-btn" onClick={prevVideo} aria-label="Previous video">
                    <ChevronLeft size={15} strokeWidth={1.5} aria-hidden="true" /> Prev
                  </button>
                  <button type="button" className="ctrl-btn" onClick={() => seekBy(-10)} aria-label="Back 10 seconds">
                    <RotateCcw size={14} strokeWidth={1.5} aria-hidden="true" /> -10s
                  </button>
                  <button type="button" className="ctrl-btn on" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
                    {isPlaying ? <Pause size={15} strokeWidth={1.5} aria-hidden="true" /> : <Play size={15} strokeWidth={1.5} aria-hidden="true" />}
                    <span style={{ marginLeft: 6 }}>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button type="button" className="ctrl-btn" onClick={() => seekBy(10)} aria-label="Forward 10 seconds">
                    +10s <RotateCw size={14} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button type="button" className="ctrl-btn" onClick={nextVideo} aria-label="Next video">
                    Next <ChevronRight size={15} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className="mono muted" style={{ fontSize: 12 }}>
                    {activeIdx + 1} / {VIDEO_PROOFS.length}
                  </span>
                  <button type="button" className="ctrl-btn" onClick={toggleFullscreen} aria-label="Toggle fullscreen">
                    <Maximize2 size={14} strokeWidth={1.5} aria-hidden="true" /> Fullscreen
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="g3">
              {VIDEO_PROOFS.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  className="media-frame-video"
                  onClick={() => {
                    setActiveIdx(idx);
                    setViewMode('player');
                  }}
                >
                  <div>
                    <strong style={{ color: 'var(--dc-text)', fontWeight: 500 }}>{v.title}</strong>
                    <div style={{ marginTop: 6 }}>{v.meta}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="sec-subhead">
            <span>Image proof (16:9)</span>
          </div>
          <div className="g3">
            {IMAGE_PROOFS.map((img) => (
              <div key={img.id} className="media-frame-image">
                <div>
                  <strong style={{ color: 'var(--dc-text)', fontWeight: 500 }}>{img.title}</strong>
                  <div style={{ marginTop: 6 }}>{img.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
