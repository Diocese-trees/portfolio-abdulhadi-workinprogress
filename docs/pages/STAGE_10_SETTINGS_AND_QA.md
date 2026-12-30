# Stage 10 Baseline - /settings, Repaired QA Suite & Final Packaging

**Files:**
- `src/app/settings/page.jsx`
- `tests/core.test.js`
- `docs/ANTIGRAVITY_MASTER_APPLY.md`

## 1. What Stage 10 Delivers
- **`/settings`:** Persists Theme (`dark` / `crimson` / `light`), dispatches live `dc-matrix-speed-change` events (`0.5x`, `1x`, `1.8x`, `2.6x`) so `MatrixRain.jsx` updates instantly without page reload, toggles opt-in `src/utils/sound.js`, and provides a **Replay Preloader** button (`dc-replay-loader`) plus **Reset Defaults**.
- **`tests/core.test.js`:** Upgraded to v6.0 invariants: enforces zero em-dashes across ALL 9 data modules (including `writing-entries.js`), verifies `Orbitron` / `Courier Prime` / `Share Tech Mono` with zero `Plus Jakarta Sans`, verifies single-source CSP (`src/middleware.js` only, no conflicting CSP in `vercel.json`), and removes the stale `abdul.progress === 200` assertion.
