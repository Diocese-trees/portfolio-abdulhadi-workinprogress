import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const dryRun = process.argv.includes('--dry-run');
const pushRemote = !process.argv.includes('--local-only');
const labelArgIdx = process.argv.indexOf('--label');
const rawLabel = labelArgIdx >= 0 && process.argv[labelArgIdx + 1] ? process.argv[labelArgIdx + 1] : 'pre-refine';
const safeLabel = rawLabel.toLowerCase().replace(/[^a-z0-9-_]/g, '-').slice(0, 32) || 'pre-refine';

const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}-${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}`;

const tagName = `backup/${safeLabel}-${stamp}`;
const branchName = `snapshots/${safeLabel}-${stamp}`;
const backupDir = path.resolve(ROOT, '..', 'decipher-portfolio-backups', 'snapshots');
const bundlePath = path.join(backupDir, `${safeLabel}-${stamp}.bundle`);

function git(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();
}

const headSha = git(['rev-parse', '--short', 'HEAD']);
const currentBranch = git(['branch', '--show-current']) || 'HEAD';

console.log(`Snapshot target: ${currentBranch} @ ${headSha}`);
console.log(`  Tag copy:    ${tagName}`);
console.log(`  Branch copy: ${branchName}`);
console.log(`  Git bundle:  ${bundlePath}`);

if (dryRun) {
  console.log('Dry run complete. No refs or files written.');
  process.exit(0);
}

fs.mkdirSync(backupDir, { recursive: true });
git(['tag', '-f', tagName, 'HEAD']);
git(['branch', '-f', branchName, 'HEAD']);
git(['bundle', 'create', bundlePath, 'HEAD', branchName, tagName]);

if (pushRemote) {
  git(['push', 'origin', branchName, tagName]);
  console.log(`Pushed copy branch (${branchName}) and tag (${tagName}) to origin.`);
} else {
  console.log('Local-only snapshot created (skipping remote push).');
}
