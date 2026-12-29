# DECIPHER - Abdul Hadi Lakhpatwala (Work in Progress)

I am Abdul Hadi Lakhpatwala (Dani), a marketer based in Karachi. I start every project with clear writing, honest copy, short-form video, and real-world events.

- **Live Cloudflare Workers:** https://abdulhadi-portfolio.emplowise.workers.dev *(deployments paused until final content updates)*
- **Live Vercel Production:** https://abdul-hadi-lakhpatwala.vercel.app *(paused)*
- **Live GitHub Pages Mirror:** https://diocese-trees.github.io/portfolio-abdulhadi-workinprogress/
- **Pre-Refine Snapshot & Pipeline Docs:** [REITERATION_PIPELINE.md](./REITERATION_PIPELINE.md)

> **Build Notice:** This repository is an active work in progress (v3.0.0, **Next.js 16 App Router**). Vercel deployment is intentionally paused until final handwritten content updates and media assets are added. See [CHANGELOG.md](./CHANGELOG.md), [report.md](./report.md), [PROFESSIONAL_DATASET.md](./PROFESSIONAL_DATASET.md), and [MEDIA_GUIDE.md](./MEDIA_GUIDE.md).

---

## Why I Built It This Way

I wanted a portfolio that behaves like my marketing work: straightforward, fast, and verifiable.

- **No fake urgency or inflated metrics:** Real numbers from my work so far: 3+ years in marketing, 31,000+ organic views across founder accounts and short videos, 700+ event signups, and teams of 30+ people led across Karachi.
- **Immediate interaction:** Clean Next.js App Router pages (`/`, `/about`, `/work`, `/tool`, `/pdf`, `/contact`), English-only copy, **Crimson**, **Light**, and **Dark** themes passing WCAG 2.1 AA contrast, and subtle **React Bits** components (`DecryptedText`, `CountUp`, `LetterGlitch`).
- **Honest contact delivery:** `/api/contact` returns HTTP `503`/`502` when no provider is configured or upstream fails, so the UI triggers an explicit `mailto:` fallback instead of reporting false success.

---

## What Changed for Visitors (End-User Highlights)

- **Cleaner, calmer reading experience:** Removed harsh glowing borders, unnecessary uppercase labels, and oversized hover jumps so your work and contact options stand out.
- **Readable across all 3 themes:** Verified WCAG 2.1 AA text contrast on **White on Red**, **Matrix Dark**, and **Clean Light** (including darkening green accents in Light mode for sharper legibility).
- **Direct, shareable pages:** Every section now has its own clean link (`/`, `/about`, `/work`, `/tool`, `/pdf`, `/contact`) instead of hash links, with aligned social-share previews.
- **Honest contact form:** If direct email delivery is unavailable, the site opens your email app with your message pre-filled instead of pretending the message was sent.
- **Subtle, respectful motion:** Added lightweight Matrix-inspired reveals (`DecryptedText`, `CountUp`, `LetterGlitch`) that respect `prefers-reduced-motion` settings.
- **Working buttons & themes:** Fixed security headers that temporarily blocked interactive buttons and theme switching.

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

- **Frontend:** Next.js `16` App Router, React `18.3.1`, Framer Motion, Lucide React, React Bits (`DecryptedText`, `CountUp`, `LetterGlitch`), self-hosted `.woff2` fonts (`public/fonts/`), and strict nonce-based CSP middleware (`src/middleware.js` + [vercel.json](./vercel.json)).
- **Backend (`src/app/api/`):** Route handlers (`/api/health`, `/api/contact`, `/api/portfolio`) integrated with [ProtocolContact.jsx](./src/components/ProtocolContact.jsx) and falling back cleanly to `mailto:` when unconfigured.
- **Docs & Living Audit:** [CHANGELOG.md](./CHANGELOG.md), [report.md](./report.md), [PROFESSIONAL_DATASET.md](./PROFESSIONAL_DATASET.md), and [src/data/media-manifest.js](./src/data/media-manifest.js).
- **Copy & Reiteration System:** Run `npm run backup:snapshot` before refining to push an immutable `snapshots/*` branch and `backup/*` tag to GitHub. GitHub Actions also enforces `npm run build`, `npm test`, 5-viewport Playwright E2E (`tests/e2e-smoke.mjs`), and Gitleaks (`ci.yml`).

```bash
npm install
npm run dev                  # Local dev server (http://localhost:5174)
npm test                     # Vitest unit, route & CSP checks (10/10 passing)
npm run build                # Production Next.js build (11/11 routes)
npm run start                # Production server (http://localhost:4175)
npm run backup:snapshot      # Create & push GitHub copy branch + backup tag
npm run readme:sync          # Refresh automated README metrics block
```
