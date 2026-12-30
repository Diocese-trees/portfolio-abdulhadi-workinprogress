# Stage 01 Baseline - Global Shell, Glitch Preloader & Matrix Rain

**Files:**
- `src/components/GlitchPreloader.jsx`
- `src/components/MatrixRain.jsx`
- `src/components/SiteShell.jsx`
- `src/styles/stage1-shell.css` (import inside `src/app/layout.jsx` after `global.css`)

## 1. Locked Elements
- Exact existing `<DecipherLogo />` in both the top navbar and `GlitchPreloader.jsx` (untouched).
- Exact existing `public/favicon.svg` tab icon (untouched).
- Multi-font glitch preloader with **Abdul Hadi**, **`<DecipherLogo />`**, animated **heartbeat wavelength**, **quotes subtitle**, session-once playback (`sessionStorage`), and `Skip` button.
- Solid, non-transparent footer (`#080D0A`): `© 2027 Abdul Hadi · All Rights Reserved | MIT License | Social Icons`.
- Existing `src/utils/sound.js` wired cleanly, muted by default.

## 2. Antigravity Wiring Checklist
1. Import `../styles/stage1-shell.css` in `src/app/layout.jsx`.
2. Remove old `CodSplashLoader` and `CustomCursor` mounts from `SiteShell.jsx` (replaced by `GlitchPreloader.jsx`).
3. In `/settings`, dispatch `window.dispatchEvent(new CustomEvent('dc-replay-loader'))` for the Replay Loader button and `window.dispatchEvent(new CustomEvent('dc-matrix-speed-change', { detail: nextSpeed }))` when changing Matrix speed.
