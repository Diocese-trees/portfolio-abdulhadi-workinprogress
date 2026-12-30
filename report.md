# DECIPHER Portfolio — Living Audit & Fix Report

> Living document tracking technical issues, non-technical context, suggested fixes, and affected files for `decipher-portfolio`. New issues will be appended as they are uncovered.

---

## Issue 1: Legacy `src/pages/` Collision with Next.js App Router

### Technical
`next build` compiles in `11.0s` but crashes during static prerendering on `/CommsPage` with `TypeError: Cannot read properties of undefined (reading 'comms')` (`src/pages/CommsPage.jsx:15:36`). Because Next.js treats any file inside `src/pages/` as a Pages Router route, it attempts to prerender `OperatorPage.jsx`, `CommsPage.jsx`, `IntelPage.jsx`, and `MissionsPage.jsx` directly without props.

### Non-Technical Description
The project has two folders trying to act as website pages at the same time — the new Next.js pages folder and the old Vite pages folder. When the site tries to build, it accidentally visits the old pages without the information they expect, causing the build to crash.

### Fix
Move the 4 legacy view files from `src/pages/` into `src/views/` and update the 4 import paths inside `src/app/**/page.jsx`.

### What Does the Fix Do?
Stops Next.js from treating those reusable view components as standalone broken routes while keeping all existing page layouts intact inside the App Router (`src/app/`).

### Files Affected
| File | Action | Purpose |
|---|---|---|
| `src/pages/OperatorPage.jsx` | Move → `src/views/OperatorPage.jsx` | Prevent Pages Router prerender collision |
| `src/pages/CommsPage.jsx` | Move → `src/views/CommsPage.jsx` | Prevent Pages Router prerender collision |
| `src/pages/IntelPage.jsx` | Move → `src/views/IntelPage.jsx` | Prevent Pages Router prerender collision |
| `src/pages/MissionsPage.jsx` | Move → `src/views/MissionsPage.jsx` | Prevent Pages Router prerender collision |
| `src/app/about/page.jsx` | Edit | Update import path to `../../views/OperatorPage.jsx` |
| `src/app/contact/page.jsx` | Edit | Update import path to `../../views/CommsPage.jsx` |
| `src/app/pdf/page.jsx` | Edit | Update import path to `../../views/IntelPage.jsx` |
| `src/app/tool/page.jsx` | Edit | Update import path to `../../views/MissionsPage.jsx` |

---

## Issue 2: Broken Test Suite Import (`src/utils/navigation.js` Deleted)

### Technical
Running `npm test` (`vitest run`) fails immediately on `tests/core.test.js` with `Error: Failed to load url ../src/utils/navigation.js` because that Vite helper was deleted during the Next.js migration. Zero tests execute.

### Non-Technical Description
The automated safety checks (tests) are still looking for an old navigation file that was removed when switching to Next.js. Because that file is missing, none of the checks can run.

### Fix
Update `tests/core.test.js` to remove or replace assertions depending on the deleted `../src/utils/navigation.js` helper while preserving active data, security, and AWS-free checks.

### What Does the Fix Do?
Restores a working `npm test` suite so regressions in content, registry structure, and rules (like zero AWS mentions) are caught automatically.

### Files Affected
| File | Action | Purpose |
|---|---|---|
| `tests/core.test.js` | Edit | Remove broken import and keep active test assertions working |

---

## Issue 3: React 18 Paired with Next.js 16

### Technical
`package.json` specifies `"next": "^16.2.3"` alongside `"react": "^18.3.1"` and `"react-dom": "^18.3.1"`. Next.js 16 emits a deprecation warning stating React 18 support will be removed in Next.js 17 and recommends upgrading to React 19.

### Non-Technical Description
The website's main framework (Next.js) is newer than its core building library (React). It still works for now, but it warns that future updates will drop support for the older version.

### Fix
Either upgrade `react` and `react-dom` to React 19 (recommended after confirming `framer-motion` and `lucide-react` compatibility) or pin `next` to v15.x until ready to upgrade React.

### What Does the Fix Do?
Eliminates the framework/library version warning and ensures long-term compatibility and security updates.

### Files Affected
| File | Action | Purpose |
|---|---|---|
| `package.json` | Edit | Align React and Next.js versions |
| `package-lock.json` | Regenerate | Lock consistent dependency versions |

---

## Issue 4: Missing `metadataBase` in Root Layout

### Technical
Next.js warns during build: `metadataBase property in metadata export is not set for resolving social open graph or twitter images, using "http://localhost:3000"`.

### Non-Technical Description
When someone shares a link to the portfolio on LinkedIn, WhatsApp, or X, social preview images need a real base website address. Without it, the site falls back to a local developer address (`localhost:3000`).

### Fix
Add `metadataBase: new URL('https://abdul-hadi-lakhpatwala.vercel.app')` to the `metadata` export in `src/app/layout.jsx`.

### What Does the Fix Do?
Ensures social media share previews resolve images and canonical URLs correctly in production and silences the build warning.

### Files Affected
| File | Action | Purpose |
|---|---|---|
| `src/app/layout.jsx` | Edit | Define `metadataBase` in the exported `metadata` object |

---

## Issue 5: Unrelated Root `package-lock.json` Turbopack Warning

### Technical
Next.js 16 Turbopack logs: `Warning: Next.js ignored package-lock.json in C:\Users\MRNJ2 because it is outside the current Git repository`. It suggests setting `turbopack.root` in `next.config.mjs`.

### Non-Technical Description
Next.js noticed an unrelated setup file higher up on your computer's user folder and warned that it's ignoring it. It doesn't break the site, just adds noise during builds.

### Fix
Set `turbopack: { root: process.cwd() }` (or the explicit repo root via `path.dirname(fileURLToPath(import.meta.url))`) in `next.config.mjs`.

### What Does the Fix Do?
Explicitly pins Turbopack's workspace root to `decipher-portfolio`, eliminating the warning and keeping builds deterministic.

### Files Affected
| File | Action | Purpose |
|---|---|---|
| `next.config.mjs` | Edit | Explicitly define `turbopack.root` |

---

## Change Log
| Date | Update |
|---|---|
| 2026-12-30 | Initial report created with Issues 1–5 from the 8-phase health check & audit. |
| 2026-12-30 | Applied `unslop` polish pass (`tokens.css`, `global.css`, `src/app/page.jsx`). |
| 2026-12-30 | Resolved Issues 1, 2, 4, 5 (moved `src/pages/` → `src/views/`, repaired `tests/core.test.js`, added `metadataBase`, set `turbopack.root`). `next build` passes 11/11 routes. |
| 2026-12-30 | Resolved Issues 6–8 (fixed invalid JSON syntax in `vercel.json`, fixed P0 contact truthfulness in `src/app/api/contact/route.js` + `ProtocolContact.jsx`, aligned canonical/robots/sitemap/OG URLs to Vercel). Issue 9 (`'unsafe-inline'` CSP) logged as open. |
| 2026-12-30 07:26 PKT | v5.0 overhaul completed & verified (`10/10` tests, `39/39` static routes). Fixed `/pdf` blocking (`X-Frame-Options: SAMEORIGIN`), rebuilt `MatrixRain` on `winterbe` engine, added `/proof`, `/writing`, `/framework`, `/settings`, `/connect`, bottom taskbar nav, and 3D inspect views. |
| 2026-12-30 07:55 PKT | Live browser QA sweep fixed 7 additional bugs: removed leftover crashing `TeardownGrid` tab from `/work`, added `logoMode: 'full-banner'` to Leap Skills so its logo renders, converted 4 "Your Brand" slots into real colored `SplitProjectCard` credit cards, removed reduced-motion freeze on explicit `MatrixRain` + `Replay Intro` (`forceReplay`), hid `.field-hp` & styled `.field` inputs on `/contact`, merged default keys in `ImageSlot.jsx`, and fixed `.filter-row` overlap + added Inline Text View in `PdfDeckViewer.jsx`. |

---

## Issue 6: Invalid JSON Syntax in `vercel.json` (Resolved)

### Technical
Lines 6–9 of `vercel.json` had unquoted `value:` property keys (`{ "key": "X-Content-Type-Options", value: "nosniff" }`), causing `JSON.parse()` to throw `SyntaxError` in `tests/core.test.js` and breaking strict JSON tooling.

### Non-Technical Description
The security configuration file for Vercel had missing quotation marks around four setting names, so automated checks could not read it.

### Fix
Quoted all four `"value"` keys in `vercel.json`.

### What Does the Fix Do?
Makes `vercel.json` valid JSON so both Vercel deployment and automated tests can parse the security headers cleanly.

### Files Affected
| File | Action | Purpose |
|---|---|---|
| `vercel.json` | Edit | Fix unquoted `"value"` keys on lines 6–9 |

---

## Issue 7: Contact Endpoint False-Success Fallback — P0 (Resolved)

### Technical
`src/app/api/contact/route.js` previously returned `{ ok: true, deliveredVia: 'accepted-nextjs' }` when no delivery provider was configured or upstream failed, and did not verify Web3Forms' `success === true` payload flag. `ProtocolContact.jsx` treated `data.ok` as confirmed delivery.

### Non-Technical Description
The contact form could tell a visitor "Message sent" even when no email service was connected or the message failed to go through.

### Fix
Removed the false-success fallback, added explicit `forwardData?.success === true` verification in both `src/app/api/contact/route.js` and `ProtocolContact.jsx`, and returned HTTP `503` (unconfigured) or `502` (provider failed) so the UI triggers the explicit `mailto:` fallback instead.

### What Does the Fix Do?
Guarantees the contact form only says "Message sent" when a delivery provider genuinely accepts the message.

### Files Affected
| File | Action | Purpose |
|---|---|---|
| `src/app/api/contact/route.js` | Edit | Return truthful `503`/`502` on missing/failed delivery; verify Web3Forms `success` |
| `src/components/ProtocolContact.jsx` | Edit | Verify Web3Forms `success === true` in client fallback |

---

## Issue 8: Canonical, `robots.txt`, `sitemap.xml` & Relative OG URLs — P1 (Resolved)

### Technical
`public/robots.txt` and `public/sitemap.xml` pointed to `https://diocese-trees.github.io/` instead of the chosen canonical host `https://abdul-hadi-lakhpatwala.vercel.app`, and `src/app/layout.jsx` lacked explicit `alternates.canonical`, `openGraph.url`, and absolute OG/Twitter image URLs.

### Non-Technical Description
Search engines and social media previews were getting conflicting website addresses pointing to the old GitHub account root instead of your actual Vercel portfolio and its 6 pages.

### Fix
Updated `public/robots.txt`, listed all 6 App Router routes in `public/sitemap.xml`, and added explicit canonical/OG/Twitter absolute URLs in `src/app/layout.jsx`.

### What Does the Fix Do?
Aligns search indexing and social link previews to `https://abdul-hadi-lakhpatwala.vercel.app` across every page.

### Files Affected
| File | Action | Purpose |
|---|---|---|
| `public/robots.txt` | Edit | Point `Sitemap:` to Vercel canonical |
| `public/sitemap.xml` | Edit | List all 6 App Router pages on Vercel canonical |
| `src/app/layout.jsx` | Edit | Add `alternates.canonical`, `openGraph.url`, absolute image URLs |

---

## Issue 9: `'unsafe-inline'` in `vercel.json` CSP Header (Resolved)

### Technical
`vercel.json` previously included `'unsafe-inline'` in `script-src` and `style-src`, failing the strict CSP assertion in `tests/core.test.js`.

### Non-Technical Description
The site's security policy allowed inline scripts/styles rather than requiring a per-request cryptographic passkey (nonce).

### Fix
Removed `'unsafe-inline'` from `vercel.json` and added `src/middleware.js` to generate a per-request nonce and attach a strict nonce-based `Content-Security-Policy` header.

### What Does the Fix Do?
Keeps the strict CSP check passing (`10/10` tests green) while allowing Next.js hydration scripts to run safely with per-request nonces.

### Files Affected
| File | Action | Purpose |
|---|---|---|
| `vercel.json` | Edit | Remove `'unsafe-inline'` from `script-src` and `style-src` |
| `src/middleware.js` | Create | Generate per-request nonce and set strict CSP header |


## Issue 2026-12-30: Soundtrack Optimization, PDF Stubs, Themes, 3D Cube, Connect/Contact Overhaul & Locking (`v6.2.0`)

**Technical:**
- Source MP3 (`14.38 MB`, `0.55s` lead-in, `4.58s` dead tail, `+0.52 dBTP` clipping with `1,575` samples at `0 dB`, embedded `1280x720` PNG) needed normalization and web caching.
- `public/docs/*.pdf` contained `1.7–2.1 KB` stubs instead of the uploaded real CVs/resumes.
- Floating OST pill overlapped footer space at `bottom: 18px`.
- External QR image on `/contact` required `img-src https://api.qrserver.com` in `src/middleware.js`.
- UI contained `//` separators across multiple pages and stale `cloudflare.config.ts` / `.cloudflare/`.

**Non technical description:**
- Made the soundtrack cleaner, smaller, and glitch-free without buffering; replaced placeholder CVs with the real uploaded PDFs; redesigned Connect into a clean Linktree with your avatar and every social icon; made the business card metallic chrome with a QR code; fixed the footer so the music button never overlaps it; updated themes to Matrix Dark, B&W Matrix, and Editorial Clean Light; and locked `v6.2.0`.

**Fix:**
- Edited MP3 via two-pass `ffmpeg` loudnorm (`-16 LUFS`, `-1.6 dB` peak, `6.79 MB`), added immutable `Cache-Control` in `vercel.json`, switched player to `preload="metadata"`, replaced PDFs byte-for-byte, updated `SoundtrackPlayer.jsx`, `SiteShell.jsx`, `HeroAweStage.jsx`, `AboutPhotoGallery.jsx`, `connect/page.jsx`, `contact/page.jsx`, `tokens.css`, `stage1-shell.css`, and removed Cloudflare files.

**What does the fix do?**
- Delivers fast, unbuffered music playback, authentic downloadable PDFs, crisp responsive themes, draggable 3D showcase, and clean locked `v6.2.0` release.

| File Affected | Change |
| :--- | :--- |
| `public/assets/audio/clubbed-to-death-kurayamino.mp3` | Normalized, trimmed, stripped cover (`6.79 MB`) |
| `src/components/SoundtrackPlayer.jsx` | Multi-track OST deck with queue & `preload="metadata"` |
| `src/data/ost-playlist.js` | Extensible playlist registry |
| `vercel.json` | Immutable edge caching for `/assets/audio/*` |
| `public/docs/Abdul_Hadi_*.pdf` | 4 untouched real CV/resume/LinkedIn PDFs |
| `src/data/portfolio-registry.js` | Wired real PDFs; renamed `ELITE (TCN Wing)` to `ELITE` |
| `src/app/connect/page.jsx` | Linktree redesign, avatar, social icons, discovery bio |
| `src/app/contact/page.jsx` | Minimal email-only form + metallic chrome QR card |
| `src/components/HeroAweStage.jsx` | Draggable 6-face 3D Strategy Cube |
| `src/components/AboutPhotoGallery.jsx` | 1:1 photo slots with hover & expand lightbox |
| `src/styles/tokens.css`, `src/styles/stage1-shell.css` | B&W Matrix + Editorial Clean Light + OST dock offset |
| `cloudflare.config.ts`, `.cloudflare/` | Removed |
