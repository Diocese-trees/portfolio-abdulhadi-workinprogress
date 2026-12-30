'use client';

import { useState } from 'react';
import { Maximize2, X, Image as ImageIcon } from 'lucide-react';
import { withBasePath } from '../utils/base-path.js';

export default function AboutPhotoGallery({ photos = [] }) {
  const [active, setActive] = useState(null);

  return (
    <section style={{ display: 'grid', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
        <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>
          FIELD & STUDIO FRAMES (1:1)
        </span>
        <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>
          HOVER OR CLICK TO EXPAND
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '18px' }}>
        {photos.map((slot, idx) => (
          <figure
            key={slot.id}
            className="dc-about-frame"
            style={{
              background: 'var(--dc-surface)',
              border: '1px solid var(--dc-border)',
              overflow: 'hidden',
              display: 'grid',
              transition: 'transform 0.22s ease, border-color 0.22s ease',
            }}
          >
            <div
              style={{
                aspectRatio: '1 / 1',
                background: 'var(--dc-bg)',
                display: 'grid',
                placeItems: 'center',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {slot.ready && slot.src ? (
                <img src={withBasePath(slot.src)} alt={slot.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ padding: '18px', textAlign: 'center', display: 'grid', justifyItems: 'center', gap: '8px' }}>
                  <ImageIcon size={24} color="var(--dc-accent)" />
                  <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-accent)' }}>
                    FRAME 0{idx + 1} · 1:1 SLOT
                  </span>
                  <span className="mono" style={{ fontSize: '10.5px', color: 'var(--dc-muted)', wordBreak: 'break-word' }}>
                    {slot.expectedPath}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={() => setActive({ ...slot, index: idx })}
                aria-label={`Open ${slot.caption} in larger window`}
                className="mono"
                style={{
                  position: 'absolute',
                  right: '10px',
                  bottom: '10px',
                  padding: '6px 10px',
                  background: 'var(--dc-header-bg)',
                  border: '1px solid var(--dc-border-strong)',
                  color: 'var(--dc-accent)',
                  fontSize: '11px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <Maximize2 size={12} /> Expand
              </button>
            </div>

            <figcaption
              className="mono"
              style={{
                padding: '12px 14px',
                fontSize: '12px',
                color: 'var(--dc-text)',
                borderTop: '1px solid var(--dc-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span>{slot.caption}</span>
              <button
                type="button"
                onClick={() => setActive({ ...slot, index: idx })}
                className="mono"
                style={{ fontSize: '11px', color: 'var(--dc-accent)', textDecoration: 'underline', flexShrink: 0 }}
              >
                View
              </button>
            </figcaption>
          </figure>
        ))}
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={() => setActive(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(0, 0, 0, 0.86)',
            display: 'grid',
            placeItems: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(640px, 100%)',
              background: 'var(--dc-surface)',
              border: '1px solid var(--dc-border-strong)',
              padding: '20px',
              display: 'grid',
              gap: '14px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <strong style={{ fontFamily: 'var(--dc-font-display)', fontSize: '18px' }}>
                {active.caption}
              </strong>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close expanded frame"
                style={{ padding: '6px', border: '1px solid var(--dc-border)', display: 'inline-flex' }}
              >
                <X size={16} />
              </button>
            </div>

            <div
              style={{
                aspectRatio: '1 / 1',
                width: '100%',
                background: 'var(--dc-bg)',
                border: '1px solid var(--dc-border)',
                display: 'grid',
                placeItems: 'center',
                overflow: 'hidden',
              }}
            >
              {active.ready && active.src ? (
                <img src={withBasePath(active.src)} alt={active.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ textAlign: 'center', padding: '24px', display: 'grid', justifyItems: 'center', gap: '10px' }}>
                  <ImageIcon size={36} color="var(--dc-accent)" />
                  <span className="mono" style={{ fontSize: '12px', color: 'var(--dc-accent)' }}>
                    FRAME 0{active.index + 1} · 1:1 EXPANDED PREVIEW
                  </span>
                  <span className="mono" style={{ fontSize: '11px', color: 'var(--dc-muted)' }}>
                    {active.expectedPath}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
