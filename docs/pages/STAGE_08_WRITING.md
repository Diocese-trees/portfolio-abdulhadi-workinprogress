# Stage 08 Baseline - /writing (Verbatim Writing Hub & Reader Mode)

**Files:**
- `src/app/writing/page.jsx`
- `src/data/writing-entries.js` (READ-ONLY AUTHOR PROSE LOCK)

## 1. What Stage 8 Delivers
- **Verbatim Copy Lock:** Displays Abdul Hadi's original essays and articles untouched, with all Antigravity-injected em-dashes stripped from `ART-001` and the wrong resume PDF removed from `ART-002`.
- **Category Filter Bar:** Live tabs for `All Entries`, `Articles`, `Blogs`, and `Poetry` (with clean archive-ready slot when a category is awaiting new pieces).
- **Distraction-Free Fullscreen Reader Mode:** Sticky toolbar with `+/-` text size controls (`14px` to `26px`), `Escape` key close, opt-in `src/utils/sound.js` clicks, inline PDF switcher, and direct PDF download when `pdfUrl` is present.
- **Reader Response Strip:** Direct WhatsApp DM, Instagram DM, and `/work` links below the archive grid.

## 2. Antigravity Hard Rule
- NEVER edit, paraphrase, summarize, or insert em-dashes into `src/data/writing-entries.js` or any PDF under `public/docs/`.
