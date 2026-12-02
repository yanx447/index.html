/* Creator Pro — the same project, the same viewport, every workspace: screenshots for a before / after comparison.
   node qa/cpro-shots.cjs --out DIR [--lang ka|en] [--sizes 1440x900,1024x700]      (build first: python3 build.py)
   The project is synthetic: clicks at 90 → 130 → 100 BPM with an A-minor pad, a tempo map with an anchor on every beat,
   a 5/8 bar, chords, the kazbeguri strokes, a melody with one note whose tablature is not set yet. */
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require(path.join(__dirname, '..', 'node_modules', 'playwright'));
const ROOT = path.join(__dirname, '..', '..', '..'), APPU = '/panduri/source/dist/app/';
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
const OUT = arg('out') || path.join(__dirname, 'shots-cpro'), LANG = arg('lang') || 'ka', SIZES = (arg('sizes') || '1440x900').split(',').map(s => s.split('x').map(Number));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.wav': 'audio/wav', '.wasm': 'application/wasm', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u.endsWith('/') ? u + 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port + APPU;
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const [W, H] of SIZES) {
    const ctx = await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' }); await ctx.route(/supabase\.co|googleapis|gstatic/, r => r.abort());
    const p = await ctx.newPage(); const errors = []; p.on('pageerror', e => errors.push(e.message));
    await p.addInitScript(l => { for (const [k, v] of [['lang', l], ['language.chosen', true], ['onboarded', true], ['intro.done', true], ['first.done', true]]) localStorage.setItem('pd2:' + k, JSON.stringify(v)); }, LANG);
    await p.goto(base + 'index.html', { waitUntil: 'commit' }); await p.waitForFunction(() => window.PD && PD.cpro && PD.cpro.ui && PD.app, null, { timeout: 60000 }); await p.waitForTimeout(400);
    await p.evaluate(async () => {
      document.querySelectorAll('.ag, .ob, .ob-back').forEach(x => x.remove());
      Object.defineProperty(PD.cloud, 'isOwner', { get: () => true, configurable: true }); Object.defineProperty(PD.cloud, 'user', { get: () => ({ id: 'owner' }), configurable: true }); Object.defineProperty(PD.cloud, 'configured', { get: () => false, configurable: true });
      const sr = 44100, beats = []; let t = .5; [[90, 8], [130, 8], [100, 8]].forEach(([bp, n]) => { for (let i = 0; i < n; i++) { beats.push(t); t += 60 / bp; } });
      const N = Math.ceil((t + 2) * sr), L = new Float32Array(N), R = new Float32Array(N);
      for (let i = 0; i < N; i++) { const x = i / sr; const pad = .05 * (Math.sin(2 * Math.PI * 220 * x) + Math.sin(2 * Math.PI * 261.63 * x) + Math.sin(2 * Math.PI * 329.63 * x)); L[i] = pad; R[i] = pad * .9; }
      beats.forEach((s, k) => { const a = Math.round(s * sr); for (let i = 0; i < 2200 && a + i < N; i++) { const v = (k % 4 ? .45 : .8) * Math.exp(-i / 300) * Math.sin(2 * Math.PI * (k % 4 ? 1500 : 2500) * i / sr); L[a + i] += v; R[a + i] += v; } });
      await PD.cpro.ui.open(); document.querySelector('.cpr-scrim') && document.querySelector('.cpr-scrim').remove();
      const C = PD.cpro, S = C.store;
      await C.project.create({ title: { ka: 'სატესტო: 90 → 130 → 100 BPM', en: 'Test: 90 → 130 → 100 BPM' }, bpm: 90, type: 'song', sig: { bar: 0, num: 4, den: 4 }, files: [new File([C.eng.wav({ ch: [L, R], sr }, { bits: 16 })], 'click-90-130-100.wav', { type: 'audio/wav' })] });
      S.tx('fixture', () => {
        S.tempo(M => { beats.forEach((s, i) => M.addAnchor(i * C.PPQ, s, { ai: i % 3 === 0 })); });
        const ct = S.P.tracks.find(x => x.kind === 'chords') || S.addTrack({ kind: 'chords', tb: 'mus' }), rt = S.P.tracks.find(x => x.kind === 'rhythm') || S.addTrack({ kind: 'rhythm', tb: 'mus' }), mt = S.P.tracks.find(x => ['melody', 'midi'].includes(x.kind)) || S.addTrack({ kind: 'melody', tb: 'mus' });
        [['Am', 0, 4], ['Dm', 4, 4], ['E', 8, 4], ['Am', 12, 4], ['F', 16, 4], ['E', 20, 4]].forEach(([n, b0, nb]) => S.add({ type: 'chord', trackId: ct.id, tb: 'abs', s: beats[b0], d: beats[Math.min(beats.length - 1, b0 + nb)] - beats[b0], name: n }));
        [['d', 1], ['u', 0], ['d', 0]].forEach(([k, acc], i) => S.add({ type: 'rhythm', trackId: rt.id, tb: 'abs', s: beats[i], d: .12, k, acc: !!acc, vel: acc ? 110 : 85 }));
        [[69, 0], [72, 1], [76, 2], [74, 3], [72, 4], [71, 5]].forEach(([m, i]) => S.add(Object.assign({ type: 'note', trackId: mt.id, tb: 'abs', s: beats[i], d: .4, m, vel: 90 }, i === 5 ? {} : C.ed.tabFor(m))));
        S.add({ type: 'section', trackId: '_sections', tb: 'abs', s: beats[0], d: beats[8] - beats[0], name: 'Intro', kind: 'intro' });
      });
      await C.project.save({ quiet: true });
    });
    await p.waitForTimeout(1200);
    const shot = async (name, fn) => { if (fn) await fn(); await p.waitForTimeout(700); await p.screenshot({ path: path.join(OUT, name + '-' + W + 'x' + H + '-' + LANG + '.png') }); };
    const go = w => p.evaluate(w => PD.cpro.ui.go(w), w);
    await shot('arrange', () => go('arrange'));
    await shot('beat', () => go('beat'));
    await shot('rhythm', () => go('rhythm'));
    await shot('piano', () => go('piano'));
    await shot('chords', () => go('chords'));
    await shot('mixer', () => go('mixer'));
    await shot('lesson', () => go('lesson'));
    await shot('export', () => p.evaluate(() => PD.cpro.openExport ? PD.cpro.openExport() : PD.cpro.ui.go('export')));
    await p.evaluate(() => PD.cpro.ui.closeFloats && PD.cpro.ui.closeFloats());
    await shot('settings', () => p.evaluate(() => PD.cpro.openSettings ? PD.cpro.openSettings() : PD.cpro.ui.go('settings')));
    console.log(W + 'x' + H, LANG, 'errors:', errors.length ? errors : 'none');
    await ctx.close();
  }
  await b.close(); srv.close(); console.log('→ ' + OUT);
})().catch(e => { console.error(e); process.exit(1); });
