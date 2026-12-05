# Decipher Portfolio: Analysis, Test Results and Upgrade Roadmap

**Project:** `decipher-portfolio` (Abdul Hadi Lakhpatwala, Marketer)
**Analysed:** 2026-12-05, at commit `fb6ed02` on `main`
**Stack today:** React 18, Vite 5, plain CSS, GitHub Pages via Actions. No TypeScript, tests or linter.

---

## 1. Verdict in one paragraph

The site does what it was designed to do: a distinctive Matrix identity, light and dark modes, four clear pages, flippable brand cards, image slots, and a clean security baseline. The weak points are not visual. They are **(a) the site cannot reliably turn a visitor into a discovery call** (the form falls back to `mailto:` and link previews will likely not render), **(b) it is not yet findable or measurable** (one URL for everything, no analytics), and **(c) the code has no safety net** (no tests, lint, types), with one 684-line file holding every page. Fixing those three gives more return than any further visual work.

---

## 2. What Abdul wants vs where the site stands

These goals come from your messages in this project.

| # | Goal you stated | Status | Evidence |
|---|---|---|---|
| G1 | Industrial pure-Matrix identity, expressive | **Met** | Matrix rain, green/black/white/red palette, no gold in Matrix styling. Rain checked in the browser. |
| G2 | Light and dark modes | **Met** | Both modes tested at 1440 and 390 wide. |
| G3 | Simple layman English, translation later | **Partial** | English is clean. Urdu translates navigation and headings only (see F7). |
| G4 | Clear pages: who, where, when, how | **Met** | All four render with no console errors. |
| G5 | Visitors can book a discovery call or request an audit | **Partial** | Form works only through `mailto:` (see F1). |
| G6 | Each project card matches its own brand kit and logo | **Partial** | TCN, ELITE, Advegen, DISCREET, Alfaaz use your uploaded files. Emplowise and Emplowstart use a hand-drawn SVG approximation. Abdul Hadi uses an "AB" monogram (see F10). |
| G7 | Clear places where images go, readable by a UX person or an LLM | **Met** | 11 labelled slots plus [MEDIA_GUIDE.md](file:///C:/Users/MRNJ2/.gemini/antigravity/scratch/decipher-portfolio/MEDIA_GUIDE.md). All 11 are still empty. |
| G8 | Marcus Aurelius quotes with dice logic | **Met** | 10 themed quotes, no immediate repeats. |
| G9 | Secure code | **Good baseline** | Strict CSP, URL and input sanitising, `npm audit` found 0 vulnerabilities. Limits in F13. |
| G10 | Works on mobile and desktop | **Met** | 0px horizontal overflow at 390 and 1440. One truncated subtitle (F10). |
| G11 | Live on GitHub Pages under diocese-trees | **Blocked** | Repository not created yet. Two different target URLs have been discussed (F2). |
| G12 | Does not look AI-generated | **Partial** | Slash and bracket symbols removed. Remaining risk is generic wording and empty proof (F9, section 6). |
| G13 | Real proof that wins clients (photos, results, testimonials) | **Not met** | 0 images filled, 0 testimonials. |

---

## 3. Tests run and what they showed

### 3.1 Measured directly

| Test | Result |
|---|---|
| Production build | Passes in about 1.3 s. |
| JavaScript shipped on first load | `index` 62.5 KB plus `react` vendor chunk 137.4 KB. About 200 KB raw, about 66 KB gzipped. Five secondary chunks load on demand (1 to 5 KB each). |
| CSS | 27.7 KB (about 6.4 KB gzipped). |
| `public/` folder weight | 1.14 MB total. |
| Largest images | `matrix-corridor.jpg` 224 KB, `abdul-hadi-portrait.jpg` 147 KB, `discreet-seal-light.jpg` 140 KB. |
| Assets in the build that nothing references | `discreet-seal-dark.jpg`, `discreet-seal-light.jpg`, `elite-dark-on-white.jpg`, `elite-monogram.jpg`, `matrix-rain.jpg`. About 457 KB of dead weight. |
| Dependency audit (`npm audit --omit=dev`) | 0 vulnerabilities. |
| Source size | `App.jsx` 684 lines, `global.css` 580, `portfolio-registry.js` 550, `SplitProjectCard.jsx` 360. |
| Inline `style={{...}}` uses in JSX | 86. |
| Automated tests, ESLint, TypeScript, Playwright | None configured. |
| CI | Runs `npm ci` and `npm run build` only. |
| `robots.txt` / `sitemap.xml` | Exist. `404.html` does not. |
| Contact form key | `web3formsAccessKey` and `formspreeEndpoint` are both empty. |

### 3.2 Browser visual QA (fresh run, 1440x900 and 390x844)

- 0 console errors. 0 broken images. 0px horizontal overflow on desktop and mobile.
- All 8 ongoing cards render with no logo overlapping the chip.
- Card flip tested on three cards (Creative Nexus, Brandvegen, Alfaaz Commons) and once on mobile: back face is not mirrored, nothing bleeds through from the front, text fits, both buttons are visible and clickable, and flipping back works. **This resolves the earlier "flip looks weird" report on current code.**
- Percentages changed on each of two reloads, and Abdul Hadi stayed at 200%.
- Minor defects found:
  - Emplowstart subtitle is cut off on mobile ("Co-Founder · Free Career Cou...").
  - "THE CREATIVE NEXUS" text inside the TCN logo is soft at card size.
  - "ART STUDIO" text inside the Alfaaz seal is unreadable at about 60 px.
  - The ELITE wordmark is cropped tightly against the top of its frame.

### 3.3 Not tested in this pass (be aware)

I did **not** run Lighthouse or Core Web Vitals, test with a screen reader or real phones, calculate colour-contrast ratios, or re-open the CV PDFs. Anything below marked "unverified" comes from reading the code, not from a measured test. Section 5 step 2.3 adds these checks properly.

---

## 4. Findings, ranked

### High impact

**F1. The form does not reliably deliver messages.**
With no form key, submitting opens the visitor's mail app. On many phones and shared computers that does nothing useful, and you get no copy of what was typed. Your main goal (discovery calls and audit requests) runs through this form.

**F2. The published URL is undecided, and several files assume one answer.**
`robots.txt`, `sitemap.xml` and the page metadata point to `https://diocese-trees.github.io/`. The Git remote is now `Diocese-trees/abdul-hadi-portfolio`, which would publish at `https://diocese-trees.github.io/abdul-hadi-portfolio/`. If these disagree, search engines and link previews point at a page that does not exist.

**F3. Link preview image is unlikely to work (unverified).**
`og:image` is the relative path `./assets/og-card.svg`. Social sites generally need an **absolute URL** and most do not display **SVG** images. A shared LinkedIn or WhatsApp link will probably show no card. This matters because those are where you will share it.

**F4. All pages share one URL.**
Navigation uses `#who`, `#when`, and so on. Search engines treat that as one page, the sitemap lists one URL, no page can have its own title or description, and analytics cannot separate pages.

**F5. No analytics.**
You cannot see how many people reach the form, which page they leave from, or whether the free audit gets clicked.

**F6. CV files look like minimal stubs (unverified).**
The ten files in `public/docs/` are 1 to 2 KB each. That size suggests plain text with no layout. Open each one before sharing the link.

### Medium impact

**F7. Urdu is only partly translated.**
Navigation and page headings change. Cards, teardowns, the checkup, the form and about 15 strings in `App.jsx` stay English. The Urdu page also loads no Urdu font, so it falls back to a system font. Mixed text caused the reversed "2 / 5" display seen earlier.

**F8. One large file holds every page.**
`App.jsx` mixes state, routing, all five pages and the project modal. Brand data and its presentation are mixed too: the embossed pattern for each brand lives inside the card component. This works today but makes changes riskier, and it works against your goal of code a UX person or an LLM can read quickly.

**F9. Random percentages conflict with your own message.**
Progress now changes on every load (38 to 96%), and Abdul Hadi shows 200%. This is what you asked for and it reads as playful. But your Advegen work and your teardown cards stress "never make up fake numbers". A visitor or recruiter who notices the number changing on refresh may read it as dishonest rather than as a joke. See decision D3.

**F10. Some logos are still approximations.**
- Emplowise and Emplowstart use a simple inline SVG "E", not the official mark from the brand kit PDF.
- Abdul Hadi uses an "AB" box as a placeholder.
- The Alfaaz logo says "Alfaaz Art Studio" while the project is named "Alfaaz Commons". Confirm which name is correct.
- Logos are JPG/PNG raster files. Logos should be SVG so they stay sharp at any size.

**F11. Fonts load from Google's servers.**
The stylesheet blocks rendering until it arrives, depends on a third party, and forces the security policy to allow it. Self-hosting removes that.

**F12. Accessibility problems visible in the code (unverified in a tool).**
- Each card is an element with `role="button"` that contains real `<button>`s on its back face. Buttons nested inside a button role is invalid and confusing for screen readers.
- Hidden card faces use `aria-hidden`, but the buttons inside can still be reached with the Tab key. Keyboard users can land on invisible controls.
- Good: visible keyboard focus outline, reduced-motion support, and 49 ARIA attributes. Missing: no `prefers-color-scheme` default, and contrast is not measured.

### Lower impact

**F13. Security baseline is good, with hosting limits.**
GitHub Pages cannot send HTTP headers, so protections such as `frame-ancestors` cannot be set through the `<meta>` policy. This is a platform limit, not a bug. The 86 inline styles are the main reason `style-src 'unsafe-inline'` is still allowed. It is worth testing whether it can be removed after step 3.3.

**F14. Image delivery is basic.**
No WebP or AVIF, no `srcset`, about 457 KB of unused files shipped. Small today, but each added photo will be 100 to 300 KB if not processed.

**F15. No safety net.**
Nothing stops a change from breaking the form, the card flip, or the language switch without someone noticing by eye.

---

## 5. Step-by-step upgrade plan

Order is by value for your goals. Each step says what, why, and how we will know it worked.

### Phase 0: Decisions and blockers (about half a day)

| Step | What | Why | Done when |
|---|---|---|---|
| 0.1 | Decide the live URL (D1). | F2: every SEO file depends on it. Changing it later breaks shared links. | One URL chosen and written down. |
| 0.2 | Create the GitHub repository and push. | G11: nothing is public until this happens. I cannot create the repository for you. | Site opens at the chosen URL. |
| 0.3 | Get a free Web3Forms key and paste it into `CONTACT_CONFIG`. | F1: protects your main conversion goal. Two-minute change. | A test submission arrives in your inbox. |
| 0.4 | Replace the preview image with a 1200x630 **PNG** at an **absolute** URL. Add `<link rel="canonical">`. | F3, F2. | LinkedIn Post Inspector and a WhatsApp paste show the card. |
| 0.5 | Fix `robots.txt` and `sitemap.xml` to the chosen URL. | F2. | Both files reference the live URL. |
| 0.6 | Open all 10 CV files and judge them. | F6: a weak CV link undermines the page that sends people to it. | Each file opens, reads well and has your current details. |

### Phase 1: Trust and conversion (week 1)

| Step | What | Why | Done when |
|---|---|---|---|
| 1.1 | Fill the empty image slots in priority order: event photo, two analytics screenshots, audit sample, video covers. Follow [MEDIA_GUIDE.md](file:///C:/Users/MRNJ2/.gemini/antigravity/scratch/decipher-portfolio/MEDIA_GUIDE.md). | G13: proof persuades more than layout. Currently 0 of 11 are filled. | At least 5 slots show real images. |
| 1.2 | Collect 3 short testimonials and place them on WHO or HOW. | G13. Third-party trust is the strongest signal for a freelancer. | 3 named quotes live. |
| 1.3 | Add privacy-friendly analytics with events for form submit, checkup completed, CV download, card flip. | F5: lets you see what works. | Dashboard shows a test visit and test events. |
| 1.4 | Replace the approximated logos with official **SVG** files: Emplowise and Emplowstart from the brand kit PDF, Abdul Hadi's own mark, DISCREET and Alfaaz as vectors if available. Confirm the Alfaaz name. | F10, G6. | Every card uses an official asset. Text inside logos stays readable. |
| 1.5 | Fix small card issues: Emplowstart subtitle wrapping on mobile, ELITE crop, readable Alfaaz mark. | Section 3.2. | Re-run the visual QA with no defects listed. |

### Phase 2: Safety net (week 2)

| Step | What | Why | Done when |
|---|---|---|---|
| 2.1 | Add ESLint and Prettier. | F15: catches mistakes early and makes the code consistent for any contributor or AI tool. | `npm run lint` passes. |
| 2.2 | Add Vitest for pure logic: `isSafeUrl`, `isValidEmail`, `rollStoicQuote`, checkup scoring. | These are the security and logic parts that must not silently break. | Tests run in CI and fail on a deliberate bug. |
| 2.3 | Add Playwright smoke tests (page loads, theme toggle, language switch, card flip, form validation) plus axe-core accessibility scan plus Lighthouse CI with budgets. | Turns today's manual checks and the unmeasured items in 3.3 into repeatable ones. | CI blocks a deploy that breaks a flow or drops below set scores. |
| 2.4 | Update CI: lint, test, build, then deploy. | Today CI deploys anything that compiles. | A failing test stops publishing. |

### Phase 3: Code structure and accessibility (weeks 3 to 4)

| Step | What | Why | Done when |
|---|---|---|---|
| 3.1 | Split `App.jsx` into `pages/Who`, `Where`, `When`, `How`, plus layout and header components. | F8: smaller files are easier to change and to hand to an assistant. | `App.jsx` under about 150 lines. |
| 3.2 | Move card branding (logo, mode, emboss pattern, colours) fully into data. The card component only renders it. | F8: adding a project becomes a data edit, not a code edit. | New project added with no component change. |
| 3.3 | Replace inline styles with named classes. Then test removing `unsafe-inline`. | F13, F8. | Inline style count under 15. |
| 3.4 | Fix card accessibility: card becomes a plain wrapper, a dedicated flip button, `inert` on the hidden face. | F12. | axe reports 0 violations on `WHEN`. Tab order skips hidden controls. |
| 3.5 | Complete translations in one dictionary, load an Urdu font, fix mixed-direction numbers. | F7, G3. | Urdu mode has no English UI strings except proper names. |
| 3.6 | Add TypeScript gradually, starting with data files and `security.js`. | Types catch wrong data (such as a missing logo path) before the browser does. | Data files fully typed with no `any`. |

### Phase 4: Findability and delivery (month 2)

| Step | What | Why | Done when |
|---|---|---|---|
| 4.1 | Real page URLs (`/who`, `/when`) with pre-rendering, each with its own title, description and structured data. | F4: lets each page appear in search and be linked. | Sitemap lists 5 URLs and each shows its own title when shared. |
| 4.2 | Self-host fonts, subset to needed characters. | F11. | No requests to Google Fonts. |
| 4.3 | Image pipeline: WebP/AVIF, `srcset`, remove unused files. | F14: each new photo should cost tens of KB, not hundreds. | Unused assets gone and image weight cut by at least 40%. |
| 4.4 | Review performance on a mid-range phone with 17 animated cards and the rain canvas. | The 3D cards were never profiled. | Smooth scrolling confirmed, or a reduced-effects mode added. |

### Tooling decision for phase 4

| Option | Good for | Cost |
|---|---|---|
| **Stay on React + Vite and add pre-rendering** | Smallest change, keeps everything built so far | You maintain the pre-render setup |
| **Move to Astro with React for the interactive parts** | Content-heavy site, real pages and strong SEO by default, less JavaScript | A migration of about 1 to 2 weeks |

My recommendation: complete phases 0 to 3 on the current stack, since none of that work is wasted either way. Decide in phase 4 using real analytics from step 1.3. If search traffic matters to your plan, Astro is the better long-term fit. If most visitors arrive from links you share yourself, pre-rendering on the current stack is enough.

---

## 6. Decisions I need from you

| ID | Question | Why it matters |
|---|---|---|
| D1 | Which URL is final: `diocese-trees.github.io/` (user-site repo) or `.../abdul-hadi-portfolio/`? | Affects F2, the preview card and every shared link. |
| D2 | Is the project called "Alfaaz Commons" or "Alfaaz Art Studio"? | Logo and card name currently disagree. |
| D3 | Keep random percentages and 200%? Options: keep as is, add a small label such as "momentum", or use a fixed value per project. | Fixed values keep your honesty message consistent. Random values are more playful. Your call. |
| D4 | Share the official Emplowise and Emplowstart logo files, and your own mark. | Closes F10. |
| D5 | Which 5 images will you supply first? | Starts step 1.1. |

---

## 7. Suggested first move

Do **0.3, 0.4 and 0.6** this week. They take under an hour each and fix the leaks between a visitor and a booked call. Everything after that is improvement on a site that already works.
