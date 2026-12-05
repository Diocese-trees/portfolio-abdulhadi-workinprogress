import { memo } from 'react';
import { isSafeUrl } from '../utils/security.js';

const ImageSlot = memo(function ImageSlot({ slot, compact = false }) {
  if (!slot) return null;
  const hasImage = Boolean(slot.src) && isSafeUrl(slot.src);

  return (
    <figure
      className={`image-slot${compact ? ' compact' : ''}${hasImage ? ' filled' : ''}`}
      data-image-slot={slot.id}
      data-expected-path={slot.expectedPath}
      data-aspect={slot.aspect}
      data-recommended-px={slot.recommendedPx}
      data-slot-status={hasImage ? 'filled' : 'empty'}
      style={{ aspectRatio: hasImage ? slot.aspect : undefined }}
    >
      {hasImage ? (
        <img src={slot.src} alt={slot.title} loading="lazy" decoding="async" />
      ) : (
        <div className="image-slot-inner">
          <div className="image-slot-head">
            <span className="image-slot-badge mono">IMAGE PLACEHOLDER</span>
            <span className="image-slot-id mono">{slot.id}</span>
          </div>

          <div className="image-slot-center">
            <svg className="image-slot-icon" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" />
              <path d="M21 16l-5-5-4 4-2.5-2.5L3 19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <strong className="image-slot-title">{slot.title}</strong>
            <p className="image-slot-purpose">{slot.purpose}</p>
          </div>

          <div className="image-slot-meta mono">
            <span>Ratio: {slot.aspect}</span>
            <span>Size: {slot.recommendedPx}</span>
            <span className="image-slot-code">Path: {slot.expectedPath}</span>
          </div>
        </div>
      )}
    </figure>
  );
});

export default ImageSlot;
