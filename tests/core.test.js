import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { isSafeUrl, isValidEmail, stripControl } from '../src/utils/security.js';
import { ALL_CATALOG_ITEMS, findCatalogItem, parseAppHash } from '../src/utils/navigation.js';
import healthHandler from '../api/health.js';
import contactHandler from '../api/contact.js';
import portfolioHandler from '../api/portfolio.js';
import {
  DOSSIER_DOCS,
  IDENTITY,
  STOIC_QUOTES,
  WHEN_DATA,
  rollStoicQuote,
} from '../src/data/portfolio-registry.js';
import { UI_COPY } from '../src/data/i18n.js';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

describe('Security helpers', () => {
  it('allows safe protocols and relative paths while blocking XSS schemes', () => {
    expect(isSafeUrl('https://diocese-trees.github.io/')).toBe(true);
    expect(isSafeUrl('mailto:abdulhadi.45879@gmail.com')).toBe(true);
    expect(isSafeUrl('./assets/tcn-full-transparent.png')).toBe(true);
    expect(isSafeUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeUrl('  JAVASCRIPT:alert(1)')).toBe(false);
    expect(isSafeUrl('vbscript:msgbox(1)')).toBe(false);
    expect(isSafeUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeUrl('')).toBe(false);
  });

  it('validates clean emails and strips control chars', () => {
    expect(isValidEmail('abdulhadi.45879@gmail.com')).toBe(true);
    expect(isValidEmail('not-an-email')).toBe(false);
    expect(stripControl('  hello\x00world \n')).toBe('helloworld');
  });
});

describe('Portfolio business logic & data integrity', () => {
  it('never repeats the previous Marcus Aurelius quote when rolling', () => {
    const first = STOIC_QUOTES[0];
    for (let i = 0; i < 15; i += 1) {
      expect(rollStoicQuote(first.id).id).not.toBe(first.id);
    }
  });

  it('includes 9 ongoing projects, 4 completed cards, 10 achievement badges, and zero AWS mentions', () => {
    expect(WHEN_DATA.currentProjects.length).toBe(9);
    const alfaaz = WHEN_DATA.currentProjects.find((p) => p.id === 'alfaaz-commons');
    const mamas = WHEN_DATA.currentProjects.find((p) => p.id === 'mamas-nuggets');
    const abdul = WHEN_DATA.currentProjects.find((p) => p.id === 'abdul-hadi');
    expect(alfaaz).toBeTruthy();
    expect(mamas.progress).toBe(100);
    expect(abdul.progress).toBe(200);

    const pastIds = WHEN_DATA.pastProjects.map((p) => p.id);
    expect(pastIds).toEqual(['naqsh-media', 'content-kitchen', 'zeekhay-labs', 'absolutely-ai']);

    expect(WHEN_DATA.achievements.length).toBe(10);
    expect(WHEN_DATA.achievements.some((a) => a.id === 'tech-baithak-freelancers-baithak')).toBe(true);
    expect(JSON.stringify(WHEN_DATA).toLowerCase()).not.toContain('aws');
    expect(JSON.stringify(UI_COPY).toLowerCase()).not.toContain('aws');
    expect(fs.existsSync(path.join(PUBLIC_DIR, 'favicon.svg'))).toBe(true);
    expect(fs.existsSync(path.join(PUBLIC_DIR, 'assets/og-card.png'))).toBe(true);
    expect(fs.existsSync(path.join(PUBLIC_DIR, 'img/og-card-1200x630.png'))).toBe(true);
    expect(fs.existsSync(path.join(PUBLIC_DIR, 'manifest.webmanifest'))).toBe(true);
    expect(fs.existsSync(path.join(PUBLIC_DIR, 'fonts.css'))).toBe(true);
    expect(fs.existsSync(path.join(PUBLIC_DIR, 'fonts/jetbrains-mono-latin-400-normal.woff2'))).toBe(true);
  });

  it('enforces strict vercel.json CSP, 3 theme tokens, and zero em-dashes in copy', () => {
    const vercel = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'vercel.json'), 'utf8'));
    const cspHeader = vercel.headers[0].headers.find((h) => h.key === 'Content-Security-Policy')?.value || '';
    expect(cspHeader).toContain("script-src 'self'");
    expect(cspHeader).toContain("style-src 'self'");
    expect(cspHeader).not.toContain("'unsafe-inline'");

    const tokensCss = fs.readFileSync(path.join(ROOT_DIR, 'src/styles/tokens.css'), 'utf8');
    expect(tokensCss).toContain("[data-theme='light']");
    expect(tokensCss).toContain("[data-theme='dark']");
    expect(tokensCss).toContain("[data-theme='amoled']");
    expect(JSON.stringify(UI_COPY)).not.toContain('\u2014');
    expect(JSON.stringify(WHEN_DATA)).not.toContain('\u2014');
  });

  it('verifies every configured relative asset and document path exists in public/', () => {
    const relPaths = [];
    IDENTITY.portraits.forEach((p) => relPaths.push(p.src));
    [...WHEN_DATA.currentProjects, ...WHEN_DATA.pastProjects, ...WHEN_DATA.targetBrands].forEach((p) => {
      if (p.logo) relPaths.push(p.logo);
      if (p.modalLogo) relPaths.push(p.modalLogo);
    });
    DOSSIER_DOCS.cvs.forEach((d) => relPaths.push(d.pdfUrl));
    DOSSIER_DOCS.resumes.forEach((d) => {
      relPaths.push(d.pdfUrl);
      relPaths.push(d.mdUrl);
    });

    relPaths.forEach((rel) => {
      const cleaned = rel.replace(/^\.\//, '');
      const full = path.join(PUBLIC_DIR, cleaned);
      expect(fs.existsSync(full), `Missing static file: ${cleaned}`).toBe(true);
    });
  });
});

describe('English & Urdu translation completeness', () => {
  it('has identical top-level and nested section keys across EN and UR', () => {
    const enKeys = Object.keys(UI_COPY.en).sort();
    const urKeys = Object.keys(UI_COPY.ur).sort();
    expect(urKeys).toEqual(enKeys);
    expect(Object.keys(UI_COPY.ur.comms).sort()).toEqual(Object.keys(UI_COPY.en.comms).sort());
    expect(Object.keys(UI_COPY.ur.achievements).sort()).toEqual(Object.keys(UI_COPY.en.achievements).sort());
    expect(Object.keys(UI_COPY.ur.settings).sort()).toEqual(Object.keys(UI_COPY.en.settings).sort());
    expect(Object.keys(UI_COPY.ur.doors).sort()).toEqual(Object.keys(UI_COPY.en.doors).sort());
    expect(Object.keys(UI_COPY.ur.loader).sort()).toEqual(Object.keys(UI_COPY.en.loader).sort());
    expect(Object.keys(UI_COPY.ur.common).sort()).toEqual(Object.keys(UI_COPY.en.common).sort());
    expect(Object.keys(UI_COPY.ur.jump).sort()).toEqual(Object.keys(UI_COPY.en.jump).sort());
    expect(UI_COPY.ur.menu.sections.map((s) => s.id)).toEqual(UI_COPY.en.menu.sections.map((s) => s.id));
    expect(UI_COPY.ur.checkup.questions.length).toBe(UI_COPY.en.checkup.questions.length);
  });
});

describe('Navigation & deep-link catalog helpers', () => {
  it('parses routes with and without ?item= parameters safely', () => {
    expect(parseAppHash('')).toEqual({ matched: false, stage: 'doors', page: 'CAMPAIGN', itemId: '' });
    expect(parseAppHash('#menu')).toEqual({ matched: true, stage: 'menu', page: 'CAMPAIGN', itemId: '' });
    expect(parseAppHash('#campaign?item=mamas-nuggets')).toEqual({
      matched: true,
      stage: 'page',
      page: 'CAMPAIGN',
      itemId: 'mamas-nuggets',
    });
    expect(parseAppHash('#missions?item=nya-fuuast')).toEqual({
      matched: true,
      stage: 'page',
      page: 'MISSIONS',
      itemId: 'nya-fuuast',
    });
    expect(parseAppHash('#unknown-route?item=anything')).toEqual({
      matched: false,
      stage: 'doors',
      page: 'CAMPAIGN',
      itemId: 'anything',
    });
  });

  it('indexes all venture cards, completed cards, and trophy badges in ALL_CATALOG_ITEMS', () => {
    expect(ALL_CATALOG_ITEMS.length).toBe(26);
    expect(findCatalogItem('mamas-nuggets')?.progress).toBe(100);
    expect(findCatalogItem('naqsh-media')?.id).toBe('naqsh-media');
    expect(findCatalogItem('nya-fuuast')?.isAchievement).toBe(true);
    const firstTargetBrandId = WHEN_DATA.targetBrands[0].id;
    expect(findCatalogItem(firstTargetBrandId)?.id).toBe(firstTargetBrandId);
    expect(findCatalogItem('non-existent')).toBeNull();
  });
});

function createMockRes() {
  const headers = {};
  return {
    statusCode: 200,
    headers,
    body: null,
    setHeader(k, v) { headers[k] = v; },
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; },
  };
}

describe('Serverless API backend & snapshot tooling', () => {
  it('returns healthy status from /api/health and portfolio counts from /api/portfolio', () => {
    const hRes = createMockRes();
    healthHandler({ method: 'GET' }, hRes);
    expect(hRes.statusCode).toBe(200);
    expect(hRes.body.ok).toBe(true);

    const pRes = createMockRes();
    portfolioHandler({ method: 'GET' }, pRes);
    expect(pRes.statusCode).toBe(200);
    expect(pRes.body.counts.ongoing).toBe(9);
    expect(pRes.body.counts.achievements).toBe(10);
  });

  it('validates and accepts clean POST requests in /api/contact', async () => {
    const badRes = createMockRes();
    await contactHandler({ method: 'POST', body: { name: 'Ali', email: 'bad', message: 'hi' } }, badRes);
    expect(badRes.statusCode).toBe(400);

    const okRes = createMockRes();
    await contactHandler(
      { method: 'POST', body: { name: 'Ahmed Raza', email: 'ahmed@example.com', message: 'Need help with short-form video growth.' } },
      okRes
    );
    expect(okRes.statusCode).toBe(200);
    expect(okRes.body.ok).toBe(true);
    expect(okRes.body.receiptId).toMatch(/^rcpt_/);
  });

  it('includes snapshot automation script and reiteration workflow files', () => {
    expect(fs.existsSync(path.join(ROOT_DIR, 'scripts/snapshot-before-refine.mjs'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT_DIR, 'scripts/refresh-readme.mjs'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT_DIR, 'REITERATION_PIPELINE.md'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT_DIR, '.github/workflows/snapshot-backup.yml'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT_DIR, '.github/workflows/reiterate-pipeline.yml'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT_DIR, '.github/workflows/auto-readme-refresh.yml'))).toBe(true);

    const readme = fs.readFileSync(path.join(ROOT_DIR, 'README.md'), 'utf8');
    expect(readme).toContain('<!-- AUTO_README_METRICS:START -->');
    expect(readme).toContain('<!-- AUTO_README_METRICS:END -->');
    expect(readme).not.toContain('\u2014');
  });
});
