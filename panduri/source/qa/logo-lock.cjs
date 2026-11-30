// node --test qa/logo-lock.cjs — the official PANDURI logo has not been changed, and the retired one is nowhere.
// The logo is a protected design asset (CLAUDE.md): this test fails on any change to the master, a rendition or a
// copy a build reads, and on any file that matches the retired simplified-silhouette logo.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = path.join(__dirname, '..', '..');            // panduri/
const REPO = path.join(ROOT, '..');
const BRAND = path.join(ROOT, 'assets', 'brand');
const lock = JSON.parse(fs.readFileSync(path.join(BRAND, 'logo-lock.json'), 'utf8'));
const retired = JSON.parse(fs.readFileSync(path.join(BRAND, 'retired-logo-sha256.json'), 'utf8')).sha256;
const sha = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

test('the master logo is the owner\'s original of 2026-11-28', () => {
  assert.equal(sha(path.join(ROOT, lock.master.file)), lock.master.sha256);
  const png = fs.readFileSync(path.join(ROOT, lock.master.file));
  assert.equal(png.readUInt32BE(16), 1254); assert.equal(png.readUInt32BE(20), 1254);   // IHDR width × height
});

test('every rendition and every copy a build reads is the locked one', () => {
  for (const r of lock.renditions) {
    assert.equal(sha(path.join(ROOT, r.file)), r.sha256, r.file);
    for (const t of r.targets) {
      const file = path.join(ROOT, t);
      if (t.startsWith('app/') && !fs.existsSync(path.dirname(file))) continue;
      assert.ok(fs.existsSync(file), 'missing ' + t);
      assert.equal(sha(file), r.sha256, t + ' differs from the official logo');
    }
  }
});

test('the retired logo appears in no icon, splash or installer artwork', () => {
  const dirs = ['assets', 'source/pwa/icons', 'app/icons', 'source/dist/app/icons', 'desktop/build', 'desktop/build/appx', 'desktop/build/store',
    'ios/App/App/Assets.xcassets/AppIcon.appiconset', 'ios/App/App/Assets.xcassets/Splash.imageset'];
  const found = [];
  for (const d of dirs) {
    const dir = path.join(ROOT, d);
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir)) {
      const f = path.join(dir, name);
      if (fs.statSync(f).isFile() && /\.(png|ico|bmp|icns)$/i.test(name) && retired[sha(f)]) found.push(d + '/' + name);
    }
  }
  assert.deepEqual(found, [], 'retired logo found: ' + found.join(', '));
});

test('CLAUDE.md carries the logo rule', () => {
  const md = fs.readFileSync(path.join(REPO, 'CLAUDE.md'), 'utf8');
  assert.match(md, /PANDURI-ის ოფიციალური ლოგო დაცული დიზაინერული რესურსია/);
});
