# Changelog

All notable changes to `decipher-portfolio` are documented here.

## [5.0.0] — 2026-12-30 07:26 PKT

### What Changed for End Users
- **Bottom Windows-taskbar navigation:** Flat, buttonless taskbar links + Start `Menu` popup anchored cleanly at the bottom, leaving the top bar minimal.
- **Matrix Dark default + `winterbe` rain engine:** Authentic column-drop Matrix texture with fading trails and live speed presets (`0.5x Slow`, `1x Normal`, `1.8x Fast`, `2.6x Hyper`) in `/settings`.
- **Working inline CV/PDF viewer (`/pdf`):** Fixed `X-Frame-Options: SAMEORIGIN` and `frame-ancestors 'self'` so all CVs and resumes render directly inside the browser.
- **Minimal 3-Stage Loading Screen:** White-on-Black / Black-on-White `Loading -> Entering -> Welcome` sequence with quotes from Marcus Aurelius, Sun Tzu, Rumi, Diogenes, and Albert Camus.
- **New sections & upgraded UX:** Standalone `/proof` video player (`Single player` / `Grid view`, Play/Pause, ±10s, Fullscreen), `/writing` with HTML/PDF/Reader Mode, `/framework` 4-mode command audit (`Self`, `Social Media`, `Short-Form`, `Founder's Audit`), minimal `/contact` + DECIPHER business card, `/connect` Linktree page, and 3D Inspect views on `/work`.
- **Visual cleanup:** Removed banned corner L-brackets and dashed `1:1` boxes; standardized `16:9` hover-animated frames; added Leap Skills & 4 colored `Your Brand` credit cards; updated copy & proof metrics (`3+ Years`, `60,000+`, `2,000+`, `5 - 50`).

## [3.0.0] — 2026-12-30

### What Changed for End Users
- **Easier to navigate & share:** Dedicated links for Home, About, Work, Audit Tool, PDFs, and Contact.
- **Sharper readability & contrast:** Every theme (White on Red, Matrix Dark, Clean Light) meets WCAG 2.1 AA contrast, with calmer borders, sentence-case headings, and consistent icons.
- **Reliable contact experience:** No false "Message sent" alerts — if a delivery provider isn't connected, the form clearly opens your email app instead.
- **Interactive polish:** Subtle animated number counters, text reveal on scroll, and low-opacity ambient code texture, all respecting reduced-motion preferences.
- **Everything clickable again:** Fixed a security-header mismatch so buttons, theme switching, and the `DECIPHER` logo display and respond properly.

### Added
- **Next.js App Router migration** (`src/app/`): dedicated static routes for `/`, `/about`, `/work`, `/tool`, `/pdf`, `/contact` and dynamic API routes (`/api/health`, `/api/contact`, `/api/portfolio`).
- **Nonce-based CSP middleware** (`src/middleware.js`): generates a per-request base64 nonce via `crypto.randomUUID()` and sets strict `Content-Security-Policy` headers without `'unsafe-inline'`.
- **Canonical Professional Dataset** (`PROFESSIONAL_DATASET.md`): consolidated from 5 uploaded CVs, resumes, and LinkedIn profile export (pending handwritten content updates).
- **Additive Case-Study & Media Manifest** (`src/data/media-manifest.js`): keyed to existing project IDs without altering protected card artwork or content sources.
- **Living Audit Report** (`report.md`): structured issue log (Issues 1–9) tracking technical details, non-technical descriptions, fixes, and affected files.
- **React Bits (`JS-CSS`) components** (`src/components/react-bits/`): `DecryptedText`, `CountUp`, and `LetterGlitch` wired cleanly into `CountUpMetric.jsx` and `src/app/page.jsx`.
- **Antigravity project skill scope** (`.agents/rules/design-skills.md`, `.agents/skills.json`).

### Fixed
- **Issue 1:** Moved legacy view components from `src/pages/` to `src/views/` to eliminate Next.js Pages Router prerendering collisions.
- **Issue 2:** Repaired `tests/core.test.js` by replacing deleted Vite imports (`navigation.js`, `api/*.js`) with Next.js App Router route checks (`10/10` tests passing).
- **Issue 4 & 5:** Added `metadataBase` in `src/app/layout.jsx` and `turbopack.root` in `next.config.mjs`.
- **Issue 6:** Fixed unquoted `"value"` property keys in `vercel.json`.
- **Issue 7 (P0):** Removed false-success fallback from `src/app/api/contact/route.js`, verified Web3Forms `success === true` on both server and client, and returned honest `503`/`502` responses so the UI triggers its explicit `mailto:` fallback.
- **Issue 8 (P1):** Aligned `public/robots.txt`, `public/sitemap.xml`, `alternates.canonical`, `openGraph.url`, and OG/Twitter image URLs to `https://abdul-hadi-lakhpatwala.vercel.app`.
- **Issue 9:** Removed `'unsafe-inline'` from `vercel.json` CSP and enforced per-request nonces in `src/middleware.js`.
- **Accessibility contrast:** Darkened `--dc-emerald` in light mode from `#059669` (`3.77:1`) to `#047857` (`5.48:1`) so all 18 checked token pairs pass WCAG 2.1 AA.

### Changed
- **Unslop polish pass:** Calm neutral hairlines in dark mode, sentence-case UI labels/tags, standardized `16px` Lucide icons (`strokeWidth={1.5}`), removed colored glows and multi-hue gradients on portals/badges, snapped spacing to clean 4px steps.

### Preserved
- DECIPHER logo/lockup and favicon branding untouched.
- Project business cards (`SplitProjectCard` / `CardArtwork`) untouched.
- Existing content-strategy, content-pillar, and registry copy untouched.
- Deployments paused until final handwritten content updates are complete.

### Added (Cloudflare Integration)
- Configured `vinext` + Cloudflare Workers integration (`cloudflare.config.ts` with Worker name `abdulhadi-portfolio`, `vite.config.ts`, `dev:vinext`, `build:vinext`, `deploy:vinext` scripts).
- Upgraded `vitest` and `vite` to resolve peer dependencies with `0 vulnerabilities` before `vinext` setup.
- Updated `src/middleware.js` CSP (`'self' 'unsafe-inline'` for `script-src` and `style-src`) so Next.js client hydration, buttons, theme switcher, and `DecipherLogo` inline styles work reliably on localhost and deployed Workers.
