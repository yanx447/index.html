/* Creator Pro — the AI never overwrites what the owner set by hand or locked: chords, strokes, notes, the tempo map, beat
   markers, the time signature, the key, the tablature. Suggestions stay suggestions until accepted.
   node qa/cpro-ai-protect.cjs      (build first: python3 build.py) */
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
  const snap = () => p.evaluate(() => { const C = PD.cpro, P = C.store.P; return { ev: P.events.filter(e => e.type !== 'audio').map(e => ({ id: e.id, type: e.type, s: +C.ev.s(e).toFixed(3), name: e.name, k: e.k, m: e.m, str: e.str, fret: e.fret, lock: !!e.lock, src: e.src })), anchors: C.tm.anchors.map(a => [a.tk, +a.s.toFixed(3), !!a.ai, !!a.lock]), sigs: C.tm.sigs.map(s => [s.num, s.den, !!s.manual]), key: P.meta.key }; });
  console.log('\n# the owner\'s own work: chords, strokes, notes, a 7/8 signature, beat markers, the key');
  const ids = await p.evaluate(() => { const C = PD.cpro, S = C.store, P = S.P, tr = k => P.tracks.find(t => t.kind === k).id, o = {};
    S.tx('mine', () => {
      o.chMine = S.add({ type: 'chord', trackId: tr('chords'), tb: 'abs', s: 0, d: 2, name: 'Am', src: 'manual' }).id;
      o.chAi = S.add({ type: 'chord', trackId: tr('chords'), tb: 'abs', s: 2, d: 2, name: 'E', src: 'ai' }).id;
      o.chLock = S.add({ type: 'chord', trackId: tr('chords'), tb: 'abs', s: 4, d: 2, name: 'Dm', src: 'ai', lock: true }).id;
      o.stMine = S.add({ type: 'rhythm', trackId: tr('rhythm'), tb: 'abs', s: 1, d: .2, k: 'D', vel: 110, src: 'ai', edited: true }).id;
      o.stLock = S.add({ type: 'rhythm', trackId: tr('rhythm'), tb: 'abs', s: 3, d: .2, k: 'U', vel: 110, src: 'ai', lock: true }).id;
      o.ntMine = S.add({ type: 'note', trackId: tr('melody'), tb: 'abs', s: 1.5, d: .4, m: 64, str: 2, fret: 3, vel: 90, src: 'ai', edited: true }).id;
      o.ntLock = S.add({ type: 'note', trackId: tr('melody'), tb: 'abs', s: 5, d: .4, m: 60, str: 1, fret: 3, vel: 90, src: 'ai', lock: true }).id;
      S.tempo(M => { M.sigs = [{ bar: 0, num: 7, den: 8, groups: [2, 2, 3], manual: true }]; M.addAnchor(0, 0); M.addAnchor(960, .7); M.addAnchor(1920, 1.4); });
    });
    S.setPath('meta.key', 'Am'); S.setPath('meta.keyManual', true); return o; });
  const before = await snap();
  const pending = kind => p.evaluate(k => PD.cpro.store.P.ai.suggestions.filter(s => s.kind === k && s.status === 'pending').length, kind);
  const sug = (kind, data) => p.evaluate(([kind, data]) => { const s = { id: 'sg' + Math.random().toString(36).slice(2), run: 'qa', kind, data, summary: {}, status: 'pending', at: Date.now() }; PD.cpro.store.P.ai.suggestions.push(s); return s.id; }, [kind, data]);
  const accept = id => p.evaluate(async id => { const s = PD.cpro.store.P.ai.suggestions.find(x => x.id === id); await PD.cpro.ai.accept(s); return s.result || null; }, id);

  console.log('\n# a suggestion changes nothing until it is accepted');
  const sgC = await sug('chords', [{ s: 0, e: 8, name: 'C', conf: .4 }]);
  ok(JSON.stringify(await snap()) === JSON.stringify(before), 'a pending chord suggestion leaves the project as it was');

  console.log('\n# chords, strokes, notes: what is mine or locked stays; the AI fills only what is free');
  const rC = await accept(sgC); let now = await snap(); const ch = id => now.ev.find(e => e.id === id);
  ok(ch(ids.chMine) && ch(ids.chMine).name === 'Am' && ch(ids.chLock) && ch(ids.chLock).name === 'Dm', 'Am (mine) and Dm (locked) are untouched', [ch(ids.chMine), ch(ids.chLock)]);
  ok(!ch(ids.chAi) && now.ev.filter(e => e.type === 'chord' && e.name === 'C').every(e => e.s >= 2 - .001 && (e.s < 4 || e.s >= 6 - .001)), 'the earlier AI chord E was replaced; the new C only fills 2–4 s and 6–8 s', now.ev.filter(e => e.type === 'chord'));
  ok(rC && rC.kept === 2, 'it says it kept 2', rC);
  const rS = await accept(await sug('strokes', [{ s: 1, k: 'u' }, { s: 3, k: 'd' }, { s: 7, k: 'd' }])); now = await snap();
  ok(ch(ids.stMine).k === 'D' && ch(ids.stLock).k === 'U' && now.ev.some(e => e.type === 'rhythm' && Math.abs(e.s - 7) < .01), 'strokes: ↓! (edited) and ↑! (locked) stay; the free one at 7 s is added', rS);
  const rN = await accept(await sug('notes', [{ s: 1.5, d: .4, m: 66 }, { s: 5, d: .4, m: 62 }, { s: 8, d: .3, m: 62 }])); now = await snap();
  ok(ch(ids.ntMine).m === 64 && ch(ids.ntMine).str === 2 && ch(ids.ntMine).fret === 3 && ch(ids.ntLock).m === 60 && now.ev.some(e => e.type === 'note' && Math.abs(e.s - 8) < .01), 'notes: E4 on C♯ fret 3 (edited) and the locked C4 stay; the free one is added', rN);

  console.log('\n# time signature and key set by hand stay');
  await accept(await sug('meter', { beatsPerBar: 4, compound: false, conf: .9 })); await accept(await sug('key', 'C')); now = await snap();
  ok(JSON.stringify(now.sigs) === JSON.stringify([[7, 8, true]]) && now.key === 'Am', 'still 7/8 (2+2+3) and A minor', [now.sigs, now.key]);

  console.log('\n# the tempo map: the owner decides, locked markers are never replaced');
  const sgT = await sug('tempo', Array.from({ length: 20 }, (_, i) => +(i * .5).toFixed(3)));
  const pT = p.evaluate(async id => { const s = PD.cpro.store.P.ai.suggestions.find(x => x.id === id); await PD.cpro.ai.accept(s); return s.result || null; }, sgT);
  await p.waitForSelector('.cpr-dlg'); const dlg = await p.evaluate(() => ({ text: document.querySelector('.cpr-dlg').innerText, pri: (document.querySelector('.cpr-dlg footer button.pri') || {}).textContent }));
  ok(/3/.test(dlg.text) && /ჩემი დარჩეს|Keep mine/.test(dlg.pri), 'accepting asks first; “Keep mine” is the default (' + dlg.pri + ')', dlg);
  await p.click('.cpr-dlg footer button.pri'); await pT; now = await snap();
  ok(JSON.stringify(now.anchors) === JSON.stringify(before.anchors), 'keeping: my 3 markers are exactly as they were', now.anchors);
  await p.evaluate(() => { const C = PD.cpro; C.store.tx('lock', () => C.store.tempo(M => { M.anchors[1].lock = true; M.rebuild(); })); });
  const rL = await accept(await sug('tempo', Array.from({ length: 20 }, (_, i) => +(i * .5).toFixed(3)))); now = await snap();
  ok(!(await p.$('.cpr-dlg')) && now.anchors.length === 3 && now.anchors[1][3] === true && rL && rL.applied === 0, 'with a locked marker the analysis is not applied and no replace is offered', [rL, now.anchors]);

  console.log('\n# the AI marks survive saving; automatic tablature keeps positions set by hand');
  const rt = await p.evaluate(() => { const C = PD.cpro, j = JSON.parse(JSON.stringify(C.tm.toJSON())); j.anchors[0].ai = true; j.sigs[0].manual = true; const M2 = new C.tm.constructor(j); return [M2.anchors[0].ai, M2.anchors[1].ai, M2.sigs[0].manual, M2.anchors[1].lock]; });
  ok(rt[0] === true && rt[1] === false && rt[2] === true && rt[3] === true, 'save → open keeps “set by AI”, “set by hand” and “locked” (' + rt.join(' ') + ')', rt);
  await p.evaluate(() => { PD.cpro.sel.clear(); PD.cpro.ui.go('piano'); }); await p.waitForTimeout(600);
  await p.locator('.pr-side button', { hasText: /ავტომატური ტაბულატურა|Automatic tablature/ }).click(); await p.waitForTimeout(300); now = await snap();
  ok(ch(ids.ntMine).str === 2 && ch(ids.ntMine).fret === 3, 'automatic tablature left E4 on C♯ fret 3 (set by hand)', ch(ids.ntMine));
  const toast = await p.evaluate(() => (document.querySelector('.cpr-toast') || {}).textContent || '');
  ok(/შენარჩუნდა|kept/.test(toast), 'and says so: “' + toast.trim() + '”');

  ok(!errors.length, 'no errors on the page', errors);
  console.log('\n' + passes + ' passed, ' + fails + ' failed'); await b.close(); srv.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
