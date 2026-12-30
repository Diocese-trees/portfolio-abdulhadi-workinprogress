# Stage 05 Baseline - /framework (Interactive Popup Audit) & /tool Redirect

**Files:**
- `src/app/framework/page.jsx`
- `src/app/tool/page.jsx` (clean server redirect to `/framework`)
- `src/data/audit-quiz.js`

## 1. What Stage 5 Delivers
- **Game-Like Popup Modal:** Clicking any of the 4 modes (`/audit self`, `/audit social`, `/audit short-form`, `/audit founder`) opens a focused 1-question-at-a-time modal with live progress bar, A/B/C/D clickable answer tiles, Previous step button, keyboard shortcuts (`A-D`, `1-4`, `Escape`), and opt-in `src/utils/sound.js` feedback.
- **Actionable Score & Lead Handoff:** Calculates the visitor's score out of 100, maps it to a verdict band, lists 3 concrete fixes, and generates a pre-filled WhatsApp DM (`buildAuditWhatsAppUrl`) carrying their exact score and track.
- **Methodology Context:** Explains the 3-step `Rebuild, Rethink & Rewire` operating system below the audit cards.
- **Zero Dead Links:** `/tool` cleanly redirects to `/framework`.
