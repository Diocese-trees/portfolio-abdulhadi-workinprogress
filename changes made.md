# Changes Made — DECIPHER Portfolio v5.0

**Timestamp:** `2026-12-30 07:26 PKT`  
**Verified Status:** `npm test` (`10/10` passed) · `npm run build` (`39/39` static routes)

## Summary of Changes
| Area | File(s) | Change |
|---|---|---|
| **Inline PDF Fix** | `next.config.mjs`, `vercel.json`, `src/middleware.js` | Changed `X-Frame-Options: DENY` → `SAMEORIGIN` and `frame-ancestors 'none'` → `'self'` so CVs render inline on `/pdf`. |
| **Matrix Rain Engine & Speed** | `src/components/MatrixRain.jsx`, `src/app/settings/page.jsx`, `src/components/SiteShell.jsx` | Rebuilt on `winterbe/github-matrix-screensaver` column-drop trail engine; added `0.5x / 1x / 1.8x / 2.6x` speed presets & top-bar toggle. |
| **Bottom Windows Taskbar** | `src/components/SiteShell.jsx`, `src/styles/global.css` | Moved navigation to a fixed bottom taskbar with flat buttonless links and a Start `Menu` popup. |
| **3-Stage Loader & Quotes** | `src/components/CodSplashLoader.jsx`, `src/data/philosopher-quotes.js` | White-on-Black / Black-on-White `Loading -> Entering -> Welcome` sequence with Marcus Aurelius, Sun Tzu, Rumi, Diogenes & Albert Camus quotes. |
| **Hero Copy & Typed Animation** | `src/components/TypedText.jsx`, `src/app/page.jsx`, `src/data/portfolio-registry.js` | Typed tagline + Abdul Hadi's 3-paragraph Content Strategy bio + updated metrics (`3+ Years`, `60,000+`, `2,000+`, `5 - 50`). |
| **UI Click Sounds** | `src/components/SiteShell.jsx` | Delegated global click tone listener toggled from top bar / `/settings`. |
| **Custom Cursor & Frames** | `src/components/CustomCursor.jsx`, `src/styles/global.css` | Desktop custom cursor; removed corner L-brackets & dashed `1:1` boxes; standardized `16:9` hover-animated frames. |
| **Proof Video Player** | `src/app/proof/page.jsx` | Standalone `/proof` tab with Single Player (`Prev`, `-10s`, `Play/Pause`, `+10s`, `Next`, `Fullscreen`) & Grid toggle; removed `TeardownGrid`. |
| **Writing Hub** | `src/app/writing/page.jsx`, `src/data/writing-entries.js` | Clean thumbnails with HTML, inline PDF, and full-screen Reader Mode (`+/-` text size). |
| **About Story** | `src/views/OperatorPage.jsx` | Focused on written story, 3 curated `16:9` photo slots, and core philosophies. |
| **Command Framework** | `src/app/framework/page.jsx`, `src/app/tool/page.jsx` | Renamed Tool → Framework with `/audit self`, `/audit social`, `/audit short-form`, `/audit founder`. |
| **Work & 3D Inspect** | `src/app/work/page.jsx`, `src/styles/global.css` | Added Leap Skills card in Projects, 4 colored `Your Brand` credit cards, Live 3D Inspect drawer, and 3D hover on awards. |
| **Minimal Contact & Connect** | `src/views/CommsPage.jsx`, `src/components/ProtocolContact.jsx`, `src/app/connect/page.jsx` | Stripped `/contact` to Who you are, Query dropdown, Message + DECIPHER business card; added Linktree-style `/connect` with Instagram, LinkedIn, Bluesky, Substack, Facebook & TikTok (Planned). |
