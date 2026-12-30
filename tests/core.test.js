import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { isSafeUrl, isValidEmail, stripControl } from '../src/utils/security.js';
import {
  DOSSIER_DOCS,
  IDENTITY,
  INSTANT_DM,
  STOIC_QUOTES,
  WHEN_DATA,
  rollStoicQuote,
} from '../src/data/portfolio-registry.js';
import { WRITING_ENTRIES } from '../src/data/writing-entries.js';
import { HERO_QUESTIONS, CORE_BELIEFS, SEVEN_PILLARS } from '../src/data/hero-content.js';
import { AUDIT_QUIZZES } from '../src/data/audit-quiz.js';
import { PROOF_CLIPS } from '../src/data/proof-clips.js';
import { PHILOSOPHER_QUOTES } from '../src/data/philosopher-quotes.js';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

describe('Security helpers', () => {
  it('allows safe protocols and relative paths while blocking XSS schemes', () => {
    expect(isSafeUrl('https://diocese-trees.github.io/')).toBe(true);
    expect(isSafeUrl('mailto:abdulhadi.45879@gmail.com')).toBe(true);
    expect(isSafeUrl('./assets/tcn-full-transparent.png')).toBe(true);
    expect(isSafeUrl(INSTANT_DM.whatsapp.url)).toBe(true);
    expect(isSafeUrl(INSTANT_DM.instagram.url)).toBe(true);
    expect(isSafeUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeUrl(' JAVASCRIPT:alert(1)')).toBe(false);
    expect(isSafeUrl('vbscript:msgbox(1)')).toBe(false);
    expect(isSafeUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeUrl('')).toBe(false);
  });

  it('validates clean emails and strips control chars', () => {
    expect(isValidEmail('abdulhadi.45879@gmail.com')).toBe(true);
    expect(isValidEmail('not-an-email')).toBe(false);
    expect(stripControl(' hello\x00world \n')).toBe('helloworld');
  });
});

describe('v6.0 Portfolio data integrity & anti-slop locks', () => {
  it('never repeats the previous quote when rolling', () => {
    const first = STOIC_QUOTES[0];
    for (let i = 0; i < 15; i += 1) {
      expect(rollStoicQuote(first.id).id).not.toBe(first.id);
    }
  });

  it('enforces 9 active brand cards, 4 past campaigns, 10 trophies, 7 pillars, and deterministic progress', () => {
    expect(WHEN_DATA.currentProjects.length).toBe(9);
    expect(WHEN_DATA.pastProjects.length).toBe(4);
    expect(WHEN_DATA.achievements.length).toBe(10);
    expect(SEVEN_PILLARS.length).toBe(7);
    expect(HERO_QUESTIONS.length).toBe(5);
    expect(CORE_BELIEFS.length).toBe(4);

    // Zero fake random progress or 200% cheese
    WHEN_DATA.currentProjects.forEach((project) => {
      expect(project.progress).toBeLessThanOrEqual(100);
      expect(project.status).toBe('Active');
    });
  });

  it('enforces ZERO em-dashes and ZERO AWS mentions across all v6.0 data modules', () => {
    const datasets = [
      IDENTITY,
      WHEN_DATA,
      WRITING_ENTRIES,
      HERO_QUESTIONS,
      CORE_BELIEFS,
      SEVEN_PILLARS,
      AUDIT_QUIZZES,
      PROOF_CLIPS,
      PHILOSOPHER_QUOTES,
    ];
    datasets.forEach((ds) => {
      const serialized = JSON.stringify(ds);
      expect(serialized).not.toContain('\u2014');
      expect(serialized.toLowerCase()).not.toContain('aws');
    });
  });

  it('enforces Matrix Dark default, 3 theme tokens, Matrix movie fonts, and single-source CSP', () => {
    const tokensCss = fs.readFileSync(path.join(ROOT_DIR, 'src/styles/tokens.css'), 'utf8');
    expect(tokensCss).toContain("[data-theme='dark']");
    expect(tokensCss).toContain("[data-theme='crimson']");
    expect(tokensCss).toContain("[data-theme='light']");
    expect(tokensCss).toContain('Orbitron');
    expect(tokensCss).toContain('Courier Prime');
    expect(tokensCss).toContain('Share Tech Mono');
    expect(tokensCss).not.toContain('Plus Jakarta Sans');

    const vercel = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'vercel.json'), 'utf8'));
    const vercelCsp = vercel.headers[0].headers.find((h) => h.key === 'Content-Security-Policy');
    expect(vercelCsp).toBeUndefined();

    const middleware = fs.readFileSync(path.join(ROOT_DIR, 'src/middleware.js'), 'utf8');
    expect(middleware).toContain('Content-Security-Policy');
    expect(middleware).toContain("frame-ancestors 'self'");
  });

  it('verifies every configured static logo and hosted PDF exists in public/', () => {
    const relPaths = [];
    [...WHEN_DATA.currentProjects, ...WHEN_DATA.pastProjects, ...WHEN_DATA.targetBrands].forEach((p) => {
      if (p.logo) relPaths.push(p.logo);
      if (p.modalLogo) relPaths.push(p.modalLogo);
    });
    DOSSIER_DOCS.cvs.forEach((d) => relPaths.push(d.pdfUrl));
    DOSSIER_DOCS.resumes.forEach((d) => {
      if (d.pdfUrl) relPaths.push(d.pdfUrl);
      if (d.mdUrl) relPaths.push(d.mdUrl);
    });
    WRITING_ENTRIES.forEach((entry) => {
      if (entry.pdfUrl) relPaths.push(entry.pdfUrl);
    });

    relPaths.forEach((rel) => {
      const cleaned = rel.replace(/^\.?\//, '');
      const full = path.join(PUBLIC_DIR, cleaned);
      expect(fs.existsSync(full), `Missing static file: ${cleaned}`).toBe(true);
    });
  });
});
