# Implementation Plan: Past Projects Credit Cards + Video-Game Achievements Section

**Target Repository:** `C:\Users\MRNJ2\.gemini\antigravity\scratch\decipher-portfolio`  
**Status:** Finalized Plan (Approved Decisions: Naqsh Media Separate Card · Tech Baithak Separate Badge · Remove AWS)  
**Date:** 2026-12-05

---

## 1. Objective & Scope Summary

Restructure the `01 CAMPAIGN` (`#campaign`) **Completed Work (`pastProjects`)** area cleanly into two distinct experiences without modifying any of the existing 9 ongoing credit cards (`currentProjects`) or 3 target brand credit cards (`targetBrands`):

1. **Completed Brand Credit Cards (4 Visa / DECIPHER Credit Cards):**
   - **Naqsh Media** (`naqsh-media`) — kept as a separate credit card focused on founder branding (`20,000+` organic views for Syed Kawish Raza & Naqsh Objects).
   - **Content Kitchen** (`content-kitchen`) — kept as credit card (`11,000+` organic views, Social Media Strategist).
   - **Zeekhay Labs** (`zeekhay-labs`) — added as credit card (`Project Manager Intern · Sep – Oct 2026`, remote; agency content strategy & Instagram ambassadorship rollout).
   - **Absolutely AI (Brisbane)** (`absolutely-ai`) — kept as credit card (`Remote AI Video Intern · May – Jun 2025`, award-nominated 60s AI short film).
2. **Unlocked Achievements & Trophies (10 Completed Badges / Trophies — Replacing Cards):**
   Convert/add the following 10 completed organizations & events into a **video-game Achievement & Trophy showcase** inside `#campaign` with dedicated SVG placeholder medal slots ready for your custom badge assets later:
   1. **NYA FUUAST**
   2. **PLF** (Pakistan Legal Forum)
   3. **PIMEC** (Pakistan International Maritime Expo & Conference 2025)
   4. **Nexora** (Nexora Esports Championship)
   5. **Tech Baithak's Freelancers Baithak**
   6. **Optisphere Networks**
   7. **CEGA Pakistan**
   8. **Help International Welfare Trust**
   9. **Federal Urdu University of Arts, Sciences & Technology (FUUAST)**
   10. **Karachi's Sports Society**
3. **Unchanged Cards:**
   - All **9 Ongoing Venture Cards** (`Brandvegen (Advegen)`, `Emplowise`, `Emplowstart`, `The Creative Nexus`, `ELITE`, `Abdul Hadi 200%`, `DISCREET`, `Alfaaz Commons`, `Mama's Nuggets 100%`) remain untouched.
   - All **3 Target Brand Cards** (`Growing Fintech Apps`, `AI Video & Software Teams`, `Everyday Consumer Brands`) remain untouched.

---

## 2. Exact Data & Asset Architecture

### 2.1 Credit Card Data (`WHEN_DATA.pastProjects` in `src/data/portfolio-registry.js`)
Keep **all 4** completed brand credit-card projects in `WHEN_DATA.pastProjects`:
- `naqsh-media` (dedicated solely to Naqsh Media founder branding — separated cleanly from Freelancers Baithak)
- `content-kitchen` (existing entry)
- `zeekhay-labs` (new entry sourced strictly from `Master_Resume_Abdul_Hadi.md`, `Social_Media_Strategist_Resume_Abdul_Hadi.md`, and `Europass_CV_Abdul_Hadi.pdf`)
- `absolutely-ai` (existing entry)

*Also removing all mentions of AWS across bundled artifacts (`AWS Community Day` removed cleanly from `public/docs/Master_CV_Abdul_Hadi.pdf`).*

### 2.2 Achievement Badges Registry (`WHEN_DATA.achievements` in `src/data/portfolio-registry.js`)
Create a structured `achievements` array containing all **10 unlocked items** with clean metadata and future-ready `badgeAsset` slots (`null` until you provide artwork):

| # | ID | Display Title | Verified Context (From Resumes / Portfolio) | Asset Path Slot (Future Drop-In) |
|---|---|---|---|---|
| 1 | `nya-fuuast` | **NYA FUUAST** | Deputy General Secretary (`Master_CV`) · Campus youth leadership & public speaking workshops | `./assets/badges/nya-fuuast.png` |
| 2 | `plf` | **PLF** | Ambassador Lead (`Marketer_Resume`) · Guided `30+` remote student ambassadors nationwide | `./assets/badges/plf.png` |
| 3 | `pimec` | **PIMEC** | B2B & Expo Coordinator (`2025`) · `15` international B2B meetings, `10+` guests & `7` vendors at Expo Center Karachi | `./assets/badges/pimec.png` |
| 4 | `nexora` | **Nexora** | Core Team & Volunteer Lead · Esports tournaments across `8` Karachi LAN venues incl. IoBM (`10–30+` crew, `20+` creators) | `./assets/badges/nexora.png` |
| 5 | `freelancers-baithak` | **Tech Baithak's Freelancers Baithak** | Event Promotion & Creator Coordination · `500+` registrations at JS Auditorium | `./assets/badges/freelancers-baithak.png` |
| 6 | `optisphere-networks` | **Optisphere Networks** | *Placeholder description & role* (`Asset + summary slot — awaiting your exact role/metrics`) | `./assets/badges/optisphere-networks.png` |
| 7 | `cega-pakistan` | **CEGA Pakistan** | Animation Frame / Creative Campaign *(noted in TCN — awaiting your exact role & metrics)* | `./assets/badges/cega-pakistan.png` |
| 8 | `hiwt` | **Help International Welfare Trust** | Event Lead · **1st Place** 2025 HVP Inter-University Viral Reel Contest + Quiz (`25+` volunteers, `500+` students) | `./assets/badges/hiwt.png` |
| 9 | `fuuast` | **Federal Urdu University of Arts, Sciences & Technology** | BBA Marketing (`2023–2027`) + DEN FUUAST (`16+` ambassadors, Python Intern) & campus ops | `./assets/badges/fuuast.png` |
| 10 | `karachi-sports-society` | **Karachi's Sports Society** | Sports & Campus Ops (`Master_CV` notes Chapter Lead · *awaiting exact Society details/metrics*) | `./assets/badges/karachi-sports-society.png` |

> **Media Slots Registry (`src/data/media-slots.js`):**  
> Add a matching `buildAchievementBadgeSlot(badge)` helper and badge slots in `MEDIA_SLOTS` so whenever you upload logos/icons later, dropping files into `public/assets/badges/` swaps every SVG placeholder out cleanly without layout changes.

---

## 3. UI & Component Design (`AchievementSection.jsx`)

Instead of 3D Visa credit cards (`SplitProjectCard.jsx`), the **10 Completed Achievements** will render as a crisp **Video-Game Achievement & Trophy Showcase** inside `CampaignPage.jsx`:

1. **Component Architecture (`src/components/AchievementGrid.jsx`):**
   - **Header & Progress Bar:** Displays `TROPHY CABINET · 10 / 10 UNLOCKED` alongside compact category filter chips (`All`, `Events & Ops`, `Marketing & Media`, `Campus & Society`).
   - **Badge / Trophy Tile Layout (2-col / 3-col grid on desktop, 1-col on mobile):**
     - **Left/Top Medallion Frame (`.trophy-medallion`):** Hexagonal or shield-framed slot (`72×72px` desktop) showing a subtle **unlocked trophy/shield SVG placeholder** (`AWAITING ASSET` badge tag) when `badgeAsset` is empty, switching seamlessly to `<img src={badge.badgeAsset} />` (`object-fit: contain`) once you supply assets.
     - **Rarity / Tier Pill:** Tactile game status tag (`1ST PLACE TROPHY`, `CORE OPS MEDAL`, `CAMPUS LEADERSHIP`, `PARTNER BADGE`) respecting **zero-gold Matrix constraints** (uses Signal Green `#00FF41`, Strike Crimson `#FF1E38`, Cyber Cyan `#38BDF8`, and Platinum Silver `#CBD5E1` in Matrix Mode; crisp Emerald `#047857` & Slate in Light Minimal).
     - **Clear Scannable Metadata:** Organization name, Abdul Hadi's role, key metric pill (`500+ Signups`, `8 Venues`, `1st Place`, etc.), 1–2 line plain-English summary, and subtle `Inspect` cue.
   - **Interactive Inspection Drawer (Modal Reuse):** Clicking any badge opens the existing `activeProject` / detail slide-over drawer in `App.jsx` showing the full badge slot, campaign summary, and bullet points.

2. **Placement Inside `01 CAMPAIGN` (`src/pages/CampaignPage.jsx`):**
   Ordered cleanly from highest recruiter value downward:
   1. `WHAT I AM BUILDING NOW (9)` — 9 Visa credit cards (unchanged)
   2. `BEFORE & AFTER TEARDOWNS` — 3 proof cards (unchanged)
   3. `COMPLETED CAMPAIGNS (4)` — Credit cards: **Naqsh Media**, **Content Kitchen**, **Zeekhay Labs**, **Absolutely AI (Brisbane)**
   4. `ACHIEVEMENTS & TROPHIES UNLOCKED (10)` — New game-inspired Trophy/Badge Cabinet (`AchievementGrid.jsx`)
   5. `BRANDS I WANT TO WORK WITH (3)` — 3 Target Brand credit cards (unchanged)

---

## 4. Files to Modify or Add

| File Path | Type of Change | Summary of Edits |
|---|---|---|
| `src/components/AchievementGrid.jsx` | **New file** | Category-filtered game Achievement & Trophy cabinet component with SVG medal placeholder slots and click-to-inspect drawer support |
| `src/data/portfolio-registry.js` | Edit | Keep `pastProjects` strictly to `content-kitchen`, new `zeekhay-labs`, `absolutely-ai`; add `achievements` array of 10 trophies |
| `src/data/media-slots.js` | Edit | Register badge asset paths & metadata for all 10 trophies and Zeekhay Labs preview/logo slot |
| `src/pages/CampaignPage.jsx` | Edit | Render `<AchievementGrid />` cleanly below the 3 completed credit cards |
| `src/data/i18n.js` | Edit | Add bilingual EN & UR (`RTL`) strings for Achievements section (`achievementHead`, `achievementSub`, category tabs, `unlockedLabel`, `assetPending`, updated completed counts) |
| `src/styles/global.css` | Edit | Add `.trophy-grid`, `.trophy-card`, `.trophy-medallion` (hexagonal/shield clip + Light/Matrix contrast + `dir="rtl"` + `390×844` mobile stacking rules) |
| `src/App.jsx` | Edit | Ensure opening an achievement badge in the slide-over modal renders its trophy placeholder cleanly via `BrandMark` / fallback |
| `tests/core.test.js` | Edit | Assert `WHEN_DATA.pastProjects` contains `content-kitchen`, `zeekhay-labs`, `absolutely-ai`; assert `WHEN_DATA.achievements.length === 10`; verify EN/UR i18n key parity |

---

## 5. Verification Plan (Once Approved & Built)

1. **Automated Unit Tests (`npm test`):** Run Vitest suite verifying project counts (`9` current, `3` past cards + `10` achievements, EN/UR translation completeness, URL sanitization).
2. **Production Build (`npm run build`):** Verify zero Vite/CSS errors, intact `PROD_CSP` `<meta>` injection, and clean asset bundling.
3. **Visual Browser QA (`http://127.0.0.1:5174/#campaign`):**
   - Check desktop (`1440×900`) and mobile (`390×844`) across both **Light Minimal** and **Matrix Tactical** themes + **Urdu (`RTL`)**.
   - Verify all **9 ongoing cards**, **3 completed cards** (`Content Kitchen`, `Zeekhay Labs`, `Absolutely AI`), **10 achievement badges** (filtering + clicking one to open its detail modal), and **3 target cards** render with `0` console errors, `0` broken images, and `0px` horizontal overflow.
4. **Git Commit & Zip:** Commit locally on `main` and refresh `decipher-portfolio.zip`.

---

## 6. Quick Confirmations Needed Before Coding

1. **`Naqsh Media` card:** Should `Naqsh Media` be removed from `pastProjects` cards (since `Tech Baithak's Freelancers Baithak` moves to Achievements and Content Kitchen / Zeekhay Labs / Absolutely AI stay as cards), or kept as a 4th past card?
2. **Details for the 3 organizations missing from current CVs:** Please share 1–2 lines (your role + any key outcome) whenever ready for:
   - **Optisphere Networks**
   - **CEGA Pakistan**
   - **Karachi's Sports Society**
   *(Otherwise I will build them with clean, honest placeholder summary copy clearly marked for your final text.)*
