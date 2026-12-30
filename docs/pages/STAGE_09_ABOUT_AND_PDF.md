# Stage 09 Baseline - /about & /pdf (Story, Pillars, Philosophy & Inline CV Viewer)

**Files:**
- `src/app/about/page.jsx`
- `src/app/pdf/page.jsx`

## 1. What Stage 9 Delivers
- **`/about`:**
  - Clean editorial bio + 4 core operating beliefs (`CORE_BELIEFS`).
  - Three curated `16:9` drop-in photo slots (`public/assets/media/about/about-01-stage-speaking.webp`, `about-02-team-ops.webp`, `about-03-karachi-desk.webp`).
  - Full **7 Content Pillars** grid (`Kindness`, `Authority`, `Cooperate`, `Confidence`, `Identity`, `Substance`, `Ego`).
  - **Philosophy & Thought Schools** section (`Stoicism`, `Absurdism`, `Cynicism (Diogenes)`) with primary guides (`Marcus Aurelius`, `Socrates`, `Sun Tzu`, `Rumi`, `Diogenes`, `Fyodor Dostoevsky`, `Albert Camus`) and broader influences (`Epictetus`, `Shah Abdul Latif Bhittai`, `Jesus`, `David`).
  - Verified credentials (`60,000+` organic views, `2,000+` youth impacted), core skills, PKT working hours, and 1-tap WhatsApp/Instagram/CV actions.
- **`/pdf`:**
  - 2-column dossier selector covering all CVs (`Europass`, `Master CV`) and role resumes (`Social Media Strategist`, `Marketer`, `Content Strategist`, `Master Resume`).
  - Inline `<iframe>` PDF viewer (`X-Frame-Options: SAMEORIGIN` preserved), `New Tab` link, direct `Download PDF` button, and a `Quick Text` preview toggle for role resumes with `mdPreview`.
  - **HARD RULE:** Never modify, paraphrase, or overwrite any PDF file inside `public/docs/`.
