# Harsh Code Audit & Strategic Fix Plan — `decipher-portfolio`

**Date:** 2026-12-07  
**Auditor Note:** SonarQube MCP (`sonar run mcp`) and `sonarqube-cli` cannot execute in this session because no container runtime (`docker` / `podman` / `nerdctl`) or SonarQube CLI installation/auth session exists on this host. Accordingly, this audit was performed via **full line-by-line static inspection** of every source file (`src/**`, `tests/**`, `index.html`, `vite.config.js`, `public/**`) against **SonarJS / OWASP / WCAG 2.1 AA / React 18** rules.

---

## 1. Harsh Audit Findings (12 Concrete Issues)

### Severity: High / Bugs & Resource Leaks
| ID | File & Line | Rule / Category | Harsh Assessment |
|---|---|---|---|
| **BUG-01** | `src/components/CodSplashLoader.jsx:29-35` | Timer Leak / Race (`JS:S6479` pattern) | `setTimeout(onComplete, 260)` at `pct >= 100` is **never cleared** on unmount. Clicking `SKIP` right after hitting `100%` fires `onComplete()` **twice** and mutates `history.replaceState` after navigation. |
| **BUG-02** | `src/components/BrandCheckup.jsx:5` | Stale Derived State | `useState(copy.presets[0])` captures the initial language label on mount. Switching EN ↔ UR leaves `focusArea` stuck in English while `copy.presets` flips to Urdu—breaking `.on` button selection and mixing EN/UR inside the prefilled message. |
| **BUG-03** | `src/components/DelayedQuote.jsx:24-31` | Accessibility Trap (`Web:S1082`) | `<aside aria-hidden={!visible}>` keeps the `<button>New Quote</button>` tab-focusable during the 1.4s delay (`inert` missing). Screen-reader & keyboard users can tab onto an invisible hidden control. |
| **BUG-04** | `src/components/ProtocolContact.jsx:20-28, 37-95` | Leak + Broken i18n | `copyEmail`'s `setTimeout(..., 2000)` has no cleanup ref on unmount/re-click. Furthermore, all form validation/status strings (`"Please wait 30 seconds..."`, `"Message sent!"`) and default subject `'Discovery Call'` (`App.jsx:58`) are hardcoded in English even in Urdu RTL mode. |

### Severity: Security & Defensive Guards
| ID | File & Line | Rule / Category | Harsh Assessment |
|---|---|---|---|
| **SEC-01** | `src/pages/IntelPage.jsx:33, 59, 68` | Unchecked URL Sink (`JS:S5144` hygiene) | `CommsPage`, `MissionsPage`, `ImageSlot`, and `App.jsx` validate links with `isSafeUrl(...)`, but `IntelPage.jsx` passes `cv.pdfUrl`, `res.pdfUrl`, and `res.mdUrl` raw into `<a href>`. One bad data entry would bypass protocol allowlisting. |
| **SEC-02** | `src/components/CodSplashLoader.jsx:13`, `src/components/MatrixRain.jsx:20` | Unsafe Environment Call | `window.matchMedia(...)` is called directly without guarding `typeof window.matchMedia === 'function'`, making SSR/JSDOM test renders fragile. |

### Severity: Accessibility (`WCAG 2.1 AA`)
| ID | File & Line | Rule / Category | Harsh Assessment |
|---|---|---|---|
| **A11Y-01** | `src/components/GameMenuShell.jsx:81-96` | Missing Active State ARIA | Arrow-key selection updates `.active` visually but omits `aria-current={isSelected ? 'true' : undefined}` for assistive tech. |
| **A11Y-02** | `src/App.jsx:280-296` | Modal Focus Management | Opening `.dossier-drawer` renders `<aside>` without moving focus inside the dialog (`autoFocus` on Close) or restoring focus when closing via `Escape`/button. |

### Severity: Maintainability, Dead Code & Asset Bloat
| ID | File & Line | Rule / Category | Harsh Assessment |
|---|---|---|---|
| **CODE-01** | `src/styles/global.css` (~140 lines) | Dead / Orphaned CSS | Contains ~140 lines of dead CSS selectors left over from pre-Game-Menu iterations: `.hub-hero`, `.hub-title-expressive`, `.hub-pillars`, `.hub-tile`, `.lang-wrap`, `.lang-menu`, `.lang-opt`, `.doors-skip-wrap`, `.hide-sm`, `.header-inner`, `.brand-link`, and obsolete card classes `.visa-logo-square`, `.visa-logo-icon`, `.visa-logo-emblem`, `.visa-logo-wordmark`, `.visa-logo-circle`, `.visa-decipher-badge`, `.visa-slash`, `.visa-decipher-glyph`, `.visa-decipher-wordmark`, `.visa-status-dot`. |
| **CODE-02** | `public/assets/` (4 files, `~308 KB`) | Orphaned Binary Bloat | `matrix-corridor.jpg` (`229,143 B`), `tcn-navy.png` (`41,867 B`), `advegen-purple.jpg` (`30,639 B`), and `emplowise-mark-white.png` (`6,020 B`) are unreferenced by `src/` and bloat the repo/archive. |
| **CODE-03** | `src/components/SplitProjectCard.jsx` (518 lines) | High File Complexity | Mixes 5 pure decorative SVG generators (`CardEmbossPattern`, `EmvChipSvg`, `ContactlessSvg`, `DecipherHologramSvg`) with stateful card-flip interaction & modal logo selection. Needs separation into `CardArtwork.jsx`. |
| **DOC-01** | `public/llms.txt`, `public/sitemap.xml` | Stale / Contradictory Metadata | `public/llms.txt` still reports stale numbers (`2.5+ Years`, `10,000+ Views`), dropped tagline (`EST. CIRCA 2028`), and omits `Alfaaz Commons`, `Mama's Nuggets`, `Zeekhay Labs`, and `DECIPHER` achievements. |

*(Additional Finding — Test Gap: `tests/core.test.js` only runs 5 assertions and does not validate that all local asset/PDF/Markdown paths in `portfolio-registry.js` exist on disk or test URL XSS edge cases like `JAVASCRIPT:` / `vbscript:`.)*

---

## 2. Strategic Fix Plan (One Step at a Time)

### Step 1 — Critical Bug & State Hygiene Fixes (`BUG-01` .. `BUG-04`)
- Fix timer cleanup & double-completion guard in `CodSplashLoader.jsx` (`completedRef`, `clearTimeout`, `matchMedia` guard, replace `.visa-status-dot` with `.cod-live-indicator`).
- Convert `BrandCheckup.jsx` preset tracking from text string to `presetIndex` (`0`) so EN ↔ UR toggles update seamlessly.
- Add `inert={!visible ? '' : undefined}` to `DelayedQuote.jsx`.
- Add timer cleanup + localized EN/UR error/status messages in `ProtocolContact.jsx` & `i18n.js`, plus localized default `preselectedSubject` in `App.jsx`.

### Step 2 — Security & Accessibility Hardening (`SEC-01`, `SEC-02`, `A11Y-01`, `A11Y-02`)
- Enforce `isSafeUrl` checks on all CV/Resume download links in `IntelPage.jsx`.
- Guard `window.matchMedia` safely in `MatrixRain.jsx` and `CodSplashLoader.jsx`.
- Add `aria-current={isSelected ? 'true' : undefined}` in `GameMenuShell.jsx`.
- Manage modal focus cleanly (`autoFocus` close button + restore previously focused element on modal close) in `App.jsx`.

### Step 3 — Architecture Split, Dead CSS & Asset Purge, and Metadata Sync (`CODE-01` .. `CODE-03`, `DOC-01`)
- Extract pure decorative SVG components from `SplitProjectCard.jsx` into `src/components/CardArtwork.jsx`.
- Purge ~140 lines of dead CSS selectors from `src/styles/global.css`.
- Remove the 4 unused raster files (`matrix-corridor.jpg`, `tcn-navy.png`, `advegen-purple.jpg`, `emplowise-mark-white.png`) from `public/assets/`.
- Sync `public/llms.txt` and `public/sitemap.xml` with `IDENTITY` & `WHEN_DATA`.

### Step 4 — Test Hardening & End-to-End Verification
- Expand `tests/core.test.js`: XSS edge-case tests (`vbscript:`, `JAVASCRIPT:`, leading spaces), on-disk existence assertions for every `logo`, `modalLogo`, `portrait`, `pdfUrl`, and `mdUrl`, and `ProtocolContact` i18n key parity.
- Run `npm test` + `npm run build` + restart Vite dev server + Browser QA (`1440×900` Light/Matrix + EN/UR + `390×844` mobile) -> commit cleanly on `main` and refresh `decipher-portfolio.zip`.
