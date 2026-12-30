<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/decipher-wordmark-transparent.svg">
    <img src="docs/media/decipher-wordmark.svg" alt="DECIPHER" width="420" height="84">
  </picture>
</p>

<h3 align="center">Marketer by design BUT storyteller by passion - Content Strategy, Digital Marketing &amp; AI-Assisted Systems.</h3>

<p align="center">
  I am <strong>Abdul Hadi Lakhpatwala (Dani)</strong>, a marketing strategist based in Karachi. I devise contingency plans and data-backed content models which leave the guesswork in the archive. DECIPHER is my living digital business card, portfolio, command audit framework, hosted writing hub, and PDF dossier built around one rule: <strong>Rebuild, Rethink &amp; Rewire</strong>.
</p>

<p align="center">
  <a href="https://diocese-trees.github.io/portfolio-abdulhadi-workinprogress/">
    <img src="https://img.shields.io/badge/GitHub%20Pages-Live-047857?style=flat-square" alt="GitHub Pages Live">
  </a>
  <a href="https://abdulhadi-portfolio.emplowise.workers.dev">
    <img src="https://img.shields.io/badge/Cloudflare%20Workers-Deployed-f38020?style=flat-square" alt="Cloudflare Workers">
  </a>
  <a href="https://abdul-hadi-lakhpatwala.vercel.app">
    <img src="https://img.shields.io/badge/Vercel%20Canonical-Paused-6b7280?style=flat-square" alt="Vercel Canonical Paused">
  </a>
  <a href="./CHANGELOG.md">
    <img src="https://img.shields.io/badge/Release-v5.0.0-00FF41?style=flat-square&labelColor=050806" alt="Release v5.0.0">
  </a>
</p>

---

## Live Deployments &amp; Archive Links

| Target | Role | Link | Status |
| :--- | :--- | :--- | :--- |
| **GitHub Repository (`main`)** | Canonical source (`4e107f5`, v5.0.0) | [Diocese-trees/portfolio-abdulhadi-workinprogress](https://github.com/Diocese-trees/portfolio-abdulhadi-workinprogress) | Live |
| **GitHub Pages Mirror** | Static export deployment (`GITHUB_PAGES=1`) | [diocese-trees.github.io/portfolio-abdulhadi-workinprogress](https://diocese-trees.github.io/portfolio-abdulhadi-workinprogress/) | Live |
| **Cloudflare Workers (`vinext`)** | Full Next.js 16 App Router + `/api/*` edge deployment | [abdulhadi-portfolio.emplowise.workers.dev](https://abdulhadi-portfolio.emplowise.workers.dev) | Deployed (further deploys paused) |
| **Vercel Production** | Canonical SEO host (`robots.txt`, `sitemap.xml`, `metadataBase`) | [abdul-hadi-lakhpatwala.vercel.app](https://abdul-hadi-lakhpatwala.vercel.app) | Paused until final content updates |
| **Google Drive Backup (`v5.0`)** | Full v5.0 &amp; pre-v5.0 archive zips | [v5.0-release-2026-12-30_0726](https://drive.google.com/drive/folders/1AnKjFhrp7DAAC-lnwFC-Uqg3y6bK_jNi) | Archived |

---

## Thoughts Behind DECIPHER

I have learned that marketing changes at a rapid pace beyond control. BUT the delivery of an event's vision and reaching an audience for your products all boils down to a mix of emotion, intention, and a clean framework designed on data.

AI may help in many things, but keeping your audience hooked with your voice that is vastly different from how everyone sounds these days: let me tell your story.

- **Real, verifiable proof:** 3+ years diverse experience, 60,000+ real organic views, 2,000+ youth impacted, and teams of 5 - 50 led across Karachi.
- **Matrix identity without sacrificing clarity:** Default Matrix Dark (`#050806` / `#00FF41`) with White-on-Crimson (`#6B0B14`) and Clean Light (`#FFFFFF`) themes all passing WCAG 2.1 AA contrast, paired with the `winterbe` column-drop Matrix rain engine and speed presets (`0.5x`, `1x`, `1.8x`, `2.6x`).
- **Windows-taskbar navigation:** Buttonless flat links + a Start `Menu` popup anchored at the bottom so reading space stays uncluttered.
- **Honest by design:** `/api/contact` returns HTTP `503` when no email provider is configured and transparently opens your email app via `mailto:` rather than faking delivery.

---

## Visual Preview (`docs/media/`)

| Desktop Dark (`1440x900`) | Desktop Light (`1440x900`) |
| :---: | :---: |
| ![Desktop Dark](./docs/media/desktop-dark.png) | ![Desktop Light](./docs/media/desktop-light.png) |

| Mobile Dark (`375x812`) | Mobile Light (`375x812`) |
| :---: | :---: |
| ![Mobile Dark](./docs/media/mobile-dark.png) | ![Mobile Light](./docs/media/mobile-light.png) |

---

## 3D Sitemap (Layered Architecture)

```mermaid
flowchart TD
    subgraph L1["Layer 1: Public Experience"]
        Home["/ (Typed Hero, Socials, Websites, Marquee, Quotes)"]
        Work["/work (Work, 4 Your Brand Cards, Leap Skills, 3D Inspect)"]
        Proof["/proof (Single Video Player & 16:9 Grid)"]
        Writing["/writing (Blogs, Articles, Poetry + HTML/PDF/Reader Mode)"]
        About["/about (Written Story, 3 Photo Slots & Philosophies)"]
        Framework["/framework (4-Mode Command Audit Questionnaire)"]
        PDF["/pdf (Inline CV & Resume Viewer)"]
        Contact["/contact (Minimal Form & DECIPHER Business Card)"]
        Connect["/connect (Linktree Social Hub)"]
        Settings["/settings (Theme, Rain Speed, Cursor, Sound)"]
    end

    subgraph L2["Layer 2: Interactive UI & Components"]
        Shell["SiteShell (Bottom Windows Taskbar + Start Menu)"]
        Loader["CodSplashLoader (Loading -> Entering -> Welcome)"]
        Jump["CommandJump (Ctrl+K Quick Search)"]
        Matrix["MatrixRain (winterbe Engine) + CustomCursor"]
        RB["React Bits (CountUp, DecryptedText, LetterGlitch)"]
        Logo["DecipherLogo + SplitProjectCard (Protected)"]
    end

    subgraph L3["Layer 3: Serverless APIs & Security"]
        MW["src/middleware.js (SAMEORIGIN CSP Headers)"]
        ApiHealth["/api/health"]
        ApiPortfolio["/api/portfolio"]
        ApiContact["/api/contact (Honest 503/502 Fallback)"]
    end

    L1 --> Shell
    Shell --> Loader
    Shell --> Jump
    Shell --> Matrix
    Home --> RB
    Work --> Logo
    Contact --> ApiContact
    L1 --> MW
```

---

## Page-by-Page Breakdown

| Route | Component | Purpose |
| :--- | :--- | :--- |
| `/` | `src/app/page.jsx` | Typed hero (`Marketer by design BUT storyteller by passion`), positioning bio, proof metrics (`CountUp`), SocialShowcase, WebsiteShowcase, seamless boxless `BrandMarquee`, and 5 philosopher quotes |
| `/work` | `src/app/work/page.jsx` | Client work, 4 colored `Your Brand` credit cards, Projects (incl. Leap Skills), Live 3D Inspect drawer (`perspective(900px)`), and 3D Achievements & Awards |
| `/work/[id]` | `src/app/work/[id]/page.jsx` | 23 statically generated SSG case-study pages backed by `WHEN_DATA` and `src/data/media-manifest.js` |
| `/proof` | `src/app/proof/page.jsx` | Standalone video/image proof tab with `Single player` (`Prev`, `-10s`, `Play/Pause`, `+10s`, `Next`, `Fullscreen`) vs `Grid view` toggle |
| `/writing` | `src/app/writing/page.jsx` | Thumbnail writing hub filterable across Blogs, Articles & Poetry, readable in HTML, inline PDF, and full-screen Reader Mode (`+/-` text size) |
| `/about` | `src/views/OperatorPage.jsx` | Written story, track record, 3 curated `16:9` photo frames, and core marketing philosophies |
| `/framework` | `src/app/framework/page.jsx` | Command-driven live audit questionnaire (`/audit self`, `social`, `short-form`, `founder`) with clarity percentage & quote |
| `/pdf` | `src/views/IntelPage.jsx` | Inline CV & resume reader (`X-Frame-Options: SAMEORIGIN`) + Open Tab / Download buttons |
| `/contact` | `src/views/CommsPage.jsx` | Minimal form (`Who you are`, `Your query` dropdown, `Your message`) + DECIPHER digital Business Card |
| `/connect` | `src/app/connect/page.jsx` | Linktree-style social directory (Instagram, LinkedIn, Bluesky, Substack, Facebook, TikTok planned, WhatsApp, Call, Email) |
| `/settings` | `src/app/settings/page.jsx` | Theme polarity selector, Matrix rain toggle & speed presets (`0.5x` to `2.6x`), Custom cursor toggle, UI Sound, and Replay Loader |

---

## Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | Next.js `16.5` App Router + React `19` | File-based routing, 39 static/SSG pages, and dynamic API handlers |
| **Edge / Hosting** | GitHub Pages (`GITHUB_PAGES=1`), Cloudflare Workers (`vinext`), Vercel config | Multi-target deployment with static-export parity |
| **Motion & UI** | Framer Motion `12`, Lucide React, React Bits (`JS-CSS`) | `TypedText`, `CountUp`, `DecryptedText`, 3D Inspect tilt, custom cursor & scrollbar |
| **Canvas & Audio** | `winterbe`-based `MatrixRain.jsx` + Web Audio (`sound.js`) | Dynamic glyph rain with speed presets + delegated click UI tones |
| **Styling** | Custom CSS Design Tokens (`tokens.css`, `global.css`) | Tri-theme system (`dark`, `crimson`, `light`) passing WCAG 2.1 AA contrast |
| **Typography** | Self-hosted `.woff2` (`Cinzel`, `JetBrains Mono`, `Source Sans 3`, `Spectral`) | Zero external font requests |
| **Testing & QA** | Vitest `5.1.2` (`10/10` passing), Playwright smoke test, Gitleaks CI | Data integrity, CSP validation, route checks, and AWS-free enforcement |

---

## Live Repo Snapshot (Auto-Updated)

<!-- AUTO_README_METRICS:START -->
| Metric | Value | Source |
| :--- | :--- | :--- |
| Ongoing Brand Cards | 9 | `src/data/portfolio-registry.js` |
| Completed Brand Cards | 4 | `src/data/portfolio-registry.js` |
| Achievement Badges | 10 | `src/data/portfolio-registry.js` |
| Target Collaboration Tracks | 3 | `src/data/portfolio-registry.js` |
| Serverless Backend Endpoints | 3 (`api/contact.js`, `api/health.js`, `api/portfolio.js`) | `src/app/api/` |
| Pending WIP Media Slots | 10 | `src/data/media-slots.js` |
| Latest Lock Tag | `backup/pre-v5.0-2026-12-30` | `git tag` |
<!-- AUTO_README_METRICS:END -->

---

## Current Changes (v5.0.0) &amp; What Changed for End Users

- **Easier navigation:** Buttonless bottom Windows-taskbar nav + Start `Menu` popup, plus `Ctrl+K` Quick Jump search.
- **Working inline CVs (`/pdf`):** Resolved `X-Frame-Options: DENY` blocking so PDFs render directly inside `/pdf`.
- **Live Matrix animation + controls:** Rebuilt `MatrixRain` on `winterbe/github-matrix-screensaver` with `0.5x / 1x / 1.8x / 2.6x` speed presets in `/settings`.
- **Video player & Reader Mode:** Dedicated `/proof` Single Video Player (`±10s`, Next/Prev, Fullscreen) and `/writing` HTML / PDF / Reader Mode.
- **3D Inspect & Business Card:** Interactive 3D tilt on `/work` cards & awards, plus a minimal `/contact` form paired with the DECIPHER Business Card and `/connect` Linktree hub.

Full technical logs: [`CHANGELOG.md`](CHANGELOG.md), [`changes made.md`](changes%20made.md), [`chatlog.md`](chatlog.md), and [`report.md`](report.md).

---

## Known Limitations &amp; Open Issues

- **Pending handwritten content &amp; media:** Final campaign photos, video files, remaining past-project/achievement logos, Bluesky/Substack/Facebook handles, and additional blogs/poetry will replace placeholder slots when supplied.
- **Cloudflare `workers.dev` subdomain:** `abdulhadi-portfolio.emplowise.workers.dev` reflects the account-wide `emplowise` subdomain on Cloudflare; change it in Cloudflare Dashboard -> Workers &amp; Pages -> Overview -> Change, or attach a custom domain.
- **CSP `'unsafe-inline'` trade-off:** Allowed in `src/middleware.js` so Next.js 16 static chunks hydrate reliably on localhost and Workers.
- **Deployments paused:** Vercel canonical deploy and further Cloudflare redeploys remain paused until final handwritten content updates are merged.

---

## Documentation &amp; Archives

| Document / Folder | Description |
| :--- | :--- |
| [`CHANGELOG.md`](CHANGELOG.md) | Release history (v3.0.0 -> v5.0.0) |
| [`changes made.md`](changes%20made.md) | Timestamped file-by-file summary of v5.0 changes |
| [`chatlog.md`](chatlog.md) | Chronological session log with PKT timestamps |
| [`report.md`](report.md) | Living audit &amp; issue log (Issues 1-9 + v5.0 verification) |
| [`PROFESSIONAL_DATASET.md`](PROFESSIONAL_DATASET.md) | Canonical dataset extracted from 5 CVs, resumes &amp; LinkedIn export |
| [`brand/brand-kit/`](brand/brand-kit/) | DECIPHER wordmarks (crimson, transparent back-layer, serif refs, favicon) |
| [`dormant/`](dormant/) | Archived superseded docs &amp; duplicate media references |
| [`previous-versions/`](previous-versions/) | Full codebase archive zips (`v3.0`, `v3.1` pre-v5.0) |

---

## A Message from Abdul Hadi

> *(Reserved for Abdul Hadi's handwritten personal message.)*
