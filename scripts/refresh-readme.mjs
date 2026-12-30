import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { WHEN_DATA } from '../src/data/portfolio-registry.js';
import { MEDIA_SLOTS } from '../src/data/media-slots.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const README_PATH = path.join(ROOT, 'README.md');
const START_MARKER = '<!-- AUTO_README_METRICS:START -->';
const END_MARKER = '<!-- AUTO_README_METRICS:END -->';

function getLatestLockTag() {
  try {
    const out = execFileSync('git', ['tag', '--list', 'backup/*', '--sort=-creatordate'], {
      cwd: ROOT,
      encoding: 'utf8',
    }).trim();
    const first = out.split(/\r?\n/).find(Boolean);
    return first || 'backup/locked-portfolio';
  } catch {
    return 'backup/locked-portfolio';
  }
}

function getApiCount() {
  const apiDir = path.join(ROOT, 'src', 'app', 'api');
  if (!fs.existsSync(apiDir)) return { count: 0, list: 'none' };
  const dirs = fs.readdirSync(apiDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(apiDir, d.name, 'route.js')))
    .map((d) => `/api/${d.name}`)
    .sort();
  return {
    count: dirs.length,
    list: dirs.map((r) => `\`${r}\``).join(', ') || 'none',
  };
}

function main() {
  const readme = fs.readFileSync(README_PATH, 'utf8');
  const startIdx = readme.indexOf(START_MARKER);
  const endIdx = readme.indexOf(END_MARKER);
  if (startIdx < 0 || endIdx < 0 || endIdx <= startIdx) {
    throw new Error('Missing AUTO_README_METRICS markers in README.md');
  }

  const pendingSlots = Object.values(MEDIA_SLOTS).filter((slot) => !slot.src).length;
  const apiInfo = getApiCount();
  const lockTag = getLatestLockTag();

  const block = [
    START_MARKER,
    '| Metric | Value | Source |',
    '| :--- | :--- | :--- |',
    `| Ongoing Brand Cards | ${WHEN_DATA.currentProjects.length} | \`src/data/portfolio-registry.js\` |`,
    `| Completed Brand Cards | ${WHEN_DATA.pastProjects.length} | \`src/data/portfolio-registry.js\` |`,
    `| Achievement Trophies | ${WHEN_DATA.achievements.length} | \`src/data/portfolio-registry.js\` |`,
    `| Target Collaboration Tracks | ${WHEN_DATA.targetBrands.length} | \`src/data/portfolio-registry.js\` |`,
    `| App Router API Endpoints | ${apiInfo.count} (${apiInfo.list}) | \`src/app/api/\` |`,
    `| Pending WIP Media Slots | ${pendingSlots} | \`src/data/media-slots.js\` |`,
    `| Latest Lock Tag | \`${lockTag}\` | \`git tag\` |`,
    END_MARKER,
  ].join('\n');

  const updated = readme.slice(0, startIdx) + block + readme.slice(endIdx + END_MARKER.length);
  if (updated !== readme) {
    fs.writeFileSync(README_PATH, updated, 'utf8');
    console.log('README.md metrics block updated.');
  } else {
    console.log('README.md metrics block already up to date.');
  }
}

main();
