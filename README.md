<p align="center">
  <img src="docs/media/decipher-wordmark.svg" alt="DECIPHER" width="420" height="84">
</p>

<h3 align="center">Marketer by Design, Storyteller by Passion - Digital Marketing, Content Strategy &amp; AI-Assisted Systems.</h3>

<p align="center">
  I am <strong>Abdul Hadi Lakhpatwala (Dani)</strong>, a marketer based in Karachi. I start every project with clear writing, honest copy, short-form video, and real-world events. DECIPHER is my living digital business card, portfolio, hosted tool, and PDF dossier hub built around a single philosophy: <strong>Rebuild, Rethink &amp; Rewire</strong>.
</p>

<p align="center">
  <a href="https://abdulhadi-portfolio.emplowise.workers.dev">
    <img src="https://img.shields.io/badge/Cloudflare%20Workers-Live-f38020?style=flat-square" alt="Cloudflare Workers Live">
  </a>
  <a href="https://abdul-hadi-lakhpatwala.vercel.app">
    <img src="https://img.shields.io/badge/Vercel%20Production-Paused-6b7280?style=flat-square" alt="Vercel Production Paused">
  </a>
  <a href="https://diocese-trees.github.io/portfolio-abdulhadi-workinprogress/">
    <img src="https://img.shields.io/badge/GitHub%20Pages-Mirror-047857?style=flat-square" alt="GitHub Pages Mirror">
  </a>
  <a href="./CHANGELOG.md">
    <img src="https://img.shields.io/badge/Release-v3.0.0-6B0B14?style=flat-square" alt="Release v3.0.0">
  </a>
</p>

---

## Live Deployments &amp; Targets

| Target | Role | URL | Status |
| :--- | :--- | :--- | :--- |
| **Cloudflare Workers (`vinext`)** | Full Next.js 16 App Router + `/api/*` endpoints | [abdulhadi-portfolio.emplowise.workers.dev](https://abdulhadi-portfolio.emplowise.workers.dev) | Deployed (further deploys paused) |
| **Vercel Production** | Canonical SEO host (`robots.txt`, `sitemap.xml`, `metadataBase`) | [abdul-hadi-lakhpatwala.vercel.app](https://abdul-hadi-lakhpatwala.vercel.app) | Paused until final content updates |
| **GitHub Pages Mirror** | Static backup mirror | [diocese-trees.github.io/portfolio-abdulhadi-workinprogress](https://diocese-trees.github.io/portfolio-abdulhadi-workinprogress/) | Mirror (needs static-export update) |
| **Localhost Preview** | Local production build (`next start -p 4175`) | `http://localhost:4175` | Local dev/QA |

---

## Thoughts Behind DECIPHER

I wanted a portfolio that behaves like my marketing work: straightforward, fast, and verifiable.

- **No fake urgency or inflated metrics:** Real numbers from my work so far: 3+ years diverse experience, 60,000+ real organic views, 2,000+ youth impacted, and teams of 5 - 50 led across Karachi.
- **Matrix identity without sacrificing clarity:** White-on-Crimson (`#6B0B14`), Matrix Dark (`#050806` / `#00FF41`), and Clean Light (`#FFFFFF`) themes all pass **WCAG 2.1 AA** contrast so visitors can read effortlessly without fighting the interface.
- **Honest by design:** If a direct email provider is not configured, the contact form never fakes "Message sent" - it transparently returns `503` and opens your email app with your message pre-filled.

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
        Home["/ (Home & Showreel)"]
        Work["/work (Work & Live Websites)"]
        About["/about (Story, Pillars & Credentials)"]
        Tool["/tool (60-Second Audit Tool)"]
        PDF["/pdf (Hosted CVs & Resumes)"]
        Contact["/contact (Honest Contact & Availability)"]
    end

    subgraph L2["Layer 2: Interactive UI & Components"]
        Shell["SiteShell (Theme Switcher + Sound + Nav)"]
        RB["React Bits (DecryptedText, CountUp, LetterGlitch)"]
        Logo["DecipherLogo (Protected SVG Wordmark)"]
        Cards["SplitProjectCard / CardArtwork (Protected)"]
        Media["media-manifest.js (Additive Gallery Slots)"]
    end

    subgraph L3["Layer 3: Serverless APIs & Security"]
        MW["src/middleware.js (CSP Headers)"]
        ApiHealth["/api/health"]
        ApiPortfolio["/api/portfolio"]
        ApiContact["/api/contact (503/502 Honest Fallback)"]
    end

    Home --> Work
    Home --> About
    Home --> Tool
    Home --> PDF
    Home --> Contact

    L1 --> Shell
    Home --> RB
    Work --> Cards
    Work --> Media
    Shell --> Logo

    Contact --> ApiContact
    Home --> ApiPortfolio
    L1 --> MW
```

---

## Page-by-Page Breakdown

| Route | Component | Purpose |
| :--- | :--- | :--- |
| [`01`] `/` | `src/app/page.jsx` | Typed hero & positioning copy, proof metrics, SocialShowcase, WebsiteShowcase, boxless `BrandMarquee`, philosopher quotes |
| [`02`] `/work` | `src/app/work/page.jsx` | Client work, 4 colored `Your Brand` credit cards, Projects (incl. Leap Skills), Live 3D Inspect drawer, Achievements & 3D Awards |
| [`03`] `/proof` | `src/app/proof/page.jsx` | Standalone video/image proof with `Single player` (±10s, Next/Prev, Fullscreen) vs `Grid view` toggle |
| [`04`] `/writing` | `src/app/writing/page.jsx` | Clean thumbnail writing hub viewable in HTML, inline PDF, and distraction-free Reader Mode |
| [`05`] `/about` | `src/views/OperatorPage.jsx` | Written story, track record, 3 curated `16:9` photo frames, and core philosophies |
| [`06`] `/framework` | `src/app/framework/page.jsx` | Command-driven 4-mode audit questionnaire (`/audit self`, `social`, `short-form`, `founder`) + quote |
| [`07`] `/pdf` | `src/app/pdf/page.jsx` → `src/views/IntelPage.jsx` | Inline PDF dossier viewer (`X-Frame-Options: SAMEORIGIN`) + Markdown resume/CV downloads |
| [`08`] `/contact` | `src/app/contact/page.jsx` → `src/views/CommsPage.jsx` | Minimal contact form (`Who you are`, `Your query`, `Your message`) + DECIPHER Business Card |
| `Menu` `/connect` | `src/app/connect/page.jsx` | Linktree-style social hub (Instagram, LinkedIn, Bluesky, Substack, Facebook, TikTok planned, WhatsApp, Call, Email) |
| `⚙` `/settings` | `src/app/settings/page.jsx` | Theme polarity, Matrix rain toggle & speed presets, Custom cursor toggle, UI Sound, Replay intro loader |

---

## Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | Next.js `16` App Router + React `19` (upgraded via `vinext`) | File-based routing, static pages, and dynamic API routes |
| **Edge / Deployment** | Cloudflare Workers (`vinext` + `@cloudflare/vite-plugin`), Vercel config | Full-stack serverless Workers deployment (`abdulhadi-portfolio`) |
| **Motion & UI** | Framer Motion `12`, Lucide React, React Bits (`JS-CSS`) | `DecryptedText`, `CountUp`, `LetterGlitch`, scroll progress, reduced-motion support |
| **Styling** | Custom CSS Design Tokens (`tokens.css`, `global.css`) | Tri-theme system (`crimson`, `dark`, `light`) passing WCAG 2.1 AA contrast |
| **Typography** | Self-hosted `.woff2` (`Cinzel`, `JetBrains Mono`, `Source Sans 3`, `Spectral`) | Zero external font requests |
| **Testing & QA** | Vitest (`10/10` passing), Playwright smoke test, Gitleaks CI | Data integrity, CSP validation, route checks, and AWS-free enforcement |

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
| Latest Lock Tag | `backup/locked-portfolio` | `git tag` |
<!-- AUTO_README_METRICS:END -->

---

## Current Changes (v3.0.0) &amp; What Changed for End Users

- **Easier to navigate & share:** Dedicated links for `/`, `/about`, `/work`, `/tool`, `/pdf`, and `/contact`, with aligned canonical SEO metadata (`https://abdul-hadi-lakhpatwala.vercel.app`).
- **Cleaner, calmer reading experience:** Applied `unslop` polish pass (quiet neutral hairlines in dark mode, sentence-case UI labels, `16px` Lucide icons, removed colored glows and heavy hover jumps).
- **Accessible contrast:** Darkened `--dc-emerald` in Light mode (`#059669` -> `#047857`, `5.48:1` WCAG AA) so all 18 checked token pairs pass.
- **Honest contact experience:** Removed false-success fallback in `/api/contact`; returns `503`/`502` when unconfigured or failed so the UI launches `mailto:` transparently.
- **Interactive polish:** Wired React Bits `DecryptedText`, `CountUp`, and `LetterGlitch` into the homepage.
- **Working buttons & themes:** Fixed `src/middleware.js` CSP (`'self' 'unsafe-inline'`) so Next.js client hydration, buttons, theme switching, and the `DECIPHER` logo work properly.

Full technical breakdown: [CHANGELOG.md](./CHANGELOG.md) and [report.md](./report.md).

---

## Known Limitations &amp; Open Issues

- **Pending handwritten content &amp; media:** Final campaign photos, reel thumbnails, achievement badge emblems, and copy refinements will be added once the handwritten content document is supplied (tracked in [PROFESSIONAL_DATASET.md](./PROFESSIONAL_DATASET.md) and `src/data/media-manifest.js`).
- **Cloudflare `workers.dev` subdomain:** The current Worker URL includes `.emplowise.workers.dev` because `emplowise` is the account-wide subdomain on Cloudflare. Change it in Cloudflare Dashboard -> Workers &amp; Pages -> Overview -> Change, or attach a custom domain.
- **GitHub Pages mirror workflow:** `.github/workflows/deploy.yml` still expects Vite's `dist/` output and needs a Next.js static export (`output: 'export'`) before re-enabling Pages auto-deploy.
- **CSP `'unsafe-inline'` trade-off:** Allowed in `src/middleware.js` so Next.js static chunks hydrate properly; nonce injection can be added later if dynamic rendering per request is adopted.
- **Paused deployments:** Further deploys to Cloudflare Workers and Vercel are intentionally paused until final content updates are complete.

---

## Documentation

| Document | Description |
| :--- | :--- |
| [`CHANGELOG.md`](CHANGELOG.md) | Version & fix history (including end-user highlights) |
| [`report.md`](report.md) | Living audit & issue log (Issues 1-9) |
| [`PROFESSIONAL_DATASET.md`](PROFESSIONAL_DATASET.md) | Consolidated dataset from 5 CVs, resumes & LinkedIn export |
| [`MEDIA_GUIDE.md`](MEDIA_GUIDE.md) | Image/video slot authoring guide |
| [`REITERATION_PIPELINE.md`](REITERATION_PIPELINE.md) | Pre-refine backup & pipeline documentation |
| [`src/data/media-manifest.js`](src/data/media-manifest.js) | Additive case-study & media manifest keyed to project IDs |

---

## A Message from Abdul Hadi

> *(Reserved for Abdul Hadi's handwritten personal message.)*
