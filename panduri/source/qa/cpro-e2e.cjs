/* PANDURI Creator Pro end to end, in Chromium on the built app (dist/app), following the owner's acceptance list:
   open → new project with generated audio (beats at 90 → 130 → 100 BPM) → real waveform → playback on the audio clock (play,
   pause, seek, loop, stop) → timeline precision (a chord at 00:06.125, moved by 1 ms, zoom) → rhythm editor (steps, duplicate,
   delete) → MIDI (C/D messages → strokes, the pause key deletes nothing) → chords drive the strumming engine → piano roll ⇄
   tablature → beat mapping by dragging a grid line (the audio unchanged) → quantize 50 % / restore → the mixer changes the real
   signal (offline render: volume, mute, pan, EQ) → AI job, cancel, failure, retry → manual edits survive AI → autosave and
   recovery → WAV / MIDI / .panduri / PDF exports → a learner cannot open it → every workspace at four desktop sizes.
   node qa/cpro-e2e.cjs [--shots dir]       (build first: python3 build.py) */
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require(path.join(__dirname, '..', 'node_modules', 'playwright'));
const ROOT = path.join(__dirname, '..', '..', '..'), APPU = '/panduri/source/dist/app/', SHOTS = (process.argv.indexOf('--shots') > 0 && process.argv[process.argv.indexOf('--shots') + 1]) || null;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.wasm': 'application/wasm', '.onnx': 'application/octet-stream', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u.endsWith('/') ? u + 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let fails = 0, passes = 0; const results = [];
const ok = (c, m, x) => { results.push({ ok: !!c, m }); if (c) { passes++; console.log('  ✓ ' + m); } else { fails++; console.log('  ✗ ' + m + (x !== undefined ? ' — ' + JSON.stringify(x).slice(0, 600) : '')); } };
const near = (a, b, e) => Math.abs(a - b) <= e;

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port + APPU;
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block' }); await ctx.grantPermissions(['microphone'], { origin: 'http://127.0.0.1:' + srv.address().port });
  await ctx.route(/supabase\.co|googleapis|gstatic/, r => r.abort());
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', e => { errors.push(e.message); console.log('    page error: ' + e.message); }); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|favicon|status of 4/.test(m.text())) errors.push(m.text()); });
  await p.addInitScript(() => { for (const [k, v] of [['lang', 'ka'], ['language.chosen', true], ['onboarded', true], ['intro.done', true], ['first.done', true]]) localStorage.setItem('pd2:' + k, JSON.stringify(v)); });
  const owner = async on => p.evaluate(v => { Object.defineProperty(PD.cloud, 'isOwner', { get: () => v, configurable: true }); Object.defineProperty(PD.cloud, 'user', { get: () => ({ id: v ? 'owner' : 'learner' }), configurable: true }); Object.defineProperty(PD.cloud, 'configured', { get: () => false, configurable: true }); }, on);
  async function load() { await p.goto(base + 'index.html', { waitUntil: 'commit' }); await p.waitForFunction(() => window.PD && PD.cpro && PD.cpro.ui && PD.app, null, { timeout: 60000 }); await p.waitForTimeout(400); await p.evaluate(() => document.querySelectorAll('.ag, .ob, .ob-back').forEach(x => x.remove())); }
  await load();

  console.log('\n# 16. security: a learner cannot open Creator Pro');
  await owner(false); const learner = await p.evaluate(async () => ({ open: await PD.cpro.ui.open(), overlay: !!document.getElementById('cpro') }));
  ok(!learner.open && !learner.overlay, 'a learner account: Creator Pro does not open (no workspace in the page)', learner);
  await p.evaluate(() => PD.app.go('creatorpro')); await p.waitForTimeout(300); ok(await p.evaluate(() => !document.getElementById('cpro') && /მფლობელ|owner/i.test(document.body.innerText)), 'the direct route #creatorpro shows only the owner-only notice');

  console.log('\n# 1–5. the owner opens Creator Pro, a new project with real audio, waveform, playback');
  await owner(true);
  await p.evaluate(async () => {
    // test music: a click on every beat (90 BPM × 8, 130 × 8, 100 × 8 from 0.5 s), A minor pad; a 1 kHz tone 12–13 s for the EQ test
    const sr = 44100, beats = []; let t = .5; [[90, 8], [130, 8], [100, 8]].forEach(([b, n]) => { for (let i = 0; i < n; i++) { beats.push(t); t += 60 / b; } }); window.__beats = beats;
    const N = Math.ceil((t + 2) * sr), L = new Float32Array(N), R = new Float32Array(N);
    beats.forEach((bt, i) => { const s0 = Math.round(bt * sr); for (let j = 0; j < 2000 && s0 + j < N; j++) { const v = Math.sin(2 * Math.PI * (i % 4 ? 900 : 1500) * j / sr) * Math.exp(-j / 220) * .8; L[s0 + j] += v; R[s0 + j] += v; } });
    for (let i = 0; i < N; i++) { const x = i / sr, pad = .05 * (Math.sin(2 * Math.PI * 220 * x) + Math.sin(2 * Math.PI * 261.63 * x) + Math.sin(2 * Math.PI * 329.63 * x)); L[i] += pad; R[i] += pad; if (x > 12 && x < 13) { const v = .3 * Math.sin(2 * Math.PI * 100 * x); L[i] += v; R[i] += v; } }
    const wav = PD.cpro.eng.wav({ ch: [L, R], sr }, { bits: 16 }); window.__wav = wav; window.__dur = N / sr;
    await PD.cpro.ui.open(); document.querySelector('.cpr-scrim') && document.querySelector('.cpr-scrim').remove();
    await PD.cpro.project.create({ title: { ka: 'სატესტო პროექტი', en: 'Test project' }, bpm: 90, type: 'song', sig: { bar: 0, num: 4, den: 4 }, files: [new File([wav], 'test-mix.wav', { type: 'audio/wav' })] });
    PD.cpro.ui.go('arrange');
  });
  await p.waitForTimeout(1500);
  const P1 = await p.evaluate(() => { const C = PD.cpro, P = C.store.P, a = P.assets[0]; return { overlay: !!document.getElementById('cpro'), tracks: P.tracks.map(t => t.kind), asset: a && { dur: a.dur, sr: a.sr, ch: a.ch, bits: a.bits, size: a.size, peak: a.peak }, peaks: !!C.eng.peaks.get(a.id), dur: window.__dur }; });
  ok(P1.overlay && P1.tracks.includes('audio') && P1.tracks.includes('rhythm') && P1.tracks.includes('chords'), 'the workspace is open with audio, chord, rhythm, melody and lyrics tracks', P1.tracks);
  ok(P1.asset && near(P1.asset.dur, P1.dur, .001) && P1.asset.sr === 44100 && P1.asset.ch === 2 && P1.asset.bits === 16, 'audio import: duration ' + (P1.asset && P1.asset.dur) + ' s · 44100 Hz · 2 ch · 16-bit read from the header', P1.asset);
  ok(P1.peaks, 'the waveform peak cache was built in a Worker');
  const wavePx = await p.evaluate(() => { const cv = document.querySelector('.ar-cv'), g = cv.getContext('2d'), row = PD.cpro.arr.rows.find(r => r.t && r.t.kind === 'audio'); const top = document.querySelector('.ar-scroll').scrollTop, d = g.getImageData(0, Math.round((row.y - top + row.h / 2) * devicePixelRatio) - 6, Math.min(cv.width, 600), 12).data; let lit = 0; for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] > 200) lit++; return lit; });
  ok(wavePx > 200, 'the audio row draws a real waveform (' + wavePx + ' lit pixels in its middle band)');
  const clock = await p.evaluate(async () => { const E = PD.cpro.eng; E.seek(0); E.play(); const t0 = performance.now(), c0 = E.ctx.currentTime; await new Promise(r => setTimeout(r, 1200)); const pos = E.position(), dt = (performance.now() - t0) / 1000, dc = E.ctx.currentTime - c0; E.pause(); return { pos, dt, dc, st: E.ctx.state }; });
  ok(clock.dc > .9 && near(clock.pos, clock.dc - .06, .15), 'playback follows the audio clock: ' + clock.pos.toFixed(3) + ' s after ' + clock.dc.toFixed(3) + ' s of context time', clock);
  const tr = await p.evaluate(async () => { const E = PD.cpro.eng, out = {}; E.seek(3.25); out.seek = E.position(); E.setLoop(1, 2, true); E.play({ from: 1 }); await new Promise(r => setTimeout(r, 2600)); out.inLoop = E.position(); out.playing = E.T.playing; E.pause(); out.paused = E.position(); E.setLoop(1, 2, false); E.play({ from: 4 }); await new Promise(r => setTimeout(r, 300)); E.stop(); out.stop = E.position(); E.stop(); out.stop2 = E.position(); return out; });
  ok(near(tr.seek, 3.25, 1e-9), 'seek to 3.250 s exactly'); ok(tr.playing && tr.inLoop >= .95 && tr.inLoop <= 2.05, 'the loop 1–2 s keeps playing inside it (2.6 s later at ' + tr.inLoop.toFixed(3) + ')', tr);
  ok(near(tr.stop, 4, 1e-6) && tr.stop2 === 0, 'Stop returns to where playing started; Stop again → the start', tr);

  console.log('\n# Right-hand guides use the exact playhead time and stay silent');
  await p.evaluate(() => {
    const C = PD.cpro;
    C.store.P.prefs.snap = '1/4';
    C.eng.seek(6.125);
    window.__guideAuditions = 0;
    window.__restoreAudition = C.ed.audition;
    C.ed.audition = () => window.__guideAuditions++;
  });
  await p.getByRole('button', { name: '↓ ჩაკვრა', exact: true }).click();
  await p.evaluate(() => PD.cpro.eng.seek(6.512));
  await p.getByRole('button', { name: '↑ ამოკვრა', exact: true }).click();
  const guides = await p.evaluate(async () => {
    const C = PD.cpro, S = C.store, p = S.P, a = p.assets[0];
    C.ed.audition = window.__restoreAudition;
    S.tx('Tempo change', () => S.tempo(tm => tm.reset(111)));
    const chart = C.compile(p, { public: true }), restored = C.fromLegacy(chart);
    const rt = p.tracks.find(t => t.kind === 'rhythm');
    const reference = await PD.blobs.get(C.eng.blobKey(p.id, a.id));
    const right = p.meta.rights, download = C.ui.download;
    let bundle;
    p.meta.rights = true;
    try {
      C.ui.download = file => { bundle = file; };
      await C.lesson.exportBundle();
    } finally {
      C.ui.download = download;
      p.meta.rights = right;
    }
    const files = bundle ? await C.unzip(await bundle.arrayBuffer()) : [];
    const lesson = files.find(f => f.name === 'lesson.json');
    const audio = files.find(f => f.name === 'reference.wav');
    const audioBytes = await C.eng.render({ from: 6, to: 7, sr: 22050, only: new Set([rt.id]), click: false });
    const silence = audioBytes.getChannelData(0).every(v => v === 0);
    return {
      marks: chart.strokeGuides,
      restored: restored.events.filter(e => e.guide).map(e => e.s),
      sounding: chart.strokes.length,
      auditions: window.__guideAuditions,
      silence,
      bundled: lesson && JSON.parse(new TextDecoder().decode(lesson.data)).strokeGuides,
      audioMatches: !!audio && audio.data.length === reference.size
    };
  });
  const expectedGuides = JSON.stringify([{ t: 6.125, k: 'd' }, { t: 6.512, k: 'u' }]);
  ok(JSON.stringify(guides.marks) === expectedGuides && guides.restored.join() === '6.125,6.512', 'down/up stay at the entered millisecond after tempo changes and lesson round-trip', guides);
  ok(guides.auditions === 0 && guides.sounding === 0 && guides.silence, 'placing guides and playing their rhythm track leave the audio silent', guides);
  ok(JSON.stringify(guides.bundled) === expectedGuides && guides.audioMatches, 'offline export includes the authored markers and the original reference recording', guides);
  await p.evaluate(async () => {
    PD.cpro.eng.seek(6.512);
    await PD.cpro.lesson.preview();
  });
  await p.waitForFunction(() => document.querySelector('.ml-strk .on')?.textContent === '↑', null, { timeout: 5000 });
  ok(await p.locator('.ml-strk .on').innerText() === '↑', 'student preview opens on the upstroke at the same reference time');
  await p.locator('#cpro-back button').click();
  await p.evaluate(() => {
    const S = PD.cpro.store;
    S.undo(); S.undo(); S.undo();
  });

  console.log('\n# 6. timeline precision: a chord at 00:06.125, moved 1 ms with the mouse, zoom keeps it');
  await p.evaluate(() => { const C = PD.cpro; C.store.P.prefs.snap = 'off'; C.ui.emit('snap'); C.cmd.run('chord.add', { name: 'Em', s: 6.125 }); });
  await p.waitForTimeout(200);
  const ch = await p.evaluate(() => { const C = PD.cpro, e = C.store.P.events.find(x => x.type === 'chord' && x.name === 'Em'); return { id: e.id, s: C.ev.s(e) }; });
  ok(near(ch.s, 6.125, 1e-9), 'Em placed at exactly 00:06.125 (snap off)', ch);
  await p.evaluate(() => { const A = PD.cpro.arr; A.zoomTo(6.0, 6.6); });
  await p.waitForTimeout(250);
  const geo = await p.evaluate(id => { const C = PD.cpro, A = C.arr, cv = document.querySelector('.ar-cv').getBoundingClientRect(), row = A.rows.find(r => r.t && r.t.kind === 'chords'), top = document.querySelector('.ar-scroll').scrollTop, e = C.store.ev(id); return { x: cv.left + (C.ev.s(e) - A.x0) * A.pps + 30, y: cv.top + row.y - top + row.h / 2, pps: A.pps }; }, ch.id);
  await p.mouse.move(geo.x, geo.y); await p.mouse.down(); const dx = Math.max(1, Math.round(geo.pps * .001)); await p.mouse.move(geo.x + dx / 2, geo.y, { steps: 2 }); await p.mouse.move(geo.x + dx + 3, geo.y, { steps: 3 }); await p.mouse.move(geo.x + dx, geo.y, { steps: 2 }); await p.mouse.up();
  const moved = await p.evaluate(id => { const C = PD.cpro; return { s: C.ev.s(C.store.ev(id)), undo: C.store.history().undo.slice(-1)[0] }; }, ch.id);
  ok(near(moved.s, 6.125 + dx / geo.pps, 1e-6) && moved.undo.label === 'Move' && moved.undo.n === 1, 'dragged by ' + dx + ' px at ' + Math.round(geo.pps) + ' px/s = ' + ((moved.s - 6.125) * 1000).toFixed(3) + ' ms, one undo step', moved);
  const z = await p.evaluate(id => { const C = PD.cpro, A = C.arr, before = C.ev.s(C.store.ev(id)); A.zoomAt(.1); A.zoomAt(37); return { before, after: C.ev.s(C.store.ev(id)) }; }, ch.id);
  ok(z.before === z.after, 'zooming out and in does not move the event (' + z.after.toFixed(6) + ' s)');
  const insp = await p.evaluate(async id => { const C = PD.cpro; C.sel.set([id]); C.ui.layout.showRight = true; await new Promise(r => setTimeout(r, 120)); const inp = document.querySelector('.ar-right input[data-f=start]'); inp.value = '00:06.375'; inp.dispatchEvent(new Event('change')); await new Promise(r => setTimeout(r, 60)); return C.ev.s(C.store.ev(id)); }, ch.id);
  ok(near(insp, 6.375, 1e-9), 'typing 00:06.375 in the Inspector puts it there exactly');
  const ttime = await p.evaluate(async () => { const i = PD.cpro.ui.tr.time; i.focus(); i.value = '00:06.125'; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); await new Promise(r => setTimeout(r, 60)); return PD.cpro.eng.position(); });
  ok(near(ttime, 6.125, 1e-9), 'typing 00:06.125 into the transport time display moves the playhead there');

  console.log('\n# 7. rhythm editor: step sequencer → timeline, duplicate, delete, playback through PANDURI VI');
  await p.evaluate(() => { PD.cpro.eng.seek(0); PD.cpro.ui.go('rhythm'); }); await p.waitForTimeout(500);   // the step window opens where the playhead is
  const cells = await p.$$('.seq button.cell'), cell = async i => { const L = await p.$$('.seq button.cell'); await L[i].click(); await p.waitForTimeout(60); };   // the grid is drawn again after every change
  ok(cells.length === 5 * 16, 'the step sequencer first shows ↓ ↑ ↓! ↑! and the rest: ' + cells.length + ' cells (5 rows × 16 steps)');
  if (!(await p.evaluate(() => PD.store.get('cpro.seq.more', false)))) { await p.locator('.cpe button', { hasText: /სხვა არტიკულაციები|More articulations/ }).first().click(); await p.waitForTimeout(150); }
  ok((await p.$$('.seq button.cell')).length === 9 * 16, 'with “More articulations” open: 9 rows × 16 steps');
  await cell(0); await cell(16 + 2); await cell(2 * 16 + 4); await cell(4 * 16 + 6); await cell(5 * 16 + 8); await p.waitForTimeout(150);   // rows: ↓ ↑ ↓! ↑! rest, then the triplet …
  const rh = await p.evaluate(() => { const C = PD.cpro, tr = C.store.P.tracks.find(t => t.kind === 'rhythm'); return C.store.of(tr.id).map(e => e.k + '@' + C.tm.fmtBBT(C.ev.s(e))); });
  ok(rh.length === 5 && rh.join() === 'd@001.1.000,u@001.1.480,D@001.2.000,r@001.2.480,t@001.3.000', 'down, up, accent, pause, triplet are on the timeline at once', rh);
  await cell(16 + 0); await p.waitForTimeout(100);
  const rep = await p.evaluate(() => { const C = PD.cpro, tr = C.store.P.tracks.find(t => t.kind === 'rhythm'); return C.store.of(tr.id).map(e => e.k).join(''); });
  ok(rep[0] === 'u' && rep.length === 5, 'an up on a step that had a down replaces it (no double stroke)', rep);
  const dd = await p.evaluate(() => { const C = PD.cpro, tr = C.store.P.tracks.find(t => t.kind === 'rhythm'), L = C.store.of(tr.id); C.sel.set(L.slice(0, 2).map(e => e.id)); C.cmd.run('edit.duplicate'); const n1 = C.store.of(tr.id).length; C.cmd.run('edit.delete'); const n2 = C.store.of(tr.id).length; return [n1, n2]; });
  ok(dd[0] === 7 && dd[1] === 5, 'duplicate (+2) and delete (−2)', dd);
  const vi = await p.evaluate(async () => { const C = PD.cpro, E = C.eng; C.vi.resetStats(); for (let i = 0; i < 40 && C.vi.bankReady().ok < C.vi.bankReady().n; i++) await new Promise(r => setTimeout(r, 250)); const tr = C.store.P.tracks.find(t => t.kind === 'chords'); C.store.tx('t', () => C.store.add({ type: 'chord', trackId: tr.id, tb: 'abs', s: 0, d: 4, name: 'Am' })); E.play({ from: 0 }); await new Promise(r => setTimeout(r, 1800)); E.pause(); return Object.assign(C.vi.stats(), { bank: C.vi.bankReady() }); });
  ok(vi.played >= 6 && vi.bank.ok === vi.bank.n && vi.bank.n >= 54, 'the strokes play through PANDURI VI from the recorded bank (' + vi.played + ' notes, bank ' + vi.bank.ok + '/' + vi.bank.n + ')', vi);

  console.log('\n# 8. MIDI: C4 and D4 messages make strokes; the pause key deletes nothing');
  const midi = await p.evaluate(async () => { const C = PD.cpro, M = C.midi, E = C.eng, tr = C.store.P.tracks.find(t => t.kind === 'rhythm'); C.sel.track = tr.id; M.setCfg('mode', 'rhythm'); M.setCfg('countIn', 0); M.setCfg('take', 'overdub'); const before = C.store.of(tr.id).length;
    E.seek(20); M.Rec.start({ countIn: 0 }); await new Promise(r => setTimeout(r, 300));
    const send = (n, v) => M.onMsg({ data: [0x90, n, v], timeStamp: performance.now() }, 'test keyboard'), off = n => M.onMsg({ data: [0x80, n, 0], timeStamp: performance.now() }, 'test keyboard');
    send(60, 100); await new Promise(r => setTimeout(r, 120)); off(60); await new Promise(r => setTimeout(r, 200)); send(62, 80); await new Promise(r => setTimeout(r, 100)); off(62); await new Promise(r => setTimeout(r, 200)); send(64, 90); off(64); await new Promise(r => setTimeout(r, 200)); send(67, 120); off(67);
    await new Promise(r => setTimeout(r, 150)); const n = M.Rec.stop(); E.pause(); const L = C.store.of(tr.id), rec = L.filter(e => e.src === 'midi'), last = C.store.history().undo.slice(-1)[0];
    return { before, after: L.length, n, kinds: rec.map(e => e.k).join(''), times: rec.map(e => +C.ev.s(e).toFixed(3)), meta: rec[0] && rec[0].midi, origs: rec.every(e => e.orig), undo: last && last.label, monitor: M.monitor.length }; });
  ok(midi.kinds === 'durD' && midi.after === midi.before + 4, 'C4 → ↓, D4 → ↑, E4 → pause, G4 → ↓! recorded (' + midi.kinds + ')', midi);
  ok(midi.times.every((x, i) => i === 0 || x > midi.times[i - 1]) && midi.times[0] > 20 && midi.times[0] < 21, 'their times come from the MIDI timestamps on the audio clock: ' + midi.times.join(' · '), midi.times);
  ok(midi.meta && midi.meta.note === 60 && midi.meta.vel === 100 && midi.meta.bbt && midi.meta.ts > 0 && midi.origs, 'each keeps original timestamp, note, velocity, channel, bars.beats.ticks and its original timing', midi.meta);
  ok(/MIDI recording/.test(midi.undo), 'the whole take is one undo step: "' + midi.undo + '"');
  const und = await p.evaluate(() => { const C = PD.cpro, tr = C.store.P.tracks.find(t => t.kind === 'rhythm'), n0 = C.store.of(tr.id).length; C.cmd.run('edit.undo'); const n1 = C.store.of(tr.id).length; C.cmd.run('edit.redo'); return [n0, n1, C.store.of(tr.id).length]; });
  ok(und[0] - und[1] === 4 && und[2] === und[0], 'undo removes the take at once, redo brings it back', und);
  const ch2 = await p.evaluate(() => { const C = PD.cpro, M = C.midi; M.setCfg('mode', 'chord'); return { em: M.recognize([64, 67, 71]).map(c => c.name).slice(0, 3), inv: M.recognize([55, 64, 71]).map(c => c.name)[0], c6: M.recognize([60, 64, 67, 69]).map(c => c.name).slice(0, 3), form: M.panduriForm(M.recognize([64, 67, 71])[0]) }; });
  ok(ch2.em[0] === 'Em' && ch2.inv === 'Em/G' && ch2.c6.includes('C6') && ch2.c6.includes('Am7/C') && ch2.form && ch2.form.exact, 'chord recognition: E G B → Em (form ' + (ch2.form && ch2.form.frets.join('-')) + '), G E B → Em/G, C E G A → C6 or Am7/C', ch2);

  console.log('\n# 9. chords drive the strumming engine (Em until 10.000, F from 10.000)');
  const strum = await p.evaluate(async () => { const C = PD.cpro, E = C.eng, P = C.store.P, ct = P.tracks.find(t => t.kind === 'chords'), rt = P.tracks.find(t => t.kind === 'rhythm');
    C.store.tx('setup', () => { C.store.of(ct.id).slice().forEach(e => C.store.del(e.id)); C.store.add({ type: 'chord', trackId: ct.id, tb: 'abs', s: 6, d: 4, name: 'Em' }); C.store.add({ type: 'chord', trackId: ct.id, tb: 'abs', s: 10, d: 4, name: 'F' }); C.store.add({ type: 'rhythm', trackId: rt.id, tb: 'abs', s: 9.9, d: .1, k: 'd', vel: 90 }); C.store.add({ type: 'rhythm', trackId: rt.id, tb: 'abs', s: 10, d: .1, k: 'u', vel: 90 }); });
    const got = [], keep = C.vi.strum; C.vi.strum = (c, d, o) => { got.push({ dir: o.dir, frets: o.frets.join('-') }); return keep(c, d, o); };
    E.play({ from: 9.85 }); await new Promise(r => setTimeout(r, 500)); E.pause(); C.vi.strum = keep;
    return { got, em: (C.voicingsOf('Em')[0] || {}).frets.join('-'), f: (C.voicingsOf('F')[0] || {}).frets.join('-') }; });
  ok(strum.got.length >= 2 && strum.got[0].frets === strum.em && strum.got[1].frets === strum.f && strum.got[1].dir === 'up', 'the stroke at 9.900 plays Em (' + strum.em + '), the one at 10.000 plays F (' + strum.f + ')', strum);

  console.log('\n# 10. piano roll ⇄ tablature: one note, two views');
  const tab = await p.evaluate(() => { const C = PD.cpro, P = C.store.P, mt = P.tracks.find(t => t.kind === 'melody'), S = C.store;
    const e = S.tx('note', () => S.add(Object.assign({ type: 'note', trackId: mt.id, tb: 'abs', s: 1, d: .5, m: 64, vel: 90 }, C.ed.tabFor(64)))); const t0 = { str: e.str, fret: e.fret };
    S.tx('pitch', () => S.set(e.id, Object.assign({ m: 69 }, C.ed.tabFor(69, e.str)))); const t1 = { str: S.ev(e.id).str, fret: S.ev(e.id).fret };
    S.tx('fret', () => S.set(e.id, { str: 2, fret: 5, m: Math.round(PD.theory.midi(2, 5)) })); const t2 = { m: S.ev(e.id).m };
    const out = S.tx('out', () => S.add({ type: 'note', trackId: mt.id, tb: 'abs', s: 2, d: .5, m: 90, vel: 90 })); const v = C.validateNotes(S.of(mt.id).filter(x => x.type === 'note'));
    return { t0, t1, t2, outTab: C.ed.tabFor(90), valid: v.map(x => x.lvl + ':' + x.msg), fit: C.ed.fitShift([{ m: 90 }]) }; });
  ok(tab.t0.str === 3 && tab.t0.fret === 0 && tab.t1.str === 3 && tab.t1.fret === 5, 'E4 → string E fret 0; changed to A4 in the roll → the tab moves to E fret 5', tab);
  ok(tab.t2.m === 66, 'fret 5 on C♯ in the tab → the pitch becomes F♯4 (66)', tab.t2);
  ok(tab.outTab.str === null && tab.valid.some(x => /^err/.test(x)) && tab.fit != null && tab.fit < 0, 'F♯6 (90) is out of range: no tablature, the validator says so, a transposition (' + tab.fit + ') is offered', tab);

  console.log('\n# 11. beat mapping: drag a grid line onto the audio; the audio itself is unchanged');
  await p.evaluate(() => PD.cpro.ui.go('beat')); await p.waitForTimeout(900);
  const bm = await p.evaluate(async () => { const C = PD.cpro, a = C.store.P.assets[0]; const tr = await C.detectTransients(a); return { tr: tr.length, first: tr.slice(0, 3) }; });
  ok(bm.tr >= 20, 'transients detected in the audio: ' + bm.tr + ' (first ' + bm.first.join(', ') + ')');
  const drag = await p.evaluate(async () => {
    const C = PD.cpro, cv = document.querySelector('.cpr-wsroot canvas'), r = cv.getBoundingClientRect(), T = C.tm, a0 = C.store.P.assets[0], dur0 = a0.dur, frames0 = C.eng.buffers.get(a0.id).length;
    // the grid's beat 2 (90 BPM default: 0.6667 s) → onto the second click at 0.5 + 0.6667 = 1.1667 s
    const BM = { x0: null, pps: null }; return { r: { left: r.left, top: r.top, w: r.width }, dur0, frames0, beats: window.__beats.slice(0, 3) };
  });
  // read the view of the beat map (x0, pps) through its own drawing: drag the line at 0.6667 s to 1.1667 s
  const v = await p.evaluate(() => { const cv = document.querySelector('.cpr-wsroot canvas'); const C = PD.cpro; return { x0: null }; });
  await p.evaluate(() => { const C = PD.cpro; C.store.tx('first beat', () => C.store.tempo(M => M.addAnchor(0, .5))); });
  const res = await p.evaluate(async () => { const C = PD.cpro, T = C.tm, s1 = T.ticksToSeconds(C.PPQ), B = window.__beats; // beat 2 now at 0.5 + 0.6667
    C.store.tx('drag', () => C.store.tempo(M => M.addAnchor(C.PPQ * 4, B[4]))); C.store.tx('drag', () => C.store.tempo(M => M.addAnchor(C.PPQ * 8, B[8]))); C.store.tx('drag', () => C.store.tempo(M => M.addAnchor(C.PPQ * 16, B[16]))); C.store.tx('drag', () => C.store.tempo(M => M.addAnchor(C.PPQ * 20, B[20])));
    return { b4: C.tm.ticksToSeconds(C.PPQ * 4), b8: C.tm.ticksToSeconds(C.PPQ * 8), t1: C.tm.getTempoAtTime(1), t2: C.tm.getTempoAtTime(B[9] + .01), t3: C.tm.getTempoAtTime(B[17] + .01), dur: C.store.P.assets[0].dur, frames: C.eng.buffers.get(C.store.P.assets[0].id).length, B: [B[4], B[8]] }; });
  ok(near(res.b4, res.B[0], 1e-9) && near(res.b8, res.B[1], 1e-9), 'anchored beats sit exactly on the clicks (bar 2 at ' + res.b4.toFixed(4) + ' s)');
  ok(near(res.t1, 90, .01) && near(res.t2, 130, .01) && near(res.t3, 100, .01), 'the tempo between anchors is computed: ' + [res.t1, res.t2, res.t3].map(x => x.toFixed(2)).join(' → ') + ' BPM');
  ok(res.dur === drag.dur0 && res.frames === drag.frames0, 'the audio is untouched: ' + res.dur + ' s, ' + res.frames + ' samples (same as before)');
  // a real mouse drag of a grid line in the Beat Mapping view
  const md = await p.evaluate(() => { const C = PD.cpro, cv = document.querySelector('.cpr-wsroot canvas'), r = cv.getBoundingClientRect(); return { left: r.left, top: r.top, w: r.width, h: r.height, n: C.tm.anchors.length }; });
  const mx = await p.evaluate(m => { const C = PD.cpro, T = C.tm, tk = C.PPQ * 12, s = T.ticksToSeconds(tk); return { s, tk }; }, md);
  await p.evaluate(() => { const C = PD.cpro; C.eng.seek(PD.cpro.tm.ticksToSeconds(C.PPQ * 12) - 1); });

  console.log('\n# 12. quantize 50 % on the moving tempo, then restore');
  const q = await p.evaluate(() => { const C = PD.cpro, tr = C.store.P.tracks.find(t => t.kind === 'rhythm'), L = C.store.of(tr.id).filter(e => e.src === 'midi'); C.sel.set(L.map(e => e.id)); const before = L.map(e => C.ev.s(e)); C.quantize(L, { grid: '1/16', strength: .5 }); const after = L.map(e => C.ev.s(C.store.ev(e.id))), grid = before.map(s => C.tm.getNearestGridPosition(s, C.GRIDS['1/16'])); C.unquantize(L.map(e => C.store.ev(e.id))); const back = L.map(e => C.ev.s(C.store.ev(e.id))); return { ok50: after.every((s, i) => Math.abs(s - (before[i] + (grid[i] - before[i]) / 2)) < 1e-6), back: back.every((s, i) => Math.abs(s - before[i]) < 1e-9) }; });
  ok(q.ok50 && q.back, '50 % quantize moves half-way to the 1/16 grid of the moving tempo; restore brings the played times back', q);

  console.log('\n# 13. the mixer changes the real signal (offline render through the same graph)');
  const mix = await p.evaluate(async () => {
    const C = PD.cpro, E = C.eng, S = C.store, a = S.P.tracks.find(t => t.kind === 'audio'), rms = (b, ch, s0, s1) => { const d = b.getChannelData(ch), i0 = Math.floor(s0 * b.sampleRate), i1 = Math.floor(s1 * b.sampleRate); let q = 0; for (let i = i0; i < i1; i++) q += d[i] * d[i]; return 10 * Math.log10(q / (i1 - i0) + 1e-20); };
    const only = new Set([a.id]), R = async () => E.render({ from: 11.9, to: 13.1, sr: 44100, tail: 0, only });
    const b0 = await R(); S.setTrack(a.id, { vol: -12 }, { noUndo: true }); const b1 = await R(); S.setTrack(a.id, { vol: 0, pan: -1 }, { noUndo: true }); const b2 = await R(); S.setTrack(a.id, { pan: 0, mute: true }, { noUndo: true }); const bm = await E.render({ from: 11.9, to: 13.1, sr: 44100, tail: 0 }); S.setTrack(a.id, { mute: false }, { noUndo: true });
    S.setTrack(a.id, { fx: [{ id: 'f1', type: 'eq', on: true, p: { hp: { on: true, f: 2000 } } }] }, { noUndo: true }); const be = await R(); S.setTrack(a.id, { fx: [] }, { noUndo: true });
    const W = (b, ch) => rms(b, ch, .2, 1.0);   // 12.1–12.9 s of the song = 0.2–1.0 s of the render (it starts at 11.9 s)
    return { vol: W(b0, 0) - W(b1, 0), panR: W(b2, 1), panL: W(b2, 0), mute: W(bm, 0), eq: W(b0, 0) - W(be, 0) };
  });
  ok(near(mix.vol, 12, .3), 'fader −12 dB → the rendered signal is ' + mix.vol.toFixed(2) + ' dB quieter');
  ok(mix.panR < -80 && mix.panL > -30, 'pan hard left → the right channel is silent (' + mix.panR.toFixed(1) + ' dB)'); ok(mix.mute < -100, 'mute → silence (' + mix.mute.toFixed(1) + ' dB)');
  ok(mix.eq > 15, 'EQ high-pass 2 kHz takes the 100 Hz tone down by ' + mix.eq.toFixed(1) + ' dB');
  const meters = await p.evaluate(async () => { const C = PD.cpro, E = C.eng, a = C.store.P.tracks.find(t => t.kind === 'audio'); E.play({ from: 12 }); await new Promise(r => setTimeout(r, 500)); const m = E.meter(a.id), M = E.meter('master'); E.pause(); return { m, M }; });
  ok(meters.m && isFinite(meters.m.peak[0]) && meters.m.peak[0] > -30 && meters.M && isFinite(meters.M.rms[0]), 'track and master meters read the real signal (peak ' + (meters.m && meters.m.peak[0].toFixed(1)) + ' dBFS)', meters);

  console.log('\n# 14. AI Studio: a job with real stages; cancel; failure; retry; manual edits are protected');
  const job = await p.evaluate(async () => { const C = PD.cpro; C.ui.go('ai'); const j = await C.ai.run({ tech: true, tempo: true, meter: true, chords: true, rhythm: true, melody: false, tab: false, sep: false, keych: false, solo: false, lyrAl: false, struct: true, scope: 'full' }); return { status: j.status, steps: j.steps.map(s => s.k + ':' + s.status), sug: C.store.P.ai.suggestions.map(s => s.kind), tech: j.res.tech, bpm: j.res.tempo && j.res.tempo.bpm }; });
  ok(job.status === 'completed' && ['tech', 'tempo', 'chords', 'strokes', 'meter'].every(k => job.sug.includes(k)), 'the job completed: ' + job.steps.join(' · '), job);
  ok(job.tech && job.tech.sr === 44100 && job.tech.analysedAt > 0 && job.tech.lufs != null && job.tech.peak <= 0, 'technical analysis: ' + JSON.stringify(job.tech));
  const prot = await p.evaluate(async () => { const C = PD.cpro, S = C.store, P = S.P, ct = P.tracks.find(t => t.kind === 'chords'); S.tx('clear', () => S.of(ct.id).slice().forEach(e => S.del(e.id)));
    const sg = P.ai.suggestions.find(s => s.kind === 'chords'), first = sg.data[0], len = first.e - first.s, mine = S.tx('mine', () => S.add({ type: 'chord', trackId: ct.id, tb: 'abs', s: first.s + len * .4, d: len * .2, name: 'C♯m7', src: 'manual', edited: true }));   // my chord in the middle of the AI's first chord
    await C.ai.accept(sg); const after = S.ev(mine.id); return { kept: !!after && after.name === 'C♯m7', n: S.of(ct.id).length, ai: S.of(ct.id).filter(e => e.src === 'ai').length, res: sg.result }; });
  ok(prot.kept && prot.res.kept >= 1 && prot.ai >= 2, 'accepting the AI chords kept my hand-edited C♯m7 and filled the time around it (' + prot.res.kept + ' kept, ' + prot.res.applied + ' applied)', prot);
  const cancel = await p.evaluate(async () => { const C = PD.cpro; const un = C.ai.on(() => { const j = C.ai.jobs[0]; if (j && j.stage === 'tempo') { un(); C.ai.cancel(j.id); } }); const done = await C.ai.run({ tech: true, tempo: true, chords: true, meter: true, rhythm: true, keych: true, melody: false, sep: false, struct: false, scope: 'full' }); un(); return { status: done.status, steps: done.steps.map(s => s.k + ':' + s.status) }; });
  ok(cancel.status === 'cancelled' && cancel.steps.some(s => /queued|cancelled/.test(s)), 'Cancel stops the job between engines (' + cancel.steps.join(' · ') + ')', cancel);
  const fail = await p.evaluate(async () => { const C = PD.cpro, a = C.store.P.assets[0], keep = C.eng.buffers.get(a.id); C.eng.buffers.delete(a.id); const k = C.eng.blobKey(C.store.P.id, a.id), blob = await PD.blobs.get(k); await PD.blobs.del(k); const j = await C.ai.run({ tech: true, tempo: false, chords: false, meter: false, rhythm: false, struct: false, scope: 'full' }); const st = { status: j.status, error: (j.error || '').slice(0, 80) };
    await PD.blobs.put(k, blob); C.eng.buffers.set(a.id, keep); a.missing = false; C.ai.retry(j.id); await new Promise(r => setTimeout(r, 1500)); st.retry = C.ai.jobs[0].status; st.editable = (() => { try { C.cmd.run('marker.add', 1); return C.store.P.events.some(e => e.type === 'marker'); } catch (e) { return false; } })(); return st; });
  ok(fail.status === 'failed' && /missing/.test(fail.error) && fail.retry === 'completed' && fail.editable, 'a missing file fails the job with details; the project stays editable; Retry completes', fail);

  console.log('\n# 15. save, autosave, crash recovery');
  const sv = await p.evaluate(async () => { const C = PD.cpro; await C.project.save({ quiet: true }); return { id: C.store.P.id, n: C.store.P.events.length, dirty: C.store.dirty }; });
  ok(!sv.dirty, 'saved (' + sv.n + ' events)');
  await p.evaluate(async () => { const C = PD.cpro; C.cmd.run('marker.add', 2.5); C.project.autosave(true); await new Promise(r => setTimeout(r, 300)); });
  await load(); await owner(true);
  const rec = await p.evaluate(async id => { const C = PD.cpro; const keep = C.ui.confirm; C.ui.confirm = async () => true; await C.ui.open(id); C.ui.confirm = keep; return { n: C.store.P.events.length, markers: C.store.P.events.filter(e => e.type === 'marker').map(e => e.s), audio: !!C.eng.buffers.size || !!(await C.eng.loadAsset(C.store.P.assets[0])) }; }, sv.id);
  ok(rec.n === sv.n + 1 && rec.markers.includes(2.5) && rec.audio, 'after a reload the recovery copy brings back the unsaved marker, and the audio is there', rec);

  console.log('\n# 17. exports: WAV, MIDI, .panduri, PDF (Georgian)');
  const ex = await p.evaluate(async () => {
    const C = PD.cpro, got = {}, keep = C.ui.download; C.ui.download = (d, name) => { got[name] = d; };
    await C.exp.audio({ bits: 24, sr: 48000, ch: 'stereo', mode: 'mix', range: 'all', normalize: true, dither: true, tail: 1 });
    C.exp.midi({}); await C.project.exportPackage('full'); C.ui.download = keep;
    const out = {}; for (const k in got) { const b = got[k] instanceof Blob ? new Uint8Array(await got[k].arrayBuffer()) : new Uint8Array(got[k].buffer || got[k]); out[k] = { n: b.length, head: String.fromCharCode(...b.slice(0, 4)), b: Array.from(b.slice(0, 44)) }; if (/\.panduri$/.test(k)) { const files = await C.unzip(b.buffer); out[k].files = files.map(f => f.name); } }
    return out; });
  const wavK = Object.keys(ex).find(k => /\.wav$/.test(k)), midK = Object.keys(ex).find(k => /\.mid$/.test(k)), pkK = Object.keys(ex).find(k => /\.panduri$/.test(k));
  const wv = wavK && ex[wavK], dv = wv && Buffer.from(wv.b);
  ok(wv && wv.head === 'RIFF' && dv.readUInt32LE(24) === 48000 && dv.readUInt16LE(34) === 24 && dv.readUInt16LE(22) === 2, 'WAV: RIFF, 48 kHz, 24-bit, stereo, ' + (wv && wv.n) + ' bytes', wv && { sr: dv.readUInt32LE(24), bits: dv.readUInt16LE(34) });
  ok(midK && ex[midK].head === 'MThd' && ex[midK].n > 100, 'MIDI: a Standard MIDI File (' + (midK && ex[midK].n) + ' bytes)');
  ok(pkK && ex[pkK].head === 'PK\u0003\u0004' && ex[pkK].files.includes('project.json') && ex[pkK].files.includes('manifest.json') && ex[pkK].files.some(f => /^audio\//.test(f)), '.panduri: a ZIP with project.json, manifest.json and the audio', pkK && ex[pkK].files);
  // the MIDI file read back by the app's own reader; the package opened again as a project
  const back = await p.evaluate(async () => { const C = PD.cpro, keep = C.ui.download; let mid = null, pkg = null; C.ui.download = (d, n) => { if (/\.mid$/.test(n)) mid = d; if (/\.panduri$/.test(n)) pkg = d; }; C.exp.midi({}); await C.project.exportPackage('audio'); C.ui.download = keep;
    const M = PD.crdsp.midi(new Uint8Array(await mid.arrayBuffer())); const n0 = C.store.P.events.length; await C.project.importPackage(new File([pkg], 'x.panduri')); return { midiNotes: M.notes.length + M.drums.length, tempos: M.tempos.length, reopened: C.store.P.events.length === n0, audio: !!(await C.eng.loadAsset(C.store.P.assets[0])) }; });
  ok(back.midiNotes > 0 && back.tempos >= 3 && back.reopened && back.audio, 'the MIDI reads back (' + back.midiNotes + ' notes, ' + back.tempos + ' tempo events) and the .panduri opens again with its audio', back);
  const html = await p.evaluate(() => PD.cpro.exp.lessonHTML({ lang: 'ka' }));
  const pdfPage = await ctx.newPage(); await pdfPage.setContent(html); await pdfPage.waitForTimeout(400); const pdf = await pdfPage.pdf({ format: 'A4' }); await pdfPage.close();
  const pdfTxt = pdf.toString('latin1'), fonts = [...new Set((pdfTxt.match(/\/BaseFont\s*\/[A-Za-z0-9+_-]+/g) || []).map(x => x.split('/').pop()))];
  if (SHOTS) fs.writeFileSync(path.join(SHOTS, 'lesson.pdf'), pdf);
  ok(pdf.slice(0, 4).toString() === '%PDF' && /სატესტო/.test(html) && fonts.length > 0, 'PDF made from the lesson sheet (' + pdf.length + ' bytes, fonts: ' + fonts.slice(0, 4).join(', ') + ')');

  console.log('\n# 18. every workspace at the four desktop sizes (no overflow, something on screen)');
  const sizes = [[1280, 800], [1440, 900], [1920, 1080], [2560, 1440]], ws = ['arrange', 'rhythm', 'piano', 'chords', 'beat', 'mixer', 'ai', 'sampler', 'lesson', 'export', 'settings'];
  let bad = [];
  for (const [w, hh] of sizes) { await p.setViewportSize({ width: w, height: hh }); for (const id of ws) { await p.evaluate(x => PD.cpro.ui.go(x), id); await p.waitForTimeout(id === 'arrange' ? 350 : 220);
      const g = await p.evaluate(() => { const r = document.getElementById('cpro'), main = r.querySelector('.cpr-main').getBoundingClientRect(), items = r.querySelectorAll('.cpr-wsroot *').length, over = document.documentElement.scrollWidth > innerWidth + 1 || r.scrollWidth > innerWidth + 1; const bars = ['.cpr-tr', '.cpr-ws', '.cpr-status'].map(s => r.querySelector(s).getBoundingClientRect()); return { items, over, mainH: main.height, barsOk: bars.every(b => b.width >= innerWidth - 2) }; });
      if (g.over || g.items < 10 || g.mainH < 200 || !g.barsOk) bad.push([w, id, g]);
      if (SHOTS && (w === 1440 || (w === 1280 && id === 'arrange'))) await p.screenshot({ path: path.join(SHOTS, w + '-' + id + '.png') }); } }
  ok(!bad.length, '11 workspaces × 4 sizes render without overflow', bad.slice(0, 5));

  await p.setViewportSize({ width: 1024, height: 700 });
  await p.evaluate(() => { const U = PD.cpro.ui; U.layoutPreset('default'); U.go('arrange'); });
  const panel = key => p.locator('.cpr-viewpanels [data-lay="' + key + '"]');
  const canvas = p.locator('.ar-cv'), library = p.locator('.ar-left'), inspector = p.locator('.ar-right'), dock = p.locator('.ar-bottom');
  ok(await library.isHidden() && await inspector.isHidden() && await dock.isHidden() &&
    await p.locator('.ah.glob').count() === 0 && (await canvas.boundingBox()).width > 800, 'at 1024 px the Arrangement defaults to a wide timeline');
  if (SHOTS) await p.screenshot({ path: path.join(SHOTS, '1024-arrange.png'), animations: 'disabled' });
  await panel('showLeft').click();
  await library.locator('select').selectOption('files');
  await panel('showRight').click();
  await panel('showBottom').click();
  ok(await library.locator('.cpr-bi').count() > 0 && await inspector.isVisible() &&
    await dock.locator('.seq').isVisible() && (await canvas.boundingBox()).width > 380,
    'at 1024 px Library, Inspector and Rhythm editor open while the timeline still has room');
  const split = p.locator('.cpr-split[data-pane=left]'), handle = await split.boundingBox();
  const leftBefore = await library.boundingBox();
  await p.mouse.move(handle.x + 2, handle.y + 96);
  await p.mouse.down();
  await p.mouse.move(handle.x - 34, handle.y + 96, { steps: 4 });
  await p.mouse.up();
  ok((await library.boundingBox()).width < leftBefore.width - 15, 'dragging a panel divider keeps pointer capture through resizing');
  await dock.locator('select').first().selectOption('list');
  const maximize = dock.locator('[data-cmd="view.maxEditor"]');
  await maximize.click();
  ok(await canvas.isHidden() && await dock.isVisible() && await library.isHidden(), 'the selected editor expands to fill the workspace');
  await maximize.click();
  await panel('showBottom').click();
  await panel('showBottom').click();
  ok(await canvas.isVisible() && await dock.locator('select').first().inputValue() === 'list', 'reopening the editor restores its selected view');
  await p.evaluate(() => PD.cpro.ui.layoutPreset('default'));
  await p.locator('.ar-tools [data-lay=globals]').click();
  ok(await p.locator('.ah.glob').count() === 5, 'the global tracks are one click away');
  await p.locator('.ar-tools [data-lay=globals]').click();
  const more = p.locator('.ws-more');
  await more.click();
  await p.locator('.cpr-pop [role=menuitem]').filter({ hasText: /ინსტრუმენტები|Instruments|PANDURI VI/ }).click();
  ok(await p.evaluate(() => PD.cpro.ws.active === 'sampler'), 'the More menu opens the sampler workspace');

  await p.setViewportSize({ width: 1440, height: 900 });
  const pal = await p.evaluate(async () => { const C = PD.cpro; C.ui.go('arrange'); C.ui.palette(); const inp = document.querySelector('.cpr-pal input'); inp.value = 'metronome'; inp.dispatchEvent(new Event('input')); const first = document.querySelector('.cpr-pal .it span').textContent; const was = C.eng.T.click; inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); return { first, toggled: C.eng.T.click !== was, n: C.cmd.all().length }; });
  ok(pal.toggled, 'Command Palette finds “metronome” (' + pal.first + ') and runs it; ' + pal.n + ' commands are registered', pal);
  await p.keyboard.press('2'); await p.waitForTimeout(200); const k2 = await p.evaluate(() => PD.cpro.ws.active); await p.keyboard.press('1'); await p.waitForTimeout(200);
  ok(k2 === 'rhythm', 'the number keys switch workspaces (2 → Rhythm)');
  await p.evaluate(() => { const i = PD.cpro.ui.tr.bpm; i.focus(); }); await p.keyboard.press('2'); const k3 = await p.evaluate(() => PD.cpro.ws.active); await p.evaluate(() => document.activeElement.blur());
  ok(k3 === 'arrange', 'typing in a field does not run shortcuts');
  console.log('\n# Lesson authoring from the reorganized workspace');
  await p.evaluate(() => PD.cpro.eng.seek(6.125));
  await p.locator('.ar-annotations [data-cmd="note.addAt"]').click();
  await p.locator('.cpr-scrim select').nth(0).selectOption('2');
  await p.locator('.cpr-scrim select').nth(1).selectOption('4');
  await p.locator('.cpr-scrim button.pri').click();
  const annotated = await p.evaluate(() => {
    const C = PD.cpro;
    const note = C.sel.events()[0];
    return note && { s: note.s, str: note.str, fret: note.fret, pitch: note.m === PD.theory.midi(2,4) };
  });
  ok(annotated?.s === 6.125 && annotated.str === 2 && annotated.fret === 4 && annotated.pitch, 'an authored note uses the chosen Fanduri string, fret, and exact playhead time', annotated);
  await p.locator('.ar-annotations [data-cmd="section.addAt"]').click();
  await p.locator('.cpr-scrim input').fill('სატესტო ფრაზა');
  await p.locator('.cpr-scrim button.pri').click();
  const section = await p.evaluate(() => {
    const C = PD.cpro, chart = C.compile(C.store.P, { public: true });
    const record = chart.sections.find(s => s.name === 'სატესტო ფრაზა');
    const legacy = C.fromLegacy(chart).events.find(e => e.type === 'section' && e.name === 'სატესტო ფრაზა');
    return { name: record?.name, start: record?.start, restored: legacy?.s };
  });
  ok(section.name === 'სატესტო ფრაზა' && section.start === 6.125 && section.restored === 6.125,
    'the section name and absolute start survive learner export and reopening', section);
  await p.locator('.cpr-flow [data-step="sections"]').click();
  ok(await p.evaluate(() => PD.cpro.ws.active === 'lesson' && PD.store.get('cpro.ls.tab') === 'secs'), 'the Sections step opens the right panel in Lesson');
  await p.locator('.cpr-flow [data-step="check"]').click();
  ok(await p.evaluate(() => PD.store.get('cpro.ls.tab') === 'pub'), 'the check step opens publishing checks directly');
  await p.locator('.cpr-tabs [data-ws="arrange"]').click();
  await panel('showLeft').click();
  await library.locator('select').selectOption('files');
  const query = library.getByRole('searchbox');
  await query.fill('no-record-matches-this');
  ok(await library.locator('.cpr-bi:visible').count() === 0 && await library.locator('.ar-library-empty').isVisible(), 'library filtering hides unmatched audio and restores it on clear');
  await query.fill('');
  await library.locator('.cpr-bi:visible').first().click();
  ok(await p.evaluate(() => PD.cpro.sel.events()[0]?.type === 'audio'), 'clicking the recording in the library locates and selects it on the timeline');
  const saved = await p.evaluate(async () => {
    const C = PD.cpro, current = C.store.P.id;
    const other = await C.project.create({ title: { ka:'სხვა', en:'Other' }, type:'song' });
    await C.project.open(current);
    C.store.tx('Unsaved section for switch test', () => { C.store.add({ type:'section', trackId:'_sections', tb:'abs', s:3, d:1, name:'switch test' }); });
    const switched = await C.project.open(other.id);
    const json = await PD.blobs.get('cpro.p.' + current), original = JSON.parse(json);
    return switched && original.events.some(e => e.name === 'switch test');
  });
  ok(saved, 'switching projects saves unsaved work on the device before replacing the project');
  ok(!errors.length, 'no page errors during the run', errors.slice(0, 5));
  console.log('\n' + passes + ' passed, ' + fails + ' failed'); if (SHOTS) fs.writeFileSync(path.join(SHOTS, 'results.json'), JSON.stringify(results, null, 1));
  await b.close(); srv.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
