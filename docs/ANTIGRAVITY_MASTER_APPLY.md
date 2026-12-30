# DECIPHER Portfolio v6.0 - Antigravity Master Apply Guide

All 10 stages of the Executive Revamp Loop are verified and packaged inside `decipher-v6-executive-revamp-final.zip`.

## Locked Invariants (NEVER VIOLATE)
1. **Exact DECIPHER logo & favicon stay untouched:** Do NOT modify `src/components/DecipherLogo.jsx`, `brand/brand-kit/*`, or `public/favicon.svg`.
2. **Matrix Dark default theme stays:** `#050806` ground, `#00FF41` accent, working `MatrixRain.jsx` (`0.5x` to `2.6x`), plus `crimson` and `light` themes.
3. **Self-hosted Matrix movie typography stays:** `Orbitron` (display), `Courier Prime` (body), `Share Tech Mono` (mono/labels/rain). ZERO `Plus Jakarta Sans`.
4. **Brand Credit Cards (`SplitProjectCard`) & Achievement Trophies (`AchievementGrid`) stay** on `/` and `/work`.
5. **Verbatim content lock:** NEVER rewrite or inject em-dashes (`U+2014`) into `src/data/writing-entries.js` or any PDF in `public/docs/`.
6. **Solid 2027 footer stays:** `© 2027 Abdul Hadi · All Rights Reserved | MIT License | Social Icons`.

## Exact 5-Step Apply Checklist for Antigravity
1. **Extract the zip** into the root of `decipher-portfolio` (overwriting matched paths and adding new stage files + `.agents/rules/` + `docs/`).
2. **Install self-hosted Matrix fonts:**
   ```bash
   npm install @fontsource/orbitron @fontsource/courier-prime @fontsource/share-tech-mono
   ```
3. **Import self-hosted fonts & Stage 1 CSS in `src/app/layout.jsx`:**
   ```javascript
   import '@fontsource/orbitron/500.css';
   import '@fontsource/orbitron/700.css';
   import '@fontsource/courier-prime/400.css';
   import '@fontsource/courier-prime/700.css';
   import '@fontsource/share-tech-mono/400.css';
   import '../styles/stage1-shell.css';
   ```
4. **Optional (2 min) Live Contact Backend:** Set `WEB3FORMS_ACCESS_KEY` (and optional `CONTACT_WEBHOOK_URL`) in `.env.local` and your host's environment variables.
5. **Verify:**
   ```bash
   npm test && npm run build
   ```
