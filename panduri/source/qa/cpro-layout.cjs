/* Creator Pro layout: every workspace, KA and EN, at 1024×700 · 1280×800 · 1440×900 · 1920×1080 · 2560×1440.
   The root's scrollWidth cannot see a control cut by a parent with overflow:hidden — so every visible control is measured
   against each clipping ancestor and the window. Reported: controls cut by more than 2 px, text cut without an ellipsis.
   node qa/cpro-layout.cjs [--sizes 1024x700,...] [--langs ka,en] [--shots DIR]      (build first: python3 build.py) */
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require(path.join(__dirname, '..', 'node_modules', 'playwright'));
const ROOT = path.join(__dirname, '..', '..', '..'), APPU = '/panduri/source/dist/app/';
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
const SIZES = (arg('sizes') || '1024x700,1280x800,1440x900,1920x1080,2560x1440').split(',').map(s => s.split('x').map(Number)), LANGS = (arg('langs') || 'ka,en').split(','), SHOTS = arg('shots');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u.endsWith('/') ? u + 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const WS = ['arrange', 'rhythm', 'piano', 'chords', 'beat', 'mixer', 'ai', 'sampler', 'lesson', 'settings', 'export'];
function measure() {
  const out = [], root = document.getElementById('cpro'); if (!root) return [{ w: 'no #cpro' }];
  const vis = el => { const s = getComputedStyle(el), d = el.closest('details:not([open])'); if (d && !el.closest('summary')) return false; return s.display !== 'none' && s.visibility !== 'hidden' && el.getClientRects().length; };   // the content of a closed <details> keeps boxes but is not shown
  const clipBoxes = el => { const L = []; for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (/(hidden|clip|auto|scroll)/.test(s.overflowX + s.overflowY)) L.push({ p, s, r: p.getBoundingClientRect() }); } return L; };
  const name = el => (el.getAttribute('aria-label') || el.textContent || el.getAttribute('data-tip') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40);
  root.querySelectorAll('button, input, select, [role=tab], [role=slider], label, .cpr-lcd, .cpe-t, .lbl, .mx-sl, .mx-in, h2, h3').forEach(el => {
    if (!vis(el)) return; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
    const CB = clipBoxes(el), canScroll = CB.some(c => /(auto|scroll)/.test(c.s.overflowX + c.s.overflowY) && (c.p.scrollHeight > c.p.clientHeight + 1 || c.p.scrollWidth > c.p.clientWidth + 1));
    if ((r.right > innerWidth + 2 || r.bottom > innerHeight + 2 || r.left < -2) && !canScroll) { out.push({ k: 'window', el: name(el), r: [r.left, r.top, r.right, r.bottom].map(Math.round) }); return; }   // outside the window and no scroll container to reach it
    for (const c of CB) {
      const scrollable = /(auto|scroll)/.test(c.s.overflowX + c.s.overflowY);
      const cutX = r.left < c.r.left - 2 || r.right > c.r.right + 2, cutY = r.top < c.r.top - 2 || r.bottom > c.r.bottom + 2;
      if ((cutX && !/(auto|scroll)/.test(c.s.overflowX)) || (cutY && !/(auto|scroll)/.test(c.s.overflowY))) { out.push({ k: 'clipped', el: name(el), by: (c.p.className || c.p.tagName).toString().slice(0, 40), r: [r.left, r.top, r.right, r.bottom].map(Math.round), c: [c.r.left, c.r.top, c.r.right, c.r.bottom].map(Math.round) }); return; }
      if (scrollable && (cutX || cutY)) return;   // it can be scrolled to: not a defect
    }
    const s = getComputedStyle(el); if ((s.overflow === 'hidden' || s.overflowX === 'hidden') && el.scrollWidth > el.clientWidth + 2 && s.textOverflow !== 'ellipsis' && el.children.length === 0) out.push({ k: 'text', el: name(el), sw: el.scrollWidth, cw: el.clientWidth });
  });
  return out;
}
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port + APPU;
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); let total = 0; const summary = [];
  for (const lang of LANGS) for (const [W, H] of SIZES) {
    const ctx = await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' }); await ctx.route(/supabase\.co|googleapis|gstatic/, r => r.abort());
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(l => { for (const [k, v] of [['lang', l], ['language.chosen', true], ['onboarded', true], ['intro.done', true], ['first.done', true]]) localStorage.setItem('pd2:' + k, JSON.stringify(v)); }, lang);
    await p.goto(base + 'index.html', { waitUntil: 'commit' }); await p.waitForFunction(() => window.PD && PD.cpro && PD.cpro.ui && PD.app, null, { timeout: 60000 }); await p.waitForTimeout(300);
    await p.evaluate(async () => {
      document.querySelectorAll('.ag, .ob, .ob-back').forEach(x => x.remove()); Object.defineProperty(PD.cloud, 'isOwner', { get: () => true, configurable: true }); Object.defineProperty(PD.cloud, 'user', { get: () => ({ id: 'owner' }), configurable: true }); Object.defineProperty(PD.cloud, 'configured', { get: () => false, configurable: true });
      const sr = 44100, N = sr * 30, L = new Float32Array(N); for (let i = 0; i < N; i++) { const x = i / sr; L[i] = .3 * Math.exp(-((x * 2) % 1) * 9) * Math.sin(2 * Math.PI * 220 * x); }
      await PD.cpro.ui.open(); document.querySelector('.cpr-scrim') && document.querySelector('.cpr-scrim').remove();
      const C = PD.cpro, S = C.store; await C.project.create({ title: { ka: 'ძალიან გრძელი სატესტო პროექტის სახელი — 300 არაგველი, მთიულური და ხორუმი ერთად', en: 'A very long test project title — 300 Aragveli, mtiuluri and khorumi together' }, bpm: 120, type: 'song', files: [new File([C.eng.wav({ ch: [L, L], sr }, { bits: 16 })], 'ძალიან-გრძელი-ფაილის-სახელი-ორიგინალი-ჩანაწერი-2026.wav', { type: 'audio/wav' })] });
      S.tx('fx', () => { const ct = S.P.tracks.find(t => t.kind === 'chords'); S.add({ type: 'chord', trackId: ct.id, tb: 'abs', s: 0, d: 2, name: 'Am' }); const a = S.P.tracks.find(t => t.kind === 'audio'); S.setTrack(a.id, { fx: [{ id: 'f1', type: 'eq', on: true, p: C.clone(C.eng.FX_DEF.eq) }] }); S.tempo(M => { for (let i = 0; i < 40; i++) M.addAnchor(i * 960, .5 + i * .5); }); });
    });
    await p.waitForTimeout(800);
    for (const ws of WS) {
      await p.evaluate(w => { PD.cpro.ui.closeFloats && PD.cpro.ui.closeFloats(); if (w === 'settings') PD.cpro.openSettings(); else if (w === 'export') PD.cpro.openExport(); else PD.cpro.ui.go(w); }, ws); await p.waitForTimeout(650);
      const m = await p.evaluate(measure); total += m.length; summary.push({ lang, size: W + 'x' + H, ws, n: m.length, ex: m.slice(0, 4) });
      if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await p.screenshot({ path: path.join(SHOTS, ws + '-' + W + 'x' + H + '-' + lang + '.png') }); }
    }
    if (errs.length) summary.push({ lang, size: W + 'x' + H, ws: 'page errors', n: errs.length, ex: errs.slice(0, 3) });
    await ctx.close();
  }
  await b.close(); srv.close();
  summary.filter(x => x.n).forEach(x => console.log('✗ ' + x.lang + ' ' + x.size + ' ' + x.ws + ': ' + x.n + '  ' + JSON.stringify(x.ex).slice(0, 700)));
  const checked = summary.filter(x => x.ws !== 'page errors').length; console.log('\n' + checked + ' workspace views measured · ' + summary.filter(x => !x.n).length + ' clean · ' + total + ' findings'); process.exit(total ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
