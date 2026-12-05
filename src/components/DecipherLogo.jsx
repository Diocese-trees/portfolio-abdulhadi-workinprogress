import { useId } from 'react';

/**
 * Custom DECIPHER wordmark:
 * Bold white high-contrast Didone/Matrix display typography in ELITE cutout style,
 * crossed inside the letterforms by a continuous Signal Green (#00FF41) path
 * combining Heartbeat (ECG) -> Meteor Crash -> Sinusoidal Wavelength.
 */
export default function DecipherLogo({ size = 'hero', className = '' }) {
  const uid = useId();
  const maskId = `decipher-signal-mask-${uid}`;
  const isNetwork = size === 'network';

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
          {/* Negative-space channel carved through letters so green signal crosses cleanly within font */}
          <path
            d="M 10 37 L 42 37 L 49 30 L 56 37 L 62 43 L 71 12 L 80 56 L 88 33 L 95 37 L 122 37 L 146 42 L 194 11"
            fill="none"
            stroke="#000000"
            strokeWidth={isNetwork ? '3.4' : '4.0'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="196,10 144,39 152,45" fill="#000000" />
          <path
            d="M 148 42 L 166 29 L 182 43 L 208 37 C 220 20, 232 20, 242 37 C 252 54, 264 54, 274 37 C 284 20, 296 20, 306 37 C 316 52, 328 49, 348 37"
            fill="none"
            stroke="#000000"
            strokeWidth={isNetwork ? '3.4' : '4.0'}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
      </defs>

      {/* White ELITE / THE MATRIX style Didone serif typography */}
      <text
        x="180"
        y="53"
        textAnchor="middle"
        fill="#FFFFFF"
        mask={`url(#${maskId})`}
        style={{
          fontFamily: "'Bodoni Moda', 'Bodoni MT', 'Didot', 'Playfair Display', Georgia, serif",
          fontSize: '50px',
          fontWeight: 900,
          letterSpacing: '0.07em',
        }}
      >
        DECIPHER
      </text>

      {/* Signal Green crossing signal: 1. Heartbeat (left) -> 2. Meteor Crash (center) -> 3. Wavelength (right) */}
      <g fill="none" stroke="#00FF41" strokeWidth={isNetwork ? '2.0' : '2.25'} strokeLinecap="round" strokeLinejoin="round">
        {/* Heartbeat (ECG pulse across D-E-C) */}
        <path d="M 12 37 L 42 37 L 49 30 L 56 37 L 62 43 L 71 12 L 80 56 L 88 33 L 95 37 L 122 37" />

        {/* Transition + impact rebound into wavelength across H-E-R */}
        <path d="M 122 37 L 146 42 L 166 29 L 182 43 L 208 37 C 220 20, 232 20, 242 37 C 252 54, 264 54, 274 37 C 284 20, 296 20, 306 37 C 316 52, 328 49, 346 37" />
      </g>

      {/* Blazing green Meteor Crash body & impact shatter across center I-P */}
      <polygon points="195,11 145,41 151,44" fill="#00FF41" />
      <g stroke="#00FF41" strokeWidth={isNetwork ? '1.4' : '1.7'} strokeLinecap="round">
        <line x1="176" y1="15" x2="188" y2="7" />
        <line x1="146" y1="42" x2="137" y2="34" />
        <line x1="146" y1="42" x2="136" y2="48" />
        <line x1="146" y1="42" x2="152" y2="53" />
      </g>
      <circle cx="147" cy="42" r="2.6" fill="#A7F3D0" />
    </svg>
  );
}
