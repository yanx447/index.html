/* Creator Pro — Piano Roll · panduri neck · tablature as one instrument, in Chromium on the built app (dist/app).
   node qa/cpro-melody.cjs [--shots dir]      (build first: python3 build.py)
   Real mouse clicks on the piano keys and on the neck; checks what lands in the project. Nothing leaves the page. */
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require(path.join(__dirname, '..', 'node_modules', 'playwright'));
const ROOT = path.join(__dirname, '..', '..', '..'), APPU = '/panduri/source/dist/app/', SHOTS = (process.argv.indexOf('--shots') > 0 && process.argv[process.argv.indexOf('--shots') + 1]) || null;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.wav': 'audio/wav', '.wasm': 'application/wasm', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u.endsWith('/') ? u + 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let fails = 0, passes = 0;
const ok = (c, m, x) => { if (c) { passes++; console.log('  ✓ ' + m); } else { fails++; console.log('  ✗ ' + m + (x !== undefined ? ' — ' + JSON.stringify(x).slice(0, 500) : '')); } };
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port + APPU;
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block' }); await ctx.route(/supabase\.co|googleapis|gstatic/, r => r.abort());
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(() => { for (const [k, v] of [['lang', 'ka'], ['language.chosen', true], ['onboarded', true], ['intro.done', true], ['first.done', true]]) localStorage.setItem('pd2:' + k, JSON.stringify(v)); localStorage.removeItem('pd2:cpro.prm'); });
  await p.goto(base + 'index.html', { waitUntil: 'commit' }); await p.waitForFunction(() => window.PD && PD.cpro && PD.cpro.ui && PD.app, null, { timeout: 60000 }); await p.waitForTimeout(400);
  await p.evaluate(async () => {
    document.querySelectorAll('.ag, .ob, .ob-back').forEach(x => x.remove());
    Object.defineProperty(PD.cloud, 'isOwner', { get: () => true, configurable: true }); Object.defineProperty(PD.cloud, 'user', { get: () => ({ id: 'owner' }), configurable: true }); Object.defineProperty(PD.cloud, 'configured', { get: () => false, configurable: true });
    const sr = 44100, N = sr * 20, L = new Float32Array(N); for (let i = 0; i < N; i++) L[i] = .1 * Math.sin(2 * Math.PI * 220 * i / sr);
    await PD.cpro.ui.open(); document.querySelector('.cpr-scrim') && document.querySelector('.cpr-scrim').remove();
    await PD.cpro.project.create({ title: { ka: 'მელოდიის ტესტი', en: 'Melody test' }, bpm: 90, type: 'melody', sig: { bar: 0, num: 4, den: 4 }, files: [new File([PD.cpro.eng.wav({ ch: [L, L], sr }, { bits: 16 })], 'm.wav', { type: 'audio/wav' })] });
    PD.cpro.ui.go('piano');
  });
  await p.waitForTimeout(1200);
  const notes = () => p.evaluate(() => { const C = PD.cpro, T = C.store.P.tracks.find(t => ['melody', 'solo', 'midi'].includes(t.kind)); return C.store.of(T.id).filter(e => e.type === 'note').map(e => ({ id: e.id, m: Math.round(e.m), s: +C.ev.s(e).toFixed(3), str: e.str, fret: e.fret, src: e.src })); });
  const key = async m => { const pt = await p.evaluate(m => { const top = document.querySelector('.pr-roll .roll'); top.scrollTop = Math.max(0, (96 - m) * 16 - 120); const cv = top.querySelector('canvas'), r = cv.getBoundingClientRect(); return { x: r.left + 70, y: r.top + (96 - m) * 16 + 8 }; }, m); await p.mouse.move(pt.x, pt.y); await p.mouse.down(); await p.waitForTimeout(80); await p.mouse.up(); await p.waitForTimeout(150); };
  const neck = async (s, f) => { const pt = await p.evaluate(([s, f]) => { const n = PD.cpro.ws.get('piano').neck, r = n.el.getBoundingClientRect(), q = n.pointOf(s, f); return { x: r.left + q.x, y: r.top + q.y }; }, [s, f]); await p.mouse.click(pt.x, pt.y); await p.waitForTimeout(150); };
  const st = () => p.evaluate(() => PD.cpro.ws.get('piano').neck.state);
  const info = () => p.evaluate(() => { const i = document.querySelector('.pr-info'); return { text: i.textContent, out: i.classList.contains('out') }; });
  const mode = async k => { await p.click('.pr-seg [data-mode=' + k + ']'); await p.waitForTimeout(100); };

  console.log('\n# the piano on the left is a real keyboard');
  const kb = await p.evaluate(() => { const cv = document.querySelector('.pr-roll .roll canvas'), r = cv.getBoundingClientRect(), g = cv.getContext('2d'), d = devicePixelRatio, px = (x, y) => [...g.getImageData(Math.round(x * d), Math.round(y * d), 1, 1).data].slice(0, 3); return { w: r.width, white: px(70, (96 - 69) * 16 + 8), black: px(20, (96 - 70) * 16 + 8) }; });
  ok(kb.w === 78 && kb.white.every(v => v > 200) && kb.black.every(v => v < 70), 'white keys are white and black keys black (A4 ' + kb.white + ' · A♯4 ' + kb.black + ')', kb);

  console.log('\n# Preview: a key only sounds and shows every place of its pitch');
  const n0 = (await notes()).length; await key(69);
  const s1 = await st(), i1 = await info();
  ok((await notes()).length === n0, 'no note was written in Preview mode');
  ok(s1.cand.length === 3 && s1.cand.every(q => Math.abs(PD_midi(q) - 69) < .5), 'A4 lights its three places on the neck: ' + s1.cand.map(q => q.s + ':' + q.f).join(' '), s1);
  ok(/A4/.test(i1.text) && /3/.test(i1.text), 'the info shows the note and its places: “' + i1.text + '”');
  await key(84); const i2 = await info(), s2 = await st();
  ok(i2.out && s2.cand.length === 0 && s2.chosen.length === 0, 'C6 is outside the range: a warning, no position is invented (“' + i2.text + '”)', [i2, s2]);

  console.log('\n# Draw: a key puts a note at the playhead and steps on; a fret keeps its string');
  await mode('draw'); await p.evaluate(() => PD.cpro.eng.seek(10));
  await key(64); let L1 = await notes(); const a = L1.find(x => x.s > 9.99 && x.s < 10.01);
  const ph1 = await p.evaluate(() => PD.cpro.eng.position());
  ok(a && a.m === 64 && a.str === 3 && a.fret === 0, 'E4 from the piano: a note at 00:10.000 on the E string, open', a);
  ok(ph1 > 10.01, 'the playhead stepped on to ' + ph1.toFixed(3) + ' s');
  await neck(2, 3); L1 = await notes(); const bnote = L1.find(x => Math.abs(x.s - ph1) < .002);
  if (!bnote) console.log('    notes:', JSON.stringify(L1), 'ph1', ph1); ok(bnote && bnote.m === 64 && bnote.str === 2 && bnote.fret === 3, 'E4 from the neck (C♯ string, fret 3) keeps that string and fret — not the open E', bnote);
  const sel1 = await st(); ok(sel1.chosen.length === 1 && sel1.chosen[0].s === 2 && sel1.chosen[0].f === 3 && sel1.cand.length >= 1, 'the neck shows the chosen place filled and the others as rings', sel1);

  console.log('\n# choosing another place of the selected note moves it, the pitch stays');
  await mode('preview'); await neck(3, 0); const moved = (await notes()).find(x => x.id === bnote.id);
  ok(moved.m === 64 && moved.str === 3 && moved.fret === 0, 'the note moved to the E string, open — still E4', moved);
  const tabTxt = await p.evaluate(id => { const e = PD.cpro.store.ev(id); return [e.str, e.fret, e.edited]; }, bnote.id);
  ok(tabTxt[2] === true, 'the change is marked as made by hand (the AI may not overwrite it)', tabTxt);
  await p.keyboard.press(process.platform === 'darwin' ? 'Meta+z' : 'Control+z'); await p.waitForTimeout(150);
  const undone = (await notes()).find(x => x.id === bnote.id); ok(undone.str === 2 && undone.fret === 3, 'Undo brings it back to the C♯ string, fret 3', undone);

  console.log('\n# Record: the neck records into the melody track with its string and fret');
  await mode('record'); ok(await p.isVisible('.pr-rec'), 'Record mode shows its own record button');
  await p.evaluate(() => { PD.cpro.midi.setCfg('countIn', 0); PD.cpro.eng.seek(14); }); await p.click('.pr-rec'); await p.waitForTimeout(500); await neck(1, 5); await p.waitForTimeout(500); await p.click('.pr-rec'); await p.waitForTimeout(300);
  const rec = (await notes()).filter(x => x.src === 'midi'); ok(rec.length === 1 && rec[0].m === 62 && rec[0].str === 1 && rec[0].fret === 5, 'one recorded note: D4 on the A string, fret 5', rec);

  console.log('\n# playback lights the keys and the neck');
  await mode('preview'); await p.evaluate(() => { PD.cpro.eng.seek(9.95); PD.cpro.eng.play(); }); await p.waitForTimeout(250);
  const lit = await st(); await p.evaluate(() => PD.cpro.eng.pause());
  ok(lit.lit.length >= 1 && lit.lit.some(q => q.s === 3 && q.f === 0), 'while E4 sounds the open E is lit on the neck', lit.lit);

  console.log('\n# panels: hide, resize, remembered');
  const h0 = await p.evaluate(() => document.querySelector('.pr-roll').getBoundingClientRect().height);
  await p.click('.pr-tg button:nth-child(1)'); await p.waitForTimeout(250);
  const h1 = await p.evaluate(() => document.querySelector('.pr-roll').getBoundingClientRect().height);
  ok(h1 > h0 + 100, 'hiding the neck gives its room to the roll (' + Math.round(h0) + ' → ' + Math.round(h1) + ' px)');
  await p.click('.pr-tg button:nth-child(3)'); await p.waitForTimeout(250);
  const w1 = await p.evaluate(() => [document.querySelector('.pr-side').offsetParent === null, document.querySelector('.pr-main').getBoundingClientRect().width]);
  ok(w1[0] && w1[1] > 1400, 'hiding the tools gives the width to the editor (' + Math.round(w1[1]) + ' px)', w1);
  const hd = await p.locator('.pr-vhd').boundingBox(); await p.mouse.move(hd.x + hd.width / 2, hd.y + 3); await p.mouse.down(); await p.mouse.move(hd.x + hd.width / 2, hd.y - 40, { steps: 4 }); await p.mouse.up();
  const vh = await p.evaluate(() => [document.querySelector('.pr-vhd').nextElementSibling.getBoundingClientRect().height, JSON.parse(localStorage.getItem('pd2:cpro.prm')).velH]);
  ok(vh[0] >= 108 && vh[1] === Math.round(vh[0]), 'the velocity lane grows by dragging its handle (' + vh[0] + ' px) and is remembered', vh);
  await p.evaluate(() => { PD.cpro.ui.go('arrange'); PD.cpro.ui.go('piano'); }); await p.waitForTimeout(500);
  const kept = await p.evaluate(() => [document.querySelector('.pr-neck').classList.contains('hide'), document.querySelector('.pr-side').classList.contains('hide'), document.querySelector('.pr-seg .on').dataset.mode]);
  ok(kept[0] && kept[1] && kept[2] === 'preview', 'leaving and coming back keeps the panels and the mode', kept);
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('pd2:cpro.prm')); s.neck = true; s.side = true; localStorage.setItem('pd2:cpro.prm', JSON.stringify(s)); });
  console.log('\n# the lesson steps in the title bar read the project');
  const fl = () => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('#cpro .cpr-flow .fl-st')].map(b => [b.dataset.step, (b.className.match(/fl-(done|todo|err|warn|opt)/) || [])[1]])));
  const f1 = await fl();
  ok(Object.keys(f1).length === 9 && f1.details === 'done' && f1.audio === 'done' && f1.melody === 'done' && f1.chords === 'opt' && f1.rhythm === 'opt' && f1.sections === 'warn', 'a melody lesson: details, audio and melody done; chords and rhythm optional; sections missing', f1);
  await p.evaluate(() => { const C = PD.cpro, T = C.store.P.tracks.find(t => ['melody', 'solo', 'midi'].includes(t.kind)); C.store.tx('bad', () => C.store.add({ type: 'note', trackId: T.id, tb: 'abs', s: 18, d: .3, m: 90, vel: 90, src: 'manual' })); }); await p.waitForTimeout(450);
  const f2 = await fl(); ok(f2.melody === 'err' && f2.check === 'err' && f2.publish === 'todo', 'a note above the range turns Melody and Check red; Publish waits', f2);
  await p.click('#cpro .cpr-flow [data-step=tempo]'); await p.waitForTimeout(400);
  ok(await p.evaluate(() => PD.cpro.ws.active === 'beat' && document.querySelector('#cpro .cpr-flow [data-step=tempo]').classList.contains('fl-on')), 'a step opens its editor (Tempo → Beat Mapping) and shows where you are');
  const flw = await p.evaluate(() => Math.max(...[...document.querySelectorAll('#cpro .cpr-flow .fl-st')].map(b => b.getBoundingClientRect().width)));
  ok(flw < 140, 'no step is stretched by the app\'s global classes (widest ' + Math.round(flw) + ' px)');
  if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await p.screenshot({ path: path.join(SHOTS, 'melody.png') }); }
  ok(!errors.length, 'no errors on the page', errors);
  console.log('\n' + passes + ' passed, ' + fails + ' failed'); await b.close(); srv.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
function PD_midi(q) { return [57, 61, 64][q.s - 1] + q.f; }   // the open strings of the default profile (instrument.js)
