# Changelog

All notable changes to `decipher-portfolio` are documented here.

## [6.0.0] - 2026-12-30 13:22 PKT

### What Changed for End Users
- **Executive Home Architecture (`/`):** 5 clickable corporate hook tabs (`Q01` to `Q05`) dynamically switching the hero thesis and CTA, 4 Core Beliefs directly below, 1-tap WhatsApp DM, Instagram DM & CV links, `HeroAweStage` (interactive 6-face 3D Strategy Cube + 2D Matrix Psychology Word Art), dual opposing `LogoMarqueeStrips` (9 verified brand logos incl. Leap Skills + 7 target tracks), 7 Content Pillars, Philosophy Schools, Featured Brand Credit Cards, Audit CTA, Trophies preview, Live Websites, Socials, and a full-width `16:9` Bottom Showreel Stage.
- **Sticky Top Navbar & Solid 2027 Footer:** Replaced the bottom Windows taskbar with a sticky executive top header (untouched `<DecipherLogo />`, 9 primary routes, Theme switcher, Sound toggle, `/settings` shortcut, mobile menu) and solid `#080D0A` 2027 footer (`© 2027 Abdul Hadi · All Rights Reserved | MIT License | Social Icons`).
- **Multi-Font Glitch Preloader (`GlitchPreloader.jsx`):** Cycles `Orbitron`, `Courier Prime`, `Share Tech Mono`, and `Georgia` with RGB glitch ticks, untouched `<DecipherLogo />`, animated SVG heartbeat wavelength, philosopher/strategy quotes, session-once playback, `SKIP INTRO`, and on-demand replay via `/settings`.
- **Self-Hosted Matrix Movie Typography:** Installed `@fontsource/orbitron`, `@fontsource/courier-prime`, and `@fontsource/share-tech-mono` (zero `Plus Jakarta Sans`, zero external font dependencies, passes strict `font-src 'self'` CSP).
- **SSG Case Studies (`/work/[id]`) & Video Proof Stage (`/proof`):** Prerendered static HTML case studies (`generateStaticParams`) for all 13 active ventures and past campaigns with `16:9` drop-in cover slots; dedicated `proof-clips.js` (`9:16` reels + `16:9` AI short film) with Single Player + Grid View, keyboard arrows, and clean ready-to-post fallbacks.
- **Game-Like Popup Audit (`/framework`), Linktree (`/connect`) & MGS Codec Terminal (`/contact`):** 1-question-at-a-time modal diagnostic across 4 tracks (`A-D` / `1-4` / `Esc`, score out of 100, 3 fixes, pre-filled WhatsApp DM); centered `540px` solid mobile-first `/connect` page (MatrixRain off, 1-tap WhatsApp/IG/Email+Copy); 2-panel `FREQ 140.85 // ONLINE` `/contact` terminal wired to `/api/contact` + Web3Forms + honest `mailto:`/WhatsApp fallback.
- **Verbatim Writing Hub (`/writing`), Story & Pillars (`/about`), Inline CV Viewer (`/pdf`) & Settings (`/settings`):** Read-only author prose lock in `writing-entries.js` (zero em-dashes `U+2014`, 8-page `ART-001` PDF intact, Fullscreen Reader Mode `14px-26px`), `/about` with 3 `16:9` photo slots + 7 Content Pillars + Stoicism/Absurdism/Cynicism schools, 2-column inline `/pdf` viewer + Quick Text toggle, and bidirectional live `/settings` events.
- **Security, SEO/LLM Discovery & Hardened GitHub Pages Parity:** Single-source CSP in `src/middleware.js` (removed duplicate CSP from `vercel.json`), added `public/llms.txt` and `public/sitemap.xml`, added `withBasePath` normalization for GitHub Pages `/portfolio-abdulhadi-workinprogress/`, archived pre-v6 snapshot in `previous-versions/`, and upgraded `tests/core.test.js` (`7/7` v6.0 invariant suites).

## [5.0.0] - 2026-12-30 07:26 PKT

### What Changed for End Users
- **Bottom Windows-taskbar navigation:** Flat, buttonless taskbar links + Start `Menu` popup anchored cleanly at the bottom, leaving the top bar minimal.
- **Matrix Dark default + `winterbe` rain engine:** Authentic column-drop Matrix texture with fading trails and live speed presets (`0.5x Slow`, `1x Normal`, `1.8x Fast`, `2.6x Hyper`) in `/settings`.
- **Working inline CV/PDF viewer (`/pdf`):** Fixed `X-Frame-Options: SAMEORIGIN` and `frame-ancestors 'self'` so all CVs and resumes render directly inside the browser.
- **Minimal 3-Stage Loading Screen:** White-on-Black / Black-on-White `Loading -> Entering -> Welcome` sequence with quotes from Marcus Aurelius, Sun Tzu, Rumi, Diogenes, and Albert Camus.
- **New sections & upgraded UX:** Standalone `/proof` video player (`Single player` / `Grid view`, Play/Pause, +/-10s, Fullscreen), `/writing` with HTML/PDF/Reader Mode, `/framework` 4-mode command audit (`Self`, `Social Media`, `Short-Form`, `Founder's Audit`), minimal `/contact` + DECIPHER business card, `/connect` Linktree page, and 3D Inspect views on `/work`.
- **Visual cleanup:** Removed banned corner L-brackets and dashed `1:1` boxes; standardized `16:9` hover-animated frames; added Leap Skills & 4 colored `Your Brand` credit cards; updated copy & proof metrics (`3+ Years`, `60,000+`, `2,000+`, `5 - 50`).

## [3.0.0] - 2026-12-30

### What Changed for End Users
- **Easier to navigate & share:** Dedicated links for Home, About, Work, Audit Tool, PDFs, and Contact.
- **Sharper readability & contrast:** Every theme (White on Red, Matrix Dark, Clean Light) meets WCAG 2.1 AA contrast, with calmer borders, sentence-case headings, and consistent icons.
- **Reliable contact experience:** No false "Message sent" alerts: if a delivery provider is not connected, the form clearly opens your email app instead.
- **Interactive polish:** Subtle animated number counters, text reveal on scroll, and low-opacity ambient code texture, all respecting reduced-motion preferences.
- **Everything clickable again:** Fixed a security-header mismatch so buttons, theme switching, and the `DECIPHER` logo display and respond properly.

### Added
- **Next.js App Router migration** (`src/app/`): dedicated static routes for `/`, `/about`, `/work`, `/tool`, `/pdf`, `/contact` and dynamic API routes (`/api/health`, `/api/contact`, `/api/portfolio`).
- **CSP middleware** (`src/middleware.js`) and canonical SEO alignment (`https://abdul-hadi-lakhpatwala.vercel.app`).
- **Canonical Professional Dataset** (`PROFESSIONAL_DATASET.md`), **Living Audit Report** (`report.md`), **React Bits (`JS-CSS`) components**, and **`vinext` Cloudflare Workers integration** (`cloudflare.config.ts`).


## [6.2.0] - 2026-12-30 (LOCKED)

### Added
- **Multi-Track OST Player (`src/data/ost-playlist.js`, `src/components/SoundtrackPlayer.jsx`):** Normalized `Rob Dougan - Clubbed to Death (Kurayamino Variation)` (`44.1 kHz`, `-16 LUFS`, `-1.6 dB` peak, `6.79 MB`, stripped cover bloat), prev/next track controls, scrollable queue drawer, loop, seek, mute/volume, `preload="metadata"`, and immutable Vercel Edge caching (`max-age=31536000, immutable`).
- **Real CV & Resume PDFs (`public/docs/Abdul_Hadi_*.pdf`):** Replaced stub files with 4 byte-for-byte untouched originals (Digital Marketing & Content Strategist CV, HR Executive CV, LinkedIn Profile Export, Social Media Marketer Resume).
- **Connect Avatar & Linktree Redesign (`src/app/connect/page.jsx`):** Added monochrome illustrated portrait (`avatar-connect.jpg`), `Available on Demand`, updated discovery call bio, single-column stacked Linktree cards with proper icons for every social channel, and renamed `Live Ventures` to `My Websites`.
- **Metallic Chrome Business Card (`src/app/contact/page.jsx`):** Fixed proportional sizing, brushed chrome finish, removed city line, kept email-only contact form, and added QR code linking to `/connect`.
- **Moveable 3D Strategy Cube (`src/components/HeroAweStage.jsx`):** Full pointer/touch drag rotation with faces for `Marketing Strategist`, `Human Resource`, `Corporate Communications`, `Content Strategist`, `Playbooks`, and `DECIPHER`.
- **1:1 About Photo Gallery (`src/components/AboutPhotoGallery.jsx`):** Square frames with hover animations, Expand/View buttons, and lightbox modal.
- **Proof Images Tab (`src/app/proof/page.jsx`):** Removed teardowns context strip and added image proof buttons/filter.

### Changed
- **Themes:** Replaced Crimson with **B&W Matrix** (`#000000` / `#FFFFFF` monochrome); reshaped **Clean Light** into a distinct rounded editorial design language preserving credit cards, logo, and copy.
- **Landing (`/`):** Standalone executive questions + subtitle hero; moved 3D box + *What I Stand On* below hero; removed Credit Cards and Achievements from landing (dedicated to `/work`); added 16:9 screenshot grid for *Websites I Am Building*; renamed showreel to *My Message* with clean frame.
- **Target Brands Marquee:** Crumble Pakistan, Yuka Coffee, WWE, Ismail Global, Habib Bank, Habib Group of Companies.
- **ELITE:** Renamed `ELITE (TCN Wing)` to `ELITE`.
- **Global Cleanup:** Removed all UI `//` separators site-wide and anchored footer uniformly at the bottom with OST dock positioned cleanly above it (`bottom: 76px`).
- **Removed:** `.cloudflare/` build artifacts and `cloudflare.config.ts`.

### Verified
- `npm test`: `7/7` passing (`vitest v5.1.2`).
- `npm run build`: `29/29` routes compiled cleanly.
- Live Vercel production (`https://abdul-hadi-lakhpatwala.vercel.app`, `dpl_JE6znHtxkGFza5jeL1P1oyLydYeg`): `HTTP 200` on all routes, real PDFs, avatar, and immutable-cached soundtrack.
- Locked Git anchors: branch `backup/v6.2-locked`, tag `v6.2.0-locked` at `604e181`.
