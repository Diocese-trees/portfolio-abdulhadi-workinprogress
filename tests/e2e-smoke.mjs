import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const PORT = 4175;
const BASE_URL = `http://127.0.0.1:${PORT}/`;
const SAVE_SHOTS = process.argv.includes('--screenshots');
const SHOTS_DIR = path.join(ROOT, 'docs', 'media');

const VIEWPORTS = [
  { name: 'android-360', width: 360, height: 800 },
  { name: 'webview-412', width: 412, height: 915 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'laptop-1366', width: 1366, height: 768 },
  { name: 'desktop-1920', width: 1920, height: 1080 },
];

function findChromeExecutable() {
  const candidates = [
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    path.join(process.env.LOCALAPPDATA || '', 'Google\\Chrome\\Application\\chrome.exe'),
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return undefined;
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      /* retrying */
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Preview server did not start at ${url}`);
}

async function assertNoBrokenImages(page, routeLabel) {
  const broken = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('img')];
    imgs.forEach((img) => { img.loading = 'eager'; });
    return imgs
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.getAttribute('src') || img.alt);
  });
  if (broken.length > 0) {
    throw new Error(`Broken images on ${routeLabel}: ${broken.join(', ')}`);
  }
}

async function run() {
  const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  const server = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], {
    cwd: ROOT,
    stdio: 'ignore',
  });

  const errors = [];
  let browser;

  try {
    await waitForServer(BASE_URL);
    const exe = findChromeExecutable();
    browser = await chromium.launch({
      ...(exe ? { executablePath: exe } : {}),
      headless: true,
      args: ['--no-sandbox', '--disable-gpu'],
    });

    const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('response', (res) => {
      if (res.status() >= 400 && !res.url().includes('favicon.ico')) {
        errors.push(`HTTP ${res.status()}: ${res.url()}`);
      }
    });

    // 1. Non-blocking immediate first load at '/' with White-on-Red Showreel & Websites showcase
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.waitForSelector('.gm-wrap');
    await page.waitForSelector('.showreel-stage');
    await page.waitForSelector('.site-showcase-wrap');
    const siteCards = await page.locator('.site-thumb-card').count();
    if (siteCards !== 4) {
      throw new Error(`Expected 4 website thumbnail cards, got ${siteCards}`);
    }
    const blockingSplashCount = await page.locator('.cod-loader-screen').count();
    if (blockingSplashCount !== 0) {
      throw new Error('Expected non-blocking first load at /, but splash overlay rendered');
    }
    const urduCount = await page.locator('button:has-text("اردو")').count();
    if (urduCount !== 0) {
      throw new Error('Expected Urdu switcher to be removed, but found Urdu button');
    }
    await page.locator('.chapter-chip', { hasText: 'REEL 02' }).click();

    // 2. Theme switching across White-on-Red (crimson) -> Matrix Dark -> Clean Light + persistence
    const themeBtn = page.locator('.gm-controls button').nth(1);
    const initialTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    if (initialTheme !== 'crimson') throw new Error(`Expected default crimson White-on-Red theme, got ${initialTheme}`);

    await themeBtn.click();
    const darkTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    if (darkTheme !== 'dark') throw new Error(`Expected dark theme after click, got ${darkTheme}`);

    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForSelector('.gm-wrap');
    const persistedDark = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    if (persistedDark !== 'dark') throw new Error(`Dark theme did not persist across reload`);

    await page.locator('.gm-controls button').nth(1).click();
    const lightTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    if (lightTheme !== 'light') throw new Error(`Expected light theme after click, got ${lightTheme}`);

    // Restore White-on-Red signature theme cleanly
    await page.locator('.gm-controls button').nth(1).click();

    // 3. Ctrl+K Quick Jump -> Campaign Dossier Drawer -> Close
    await page.keyboard.press('Control+k');
    await page.waitForSelector('.jump-modal');
    await page.fill('.jump-input', 'Mama');
    await page.locator('.jump-row').first().click();
    await page.waitForSelector('.dossier-drawer');
    await page.keyboard.press('Escape');
    await page.waitForSelector('#campaign-target');
    await assertNoBrokenImages(page, '#campaign');

    // 4. Achievement filter test, Hosted Audit Tool & Hosted PDF Viewer check
    await page.locator('.filter-btn', { hasText: 'Events & Ops' }).click();
    const filteredCards = await page.locator('.trophy-card').count();
    if (filteredCards !== 3) throw new Error(`Expected 3 Events & Ops badges, got ${filteredCards}`);

    await page.goto(`${BASE_URL}#missions`, { waitUntil: 'networkidle' });
    await page.locator('.checkup-box').scrollIntoViewIfNeeded();
    await page.waitForSelector('.checkup-item input[type="checkbox"]');
    await page.locator('.checkup-item input[type="checkbox"]').first().check();
    const scoreText = await page.locator('.checkup-score-num').innerText();
    if (!scoreText.includes('1/5')) throw new Error(`Expected score 1/5, got ${scoreText}`);

    await page.goto(`${BASE_URL}#intel`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.pdf-embed-frame');
    const pdfSrc = await page.locator('.pdf-embed-frame').getAttribute('src');
    if (!pdfSrc || !pdfSrc.includes('.pdf')) throw new Error(`Expected live PDF iframe src, got ${pdfSrc}`);

    // 5. Multi-viewport overflow audit (5 required screen sizes)
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of ['', '#campaign', '#operator', '#missions', '#intel', '#comms', '#settings']) {
        await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(120);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (overflow > 1) {
          throw new Error(`Horizontal overflow ${overflow}px on ${vp.name} (${vp.width}x${vp.height}) route ${route || '/'}`);
        }
      }
    }

    // 6. Optional docs/media screenshot capture
    if (SAVE_SHOTS) {
      fs.mkdirSync(SHOTS_DIR, { recursive: true });
      const shotTargets = [
        { file: 'desktop-dark.png', width: 1440, height: 900, theme: 'crimson' },
        { file: 'desktop-light.png', width: 1440, height: 900, theme: 'light' },
        { file: 'mobile-dark.png', width: 375, height: 812, theme: 'crimson' },
        { file: 'mobile-light.png', width: 375, height: 812, theme: 'light' },
      ];
      for (const s of shotTargets) {
        await page.setViewportSize({ width: s.width, height: s.height });
        await page.goto(BASE_URL, { waitUntil: 'networkidle' });
        await page.evaluate((th) => {
          localStorage.setItem('ah_theme', JSON.stringify(th));
          document.documentElement.setAttribute('data-theme', th);
        }, s.theme);
        await page.reload({ waitUntil: 'networkidle' });
        await page.waitForTimeout(900);
        await page.screenshot({ path: path.join(SHOTS_DIR, s.file), fullPage: false });
      }
      console.log(`Saved 4 fresh screenshots to ${SHOTS_DIR}`);
    }

    if (errors.length > 0) {
      throw new Error(`Runtime errors detected:\n${errors.join('\n')}`);
    }

    console.log(`E2E SMOKE PASS: verified 5 viewports (${VIEWPORTS.map((v) => v.width).join(', ')}), 3 themes, Quick Jump, Drawer, Filters, Checkup, 0 errors.`);
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
