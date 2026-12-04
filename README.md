# Abdul Hadi — Interactive Matrix Portfolio

Static, zero-backend React + Vite portfolio featuring a two-stage Boot / 3D Parallax Preloader, Light (Minimal) & Dark (Matrix) polarity modes, a 4-Pillar architecture (`WHO`, `WHERE`, `WHEN`, `HOW`), 50/50 Brand-to-Matrix split cards, a Karachi CRT telemetry radar, timed Marcus Aurelius quotes, and a contextual Dice Dossier Repository (`.pdf` CVs + `.pdf`/`.md` role resumes).

---

## Architecture

- **`0.0 BootGate` & `0.1 Preloader3D`:** Text-scramble reveal (`DECIPHER → ABDUL HADI`), mouse-driven 3D parallax environment (no copyrighted characters), animated progress bar, and `[SKIP]` / `sessionStorage` loop protection.
- **`1.0 Central Command Hub`:** Opens in **Light // Minimal** dormant state (`ABDUL HADI`) until clicked, or bypasses immediately in **Dark // Matrix** mode with the 2.5D Matrix rain canvas.
- **`2.0 WHO`:** Executive bio, portrait, credentials, 2.5s delayed Stoic quote, and Dice Dossier trigger.
- **`3.0 WHERE`:** Verified links + retro CRT radar map locked onto Karachi (`PKT` live clock). *(Dice trigger omitted by design.)*
- **`4.0 WHEN`:** Current Projects (7 builds with loading bars), Past Campaigns, and Target Acquisitions rendered as 50/50 Brand-to-Matrix split cards with detail/pitch modal + Dice Dossier trigger.
- **`5.0 HOW`:** Sanitized serverless inquiry form (Web3Forms / Formspree / `mailto:` fallback) + one-click Copy Email + Dice Dossier trigger.
- **`6.0 Dice Dossier Drawer` (`public/docs/`):** Downloadable `.pdf` CVs (Europass & Master) and `.pdf` + `.md` role resumes (Social Media Strategist, Marketer, Content Strategist, Master) with inline Markdown preview.

---

## Seamless Updates & Security

- Edit all bio data, quotes, projects, and doc metadata in `src/data/portfolio-registry.js`.
- Production builds inject a strict `Content-Security-Policy` (`script-src 'self'`) via `vite.config.js`.
- Paste a free Web3Forms key or Formspree URL in `CONTACT_CONFIG` inside `src/data/portfolio-registry.js` for direct in-page form submissions.

## Run & Deploy to GitHub Pages

```bash
npm install
npm run dev      # http://127.0.0.1:5174
npm run build    # outputs production bundle to dist/
```

Push to `main` and enable **Settings → Pages → Source: GitHub Actions** using `.github/workflows/deploy.yml`.
