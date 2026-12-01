/* Creator Pro phase 3 — plugin windows, Settings and the Export Center, with real actions, in Chromium on dist/app.
   node qa/cpro-phase3.cjs      (build first: python3 build.py) */
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require(path.join(__dirname, '..', 'node_modules', 'playwright'));
const ROOT = path.join(__dirname, '..', '..', '..'), APPU = '/panduri/source/dist/app/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.wav': 'audio/wav', '.wasm': 'application/wasm', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u.endsWith('/') ? u + 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let fails = 0, passes = 0;
const ok = (c, m, x) => { if (c) { passes++; console.log('  ✓ ' + m); } else { fails++; console.log('  ✗ ' + m + (x !== undefined ? ' — ' + JSON.stringify(x).slice(0, 500) : '')); } };
const MOD = process.platform === 'darwin' ? 'Meta' : 'Control';
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port + APPU;
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block' }); await ctx.route(/supabase\.co|googleapis|gstatic/, r => r.abort());
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(() => { for (const [k, v] of [['lang', 'ka'], ['language.chosen', true], ['onboarded', true], ['intro.done', true], ['first.done', true]]) localStorage.setItem('pd2:' + k, JSON.stringify(v)); });
  await p.goto(base + 'index.html', { waitUntil: 'commit' }); await p.waitForFunction(() => window.PD && PD.cpro && PD.cpro.ui && PD.app, null, { timeout: 60000 }); await p.waitForTimeout(400);
  await p.evaluate(async () => {
    document.querySelectorAll('.ag, .ob, .ob-back').forEach(x => x.remove());
    Object.defineProperty(PD.cloud, 'isOwner', { get: () => true, configurable: true }); Object.defineProperty(PD.cloud, 'user', { get: () => ({ id: 'owner' }), configurable: true }); Object.defineProperty(PD.cloud, 'configured', { get: () => false, configurable: true });
    const sr = 44100, N = sr * 20, L = new Float32Array(N); for (let i = 0; i < N; i++) { const x = i / sr, ph = (x * 1.5) % 1; L[i] = .3 * Math.exp(-ph * 12) * Math.sin(2 * Math.PI * 220 * x); }
    await PD.cpro.ui.open(); document.querySelector('.cpr-scrim') && document.querySelector('.cpr-scrim').remove();
    await PD.cpro.project.create({ title: { ka: 'ფაზა 2', en: 'Phase 2' }, bpm: 90, type: 'song', sig: { bar: 0, num: 4, den: 4 }, files: [new File([PD.cpro.eng.wav({ ch: [L, L], sr }, { bits: 16 })], 'p2.wav', { type: 'audio/wav' })] });
  });
  await p.waitForTimeout(1000);
  const go = async w => { await p.evaluate(w => PD.cpro.ui.go(w), w); await p.waitForTimeout(450); };
  await p.evaluate(() => { const C = PD.cpro, S = C.store, a = S.P.tracks.find(t => t.kind === 'audio'); S.tx('fx', () => S.setTrack(a.id, { fx: [{ id: 'f1', type: 'eq', on: true, p: C.clone(C.eng.FX_DEF.eq) }, { id: 'f2', type: 'comp', on: true, p: Object.assign(C.clone(C.eng.FX_DEF.comp), { threshold: -30, ratio: 6 }) }] })); window.__a = a.id; window.__dl = []; C.ui.download = (data, name) => window.__dl.push({ name, blob: data instanceof Blob ? data : new Blob([data]) }); });

  console.log('\n# plugin windows: open from the insert, move, change the sound live, close');
  await go('mixer'); await p.locator('.mx-slot .nm').first().click(); await p.waitForTimeout(400);
  const w0 = await p.evaluate(() => { const w = document.querySelector('.cpw'); const r = w.getBoundingClientRect(), m = document.querySelector('.mx-row').getBoundingClientRect(); return { n: document.querySelectorAll('.cpw').length, title: w.querySelector('.cpw-t').textContent, area: r.width * r.height / (innerWidth * innerHeight), x: r.left, y: r.top }; });
  ok(w0.n === 1 && /Parametric EQ/.test(w0.title) && w0.area < .5, 'the EQ opens in its own window (' + Math.round(w0.area * 100) + '% of the screen), the mixer stays visible', w0);
  const hd = await p.locator('.cpw-h').first().boundingBox(); await p.mouse.move(hd.x + 60, hd.y + 10); await p.mouse.down(); await p.mouse.move(hd.x - 240, hd.y + 130, { steps: 6 }); await p.mouse.up();
  const w1 = await p.evaluate(() => { const r = document.querySelector('.cpw').getBoundingClientRect(); return { x: r.left, y: r.top }; });
  ok(Math.abs(w1.x - (w0.x - 300)) < 3 && Math.abs(w1.y - (w0.y + 120)) < 3, 'dragged by its title to (' + Math.round(w1.x) + ', ' + Math.round(w1.y) + ')', [w0, w1]);
  const kb = await p.locator('.cpw .pl-knobs .mx-knob').first().boundingBox(); const g0 = await p.evaluate(() => PD.cpro.store.track(window.__a).fx[0].p.b1 ? PD.cpro.store.track(window.__a).fx[0].p.b1.f : null);
  await p.mouse.move(kb.x + kb.width / 2, kb.y + kb.height / 2); await p.mouse.down(); await p.mouse.move(kb.x + kb.width / 2, kb.y - 60, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(200);
  const g1 = await p.evaluate(() => PD.cpro.store.track(window.__a).fx[0].p.b1.f);
  ok(g1 > g0 * 1.5, 'turning the Freq knob moves band 1 from ' + g0 + ' Hz to ' + g1 + ' Hz (log scale)', [g0, g1]);
  const live = await p.evaluate(() => { const st = PD.cpro.eng.graph && PD.cpro.eng.graph.strips.get(window.__a), L = st && st.fx[0]; if (!L) return null; const r = L.info().response(new Float32Array([PD.cpro.store.track(window.__a).fx[0].p.b1.f])); return r[0]; });
  ok(live === null || isFinite(live), 'the audio graph\'s filter answers for the new frequency (' + (live == null ? 'graph not built yet' : live.toFixed(2) + ' dB') + ')');
  await p.locator('.mx-slot .nm').nth(1).click(); await p.waitForTimeout(300);
  await p.evaluate(() => { PD.cpro.eng.seek(1); PD.cpro.eng.play(); }); await p.waitForTimeout(1500);
  const gr = await p.evaluate(() => { const w = [...document.querySelectorAll('.cpw')].find(x => /Compressor/.test(x.textContent)); return { txt: w.querySelector('.pl-gr b').textContent, width: parseFloat(w.querySelector('.pl-grm i').style.width) }; });
  await p.evaluate(() => PD.cpro.eng.pause());
  ok(parseFloat(gr.txt) < -.5 && gr.width > 1, 'the compressor\'s gain reduction meter reads the real signal: ' + gr.txt, gr);
  await go('arrange'); ok(await p.evaluate(() => document.querySelectorAll('.cpw').length === 2), 'the windows stay open while another workspace is in front');
  await p.locator('.cpw .cpw-x').last().click(); await p.waitForTimeout(150); await p.locator('.cpw .cpw-x').last().click();   // the front one first, as a person would
  ok(await p.evaluate(() => document.querySelectorAll('.cpw').length === 0 && PD.cpro.ui.frames.size === 0), 'closing them removes their frame work too');

  console.log('\n# Settings: a window with ten categories; its switches change the real state');
  await p.evaluate(() => PD.cpro.openSettings('general')); await p.waitForTimeout(400);
  const cats = await p.evaluate(() => [...document.querySelectorAll('.cpw .cpc-nav button')].map(b => b.dataset.k));
  ok(cats.join() === 'general,audio,midi,rec,edit,look,keys,samples,perf,store', 'categories: ' + cats.join(' · '), cats);
  await p.click('.cpw .cpc-nav [data-k=edit]'); await p.waitForTimeout(200);
  const f0 = await p.evaluate(() => PD.cpro.ui.layout.follow); await p.locator('.cpw .cpc-row', { hasText: /Playhead/ }).locator('.cpc-sw').click();
  const pr0 = await p.evaluate(() => PD.cpro.store.P.prefs.protect !== false); await p.locator('.cpw .cpc-row', { hasText: /დაცვა|Protect/ }).locator('.cpc-sw').click();
  ok(await p.evaluate(() => PD.cpro.ui.layout.follow) === !f0 && await p.evaluate(() => PD.cpro.store.P.prefs.protect !== false) === !pr0, 'Follow playhead and AI protection really switch (' + !f0 + ', ' + !pr0 + ')');
  await p.locator('.cpw .cpc-row', { hasText: /დაცვა|Protect/ }).locator('.cpc-sw').click();
  await p.click('.cpw .cpc-nav [data-k=rec]'); await p.waitForTimeout(150); await p.locator('.cpw .cpc-row', { hasText: 'Count-in' }).locator('select').selectOption('2');
  ok(await p.evaluate(() => PD.cpro.midi.cfg.countIn) === 2, 'Count-in 2 bars is what the recorder now uses');
  for (const k of ['audio', 'midi', 'keys', 'samples', 'perf', 'store']) { await p.click('.cpw .cpc-nav [data-k=' + k + ']'); await p.waitForTimeout(150); }
  const perf = await p.evaluate(() => document.querySelector('.cpw .cpc-info') && document.querySelector('.cpw .cpc-info').innerText);
  await p.click('.cpw .cpc-nav [data-k=perf]'); await p.waitForTimeout(1200); const perf2 = await p.evaluate(() => document.querySelector('.cpw .cpc-info').innerText);
  ok(/Hz/.test(perf2) && /MB/.test(perf2), 'Performance shows measurements of this computer', perf2.replace(/\n/g, ' · '));
  await p.locator('.cpw .cpw-x').click();

  console.log('\n# Export Center: WAV and FLAC files, effects in or out, stems with progress and cancel');
  await p.evaluate(() => PD.cpro.openExport('audio')); await p.waitForTimeout(400);
  await p.evaluate(() => { PD.cpro.eng.setLoop(1, 3, false); }); await p.locator('.cpw .cpc-row', { hasText: /მონაკვეთი|Range/ }).locator('select').selectOption('loop');
  await p.locator('.cpw .cpc-row', { hasText: /ფორმატი|Format/ }).locator('select').selectOption('wav16'); await p.locator('.cpw .cpc-body button.pri').click(); await p.waitForFunction(() => window.__dl.length >= 1, null, { timeout: 30000 });
  await p.locator('.cpw .cpc-row', { hasText: /ფორმატი|Format/ }).locator('select').selectOption('flac16'); await p.locator('.cpw .cpc-body button.pri').click(); await p.waitForFunction(() => window.__dl.length >= 2, null, { timeout: 30000 });
  const files = await p.evaluate(async () => { const out = []; for (const f of window.__dl) { const ab = await f.blob.arrayBuffer(); out.push({ name: f.name, bytes: ab.byteLength, head: String.fromCharCode(...new Uint8Array(ab.slice(0, 4))) }); }
    const [w, f] = await Promise.all(window.__dl.slice(0, 2).map(x => x.blob.arrayBuffer())), oc = new OfflineAudioContext(2, 10, 48000), dw = await oc.decodeAudioData(w), df = await oc.decodeAudioData(f); let diff = 0; for (let c = 0; c < 2; c++) { const a = dw.getChannelData(c), b = df.getChannelData(c); for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 1e-4) diff++; } return { out, len: [dw.length, df.length], diff }; });
  ok(files.out[0].head === 'RIFF' && files.out[1].head === 'fLaC' && /\.wav$/.test(files.out[0].name) && /\.flac$/.test(files.out[1].name), 'a .wav (RIFF) and a .flac (fLaC) were made', files.out);
  ok(files.len[0] === files.len[1] && files.diff === 0 && files.out[1].bytes < files.out[0].bytes, 'the FLAC decodes to the same ' + files.len[1] + ' samples as the WAV (0 differ) and is smaller (' + files.out[1].bytes + ' < ' + files.out[0].bytes + ' B)', files);
  const fx = await p.evaluate(async () => { const C = PD.cpro, E = C.eng, rms = b => { const d = b.getChannelData(0); let q = 0; for (let i = 0; i < d.length; i++) q += d[i] * d[i]; return 10 * Math.log10(q / d.length); }; const only = new Set([window.__a]); const a = await E.render({ from: 1, to: 3, sr: 44100, tail: 0, only }), b = await E.render({ from: 1, to: 3, sr: 44100, tail: 0, only, noFx: true }); return [rms(a), rms(b)]; });
  ok(Math.abs(fx[0] - fx[1]) > .5, '“Include effects” off renders without the compressor (' + fx[0].toFixed(1) + ' dB with, ' + fx[1].toFixed(1) + ' dB without)', fx);
  await p.click('.cpw .cpc-nav [data-k=stems]'); await p.waitForTimeout(200); const n0 = await p.evaluate(() => window.__dl.length);
  await p.locator('.cpw .cpc-row', { hasText: /მონაკვეთი|Range/ }).locator('select').selectOption('all');
  await p.locator('.cpw .cpc-body button.pri').click(); await p.waitForFunction(() => /\d \/ \d/.test(document.querySelector('.cpw .xp .mut').textContent), null, { timeout: 20000 });
  const prog = await p.evaluate(() => document.querySelector('.cpw .xp .mut').textContent); await p.locator('.cpw .xp button.danger').click();
  await p.waitForFunction(() => /გაუქმდა|Cancelled/.test(document.querySelector('.cpw .xp .mut').textContent), null, { timeout: 60000 });
  ok(/\d \/ \d/.test(prog) && await p.evaluate(n => window.__dl.length === n, n0), 'stems show “' + prog.trim() + '”; Cancel stops and no ZIP is made');
  await p.locator('.cpw .cpw-x').click();

  console.log('\n# five screen sizes with windows open: nothing hangs out, nothing prints "null"');
  const bad = [];
  for (const [w, hh] of [[1024, 700], [1280, 800], [1440, 900], [1920, 1080], [2560, 1440]]) { await p.setViewportSize({ width: w, height: hh }); for (const id of ['arrange', 'piano', 'mixer', 'beat']) { await go(id); const r = await p.evaluate(() => { const c = document.getElementById('cpro'); return { nul: /(^|\s)null(\s|$)/.test(c.innerText), over: c.scrollWidth > innerWidth + 1 }; }); if (r.nul || r.over) bad.push([w, id, r]); }
    await p.evaluate(() => { PD.cpro.openSettings('audio'); PD.cpro.openExport('audio'); }); await p.waitForTimeout(250); const r2 = await p.evaluate(() => [...document.querySelectorAll('.cpw')].map(x => { const r = x.getBoundingClientRect(); return r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 && !/(^|\s)null(\s|$)/.test(x.innerText); })); if (r2.some(x => !x)) bad.push([w, 'windows', r2, await p.evaluate(() => [...document.querySelectorAll('.cpw')].map(x => { const r = x.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom), innerWidth, innerHeight]; }))]); await p.evaluate(() => PD.cpro.ui.closeFloats()); }
  ok(!bad.length, '1024 · 1280 · 1440 · 1920 · 2560: four workspaces and the two windows fit, no "null"', bad);

  ok(!errors.length, 'no errors on the page', errors);
  console.log('\n' + passes + ' passed, ' + fails + ' failed'); await b.close(); srv.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
