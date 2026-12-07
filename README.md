# Abdul Hadi — DECIPHER Portfolio (Work in Progress)

> [!WARNING]
> **Active Work-in-Progress Build:** This repository (`portfolio-abdulhadi-workinprogress`) is an active development build and is **currently missing vital details, relevant images, and work samples** (including final campaign visuals, achievement badge artwork, event/team photography, splash briefing video, and complete case-study writeups). Structural slots (`MEDIA_GUIDE.md` & `src/data/media-slots.js`) mark where final media and details are being integrated.

Static React + Vite interactive portfolio (`v2.0.0`) with bilingual English / Urdu (`RTL`) support and a strict `Content-Security-Policy` build configuration.

---

## Missing Assets & Vital Details (In Progress)

The UI architecture and interactive flows are wired with explicit placeholders (`ImageSlot`) until final production materials are supplied:

- **Relevant Images & Photography:** Event/speaking photo (`public/assets/who-event-photo.jpg`), team/workshop photo (`public/assets/who-team-photo.jpg`), Karachi workspace visual (`public/assets/where-karachi-scene.jpg`), and campaign hero/sample visuals.
- **Work Samples & Reel Media:** Video thumbnails (`hvp-viral-reel-cover.jpg`, `absolutely-ai-film-cover.jpg`), 48-hour audit/deck sample (`how-audit-sample.jpg`), and full campaign screenshots inside project dossier drawers.
- **Achievement Badge Artwork:** Custom emblems/trophies for the 10 completed achievement badges (`NYA FUUAST`, `PLF`, `PIMEC 2025`, `Nexora`, `Tech Baithak's Freelancers Baithak`, `Optisphere Networks`, `CEGA Pakistan`, `Help International Welfare Trust`, `Federal Urdu University of Arts, Sciences & Technology`, and `Karachi's Sports Society`).
- **Briefing Video & Vital Copy:** Splash briefing video (`public/assets/cod-splash.mp4`) and expanded metrics, project outcomes, and client case-study copy in `src/data/portfolio-registry.js`.

---

## Current Implemented Architecture (`v2.0`)

- **Dual-Realm Entry (`DualLanding.jsx`):** Abstract Light Minimal and Matrix Tactical portals enforcing a **one-time theme selection** stored in `localStorage`.
- **Interactive COD Splash Briefing (`CodSplashLoader.jsx`):** Live Matrix rain backdrop, sweeping sonar radar with 5 interactive venture telemetry blips, an `88–108 MHz` frequency tuner & SVG oscilloscope wave, timed Marcus Aurelius quote, and `[ BOOST DECRYPT ]` / `[ SKIP LOADING ]` controls.
- **6-Section Game Menu Shell (`GameMenuShell.jsx`):** Static topbar with count-up metrics, `Ctrl+K` / `Cmd+K` **Quick Jump (`CommandJump.jsx`)**, English / Urdu (`RTL`) toggle, synthesized Web Audio UI sound toggle, and lazy-loaded views:
  1. `01 CAMPAIGN`: 9 ongoing brand cards (incl. `DECIPHER` dynamic card & `Mama's Nuggets`), 3 before/after teardowns, 4 completed brand cards, 10 filterable Achievement Badges, and 3 target brand cards, each opening a deep-linked `?item=` dossier drawer (`Prev` / `Next` / `Copy Link`).
  2. `02 OPERATOR`: Bio, portrait, credentials, and 4 core marketing problems solved.
  3. `03 MISSIONS`: 4-step workflow, interactive 60-second brand checkup, and free resources.
  4. `04 INTEL`: Downloadable Europass/Master CVs (`.pdf`), role resumes (`.pdf` + `.md`), and visual slot inventory.
  5. `05 COMMS`: Collaboration rules, sanitized inquiry form, social links, and live Karachi radar map (`PKT`).
  6. `06 SETTINGS`: Language switcher, tactical sound toggle, COD briefing replay, and read-only one-time theme lock indicator.
- **Strict Production CSP (`vite.config.js`):** Injects `script-src 'self'` CSP on production builds; `ErrorBoundary` wraps the root app in `src/main.jsx`.

---

## Local Development, Tests & Build

```bash
npm install
npm run dev      # Local dev server on http://127.0.0.1:5174
npm test         # Vitest unit & asset integrity suite
npm run build    # Production bundle output to dist/
```

GitHub Pages deployment workflow is configured in `.github/workflows/deploy.yml`.
