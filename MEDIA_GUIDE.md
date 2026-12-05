# Media & Image Slot Guide (For Abdul Hadi, UX Designers & LLMs)

Every visual placeholder on the site uses `<ImageSlot>` (`src/components/ImageSlot.jsx`), backed by `src/data/media-slots.js`. In the live DOM, each slot renders semantic attributes (`data-image-slot`, `data-expected-path`, `data-aspect`, `data-recommended-px`, `data-slot-status="empty" | "filled"`) so a designer, developer, or AI agent can inspect exactly what image belongs where.

## How to Add or Swap Any Image (3 Steps)

1. Place your `.jpg`, `.png`, or `.webp` image in `public/assets/` at the **Expected File Path** below.
2. Open `src/data/media-slots.js` (or `src/data/portfolio-registry.js` for per-project previews) and set `src` (or `previewImage`) to the relative web path (for example `'./assets/hub-banner.jpg'`).
3. Run `npm run build` — empty wireframes automatically switch to rendered `<img>` elements (`data-slot-status="filled"`).

## Slot Inventory

| Slot ID (`data-image-slot`) | Page & Location | Expected File Path | Aspect Ratio | Recommended Size | Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `COD_SPLASH_VIDEO` | COD Splash Loader (`CodSplashLoader.jsx`) | `public/assets/cod-splash.mp4` | `16 / 9` | `1920 × 1080 (.mp4)` | Optional video played behind the Matrix tactical loader |
| `HUB_HERO_BANNER` | Hero / Game Menu Preview or Overview | `public/assets/hub-banner.jpg` | `16 / 9` | `1920 × 1080` | Widescreen hero visual, campaign montage, or abstract Matrix artwork |
| `WHO_EVENT_PHOTO` | `WHO`, right column below portrait | `public/assets/who-event-photo.jpg` | `4 / 3` | `1200 × 900` | Event, stage speaking, or community leadership photo |
| `WHO_TEAM_PHOTO` | `WHO`, right column below event photo | `public/assets/who-team-photo.jpg` | `4 / 3` | `1200 × 900` | Behind-the-scenes team or workspace photo |
| `WHERE_KARACHI_SCENE` | `WHERE`, below links & Karachi CRT map | `public/assets/where-karachi-scene.jpg` | `16 / 9` | `1600 × 900` | Karachi city visual, workspace photo, or event venue highlight |
| `WHEN_SAMPLE_VISUAL_1` | `WHEN`, Campaign & Sample Visuals (left) | `public/assets/when-sample-1.jpg` | `16 / 9` | `1600 × 900` | Featured campaign visual, reel cover, or social post grid |
| `WHEN_SAMPLE_VISUAL_2` | `WHEN`, Campaign & Sample Visuals (right) | `public/assets/when-sample-2.jpg` | `16 / 9` | `1600 × 900` | Second campaign highlight, event banner, or ad creative sample |
| `WHEN_VIDEO_REEL` | `WHEN`, Video & Reel Highlights (left) | `public/assets/hvp-viral-reel-cover.jpg` | `16 / 9` | `1280 × 720` | Thumbnail or preview frame for the 1st Place 2025 HVP Viral Reel |
| `WHEN_VIDEO_AIFILM` | `WHEN`, Video & Reel Highlights (right) | `public/assets/absolutely-ai-film-cover.jpg` | `16 / 9` | `1280 × 720` | Still frame or poster for the 60s AI short film (Absolutely AI) |
| `HOW_AUDIT_SAMPLE` | `HOW`, below contact & work info grid | `public/assets/how-audit-sample.jpg` | `16 / 9` | `1600 × 900` | Example screenshot of a 48-hour social audit, discovery call deck, or client result |
| `PROJECT_<ID>_PREVIEW` | `WHEN` Project Detail Modal (`activeProject`) | `public/assets/projects/<id>-preview.jpg` | `16 / 9` | `1280 × 720` | Campaign screenshot, event poster, or work sample for that specific project (`previewImage` in `portfolio-registry.js`) |
