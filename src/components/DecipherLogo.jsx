'use client';

import { useId } from 'react';

/**
 * Custom all-caps DECIPHER wordmark:
 * Crisp white Cinzel architectural uppercase display font with the Signal Green (#00FF41)
 * Heartbeat + Meteor Impact + Wavelength passing directly through the center channel
 * of the letterforms without protruding outside the main logo bounds.
 */
export default function DecipherLogo({ size = 'hero', className = '' }) {
  const uid = useId();
  const maskId = `decipher-signal-mask-${uid}`;
  const isNetwork = size === 'network';

  // Path stays strictly inside cap bounds [x: 24..336, y: 21..51] along text midline y=36.5
  const signalPath =
    'M 24 36.5 L 54 36.5 L 60 31.5 L 66 36.5 L 71 41.5 L 78 22.5 L 85 49.5 L 91 32.5 L 96 36.5 ' +
    'L 132 36.5 L 151 42 L 166 29 L 182 42 L 204 36.5 ' +
    'C 216 24.5, 228 24.5, 239 36.5 C 250 48.5, 262 48.5, 273 36.5 ' +
    'C 284 24.5, 296 24.5, 307 36.5 C 317 47, 326 43, 336 36.5';

  return (
    <svg
      className={`decipher-wordmark-svg ${isNetwork ? 'is-network' : 'is-hero'} ${className}`.trim()}
      viewBox="0 0 360 72"
      role="img"
      aria-label="DECIPHER"
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="360" height="72" fill="#FFFFFF" />
          {/* Carve a thin clean negative channel inside the letters for the signal */}
          <path
            d={signalPath}
            fill="none"
            stroke="#000000"
            strokeWidth={isNetwork ? '3.1' : '3.6'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="184,25 148,41 153,44" fill="#000000" />
        </mask>
      </defs>

      {/* Pure White All-Caps Display Typography */}
      <text
        x="180"
        y="53"
        textAnchor="middle"
        fill="#FFFFFF"
        mask={`url(#${maskId})`}
        style={{
          fontFamily: "'Cinzel', 'Playfair Display', 'Times New Roman', serif",
          fontSize: '46px',
          fontWeight: 900,
          letterSpacing: '0.11em',
          textTransform: 'uppercase',
        }}
      >
        DECIPHER
      </text>

      {/* Signal Green Heartbeat -> Meteor Impact -> Wavelength staying strictly within letters */}
      <path
        d={signalPath}
        fill="none"
        stroke="#00FF41"
        strokeWidth={isNetwork ? '1.85' : '2.1'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="183,26 149,40.5 153.5,43.5" fill="#00FF41" />
      <circle cx="151" cy="42" r="2.2" fill="#A7F3D0" />
    </svg>
  );
}
