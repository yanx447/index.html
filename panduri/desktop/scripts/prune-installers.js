#!/usr/bin/env node
/* Keeps only the newest two versions of every installer on this Mac and moves the older ones to the Trash.
   The owner's rule (2026-12-16): after an update the new version and the one before it stay, anything older goes.
   Usage: node scripts/prune-installers.js [--dry-run]

   "The newest two" is decided per kind in the main checkout's საინსტალაციო/ (macos, windows, android, ios):
   macOS arm64 DMG, macOS x64 DMG, Windows setup.exe, Android APK, Google Play AAB, iOS App Store IPA, iOS
   Development IPA. A kind missing a build of the latest version (a failed arm64 DMG, say) still keeps two.
   Anything of that kind older than the second newest is trashed in:
     · საინსტალაციო/ itself, its hidden .before-* backups and side folders (ტიუნერი/) — folders left empty go too
     · საინსტალაციო/ and desktop/out/ of every git worktree of this repository (Claude's and Codex's)
     · ~/Library/Caches/panduri-installers/ (the post-commit hook's build folder; only its top-level installers)
     · ~/Library/Developer/Xcode/Archives — Panduri (com.yanx.panduri) archives except the newest two
   A build newer than everything in the main საინსტალაციო/ (made in a worktree, not copied yet) is never touched.
   Files go to the Trash (/usr/bin/trash), so nothing is lost until the Trash is emptied. */
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const PLATFORMS = ['macos', 'windows', 'android', 'ios'];
const NAME = /^Panduri-(\d+)\.(\d+)\.(\d+)(?:-(\d+))?-.+\.(dmg|exe|apk|aab|ipa)$/;

function kind(name) {
  if (!NAME.test(name)) return null;
  if (name.endsWith('.dmg')) return name.includes('arm64') ? 'mac-arm64' : name.includes('x64') ? 'mac-x64' : null;
  if (name.endsWith('.exe')) return 'win';
  if (name.endsWith('.apk')) return 'apk';
  if (name.endsWith('.aab')) return 'aab';
  if (name.endsWith('.ipa')) return /AppStore/.test(name) ? 'ipa-store' : /Development/.test(name) ? 'ipa-dev' : null;
  return null;
}
const version = name => NAME.exec(name).slice(1, 5).map(n => Number(n || 0));   // [major, minor, patch, build]
const cmp = (a, b) => { for (let i = 0; i < 4; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };
const key = v => v.join('.');

const files = (dir, deep) => {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? (deep ? files(p, deep) : []) : e.isFile() ? [p] : [];
  });
};

function worktrees(cwd) {
  try {
    const out = execFileSync('git', ['worktree', 'list', '--porcelain'], { cwd, encoding: 'utf8' });
    return out.split('\n').filter(l => l.startsWith('worktree ')).map(l => l.slice(9)).filter(p => fs.existsSync(p));
  } catch { return [path.join(__dirname, '..', '..', '..')]; }
}

/** the two newest versions of each kind, from the main checkout's platform folders */
function keepSets(installers) {
  const seen = {};
  for (const p of PLATFORMS.flatMap(d => files(path.join(installers, d), false))) {
    const k = kind(path.basename(p));
    if (k) (seen[k] = seen[k] || new Map()).set(key(version(path.basename(p))), version(path.basename(p)));
  }
  const keep = {};
  for (const [k, m] of Object.entries(seen)) keep[k] = [...m.values()].sort((a, b) => cmp(b, a)).slice(0, 2);
  return keep;
}

function xcodeArchives() {
  const root = path.join(os.homedir(), 'Library', 'Developer', 'Xcode', 'Archives');
  if (!fs.existsSync(root)) return [];
  const read = (plist, field) => { try { return execFileSync('plutil', ['-extract', field, 'raw', plist], { encoding: 'utf8' }).trim(); } catch { return ''; } };
  const found = [];
  for (const day of fs.readdirSync(root)) {
    const dir = path.join(root, day);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const a of fs.readdirSync(dir).filter(n => n.endsWith('.xcarchive'))) {
      const plist = path.join(dir, a, 'Info.plist');
      if (read(plist, 'ApplicationProperties.CFBundleIdentifier') !== 'com.yanx.panduri') continue;
      const v = (read(plist, 'ApplicationProperties.CFBundleShortVersionString') || '0.0.0').split('.').map(Number);
      const build = Number(read(plist, 'ApplicationProperties.CFBundleVersion')) || 0;
      found.push({ path: path.join(dir, a), v: [v[0] || 0, v[1] || 0, v[2] || 0, build] });
    }
  }
  return found.sort((a, b) => cmp(b.v, a.v)).slice(2).map(a => a.path);
}

const size = p => {
  try { return Number(execFileSync('du', ['-sk', p], { encoding: 'utf8' }).split('\t')[0]) * 1024; } catch { return 0; }
};

/** folders inside საინსტალაციო/ (other than the platform ones) that hold nothing but .DS_Store any more */
function emptied(installers, going) {
  const gone = new Set(going);
  return fs.readdirSync(installers, { withFileTypes: true })
    .filter(e => e.isDirectory() && !PLATFORMS.includes(e.name))
    .map(e => path.join(installers, e.name))
    .filter(d => files(d, true).every(f => gone.has(f) || path.basename(f) === '.DS_Store'));
}

function prune({ dryRun = false, log = console.log } = {}) {
  if (process.platform !== 'darwin' || process.env.CI) return { trashed: [], bytes: 0 };
  const trees = worktrees(path.join(__dirname, '..'));
  const installers = path.join(trees[0], 'საინსტალაციო');   // the main checkout comes first
  if (!fs.existsSync(installers)) return { trashed: [], bytes: 0 };
  const keep = keepSets(installers);

  const candidates = [
    ...files(installers, true),
    ...trees.slice(1).flatMap(t => files(path.join(t, 'საინსტალაციო'), true)),
    ...trees.flatMap(t => files(path.join(t, 'panduri', 'desktop', 'out'), false)),
    ...files(path.join(os.homedir(), 'Library', 'Caches', 'panduri-installers'), false),
  ];
  const old = [...new Set(candidates)].filter(p => {
    const k = kind(path.basename(p));
    if (!k || !keep[k]) return false;
    return cmp(version(path.basename(p)), keep[k][keep[k].length - 1]) < 0;
  });
  const dirs = emptied(installers, old);
  const going = [...old.filter(p => !dirs.some(d => p.startsWith(d + path.sep))), ...dirs, ...xcodeArchives()];

  for (const [k, vs] of Object.entries(keep)) log(`keep ${k.padEnd(9)} ${vs.map(key).map(s => s.replace(/\.0$/, '')).join(', ')}`);
  let bytes = 0;
  for (const p of going) { const b = size(p); bytes += b; log(`${dryRun ? 'would trash' : 'trash'}  ${(b / 1048576).toFixed(0).padStart(5)} MB  ${p}`); }
  log(`${dryRun ? 'would free' : 'moved to the Trash'}: ${(bytes / 1073741824).toFixed(2)} GB in ${going.length} items`);
  if (!dryRun && going.length) {
    for (let i = 0; i < going.length; i += 50) execFileSync('/usr/bin/trash', going.slice(i, i + 50));
    // a day folder of Xcode Archives left empty goes too
    const root = path.join(os.homedir(), 'Library', 'Developer', 'Xcode', 'Archives');
    if (fs.existsSync(root)) for (const d of fs.readdirSync(root)) {
      const p = path.join(root, d);
      try { if (fs.statSync(p).isDirectory() && fs.readdirSync(p).every(n => n === '.DS_Store')) fs.rmSync(p, { recursive: true }); } catch {}
    }
  }
  return { trashed: going, bytes };
}

module.exports = { prune };

if (require.main === module) prune({ dryRun: process.argv.includes('--dry-run') });
