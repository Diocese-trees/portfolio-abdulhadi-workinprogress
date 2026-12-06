import { describe, expect, it } from 'vitest';
import { isSafeUrl, isValidEmail, stripControl } from '../src/utils/security.js';
import { STOIC_QUOTES, rollStoicQuote, WHEN_DATA } from '../src/data/portfolio-registry.js';
import { UI_COPY } from '../src/data/i18n.js';

describe('Security helpers', () => {
  it('allows safe protocols and relative paths while blocking javascript/data XSS URLs', () => {
    expect(isSafeUrl('https://diocese-trees.github.io/')).toBe(true);
    expect(isSafeUrl('mailto:abdulhadi.45879@gmail.com')).toBe(true);
    expect(isSafeUrl('./assets/tcn-navy.png')).toBe(true);
    expect(isSafeUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeUrl('')).toBe(false);
  });

  it('validates clean emails and strips control chars', () => {
    expect(isValidEmail('abdulhadi.45879@gmail.com')).toBe(true);
    expect(isValidEmail('not-an-email')).toBe(false);
    expect(stripControl('  hello\x00world \n')).toBe('helloworld');
  });
});

describe('Portfolio business logic & data', () => {
  it('never repeats the previous Marcus Aurelius quote when rolling', () => {
    const first = STOIC_QUOTES[0];
    for (let i = 0; i < 15; i += 1) {
      expect(rollStoicQuote(first.id).id).not.toBe(first.id);
    }
  });

  it('includes 9 ongoing projects, 4 completed cards (incl. Zeekhay Labs & separate Naqsh Media), and 10 achievement badges with zero AWS', () => {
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
  });
});

describe('English & Urdu translation completeness', () => {
  it('has identical top-level and section keys across EN and UR', () => {
    const enKeys = Object.keys(UI_COPY.en).sort();
    const urKeys = Object.keys(UI_COPY.ur).sort();
    expect(urKeys).toEqual(enKeys);
    expect(UI_COPY.ur.menu.sections.map((s) => s.id)).toEqual(UI_COPY.en.menu.sections.map((s) => s.id));
    expect(UI_COPY.ur.checkup.questions.length).toBe(UI_COPY.en.checkup.questions.length);
  });
});
