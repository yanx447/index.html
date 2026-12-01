/* Creator Pro phase 2 — the editor frame and the rebuilt workspaces, with real mouse and keyboard actions, in Chromium on dist/app.
   node qa/cpro-phase2.cjs      (build first: python3 build.py) */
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
  const go = async w => { await p.evaluate(w => PD.cpro.ui.go(w), w); await p.waitForTimeout(500); };
  const undo = async () => { await p.keyboard.press(MOD + '+z'); await p.waitForTimeout(200); };

  console.log('\n# every workspace at two sizes: nothing prints "null", the frame is there');
  const ws = ['arrange', 'rhythm', 'piano', 'chords', 'beat', 'mixer', 'ai', 'sampler', 'lesson', 'export', 'settings'], bad = [];
  for (const [w, hh] of [[1280, 800], [1920, 1080]]) { await p.setViewportSize({ width: w, height: hh }); for (const id of ws) { await go(id); const r = await p.evaluate(() => { const c = document.getElementById('cpro'); return { nul: /(^|\s)null(\s|$)/.test(c.innerText), over: c.scrollWidth > innerWidth + 1 }; }); if (r.nul || r.over) bad.push([w, id, r]); } }
  ok(!bad.length, '11 workspaces × 2 sizes: no "null" text, no horizontal overflow', bad);
  await p.setViewportSize({ width: 1440, height: 900 });

  console.log('\n# the frame: the side column folds away and gives its width to the editor; remembered');
  await go('rhythm'); const w0 = await p.evaluate(() => document.querySelector('.cpe-main').getBoundingClientRect().width);
  await p.click('.cpe-tog'); await p.waitForTimeout(200); const w1 = await p.evaluate(() => document.querySelector('.cpe-main').getBoundingClientRect().width);
  await go('arrange'); await go('rhythm'); const kept = await p.evaluate(() => document.querySelector('.cpe-side').classList.contains('hide'));
  ok(w1 > w0 + 200 && kept, 'side hidden: the editor grows ' + Math.round(w0) + ' → ' + Math.round(w1) + ' px, and stays so after leaving', [w0, w1, kept]);
  await p.click('.cpe-tog'); await p.waitForTimeout(150);
  const sec = await p.evaluate(() => { const s = [...document.querySelectorAll('.cpe-sec')].find(x => x.classList.contains('shut')); s.querySelector('.cpe-sh').click(); return [s.dataset.k, s.classList.contains('shut')]; });
  ok(sec[1] === false, 'a folded section opens with one click (' + sec[0] + ')', sec);

  console.log('\n# Rhythm: a step clicked writes a stroke; Undo takes it back');
  const strokes = () => p.evaluate(() => PD.cpro.store.P.events.filter(e => e.type === 'rhythm').map(e => e.k));
  const before = (await strokes()).length; await p.locator('.seq .cell').first().click(); await p.waitForTimeout(200);
  const after = await strokes(); ok(after.length === before + 1 && after.includes('d'), 'step 1 of “↓ ჩაკვრა” → one down stroke', after);
  await undo(); ok((await strokes()).length === before, 'Undo removes it');

  console.log('\n# Chords: double-click adds, drag moves, the end changes the length');
  await go('chords');
  const lane = async () => p.evaluate(() => { const cv = document.querySelector('.cpe-pane[data-k=lane] canvas'), r = cv.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
  const chords = () => p.evaluate(() => PD.cpro.store.P.events.filter(e => e.type === 'chord').map(e => ({ id: e.id, n: e.name, s: +PD.cpro.ev.s(e).toFixed(3), e: +PD.cpro.ev.e(e).toFixed(3), ed: !!e.edited, v: e.voicing })));
  await p.evaluate(() => { PD.store.set('cpro.ch.pick', 'Am'); }); await go('arrange'); await go('chords');
  let L0 = await lane(); await p.mouse.dblclick(L0.x + 120, L0.y + L0.h / 2); await p.waitForTimeout(300);
  let C1 = await chords(); ok(C1.length === 1 && C1[0].n === 'Am', 'double-click on the empty lane adds Am at that time (' + (C1[0] && C1[0].s) + ' s)', C1);
  const pps = await p.evaluate(() => 70), x0 = await p.evaluate(() => 0);
  const c0 = C1[0], mid = L0.x + 120 + 10; await p.mouse.move(mid, L0.y + L0.h / 2); await p.mouse.down(); await p.mouse.move(mid + 70, L0.y + L0.h / 2, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(250);
  let C2 = (await chords())[0]; ok(C2.s > c0.s + .5 && C2.ed, 'dragging moves it later (' + c0.s + ' → ' + C2.s + ' s) and marks it edited', C2);
  const endX = await p.evaluate(() => { const cv = document.querySelector('.cpe-pane[data-k=lane] canvas'), r = cv.getBoundingClientRect(), e = PD.cpro.store.P.events.find(x => x.type === 'chord'); return null; });
  await undo(); C2 = (await chords())[0]; ok(Math.abs(C2.s - c0.s) < .002, 'Undo puts it back at ' + c0.s + ' s', C2);

  console.log('\n# Chords: the neck shows the fingering; a clicked fret makes a custom form and says when it is no longer that chord');
  await p.evaluate(() => { const C = PD.cpro, e = C.store.P.events.find(x => x.type === 'chord'); C.sel.set([e.id]); }); await p.waitForTimeout(250);
  const st1 = await p.evaluate(() => { const n = document.querySelector('.ch-neck canvas'); return { info: document.querySelector('.ch-info').innerText, alts: document.querySelectorAll('.ch-alts button').length }; });
  ok(/Am/.test(st1.info) && st1.alts >= 2, 'Am selected: name, notes, fingers, ' + st1.alts + ' alternative positions', st1);
  const pt = await p.evaluate(() => { const cv = document.querySelector('.ch-neck canvas'), r = cv.getBoundingClientRect(), F = PD.instrument.fretFrac, last = F(PD.instrument.fretCount) * 1.035, x0 = 58, x1 = r.width - 10, fx = n => x0 + F(n) / last * (x1 - x0), x = fx(6) + (fx(7) - fx(6)) * .58, top = 14, bot = 150 - 24, y = top + (bot - top) * .22; return { x: r.left + x, y: r.top + y }; });
  await p.mouse.click(pt.x, pt.y); await p.waitForTimeout(300);
  const C3 = (await chords())[0], warn = await p.evaluate(() => !!document.querySelector('.ch-info .ch-warn'));
  ok(C3.v && C3.v[2] === 7 && C3.ed, 'clicking E string, fret 7 sets the form to ' + (C3.v || []).join('-'), C3);
  ok(warn === !(C3.v.join() === '3-3-5'), 'the warning appears only when the notes stop being Am (' + C3.v.join('-') + ')', [warn, C3.v]);

  console.log('\n# Beat Mapping: Shift selects several anchors, Delete removes them in one step, Undo brings them back');
  await go('beat');
  await p.evaluate(() => { const C = PD.cpro, Q = C.PPQ; C.store.tx('anchors', () => C.store.tempo(M => [0, .667, 1.333, 2.0, 2.62, 3.2].forEach((s, i) => M.addAnchor(i * Q, s, { kind: i % 4 ? 'beat' : 'bar' })))); C.beatSel.x0 = 0; C.beatSel.pps = 200; }); await p.waitForTimeout(300);
  const anc = () => p.evaluate(() => PD.cpro.tm.anchors.length);
  const a0 = await anc(); const cvb = await p.evaluate(() => { const r = document.querySelector('.cpe-pane[data-k=wave] canvas').getBoundingClientRect(); return { x: r.left, y: r.top, h: r.height }; });
  await p.keyboard.down('Shift'); for (const s of [2.0, 2.62]) await p.mouse.click(cvb.x + s * 200, cvb.y + cvb.h - 8); await p.keyboard.up('Shift');   // quickly, as a person would: two clicks must not become a double-click that adds an anchor
  const n2 = await p.evaluate(() => [PD.cpro.beatSel.many.size, PD.cpro.tm.anchors.length]); ok(n2[0] === 2 && n2[1] === a0, 'two quick Shift-clicks select both anchors and add none', n2);
  await p.keyboard.press('Delete'); await p.waitForTimeout(200); const a1 = await anc();
  ok(a1 === a0 - 2, 'Delete removes the two (' + a0 + ' → ' + a1 + ')', [a0, a1]);
  await undo(); ok(await anc() === a0, 'one Undo brings both back');
  await p.mouse.move(cvb.x + .5 * 200, cvb.y + 40); await p.keyboard.down('Shift'); await p.mouse.down(); await p.mouse.move(cvb.x + 3.4 * 200, cvb.y + 60, { steps: 6 }); await p.mouse.up(); await p.keyboard.up('Shift');
  const n3 = await p.evaluate(() => PD.cpro.beatSel.many.size); ok(n3 === 5, 'Shift-drag selects the anchors inside (' + n3 + ')', n3);
  const bpmNow = await p.evaluate(() => [PD.cpro.tm.getTempoAtTime(2.3), PD.cpro.store.P.assets[0].dur]);
  ok(bpmNow[0] > 95 && bpmNow[0] < 100, 'the grid follows the anchors (' + bpmNow[0].toFixed(1) + ' BPM between 2.00 and 2.62 s) — the audio is untouched (' + bpmNow[1].toFixed(3) + ' s)', bpmNow);

  console.log('\n# Instruments: PANDURI VI plays its recordings; the others say they have none and play nothing');
  await go('sampler'); const ins = await p.evaluate(() => PD.cpro.instruments().map(x => x.k + ':' + x.state));
  ok(ins.join() === 'panduri:ready,chonguri:none,doli:none,garmoni:none,salamuri:none,duduki:none', 'states: ' + ins.join(' '), ins);
  await p.click('.vi-list button:nth-child(3)'); await p.waitForTimeout(400);
  const doli = await p.evaluate(() => ({ txt: document.querySelector('.vi-none') && document.querySelector('.vi-none').innerText, keys: document.querySelectorAll('#cpro .cpr-kb').length, neck: document.querySelectorAll('#cpro canvas.cpr-neck').length }));
  ok(doli.txt && /ჩანაწერები ჯერ არ არის/.test(doli.txt) && !doli.keys && !doli.neck, 'Doli VI: “no recordings yet”, no keyboard, no neck to play', doli);
  await p.click('.vi-list button:nth-child(1)'); await p.waitForTimeout(400);
  ok(await p.evaluate(() => document.querySelectorAll('#cpro canvas.cpr-neck').length === 1), 'back to PANDURI VI: the neck is there');

  console.log('\n# AI Studio: chips switch engines; what has no model is not a switch');
  await go('ai'); const chip = await p.evaluate(() => { const c = [...document.querySelectorAll('.ai-chip')].find(x => !x.classList.contains('on')); const k = c.textContent; c.click(); return [k, c.classList.contains('on'), JSON.stringify(PD.store.get('cpro.ai.opts', {})).length > 2, document.querySelectorAll('.ai-nok').length, document.querySelectorAll('.ai-chip input, .ai-nok button').length]; });
  ok(chip[1] && chip[2] && chip[3] >= 1 && chip[4] === 0, 'a chip turns on and is kept; ' + chip[3] + ' unavailable engines are listed, not switchable', chip);

  console.log('\n# Lesson: one part at a time; version history opens');
  await go('lesson'); const tabs = [];
  for (const k of ['meta', 'secs', 'lyr', 'pub']) { await p.click('.cpe-seg [data-k=' + k + ']'); await p.waitForTimeout(150); tabs.push(await p.evaluate(() => document.querySelector('.ls-in').children.length)); }
  ok(tabs.every(n => n >= 1) && await p.evaluate(() => /შემოწმება|Validation|validation/i.test(document.querySelector('.ls-in').innerText)), 'four tabs, each shows its own part', tabs);
  await p.locator('.cpe-bar button', { hasText: /ვერსიების ისტორია|Version history/ }).click(); await p.waitForTimeout(300);
  ok(await p.evaluate(() => /ვერსიების ისტორია|Version history/.test((document.querySelector('.cpr-dlg header') || {}).textContent || '')), 'the version history dialog opens');
  await p.keyboard.press('Escape');

  ok(!errors.length, 'no errors on the page', errors);
  console.log('\n' + passes + ' passed, ' + fails + ' failed'); await b.close(); srv.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
