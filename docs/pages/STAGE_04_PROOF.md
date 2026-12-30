# Stage 04 Baseline - /proof (Video Proof Player & Short-Form Stage)

**Files:**
- `src/app/proof/page.jsx`
- `src/data/proof-clips.js`

## 1. What Stage 4 Delivers
- **Dedicated Clip Registry (`proof-clips.js`):** Each clip carries its exact platform, aspect ratio (`9 / 16` or `16 / 9`), verified metric, role, 3-second hook note, and pre-wired drop-in paths (`public/assets/media/reels/`).
- **Single Player + Grid Toggle:** Keeps `Prev`, `-10s`, `Play/Pause`, `+10s`, `Next`, `Fullscreen`, plus keyboard `ArrowLeft`/`ArrowRight` navigation and opt-in `src/utils/sound.js` clicks.
- **Category Filters:** `All Proof`, `Short-Form (9:16)`, `Founder Reels`, `AI Film (16:9)`.
- **Graceful Ready-to-Post Fallbacks:** Until `.mp4` and `.webp` files are dropped in, each clip renders a crisp typographic card with its exact export path and zero broken `<video>` or `<img>` elements.
- **Direct Conversion Footer:** Links directly to WhatsApp DM, Instagram DM, and `/framework` (Short-Form Audit).
