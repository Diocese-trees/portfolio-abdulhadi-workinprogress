# DECIPHER Portfolio - Hard DON'Ts & Locked Invariants (v6.0)

Mandatory rules for Antigravity and every AI collaborator touching `decipher-portfolio`.

## 1. Locked Brand & Visual Identity (DO NOT TOUCH OR REPLACE)
- **KEEP the exact existing DECIPHER logo** (`src/components/DecipherLogo.jsx` and `brand/brand-kit/`) and **exact existing tab favicon** (`public/favicon.svg`). Never swap or redraw them.
- **KEEP Matrix Dark as the default theme** (`#050806` ground, `#00FF41` accent) alongside White-on-Crimson and Clean Light.
- **KEEP Brand Credit Cards** (`SplitProjectCard.jsx`) and **Achievement Trophies** (`AchievementGrid.jsx`).
- **KEEP the multi-font glitch preloader** (`GlitchPreloader.jsx`: Abdul Hadi name, exact DECIPHER logo, animated heartbeat wavelength, philosopher/strategy quotes as subtitle, session-once playback + Skip button).
- **USE Matrix movie fonts ONLY:** `Orbitron` (display), `Courier Prime` (body), `Share Tech Mono` (mono/labels/rain), self-hosted via `@fontsource`. **NEVER use `Plus Jakarta Sans`, `Inter`, or `Roboto`.**

## 2. Content & Voice Lock (READ-ONLY)
- **NEVER rewrite, polish, or summarize** `src/data/writing-entries.js` or any CV/PDF in `public/docs/`.
- **ZERO invented em-dashes (`U+2014`)** anywhere in articles, headings, UI copy, references, or metadata.
- **Canonical metrics ONLY:** `3+ Years`, `60,000+ Real Organic Views`, `2,000+ Youth Impacted`, `5 - 50 Teams Led`. Never leave stale `31,000+` or `700+` numbers.
- **ZERO AWS mentions** anywhere in data, copy, or comments.

## 3. Anti-Slop & Engineering Discipline
- **NO `Math.random()` fake progress bars** (`randomPct()` is permanently banned; `progress: 200` is banned).
- **NO bottom Windows taskbar** as primary navigation; use the sticky top navbar + solid opaque `#080D0A` footer (`© 2027 Abdul Hadi · All Rights Reserved | MIT License | Social Icons`).
- **NO default-on sound:** `src/utils/sound.js` must stay muted on initial load and opt-in only.
- **NO conflicting CSP headers** between `vercel.json` and `src/middleware.js`. Keep `src/middleware.js` as the single CSP source of truth.
