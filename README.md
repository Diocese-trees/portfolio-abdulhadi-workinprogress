<h1 align="center">DECIPHER: Abdul Hadi Lakhpatwala (Work in Progress)</h1>

<h3 align="center">A personal portfolio that needs fixing, active feedback, and room to grow as my skills do.</h3>

<p align="center">
  I am Abdul Hadi Lakhpatwala (Dani), a marketer based in Karachi. This portfolio is a stark difference from my actual CV. My ambition is to mimic the old DVD visuals of <em>The Matrix</em> franchise alongside my uncooked idea of <strong>Decipher</strong>, the answer to my problem statement <strong>D I S C R E E T</strong>. Right now it is a mess, and it will be updated as my skills increase.
</p>

<p align="center">
  <a href="https://abdul-hadi-lakhpatwala.vercel.app"><img src="https://img.shields.io/badge/Vercel%20Production-Live-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel Live"></a>
  <a href="https://diocese-trees.github.io/portfolio-abdulhadi-workinprogress/"><img src="https://img.shields.io/badge/GitHub%20Pages-Mirror-1f2937?style=flat-square&logo=githubpages&logoColor=white" alt="GH Pages Mirror"></a>
  <a href="https://github.com/Diocese-trees/portfolio-abdulhadi-workinprogress"><img src="https://img.shields.io/badge/Status-Active%20WIP-d97706?style=flat-square&logo=github&logoColor=white" alt="Active WIP"></a>
</p>

---

## Live Deployments & Docs

| Surface | URL / Path | Note |
| :--- | :--- | :--- |
| **Vercel Production** | [abdul-hadi-lakhpatwala.vercel.app](https://abdul-hadi-lakhpatwala.vercel.app) | Primary live build |
| **GitHub Pages Mirror** | [diocese-trees.github.io/portfolio-abdulhadi-workinprogress](https://diocese-trees.github.io/portfolio-abdulhadi-workinprogress/) | Static fallback mirror |
| **Pre-Refine Snapshot & Pipeline Docs** | [REITERATION_PIPELINE.md](./REITERATION_PIPELINE.md) | Backup & iteration rules |
| **WIP Media Slots** | [MEDIA_GUIDE.md](./MEDIA_GUIDE.md) | Missing photos, thumbnails, and badges |

> **Build Notice:** This repository is an active work in progress. The interactive portfolio, theme polarity modes, strict CSP, and Vercel serverless endpoints are live, while final campaign photos, reel thumbnails, achievement badge emblems, and detailed case-study writeups are still being added to their placeholder slots in [MEDIA_GUIDE.md](./MEDIA_GUIDE.md).

---

## The 60-second tour

- **No fake urgency or inflated metrics:** Real numbers from my work so far: 3+ years in marketing, 31,000+ organic views across founder accounts and short videos, 700+ event signups, and teams of 30+ people led across Karachi.
- **Immediate interaction:** Opening the site lands straight inside the section menu (`#menu`) with zero blocking popups, quick keyboard search (`Ctrl+K`), and instant switching across **Light**, **Dark**, and **True AMOLED (`#000000`)** themes.
- **Matrix DVD ambition:** Built toward an old-school *Matrix* DVD menu visual feel, with active feedback welcome while the design and copy catch up to my actual CV.

---

## Live Repo Snapshot (Auto-Updated)

<!-- AUTO_README_METRICS:START -->
| Metric | Value | Source |
| :--- | :--- | :--- |
| Ongoing Brand Cards | 9 | `src/data/portfolio-registry.js` |
| Completed Brand Cards | 4 | `src/data/portfolio-registry.js` |
| Achievement Badges | 10 | `src/data/portfolio-registry.js` |
| Target Collaboration Tracks | 3 | `src/data/portfolio-registry.js` |
| Serverless Backend Endpoints | 3 (`api/contact.js`, `api/health.js`, `api/portfolio.js`) | `api/` |
| Pending WIP Media Slots | 10 | `src/data/media-slots.js` |
| Latest Lock Tag | `backup/locked-portfolio` | `git tag` |
<!-- AUTO_README_METRICS:END -->

*(Updated automatically by `.github/workflows/auto-readme-refresh.yml` via `node scripts/refresh-readme.mjs` whenever data, API endpoints, or packages change.)*

---

## Visual Preview (`docs/media/`)

| Desktop Dark (`1440x900`) | Desktop Light (`1440x900`) |
| :---: | :---: |
| ![Desktop Dark](./docs/media/desktop-dark.png) | ![Desktop Light](./docs/media/desktop-light.png) |

| Mobile Dark (`375x812`) | Mobile Light (`375x812`) |
| :---: | :---: |
| ![Mobile Dark](./docs/media/mobile-dark.png) | ![Mobile Light](./docs/media/mobile-light.png) |

---

## What Is Still Missing (Active WIP)

- **Photos:** Event and speaking photo (`who-event-photo.jpg`), team photo (`who-team-photo.jpg`), Karachi workspace visual (`where-karachi-scene.jpg`), and campaign highlights.
- **Work Samples:** Reel cover (`hvp-viral-reel-cover.jpg`), 60-second AI short film cover (`absolutely-ai-film-cover.jpg`), audit preview (`how-audit-sample.jpg`), and project dossier previews.
- **Badge Art & Copy:** Custom trophy emblems for all 10 Achievement Badges (`public/assets/badges/<id>.png`) and expanded case-study copy.

---

## Architecture, Backend & Automation

- **Frontend:** React `18.3.1`, Vite `5.4.10`, self-hosted `.woff2` fonts (`public/fonts/`), HTML5 Canvas (`MatrixRain.jsx`), Web Audio synth (`sound.js`), and strict `script-src 'self'` + `style-src 'self'` CSP in [vercel.json](./vercel.json) and [vite.config.js](./vite.config.js).
- **Backend (`api/`):** Vercel serverless endpoints (`/api/health`, `/api/contact`, `/api/portfolio`) integrated with [ProtocolContact.jsx](./src/components/ProtocolContact.jsx) and falling back cleanly to `mailto:` on static-only hosts.
- **Copy & Reiteration System:** Run `npm run backup:snapshot` before refining to push an immutable `snapshots/*` branch and `backup/*` tag to GitHub. GitHub Actions also enforces `npm run build`, `npm test`, 5-viewport Playwright E2E (`tests/e2e-smoke.mjs`), and Gitleaks (`ci.yml`).

```bash
npm install
npm run dev                  # Local dev server (http://127.0.0.1:5174)
npm test                     # Vitest unit, API & CSP checks
npm run build                # Production build -> dist/
node tests/e2e-smoke.mjs     # 5-viewport headless Chromium smoke test
npm run backup:snapshot      # Create & push GitHub copy branch + backup tag
npm run readme:sync          # Refresh automated README metrics block
```
