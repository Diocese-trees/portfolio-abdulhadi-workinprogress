# Pre-Refine Copy System, Serverless Backend & Future Reiteration Pipeline

This document outlines the automated copy-before-refine safeguard, the Vercel serverless backend endpoints, and the future reiteration roadmap for `decipher-portfolio`.

---

## 1. Automated GitHub Copy-Before-Refine System

Always freeze a restorable copy on GitHub before refining UI, copy, or assets:

```bash
npm run backup:snapshot
# Optional custom label:
node scripts/snapshot-before-refine.mjs --label media-sync
# Offline/dry-run check:
node scripts/snapshot-before-refine.mjs --dry-run
```

Every run creates and pushes:
- **Copy Branch on GitHub:** `snapshots/<label>-<UTC_YYYYMMDD-HHMMSS>`
- **Backup Tag on GitHub:** `backup/<label>-<UTC_YYYYMMDD-HHMMSS>`
- **Local Restorable Git Bundle:** `../decipher-portfolio-backups/snapshots/<label>-<UTC_YYYYMMDD-HHMMSS>.bundle`

The same operation can also be triggered directly inside GitHub Actions via **Pre-Refine GitHub Copy Snapshot** (`.github/workflows/snapshot-backup.yml`).

---

## 2. Working Vercel Serverless Backend (`api/`)

Deployed automatically alongside `dist/` on Vercel under same-origin `'self'` CSP rules:

| Endpoint | Method | Purpose | Environment Variables |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | Runtime health check and active delivery channel flags | `WEB3FORMS_ACCESS_KEY`, `CONTACT_WEBHOOK_URL` |
| `/api/contact` | `POST` | Validates & sanitizes name/email/message, blocks honeypot spam, returns `receiptId`, forwards if keys configured | `WEB3FORMS_ACCESS_KEY`, `CONTACT_WEBHOOK_URL` |
| `/api/portfolio` | `GET` | Live structured JSON summary of identity metrics and indexed card/badge/doc counts | None |

In `src/components/ProtocolContact.jsx`, form submissions try `/api/contact` first on Vercel and fall back cleanly to configured external endpoints (`CONTACT_CONFIG`) or `mailto:` on static-only hosts.

---

## 3. Future Reiteration Pipeline Roadmap (`.github/workflows/reiterate-pipeline.yml`)

The **Portfolio Reiteration Pipeline** workflow enforces this loop for every future enhancement:

1. **Snapshot Gate:** Automatically pushes `snapshots/iterate-<timestamp>` and `backup/iterate-<timestamp>` before touching code.
2. **Build, Unit & E2E Smoke Gate:** Runs `npm ci`, `npm run build`, `npm test`, and 5-viewport Playwright checks (`360x800` through `1920x1080`).
3. **Upcoming Extensions:**
   - Wire persistent Vercel Postgres / KV storage for inquiry audit trails and analytics events.
   - Sync real photography, reel thumbnails, and achievement badge artwork into `MEDIA_GUIDE.md` slots.
   - Add automated visual regression diffs against `docs/media/` baselines.
