#!/usr/bin/env node
/* Render the launch / social / web set from design/social.html + source/social.json.
 *
 *   node scripts/social.cjs [--lang en,ka] [--only launch-poster,instagram-story]
 *
 * social-media/pre-launch/<lang>/<layout>.png   "Coming soon to the App Store" (use before the app is live)
 * social-media/post-launch/<lang>/<layout>.png  "Now on the App Store" (use only after Apple releases the app)
 */
const fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process');
const ROOT = path.resolve(__dirname, '..');
const { chromium } = require(require.resolve('playwright', { paths: [ROOT, path.resolve(ROOT, '../../panduri/source')] }));
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'source/social.json'), 'utf8'));
const langs = arg('lang', 'en,ka').split(','), only = arg('only', '');
const ICON = 'file://' + path.join(ROOT, 'design/assets/icon.png');

(async () => {
  const browser = await chromium.launch(), written = [];
  for (const lang of langs) for (const [name, layout] of Object.entries(cfg.layouts)) for (const live of [false, true]) {
    if (only && !only.split(',').includes(name)) continue;
    const images = {};
    for (const d of layout.devices) {
      const f = path.join(ROOT, 'raw-screenshots', 'iphone-' + lang, d.raw + '.png');
      if (!fs.existsSync(f)) throw new Error('missing ' + f);
      images[d.raw] = 'file://' + f;
    }
    const C = { W: layout.W, H: layout.H, lang, layout: JSON.parse(JSON.stringify(layout)), text: cfg.text[lang], icon: ICON, images, live };
    const page = await browser.newPage({ viewport: { width: C.W, height: C.H }, deviceScaleFactor: 1 });
    await page.addInitScript(c => { window.__CFG = c; }, C);
    await page.goto('file://' + path.join(ROOT, 'design/social.html'));
    await page.waitForFunction(() => document.documentElement.dataset.ready, null, { timeout: 30000 });
    if (await page.evaluate(() => document.documentElement.dataset.ready) !== '1') throw new Error('render failed ' + name);
    const out = path.join(ROOT, 'social-media', live ? 'post-launch' : 'pre-launch', lang, name + '.png');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await page.screenshot({ path: out, clip: { x: 0, y: 0, width: C.W, height: C.H } });
    await page.close();
    written.push(out); console.log('rendered', path.relative(ROOT, out));
  }
  await browser.close();
  execFileSync('python3', [path.join(__dirname, 'finalize.py'), ...written], { stdio: 'inherit' });
})().catch(e => { console.error(e); process.exit(1); });
