/* Creator Pro — the fixes of 2026-12-01 (P0 / P1), with the real UI in Chromium on dist/app.
   node qa/cpro-p4.cjs      (build first: python3 build.py)
   · Transport: real mouse clicks on Play (a cold page, at 0 and at 2 s), Space, pause → resume, seek, Stop, loop, count-in,
     metronome, quick clicks; the audio clock and a real signal.
   · Save: create / rev 1 → rev 2 → rev 3, an existing rev 1, a stale revision (conflict), two quick saves with a slow
     server, an edit during a save, another project opened during a save, a failing disk, offline → online, crash recovery.
   · Publish: one publish for a double click, the exact saved revision, no DAW project in the learner copy, the recording
     checked (missing / too big) before anything is written, a failed account save stops it.
   · Beat Mapping: the grid line at 5/8 → 4/4, drag / click / Esc / pointercancel, one Undo step, typed time / BBT with
     errors, the detection preview, AI vs manual vs locked, the audio unchanged and ticks following the grid. */
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium } = require(path.join(__dirname, '..', 'node_modules', 'playwright'));
const ROOT = path.join(__dirname, '..', '..', '..'), APPU = '/panduri/source/dist/app/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.wav': 'audio/wav', '.wasm': 'application/wasm', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u.endsWith('/') ? u + 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let fails = 0, passes = 0;
const ok = (c, m, x) => { if (c) { passes++; console.log('  ✓ ' + m); } else { fails++; console.log('  ✗ ' + m + (x !== undefined ? ' — ' + JSON.stringify(x).slice(0, 600) : '')); } };
const only = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7);
const want = k => !only || only.split(',').includes(k);

/* the account, as the SQL functions behave (owner only, revisions, conflicts), with switches for delay and failures */
function fakeServer() {
  const S = window.__srv = { d: {}, l: {}, v: [], files: {}, calls: [], delay: 0, fail: null };
  const wait = () => new Promise(r => setTimeout(r, S.delay));
  const strip = d => { const o = JSON.parse(JSON.stringify(d)); ['analysis', 'review', 'assets', 'edited', 'wip', 'private'].forEach(k => delete o[k]); return o; };
  const db = {
    async rpc(fn, a) {
      S.calls.push({ fn, base: a.p_base_rev, id: a.p_id, hasPro: !!(a.p_draft && a.p_draft.pro) }); await wait();
      if (S.fail && S.fail(fn, a)) { const e = S.fail(fn, a); throw e; }
      const id = a.p_id;
      if (fn === 'creator_create') { if (S.d[id]) { const e = new Error('exists'); e.code = '23505'; throw e; } S.d[id] = { id, draft: a.p_draft, rev: 1, updated_at: new Date().toISOString() }; S.l[id] = { id }; return 1; }
      if (fn === 'song_lesson_save') { const d = S.d[id]; if (d && a.p_base_rev != null && a.p_base_rev !== d.rev) { const e = new Error('conflict'); e.code = '40001'; throw e; } const rev = (d ? d.rev : 0) + 1; S.d[id] = { id, draft: a.p_draft, rev, updated_at: new Date().toISOString() }; S.l[id] = S.l[id] || { id }; return rev; }
      if (fn === 'song_lesson_publish') { const d = S.d[id]; S.l[id] = Object.assign(S.l[id] || { id }, { published: strip(d.draft), published_rev: d.rev }); return d.rev; }
      if (fn === 'song_lesson_set_audio') { S.l[id] = Object.assign(S.l[id] || { id }, { audio_path: a.p_path }); return null; }
      return null;
    },
    async select(table, q) { await wait(); if (S.fail && S.fail('select:' + table, q)) throw S.fail('select:' + table, q); if (table === 'song_lesson_drafts') return Object.values(S.d).filter(d => !q.id || q.id === 'eq.' + d.id).map(d => JSON.parse(JSON.stringify(d))); if (table === 'song_lessons') return Object.values(S.l).filter(l => l.published).map(l => ({ id: l.id, published: l.published, published_rev: l.published_rev, audio_path: l.audio_path || null, categories: null })); return []; },
    insert: async () => null, update: async () => null, upsert: async () => null, remove: async () => null
  };
  const storage = { async upload(p, b, prog, bucket) { S.calls.push({ fn: 'upload:' + bucket, path: p }); await wait(); if (S.fail && S.fail('upload', p)) throw S.fail('upload', p); S.files[bucket + ':' + p] = b; return p; }, async read(p, bucket) { if (!S.files[bucket + ':' + p]) throw new Error('http-404'); return S.files[bucket + ':' + p]; }, async urls() { return {}; }, async remove() { return null; }, url: () => null };
  PD.cloud.db = db; PD.cloud.storage = storage;
  Object.defineProperty(PD.cloud, 'configured', { get: () => true, configurable: true });
  Object.defineProperty(PD.cloud, 'isOwner', { get: () => true, configurable: true }); Object.defineProperty(PD.cloud, 'user', { get: () => ({ id: 'owner' }), configurable: true });
}
const sig = () => { const sr = 44100, N = sr * 12, L = new Float32Array(N); for (let i = 0; i < N; i++) { const x = i / sr; L[i] = .3 * Math.exp(-((x * 2) % 1) * 9) * Math.sin(2 * Math.PI * 220 * x); } return { sr, L }; };

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port + APPU;
  const open = async (b, o) => {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block' }); await ctx.route(/supabase\.co|googleapis|gstatic/, r => r.abort());
    const p = await ctx.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(e.message));
    await p.addInitScript(() => { for (const [k, v] of [['lang', 'ka'], ['language.chosen', true], ['onboarded', true], ['intro.done', true], ['first.done', true]]) localStorage.setItem('pd2:' + k, JSON.stringify(v)); });
    await p.goto(base + 'index.html', { waitUntil: 'commit' }); await p.waitForFunction(() => window.PD && PD.cpro && PD.cpro.ui && PD.app, null, { timeout: 60000 }); await p.waitForTimeout(300);
    await p.evaluate(fakeServer);
    if (o && o.project !== false) await p.evaluate(async ({ title, sig }) => {
      document.querySelectorAll('.ag, .ob, .ob-back').forEach(x => x.remove());
      const sr = 44100, N = sr * 12, L = new Float32Array(N); for (let i = 0; i < N; i++) { const x = i / sr; L[i] = .3 * Math.exp(-((x * 2) % 1) * 9) * Math.sin(2 * Math.PI * 220 * x); }
      await PD.cpro.ui.open(); document.querySelector('.cpr-scrim') && document.querySelector('.cpr-scrim').remove();
      await PD.cpro.project.create({ title: { ka: title, en: title }, bpm: 120, type: 'song', sig: sig || { bar: 0, num: 4, den: 4 }, files: [new File([PD.cpro.eng.wav({ ch: [L, L], sr }, { bits: 16 })], 'p4.wav', { type: 'audio/wav' })] });
    }, { title: (o && o.title) || 'P4', sig: o && o.sig });
    await p.waitForTimeout(600); return p;
  };
  const clock = p => p.evaluate(() => ({ v: document.querySelector('.cpr-tr .cpr-clock input').value, s: PD.cpro.parseTime(document.querySelector('.cpr-tr .cpr-clock input').value), playing: PD.cpro.eng.T.playing, label: document.querySelector('.cpr-tr button.play').getAttribute('aria-label'), pressed: document.querySelector('.cpr-tr button.play').getAttribute('aria-pressed'), ctx: PD.cpro.eng.raw && PD.cpro.eng.raw.state }));
  const clickPlay = async p => { const b = await p.locator('.cpr-tr button.play').boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); };

  if (want('transport')) {
    console.log('\n# Transport: a cold page without autoplay permission — the first mouse click on Play');
    const cold = await chromium.launch(); const pc = await open(cold, { title: 'cold' });
    const st0 = await clock(pc); await clickPlay(pc); await pc.waitForTimeout(1400); const st1 = await clock(pc);
    ok(st1.playing && st1.s > .8 && st1.ctx === 'running', 'context ' + st0.ctx + ' before → one click → ' + st1.ctx + ', clock ' + st1.v, [st0, st1]);
    ok(st1.label && /პაუზა|Pause/.test(st1.label) && st1.pressed === 'true', 'the button now says “' + st1.label + '” (aria-pressed ' + st1.pressed + ')', st1);
    // the first start: the project browser is up, and a project comes in another way (a dropped file, a command) —
    // the browser must not stay over it, swallowing every click on Play (Space still worked: the keyboard went past it)
    const pb = await open(cold, { project: false });
    const b0 = await pb.evaluate(async () => { document.querySelectorAll('.ag, .ob, .ob-back').forEach(x => x.remove()); await PD.cpro.ui.open(); await new Promise(r => setTimeout(r, 400)); return document.querySelectorAll('.cpr-scrim').length; });
    await pb.evaluate(async () => { const sr = 44100, L = new Float32Array(sr * 6); for (let i = 0; i < L.length; i++) L[i] = .3 * Math.exp(-((i / sr * 2) % 1) * 9) * Math.sin(i / 20); await PD.cpro.project.create({ title: { ka: 'ჩაგდებული', en: 'dropped' }, bpm: 120, type: 'song', files: [new File([PD.cpro.eng.wav({ ch: [L], sr }, { bits: 16 })], 'drop.wav', { type: 'audio/wav' })] }); });
    await pb.waitForTimeout(500); const b1 = await pb.evaluate(() => document.querySelectorAll('.cpr-scrim').length);
    await clickPlay(pb); await pb.waitForTimeout(1200); const b2 = await clock(pb); await clickPlay(pb);
    ok(b0 === 1 && b1 === 0 && b2.playing !== undefined && b2.s > .8, 'first start: the project browser was up (' + b0 + '), a project came in another way → it closed (' + b1 + ' left) and a mouse click on Play plays (' + b2.v + ')', { b0, b1, b2 });
    await cold.close();

    const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); const p = await open(b, { title: 'transport' });
    console.log('\n# Transport with the mouse and the keyboard');
    await clickPlay(p); await p.waitForTimeout(1100); const a1 = await clock(p); await clickPlay(p); await p.waitForTimeout(150); const a2 = await clock(p);
    ok(a1.playing && a1.s >= .9 && a1.s < 1.4, 'click Play at 0 → ' + a1.v + ' after 1.1 s', a1);
    ok(!a2.playing && /დაკვრა|Play/.test(a2.label), 'click again → paused at ' + a2.v + ', the button says “' + a2.label + '”', a2);
    await p.click('.cpr-tr .cpr-clock input'); await p.keyboard.press('Meta+A'); await p.keyboard.type('00:02.000'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
    const a3 = await clock(p); await clickPlay(p); await p.waitForTimeout(1100); const a4 = await clock(p);
    ok(Math.abs(a3.s - 2) < .002 && a4.playing && a4.s >= 2.9 && a4.s < 3.4, 'typed 00:02.000 → click Play → ' + a4.v, [a3, a4]);
    await p.keyboard.press('Space'); await p.waitForTimeout(400); const a5 = await clock(p);
    ok(!a5.playing, 'Space with the Play button focused pauses once (no second toggle from the button) — ' + a5.v, a5);
    await p.keyboard.press('Space'); await p.waitForTimeout(800); const a6 = await clock(p); await p.keyboard.press('Space'); await p.waitForTimeout(100);
    ok(a6.playing && a6.s > a5.s + .5 && a6.s < a5.s + 1.2, 'Space again resumes from ' + a5.v + ' → ' + a6.v, [a5, a6]);
    const sig1 = await p.evaluate(async () => { const C = PD.cpro, E = C.eng, tr = C.store.P.tracks.find(t => t.kind === 'audio'); E.seek(0); E.play(); let peak = -Infinity, c0 = E.raw.currentTime, w0 = performance.now(); for (let i = 0; i < 10; i++) { await new Promise(r => setTimeout(r, 100)); const m = E.meter(tr.id); if (m) peak = Math.max(peak, m.peak[0]); } const dc = E.raw.currentTime - c0, dw = (performance.now() - w0) / 1000; E.pause(); return { peak, dc, dw }; });
    ok(sig1.peak > -30 && Math.abs(sig1.dc - sig1.dw) < .15, 'a real signal on the track meter (' + sig1.peak.toFixed(1) + ' dBFS); the audio clock moved ' + sig1.dc.toFixed(2) + ' s in ' + sig1.dw.toFixed(2) + ' s', sig1);
    await p.evaluate(() => PD.cpro.eng.seek(3)); await clickPlay(p); await p.waitForTimeout(700); await p.locator('.cpr-tr button[data-cmd="transport.stop"]').click(); await p.waitForTimeout(100); const s1 = await clock(p);
    await p.locator('.cpr-tr button[data-cmd="transport.stop"]').click(); await p.waitForTimeout(100); const s2 = await clock(p);
    ok(!s1.playing && Math.abs(s1.s - 3) < .002 && Math.abs(s2.s) < .002, 'Stop → back to where play started (' + s1.v + '), Stop again → ' + s2.v, [s1, s2]);
    await p.evaluate(() => { PD.cpro.eng.seek(5); }); await p.locator('.cpr-tr button[data-cmd="transport.start"]').click(); await p.waitForTimeout(80); const s3 = await clock(p);
    ok(Math.abs(s3.s) < .002, 'Return to start → ' + s3.v);
    const lp = await p.evaluate(async () => { const E = PD.cpro.eng; E.setLoop(1, 2, true); E.seek(1); E.play(); await new Promise(r => setTimeout(r, 2600)); const q = E.position(); E.pause(); E.setLoop(null, null, false); return q; });
    ok(lp >= 1 && lp <= 2, 'loop 1–2 s holds after 2.6 s of playing: ' + lp.toFixed(3));
    const ci = await p.evaluate(async () => { const C = PD.cpro, E = C.eng; E.seek(4); E.play({ countIn: 1 }); await new Promise(r => setTimeout(r, 300)); const a = { pre: E.T.preRoll, pos: E.position() }; await new Promise(r => setTimeout(r, 2200)); const b = E.position(); E.pause(); return { a, b }; });
    ok(ci.a.pre > 1.9 && ci.a.pos < 4 && ci.b > 4, 'count-in of one bar (' + ci.a.pre.toFixed(2) + ' s): the playhead is before 4 s during it (' + ci.a.pos.toFixed(2) + '), past it after (' + ci.b.toFixed(2) + ')', ci);
    const mt = await p.evaluate(async () => { const C = PD.cpro, E = C.eng; const tr = C.store.P.tracks.find(t => t.kind === 'audio'); C.store.tx('mute', () => C.store.setTrack(tr.id, { mute: true })); await p4sleep(50); E.setClick(true); E.seek(0); E.play(); let pk = -Infinity; for (let i = 0; i < 12; i++) { await p4sleep(100); const m = E.meter('master'); if (m) pk = Math.max(pk, m.peak[0]); } E.pause(); E.setClick(false); C.store.tx('unmute', () => C.store.setTrack(tr.id, { mute: false })); return pk; function p4sleep(ms) { return new Promise(r => setTimeout(r, ms)); } });
    ok(mt > -40, 'metronome alone (the audio muted) reaches the master: ' + mt.toFixed(1) + ' dBFS');
    for (let i = 0; i < 5; i++) { await clickPlay(p); await p.waitForTimeout(60); } await p.waitForTimeout(500); const q5 = await clock(p);
    ok(q5.playing && !(await p.evaluate(() => !!PD.cpro.eng.T.starting)), 'five quick clicks → playing (odd count), no start left pending — ' + q5.v, q5);
    await clickPlay(p);
    ok(!p.errors.length, 'no page errors', p.errors);
    await b.close();
  }

  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  if (want('save')) {
    console.log('\n# Save: the account revision follows every save');
    const p = await open(b, { title: 'save' });
    const r1 = await p.evaluate(async () => { const C = PD.cpro, S = C.store, srv = window.__srv; const id = S.P.id; const after = []; S.tx('e1', () => S.setPath('meta.genre', 'a', 'meta')); await C.project.save({ quiet: true }); after.push(srv.d[id].rev); S.tx('e2', () => S.setPath('meta.genre', 'b', 'meta')); await C.project.save({ quiet: true }); after.push(srv.d[id].rev); return { id, calls: srv.calls.filter(c => /create|save/.test(c.fn)).map(c => c.fn + (c.base != null ? '(' + c.base + ')' : '')), after, genre: srv.d[id].draft.pro.meta.genre, chip: document.querySelector('.cpr-title .cl').textContent, dirty: S.dirty }; });
    ok(r1.calls.join(' → ') === 'creator_create → song_lesson_save(1) → song_lesson_save(2)' && r1.after.join() === '2,3' && r1.genre === 'b', 'create → rev 1, save → rev 2, save → rev 3: ' + r1.calls.join(' → ') + '; the account holds the last edit', r1);
    ok(/3/.test(r1.chip) && !r1.dirty, 'the title shows the account state separately: “' + r1.chip + '”', r1.chip);
    console.log('\n# an existing project at rev 1 (made on another computer) is updated, not skipped');
    const r2 = await p.evaluate(async () => { const C = PD.cpro, S = C.store, srv = window.__srv; const Q = C.newProject({ title: { ka: 'სხვა', en: 'Other' }, bpm: 90, type: 'song' }); Q.id = 'cr-other-' + Date.now().toString(36); Q.updated = Date.now(); srv.d[Q.id] = { id: Q.id, draft: Object.assign(C.compile(Q), { pro: Q }), rev: 1, updated_at: new Date().toISOString() }; srv.calls.length = 0;
      await C.project.open(Q.id, { noRecover: true }); S.tx('e', () => S.setPath('meta.genre', 'x', 'meta')); await C.project.save({ quiet: true }); return { calls: srv.calls.filter(c => /create|save/.test(c.fn)).map(c => c.fn + '(' + c.base + ')'), rev: srv.d[Q.id].rev, genre: srv.d[Q.id].draft.pro.meta.genre, id: Q.id }; });
    ok(r2.calls.join() === 'song_lesson_save(1)' && r2.rev === 2 && r2.genre === 'x', 'opened at rev 1 → saved as rev 2 (' + r2.calls.join() + ')', r2);
    console.log('\n# a stale revision: another device saved meanwhile');
    const r3 = await p.evaluate(async () => { const C = PD.cpro, S = C.store, srv = window.__srv, id = S.P.id; srv.d[id].rev = 7; srv.d[id].draft.pro.meta.genre = 'other device'; srv.calls.length = 0; S.tx('e', () => S.setPath('meta.genre', 'mine', 'meta')); const okL = await C.project.save({ quiet: true }); const sy = C.project.syncOf(); const raw = await PD.blobs.get('cpro.p.' + id); return { okL, state: sy.state, server: sy.server, srvGenre: srv.d[id].draft.pro.meta.genre, localGenre: JSON.parse(raw).meta.genre, chip: document.querySelector('.cpr-title .cl').textContent, toast: (document.querySelector('.cpr-toast') || {}).textContent, dirty: S.dirty }; });
    ok(r3.okL && r3.state === 'conflict' && r3.srvGenre === 'other device' && r3.localGenre === 'mine' && !r3.dirty, 'conflict: the account copy is untouched (rev 7), mine is saved on this computer; chip “' + r3.chip + '”', r3);
    ok(/7/.test(r3.toast || '') && /2/.test(r3.toast || ''), 'the message says what is behind: “' + (r3.toast || '').slice(0, 140) + '…”', r3.toast);
    const r3b = await p.evaluate(async () => { const C = PD.cpro, srv = window.__srv, id = C.store.P.id; const pr = C.project.resolve(); await new Promise(r => setTimeout(r, 300)); const btn = [...document.querySelectorAll('.cpr-dlg footer button, .cpr-modal footer button, footer button')].find(x => /ჩემი დარჩეს|Keep mine/.test(x.textContent)); btn && btn.click(); await pr; return { rev: srv.d[id].rev, genre: srv.d[id].draft.pro.meta.genre, state: C.project.syncOf().state, found: !!btn }; });
    ok(r3b.found && r3b.rev === 8 && r3b.genre === 'mine' && r3b.state === 'synced', '“Keep mine” after reading the conflict → the account gets rev 8 with my edit', r3b);
    console.log('\n# two quick saves with a slow server, an edit made during a save, another project opened during a save');
    const r4 = await p.evaluate(async () => { const C = PD.cpro, S = C.store, srv = window.__srv, id = S.P.id; srv.delay = 400; srv.calls.length = 0; S.tx('e', () => S.setPath('meta.genre', 'q1', 'meta')); const a = C.project.save({ quiet: true }), b2 = C.project.save({ quiet: true }); const r = await Promise.all([a, b2]); srv.delay = 0; return { r, calls: srv.calls.filter(c => /save/.test(c.fn)).map(c => c.base), rev: srv.d[id].rev }; });
    ok(r4.r.every(Boolean) && r4.calls.join() === '8,9' && r4.rev === 10, 'the second save waits for the first and uses its revision: bases ' + r4.calls.join(', ') + ' → rev ' + r4.rev, r4);
    const r5 = await p.evaluate(async () => { const C = PD.cpro, S = C.store, srv = window.__srv, id = S.P.id; srv.delay = 500; S.tx('e', () => S.setPath('meta.genre', 'before', 'meta')); const sv = C.project.save({ quiet: true }); await new Promise(r => setTimeout(r, 60)); S.tx('during', () => S.setPath('meta.genre', 'during', 'meta')); await sv; srv.delay = 0; await C.project.autosave(true); const rec = PD.store.get('cpro.recovery', {})[id]; const rc = await PD.blobs.get('cpro.r.' + id); return { dirty: S.dirty, saved: JSON.parse(await PD.blobs.get('cpro.p.' + id)).meta.genre, acct: srv.d[id].draft.pro.meta.genre, rec: !!rec, recGenre: rc && JSON.parse(rc).meta.genre }; });
    ok(r5.dirty && r5.saved === 'before' && r5.acct === 'before' && r5.rec && r5.recGenre === 'during', 'an edit made during the save stays “unsaved” (the snapshot written is “before”), and its recovery copy is kept', r5);
    const r6 = await p.evaluate(async ({ other }) => { const C = PD.cpro, S = C.store, srv = window.__srv, A = S.P.id; srv.delay = 500; S.tx('e', () => S.setPath('meta.genre', 'A-edit', 'meta')); const sv = C.project.save({ quiet: true }); await new Promise(r => setTimeout(r, 50)); await C.project.open(other, { noRecover: true }); const B = S.P.id; S.tx('b', () => S.setPath('meta.genre', 'B-edit', 'meta')); await sv; srv.delay = 0; return { B, A, bDirty: S.dirty, aAcct: srv.d[A].draft.pro.meta.genre, bAcct: srv.d[B].draft.pro.meta.genre }; }, { other: r1.id });
    ok(r6.A !== r6.B && r6.bDirty && r6.aAcct === 'A-edit' && r6.bAcct === 'b', 'A finished saving after B was opened: A in the account has its edit, B stays unsaved (its edit not taken by A’s save)', r6);
    console.log('\n# the disk fails; the network fails and comes back');
    const r7 = await p.evaluate(async () => { const C = PD.cpro, S = C.store, put = PD.blobs.put; PD.blobs.put = async (k, v) => { if (/^cpro\.p\./.test(k)) throw new Error('QuotaExceededError'); return put(k, v); }; S.tx('e', () => S.setPath('meta.genre', 'disk', 'meta')); const r = await C.project.save({ quiet: true }); PD.blobs.put = put; return { r, dirty: S.dirty, st: document.querySelector('.cpr-title .st').textContent, toast: (document.querySelector('.cpr-toast') || {}).textContent }; });
    ok(!r7.r && r7.dirty && /⚠/.test(r7.st) && /Quota/.test(r7.toast || ''), 'a failing disk: Save reports “' + (r7.toast || '').slice(0, 90) + '…”, the project stays unsaved', r7);
    const r8 = await p.evaluate(async () => { const C = PD.cpro, S = C.store, srv = window.__srv, id = S.P.id; const rev0 = srv.d[id].rev; srv.fail = fn => /save|create/.test(fn) ? new TypeError('Failed to fetch') : null; S.tx('e', () => S.setPath('meta.genre', 'offline', 'meta')); const r = await C.project.save({ quiet: true }); const off = C.project.syncOf().state; srv.fail = null; window.dispatchEvent(new Event('online')); for (let i = 0; i < 30 && C.project.syncOf().state !== 'synced'; i++) await new Promise(r2 => setTimeout(r2, 100)); return { r, off, on: C.project.syncOf().state, rev0, rev: srv.d[id].rev, genre: srv.d[id].draft.pro.meta.genre, dirty: S.dirty }; });
    ok(r8.r && r8.off === 'offline' && r8.on === 'synced' && r8.rev === r8.rev0 + 1 && r8.genre === 'offline' && !r8.dirty, 'offline: saved here, account waits (' + r8.off + '); back online → retried by itself → rev ' + r8.rev, r8);
    console.log('\n# crash recovery: an edit after the last save survives a reload');
    const pid = await p.evaluate(async () => { const C = PD.cpro, S = C.store; await C.project.save({ quiet: true }); S.tx('late', () => S.setPath('meta.genre', 'after-save', 'meta')); await new Promise(r => setTimeout(r, 1700)); await new Promise(r => setTimeout(r, 400)); return S.P.id; });
    const srvState = await p.evaluate(() => JSON.stringify(window.__srv.d));
    await p.reload(); await p.waitForFunction(() => window.PD && PD.cpro && PD.cpro.ui, null, { timeout: 60000 }); await p.waitForTimeout(300);
    await p.evaluate(fakeServer); await p.evaluate(s => { window.__srv.d = JSON.parse(s); }, srvState);
    const r9 = await p.evaluate(async id => { document.querySelectorAll('.ag, .ob, .ob-back').forEach(x => x.remove()); const C = PD.cpro; const o = C.ui.open(); await new Promise(r => setTimeout(r, 900)); const btn = [...document.querySelectorAll('footer button')].find(x => /აღდგენა|Restore/.test(x.textContent)); const q = !!btn; btn && btn.click(); await o; await new Promise(r => setTimeout(r, 300)); return { asked: q, genre: C.store.P && C.store.P.meta.genre, id: C.store.P && C.store.P.id }; }, pid);
    ok(r9.asked && r9.genre === 'after-save' && r9.id === pid, 'after the reload the recovery copy is offered and restores the last edit (“' + r9.genre + '”)', r9);
    const r10 = await p.evaluate(async () => { const C = PD.cpro, S = C.store; S.tx('again', () => S.setPath('meta.genre', 'reopened-edit', 'meta')); await new Promise(r => setTimeout(r, 2200)); return !!PD.store.get('cpro.recovery', {})[S.P.id]; });
    ok(r10, 'a project reopened in a new session writes its recovery copy again (the old flag saved inside the project switched it off)');
    const r11 = await p.evaluate(async () => { const C = PD.cpro, srv = window.__srv, old = C.store.P.id; srv.delay = 600; const op = C.project.open(old, { noRecover: true }); await new Promise(r => setTimeout(r, 50)); await C.project.create({ title: { ka: 'ახალი', en: 'New' }, bpm: 100, type: 'song' }); const fresh = C.store.P.id; const res = await op; srv.delay = 0; return { old, fresh, now: C.store.P.id, openResult: res, events: C.store.P.events.length }; });
    ok(r11.now === r11.fresh && r11.fresh !== r11.old && r11.openResult === false && r11.events === 0, 'an older project still opening (slow server) does not replace a project created meanwhile', r11);
    ok(!p.errors.length, 'no page errors', p.errors); await p.context().close();
  }

  if (want('publish')) {
    console.log('\n# Publish');
    const p = await open(b, { title: 'publish' });
    const setup = await p.evaluate(async () => { const C = PD.cpro, S = C.store; S.tx('content', () => { const ct = S.P.tracks.find(t => t.kind === 'chords') || S.addTrack({ kind: 'chords', tb: 'mus' }); S.add({ type: 'chord', trackId: ct.id, tb: 'abs', s: 0, d: 2, name: 'Am' }); S.add({ type: 'section', trackId: '_sections', tb: 'abs', s: 0, d: 4, name: 'A', kind: 'verse' }); S.setPath('meta.title', { ka: 'გამოქვეყნება', en: 'Publish' }); S.setPath('meta.cats', ['songs']); }); await C.project.save({ quiet: true }); window.__srv.calls.length = 0; return C.lesson.validate().filter(x => x.lvl === 'err').map(x => x.key); });
    const pub = await p.evaluate(async () => { const C = PD.cpro, srv = window.__srv, okC = C.ui.confirm; C.ui.confirm = async () => true; const a = C.lesson.publish(), b2 = C.lesson.publish(); const r = await Promise.all([a, b2]); C.ui.confirm = okC; const id = C.store.P.id; return { r, same: a === b2, pubs: srv.calls.filter(c => c.fn === 'song_lesson_publish').length, saveNoPro: srv.calls.filter(c => c.fn === 'song_lesson_save').map(c => c.hasPro), prev: srv.l[id].published_rev, hasPro: 'pro' in srv.l[id].published, draftHasPro: !!srv.d[id].draft.pro, status: C.store.P.lesson.status, pubRev: C.store.P.lesson.publishedRev }; });
    ok(!setup.length, 'the lesson validates (' + (setup.join(',') || 'no errors') + ')', setup);
    ok(pub.same && pub.pubs === 1 && pub.r.every(Boolean), 'a double click publishes once (' + pub.pubs + ' call)', pub);
    ok(pub.saveNoPro[0] === false && !pub.hasPro && pub.draftHasPro && pub.prev === pub.pubRev, 'the published copy is the saved revision ' + pub.prev + ' without the DAW project; the draft gets it back afterwards', pub);
    const pa = await p.evaluate(async () => { const C = PD.cpro, S = C.store, srv = window.__srv; S.tx('rights', () => { S.setPath('meta.rights', true); S.setPath('lesson.publishAudio', true, 'meta'); }); const a = S.P.assets.find(x => x.main); const keep = await PD.blobs.get(C.eng.blobKey(S.P.id, a.id)); await PD.blobs.del(C.eng.blobKey(S.P.id, a.id)); const keepF = Object.assign({}, srv.files); Object.keys(srv.files).forEach(k => delete srv.files[k]); srv.calls.length = 0; const okC = C.ui.confirm; C.ui.confirm = async () => true;
      const run = C.lesson.publish(); await new Promise(r => setTimeout(r, 300)); const dlg = [...document.querySelectorAll('.cpr-dlg, [role=dialog]')].map(x => x.textContent).join(' '); const cancel = [...document.querySelectorAll('footer button')].find(x => /გაუქმება|Cancel/.test(x.textContent)); cancel && cancel.click(); const r = await run;
      await PD.blobs.put(C.eng.blobKey(S.P.id, a.id), new Blob([new Uint8Array(51 * 1048576)], { type: 'audio/wav' })); const run2 = C.lesson.publish(); await new Promise(r2 => setTimeout(r2, 300)); const dlg2 = [...document.querySelectorAll('.cpr-dlg, [role=dialog]')].map(x => x.textContent).join(' '); [...document.querySelectorAll('footer button')].find(x => /გაუქმება|Cancel/.test(x.textContent)).click(); const r2 = await run2;
      await PD.blobs.put(C.eng.blobKey(S.P.id, a.id), keep); Object.assign(srv.files, keepF); srv.calls.length = 0; const r3 = await C.lesson.publish(); C.ui.confirm = okC; const order = srv.calls.map(c => c.fn).filter(f => /upload|publish|set_audio/.test(f)); const id = S.P.id;
      return { r, r2, r3, missing: /ვერ მოიძებნა|not on this computer/.test(dlg), big: /50 MB/.test(dlg2) && /51/.test(dlg2), noPubOnCancel: true, order, audio: srv.l[id].audio_path, status: S.P.lesson.publishedAudio }; });
    ok(!pa.r && pa.missing && !pa.r2 && pa.big, 'the recording is checked before anything is written: missing → said so; 51 MB → “limit 50 MB”; cancelled = nothing published', pa);
    ok(pa.r3 && pa.order.join(' → ') === 'upload:lesson-audio → song_lesson_publish → song_lesson_set_audio' && /\.wav$/.test(pa.audio || ''), 'with the recording: ' + pa.order.join(' → '), pa);
    const pf = await p.evaluate(async () => { const C = PD.cpro, S = C.store, srv = window.__srv; S.tx('e', () => S.setPath('meta.genre', 'z', 'meta')); srv.fail = fn => fn === 'song_lesson_save' ? Object.assign(new Error('boom 500'), { code: 'XX000' }) : null; srv.calls.length = 0; const okC = C.ui.confirm; C.ui.confirm = async () => true; const r = await C.lesson.publish(); C.ui.confirm = okC; srv.fail = null; return { r, pubs: srv.calls.filter(c => c.fn === 'song_lesson_publish').length, toast: (document.querySelector('.cpr-toast') || {}).textContent }; });
    ok(!pf.r && pf.pubs === 0 && /boom 500/.test(pf.toast || ''), 'the account save fails → publishing stops before the server publishes, with the reason: “' + (pf.toast || '').slice(0, 100) + '…”', pf);
    ok(!p.errors.length, 'no page errors', p.errors); await p.context().close();
  }

  if (want('beat')) {
    console.log('\n# Beat Mapping: the grid line hit is the line drawn (5/8 → 4/4 at 120 BPM)');
    const p = await open(b, { title: 'beat', sig: { bar: 0, num: 5, den: 8, groups: [3, 2] } });
    await p.evaluate(() => { const C = PD.cpro, S = C.store; S.tx('sig', () => S.tempo(M => { M.sigs = [{ bar: 0, num: 5, den: 8, groups: [3, 2] }, { bar: 1, num: 4, den: 4 }]; M.rebuild(); })); C.ui.go('beat'); });
    await p.waitForTimeout(700);
    const n1 = await p.evaluate(() => { const C = PD.cpro, T = C.tm, s = T.ticksToSeconds(2400), q = C.beat.near(s), bt = T.beatTicks(T.sigAtTk(T.secondsToTicks(s))); return { s, tk: q.tk, lvl: q.lvl, old: Math.round(T.secondsToTicks(s) / bt) * bt }; });
    ok(Math.abs(n1.s - 1.25) < 1e-6 && n1.tk === 2400 && n1.lvl === 0, 'the bar line at ' + n1.s + ' s is tick ' + n1.tk + ' (bar start); the old rounding gave ' + n1.old, n1);
    const geo = await p.evaluate(() => { const cv = document.querySelector('.cpr-wsroot canvas'), r = cv.getBoundingClientRect(), BM = PD.cpro.beatSel; BM.x0 = 0; BM.pps = 400; return { left: r.left, top: r.top, w: r.width, h: r.height }; }); await p.waitForTimeout(150);
    const X = s => geo.left + s * 400, Y = geo.top + geo.h / 2;
    const undo0 = await p.evaluate(() => PD.cpro.store.history().undo.length);
    await p.mouse.click(X(1.25), Y); await p.waitForTimeout(120);
    const c1 = await p.evaluate(() => ({ n: PD.cpro.tm.anchors.length, u: PD.cpro.store.history().undo.length }));
    ok(c1.n === 0 && c1.u === undo0, 'a click on the line without moving changes nothing (anchors ' + c1.n + ', undo steps ' + (c1.u - undo0) + ')', c1);
    await p.mouse.move(X(1.25), Y); await p.mouse.down(); await p.mouse.move(X(1.25) + 20, Y, { steps: 4 }); await p.mouse.move(X(1.25) + 40, Y, { steps: 4 }); await p.keyboard.press('Escape'); await p.mouse.up(); await p.waitForTimeout(100);
    const c2 = await p.evaluate(() => ({ n: PD.cpro.tm.anchors.length, u: PD.cpro.store.history().undo.length, s: PD.cpro.tm.ticksToSeconds(2400) }));
    ok(c2.n === 0 && c2.u === undo0 && Math.abs(c2.s - 1.25) < 1e-9, 'Esc during the drag puts it back (bar 2 still at ' + c2.s + ' s, no undo step)', c2);
    await p.mouse.move(X(1.25), Y); await p.mouse.down(); await p.mouse.move(X(1.25) + 15, Y, { steps: 3 }); await p.evaluate(() => document.querySelector('.cpr-wsroot canvas').dispatchEvent(new PointerEvent('pointercancel', { pointerId: 1, bubbles: true }))); await p.mouse.up(); await p.waitForTimeout(100);
    const c3 = await p.evaluate(() => ({ n: PD.cpro.tm.anchors.length, u: PD.cpro.store.history().undo.length, busy: PD.cpro.store.busy }));
    ok(c3.n === 0 && c3.u === undo0 && !c3.busy, 'a cancelled pointer (pointercancel) also puts it back, no transaction left open', c3);
    await p.mouse.move(X(1.25), Y); await p.mouse.down(); await p.mouse.move(X(1.30), Y, { steps: 6 }); await p.mouse.move(X(1.40), Y + 200, { steps: 6 }); await p.keyboard.down('Alt'); await p.mouse.move(X(1.35), Y, { steps: 3 }); await p.mouse.up(); await p.keyboard.up('Alt'); await p.waitForTimeout(100);
    const c4 = await p.evaluate(() => { const T = PD.cpro.tm, a = T.anchors.find(x => x.tk === 2400); return { a: a && { tk: a.tk, s: +a.s.toFixed(4), kind: a.kind, ai: a.ai }, n: T.anchors.length, u: PD.cpro.store.history().undo.length }; });
    ok(c4.a && Math.abs(c4.a.s - 1.35) < .004 && c4.a.kind === 'bar' && !c4.a.ai && c4.u === undo0 + 1, 'drag (out of the canvas and back, Alt at the end = no transient snap) → bar 2 anchored at ' + (c4.a && c4.a.s) + ' s, manual, one Undo step', c4);
    const c5 = await p.evaluate(() => { const C = PD.cpro; C.store.undo(); const n = C.tm.anchors.length, s = C.tm.ticksToSeconds(2400); C.store.redo(); return { n, s, back: C.tm.anchors.length }; });
    ok(c5.n === 0 && Math.abs(c5.s - 1.25) < 1e-9 && c5.back === c4.n, 'Undo removes the whole drag (back to 1.25 s), Redo restores it', c5);

    console.log('\n# the anchor list: hundreds of anchors, a small DOM, typed time / BBT checked first');
    const big = await p.evaluate(async () => { const C = PD.cpro, S = C.store; S.tx('many', () => S.tempo(M => { M.sigs = [{ bar: 0, num: 4, den: 4 }]; const A = []; for (let i = 0; i < 400; i++) A.push({ tk: i * 960, s: .5 + i * .5 + (i % 7) * .004, kind: i % 4 ? 'beat' : 'bar', ai: i % 2 === 0, lock: i === 10 }); M.anchors = A; M.rebuild(); })); C.ui.go('arrange'); C.ui.go('beat'); await new Promise(r => setTimeout(r, 500)); return { rows: document.querySelectorAll('.bm-list .bm-row').length, inputs: document.querySelectorAll('.bm-list input').length, chips: [...document.querySelectorAll('.bm-f button')].map(b => b.textContent) }; });
    ok(big.rows > 5 && big.rows < 45 && big.inputs === 0, '400 anchors → ' + big.rows + ' rows in the DOM, no input until a cell is edited', big);
    ok(big.chips.some(c => /AI 200/.test(c)) && big.chips.some(c => /200/.test(c)) && big.chips.some(c => /🔒 1/.test(c)), 'filter counts: ' + big.chips.join(' · '), big.chips);
    const ax = await p.evaluate(() => document.querySelector('.cpr-wsroot').querySelectorAll('*').length);
    ok(ax < 1500, 'the whole Beat Mapping workspace is ' + ax + ' elements (the anchors list no longer grows with the song)', ax);
    await p.locator('.bm-list .bm-row').nth(3).locator('.bm-c').first().dblclick(); await p.keyboard.press('Meta+A'); await p.keyboard.type('00:00.100'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
    const e1 = await p.evaluate(() => ({ msg: document.querySelector('.bm-list').parentElement.querySelector('[role=status]').textContent, invalid: !!document.querySelector('.bm-list input[aria-invalid=true]'), focus: document.activeElement && document.activeElement.tagName, s: PD.cpro.tm.anchors.find(a => a.tk === 3 * 960).s }));
    ok(e1.invalid && /00:01/.test(e1.msg) && e1.focus === 'INPUT' && Math.abs(e1.s - 2.012) < .001, 'a time before the previous anchor is refused in place: “' + e1.msg + '” (focus stays in the field)', e1);
    await p.keyboard.press('Meta+A'); await p.keyboard.type('00:02.030'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
    const e2 = await p.evaluate(() => ({ s: PD.cpro.tm.anchors.find(a => a.tk === 3 * 960).s, ai: PD.cpro.tm.anchors.find(a => a.tk === 3 * 960).ai, last: PD.cpro.store.history().undo.slice(-1)[0].label }));
    ok(Math.abs(e2.s - 2.03) < 1e-6 && e2.last === 'Move anchor', 'a valid time is applied (2.030 s), one Undo step “' + e2.last + '”', e2);
    await p.locator('.bm-list .bm-row').nth(3).locator('.bm-c').nth(1).dblclick(); await p.keyboard.press('Meta+A'); await p.keyboard.type('1.5'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
    const e3 = await p.evaluate(() => document.querySelector('.bm-list').parentElement.querySelector('[role=status]').textContent);
    await p.keyboard.press('Meta+A'); await p.keyboard.type('1.2'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
    const e4 = await p.evaluate(() => document.querySelector('.bm-list').parentElement.querySelector('[role=status]').textContent); await p.keyboard.press('Escape');
    ok(/1–4/.test(e3) && /უკვე|already/.test(e4), 'BBT 1.5 in 4/4 → “' + e3 + '”; BBT 1.2 (taken) → “' + e4 + '”', [e3, e4]);
    await p.waitForTimeout(80); const e5 = await p.evaluate(() => ({ field: !!document.querySelector('.bm-list input'), msg: document.querySelector('.bm-list').parentElement.querySelector('[role=status]').hidden, tk: PD.cpro.tm.anchors.some(a => a.tk === 960) }));
    ok(!e5.field && e5.msg && e5.tk, 'Esc in the field cancels the edit: the field is gone, no error left, nothing applied (the global keys no longer take Esc from a field)', e5);
    const sc = await p.evaluate(async () => { const L = document.querySelector('.bm-list'), d0 = { ch: L.clientHeight, sh: L.scrollHeight, f: [...document.querySelectorAll('.bm-f button.on')].map(b => b.textContent), ed: !!document.querySelector('.bm-list input'), act: document.activeElement && document.activeElement.tagName }; L.scrollTop = 26 * 200; await new Promise(r => setTimeout(r, 120)); const d1 = { top: L.scrollTop, same: L === document.querySelector('.bm-list') }; PD.cpro.store.tx('x', () => PD.cpro.store.tempo(M => { M.anchors[300].s += .001; M.rebuild(); })); await new Promise(r => setTimeout(r, 120)); const L2 = document.querySelector('.bm-list'); return { top: L2.scrollTop, same: L2 === L, d0, d1 }; });
    ok(sc.top === 26 * 200, 'the scroll position survives a change to the tempo map (' + sc.top + ' px)', sc);
    const cl = await p.evaluate(() => { const C = PD.cpro; const ai = C.tm.anchors.filter(a => a.ai && !a.lock).length; const r = C.beat.clear('ai'); return { ai, r, left: C.tm.anchors.length, lock: C.tm.anchors.filter(a => a.lock).length, aiLeft: C.tm.anchors.filter(a => a.ai).length }; });
    ok(cl.r.n === cl.ai && cl.aiLeft === 1 && cl.lock === 1 && cl.left === 400 - cl.ai, 'Clear AI anchors removes exactly ' + cl.r.n + ' unlocked AI anchors; manual ones and the locked AI one stay (' + cl.left + ')', cl);
    const ds = await p.evaluate(() => { const C = PD.cpro, BM = C.beatSel; BM.many = new Set(C.tm.anchors.slice(0, 6).map(a => a.tk)); const r = C.beat.deleteSel(); return { r, left: C.tm.anchors.length }; });
    ok(ds.r.n === 5 && ds.r.locked === 1, 'Delete selected (6, one of them locked) → deleted ' + ds.r.n + ', locked kept ' + ds.r.locked, ds);

    console.log('\n# detection: a preview first, the owner\'s anchors and metre kept, the audio untouched');
    const dt = await p.evaluate(async () => {
      const C = PD.cpro, S = C.store, E = C.eng; S.tx('reset', () => S.tempo(M => { M.reset(120); M.sigs = [{ bar: 0, num: 4, den: 4, manual: true }]; M.rebuild(); }));
      const rt = S.P.tracks.find(t => t.kind === 'rhythm') || S.addTrack({ kind: 'rhythm', tb: 'mus' }); let tkEv, absEv; S.tx('evs', () => { tkEv = S.add({ type: 'rhythm', trackId: rt.id, tb: 'mus', tk: 1920, dk: 240, k: 'd', vel: 90 }); absEv = S.add({ type: 'marker', trackId: '_markers', tb: 'abs', s: 3.3, d: 0, name: 'abs' }); });
      const reg = S.P.events.find(e => e.type === 'audio'), before = JSON.stringify({ s: C.ev.s(reg), off: reg.off, d: C.ev.d(reg), asset: reg.asset, rate: reg.rate || 1 });
      const tr = S.P.tracks.find(t => t.kind === 'audio'), others = S.P.tracks.filter(t => t !== tr && !['bus', 'aux', 'master'].includes(t.kind));
      S.tx('solo', () => others.forEach(t => S.setTrack(t.id, { mute: true })));
      const r0 = await E.render({ from: 0, to: 4, sr: 44100, tail: 0 });
      S.tx('manual', () => S.tempo(M => { M.addAnchor(960 * 4, 2.02); M.addAnchor(960 * 9, 4.49, { lock: true }); }));
      await C.beatDetect(false); const pv = C.beatSel.preview, nPv = pv && pv.beats.length, anch0 = JSON.stringify(C.tm.anchors);
      const res = C.beat.applyPreview({ range: 'all' });
      const T = C.tm, man = T.anchors.find(a => a.tk === 3840), lk = T.anchors.find(a => a.tk === 8640);
      const r1 = await E.render({ from: 0, to: 4, sr: 44100, tail: 0 }); let diff = 0; for (let c = 0; c < 2; c++) { const a = r0.getChannelData(c), b = r1.getChannelData(c); for (let i = 0; i < a.length; i++) diff = Math.max(diff, Math.abs(a[i] - b[i])); }
      const after = JSON.stringify({ s: C.ev.s(reg), off: reg.off, d: C.ev.d(reg), asset: reg.asset, rate: reg.rate || 1 });
      S.tx('unsolo', () => others.forEach(t => S.setTrack(t.id, { mute: false })));
      return { nPv, unchangedUntilApply: anch0 === JSON.stringify(C.tm.anchors) ? 'no' : 'yes', res, man: man && { s: man.s, ai: man.ai }, lk: lk && { s: lk.s, lock: lk.lock }, sig: T.sigs.map(s => s.num + '/' + s.den), bad: T.bad.length, diff, before, after, tkS: C.ev.s(tkEv), tkWant: T.ticksToSeconds(1920), absS: C.ev.s(absEv) };
    });
    ok(dt.nPv > 10 && dt.res.added > 5, 'detection proposes ' + dt.nPv + ' beats (drawn dashed) and applies ' + dt.res.added, dt.res);
    ok(dt.man && Math.abs(dt.man.s - 2.02) < 1e-9 && !dt.man.ai && dt.lk && Math.abs(dt.lk.s - 4.49) < 1e-9 && dt.lk.lock && dt.sig.join() === '4/4' && !dt.bad, 'my anchor (2.02 s), the locked one (4.49 s) and the 4/4 I set are kept; no anchor out of order', dt);
    ok(dt.diff === 0 && dt.before === dt.after, 'the audio region is the same before and after (start / offset / length / rate), the render 0–4 s identical sample by sample (max diff ' + dt.diff + ')', dt);
    ok(Math.abs(dt.tkS - dt.tkWant) < 1e-9 && Math.abs(dt.absS - 3.3) < 1e-9, 'a tick event follows the grid (' + dt.tkS.toFixed(3) + ' s = bar 1 beat 3 now), an absolute marker stays at 3.300 s', dt);
    ok(!p.errors.length, 'no page errors', p.errors); await p.context().close();
  }
  if (want('music')) {
    console.log('\n# Piano Roll / tablature: unset tab, wrong position and unplayable pitch are told apart');
    const p = await open(b, { title: 'music' });
    const v = await p.evaluate(() => { const C = PD.cpro, S = C.store; const mt = S.P.tracks.find(t => ['melody', 'midi'].includes(t.kind)) || S.addTrack({ kind: 'melody', tb: 'mus' }); const ids = {};
      S.tx('notes', () => { ids.ok = S.add(Object.assign({ type: 'note', trackId: mt.id, tb: 'abs', s: 1, d: .4, m: 64, vel: 90 }, C.ed.tabFor(64))).id; ids.open = S.add({ type: 'note', trackId: mt.id, tb: 'abs', s: 1.5, d: .4, m: 57, vel: 90, str: 1, fret: 0 }).id; ids.untab = S.add({ type: 'note', trackId: mt.id, tb: 'abs', s: 2, d: .4, m: 71, vel: 90 }).id; ids.mis = S.add({ type: 'note', trackId: mt.id, tb: 'abs', s: 3, d: .4, m: 65, vel: 90, str: 2, fret: 3 }).id; ids.neg = S.add({ type: 'note', trackId: mt.id, tb: 'abs', s: 4, d: .4, m: 62, vel: 90, str: 3, fret: -2 }).id; ids.str = S.add({ type: 'note', trackId: mt.id, tb: 'abs', s: 5, d: .4, m: 62, vel: 90, str: 4, fret: 1 }).id; ids.f6 = S.add({ type: 'note', trackId: mt.id, tb: 'abs', s: 6, d: .4, m: 90, vel: 90 }).id; ids.ov1 = S.add({ type: 'note', trackId: mt.id, tb: 'abs', s: 7, d: .6, m: 69, vel: 90, str: 1, fret: 12 }).id; ids.ov2 = S.add({ type: 'note', trackId: mt.id, tb: 'abs', s: 7.1, d: .6, m: 70, vel: 90, str: 1, fret: 13 }).id; });
      const V = C.validateNotes(S.of(mt.id).filter(e => e.type === 'note')), kind = id => V.filter(x => x.e.id === id).map(x => x.kind + ':' + x.lvl);
      return { ok: kind(ids.ok), open: kind(ids.open), untab: kind(ids.untab), mis: kind(ids.mis), neg: kind(ids.neg), str: kind(ids.str), f6: kind(ids.f6), same: V.some(x => /ერთ სიმზე|one string/.test(x.msg)), msgMis: (V.find(x => x.kind === 'mismatch') || {}).msg, ids, mt: mt.id }; });
    ok(!v.ok.length && !v.open.length, 'E4 with its tab and the open A string (fret 0) are fine', v);
    ok(v.untab.join() === 'untab:warn' && v.mis.join() === 'mismatch:err' && v.neg.join() === 'fret:err' && v.str.join() === 'str:err' && v.f6.join() === 'range:err' && v.same, 'unset → a warning; C♯ string fret 3 for F4 → “' + v.msgMis + '”; fret −2, string 4 and F♯6 → errors; two notes on one string → error', v);
    await p.evaluate(() => PD.cpro.ui.go('piano')); await p.waitForTimeout(500);
    const pv = await p.evaluate(() => { const box = [...document.querySelectorAll('.cpr-note')].map(x => x.textContent); return { sum: box.find(x => /შეცდომა|errors/.test(x)) || '', green: box.some(x => /ყველა ნოტი ფანდურზე იკვრება და|Every note is playable/.test(x)) }; });
    ok(/✗/.test(pv.sum) && /!/.test(pv.sum) && !pv.green, 'the validator panel no longer says “every note is playable”: “' + pv.sum + '”', pv);
    const go = await p.evaluate(id => { const b2 = [...document.querySelectorAll('.pr-vi.untab')][0]; b2 && b2.click(); return { sel: [...PD.cpro.sel.ids], pos: PD.cpro.eng.position() }; }, v.ids.untab);
    ok(go.sel.length === 1 && go.sel[0] === v.ids.untab && Math.abs(go.pos - 2) < .01, 'clicking the unset note in the list selects it (roll and tab read the same selection) and moves the playhead to 2.000', go);
    const at = await p.evaluate(ids => { const C = PD.cpro, S = C.store; const mis0 = Object.assign({}, S.ev(ids.mis)); S.tx('edit', () => S.set(ids.ok, { str: 2, fret: 3, edited: true })); const keep = { str: S.ev(ids.ok).str, fret: S.ev(ids.ok).fret }; const b2 = [...document.querySelectorAll('button')].find(x => /დაუნიშნავებს|Auto tab for the unset/.test(x.textContent)); b2 && b2.click(); const u = S.ev(ids.untab); return { untab: { str: u.str, fret: u.fret, m: u.m, sounds: u.str ? PD.theory.midi(u.str, u.fret) : null }, edited: { str: S.ev(ids.ok).str, fret: S.ev(ids.ok).fret }, keep, mis: { str: S.ev(ids.mis).str, fret: S.ev(ids.mis).fret }, mis0: { str: mis0.str, fret: mis0.fret } }; }, v.ids);
    ok(at.untab.str && at.untab.sounds === at.untab.m && at.edited.str === at.keep.str && at.edited.fret === at.keep.fret && at.mis.fret === at.mis0.fret, 'Auto tab for the unset notes: B4 → string ' + at.untab.str + ' fret ' + at.untab.fret + '; my hand-set positions are not touched', at);
    console.log('\n# the teacher\'s fingering for Bm 2–1–2 and the chord editor');
    const bm = await p.evaluate(() => { const f = PD.theory.teacherFingers([2, 1, 2]), vi = PD.theory.voicingInfo(11, 'm', [2, 1, 2]); return { f: f.fingers, notes: vi.ms.map(m => PD.theory.name(m)), exact: vi.exact.map(x => x.name), strings: PD.instrument.profile.strings.map(s => s.label) }; });
    ok(bm.f.join() === 'T,1,2' && bm.strings.join() === 'A,C♯,E' && bm.exact.includes('Bm'), 'Bm 2–1–2 (' + bm.notes.join(' ') + '): thumb on string 3 (A, the bass) fret 2, index on string 2 (C♯) fret 1, middle on string 1 (E) fret 2 → ' + bm.f.join(' · '), bm);
    const ch = await p.evaluate(async () => { const C = PD.cpro, S = C.store, ct = S.P.tracks.find(t => t.kind === 'chords'); let e; S.tx('c', () => { e = S.add({ type: 'chord', trackId: ct.id, tb: 'abs', s: 2, d: 1, name: 'Bm' }); }); C.ui.go('chords'); await new Promise(r => setTimeout(r, 300)); C.sel.set([e.id]); await new Promise(r => setTimeout(r, 300)); const ln = document.querySelector('input[aria-label="სიგრძე დარტყმებში"], input[aria-label="Length in beats"]'); const alts = [...document.querySelectorAll('.ch-alts button')].map(b2 => b2.textContent); if (ln) { ln.value = '3'; ln.dispatchEvent(new Event('change')); } return { found: !!ln, d: C.ev.d(S.ev(e.id)), alts: alts.slice(0, 4), info: (document.querySelector('.ch-info') || {}).textContent }; });
    ok(ch.found && Math.abs(ch.d - 1.5) < 1e-6, 'the chord’s length typed exactly: 3 beats at 120 BPM = ' + ch.d.toFixed(3) + ' s', ch);
    ok(ch.alts.length && ch.alts.every(x => /·/.test(x)) && /T 1 2|T · 1 · 2/.test(ch.info || ''), 'other voicings carry their inversion (' + ch.alts.join(' | ') + '); the fingers shown: T 1 2', ch);
    console.log('\n# Rhythm: Preview / Insert / Replace range / Append are different actions');
    const rh = await p.evaluate(() => { const C = PD.cpro, S = C.store, L = C.rhythmLib, R = L.all().find(x => x.src === 'teacher'); const rt = S.P.tracks.find(t => t.kind === 'rhythm'); S.tx('clr', () => S.of(rt.id).slice().forEach(e => S.del(e.id))); C.eng.seek(0); const n = () => S.of(rt.id).filter(e => e.type === 'rhythm').length;
      const a = L.insert(R.id, 0, rt.id, 1, 'insert'), n1 = n(); L.insert(R.id, 0, rt.id, 1, 'insert'); const n2 = n(); S.undo(); S.tx('lock', () => S.set(S.of(rt.id)[0].id, { lock: true })); L.insert(R.id, 0, rt.id, 1, 'replace'); const n3 = n(), locked = S.of(rt.id).filter(e => e.lock).length; const before = Math.max(...S.of(rt.id).map(e => C.tm.secondsToTicks(C.ev.e(e)))); L.insert(R.id, null, rt.id, 1, 'append'); const app = S.of(rt.id).filter(e => C.tm.secondsToTicks(C.ev.s(e)) >= before - 1).map(e => C.tm.secondsToTicks(C.ev.s(e)));
      const T4 = Object.fromEntries(L.all().filter(x => x.src === 'teacher').map(x => [x.id, x.strokes.filter(stroke => stroke.k !== 'r').map(stroke => stroke.k).join('')]));
      return { name: PD.i18n.pick(R.name), a, n1, n2, n3, locked, appFirst: Math.min(...app), barOk: Math.min(...app) % C.tm.barAt(Math.min(...app) + .5).len === 0 || C.tm.barAt(Math.min(...app) + .5).tk === Math.min(...app), T4 }; });
    ok(rh.n2 === rh.n1 * 2 && rh.n3 === rh.n1 && rh.locked === 1, 'Insert adds (' + rh.n1 + ' → ' + rh.n2 + '); Replace range keeps the count (' + rh.n3 + ') and the locked stroke', rh);
    ok(rh.barOk, 'Append starts at the bar after the last stroke (tick ' + rh.appFirst + ')', rh);
    ok(Object.entries({ 'lib:kazbeguri': 'DudDud', 'lib:mtiuluri': 'DdUdu', 'lib:khorumi': 'DdudDdu', 'lib:acharuli':'dDU' }).every(([id, strokes]) => rh.T4[id] === strokes), 'the four core teacher rhythms keep their exact stroke order and accents', rh.T4);
    ok(!p.errors.length, 'no page errors', p.errors); await p.context().close();
  }

  if (want('undo')) {
    console.log('\n# a gesture is one Undo step back to where it started (header fader, pan, mixer fader, master, FX knob, inspector)');
    const p = await open(b, { title: 'undo' });
    const tid = await p.evaluate(() => PD.cpro.store.P.tracks.find(t => t.kind === 'audio').id);
    const vol = id => p.evaluate(id => { const t = PD.cpro.store.track(id); return { vol: t.vol || 0, pan: t.pan || 0, fx: t.fx && t.fx[0] && JSON.stringify(t.fx[0].p) }; }, id);
    const steps = () => p.evaluate(() => PD.cpro.store.history().undo.length);
    const drag = async (loc, dx, dy, mid) => { const bb = await loc.boundingBox(); const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + dy / 2, { steps: 5 }); if (mid) await mid(); await p.mouse.move(x + dx, y + dy, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(120); };
    const undoBack = async (id, key, v0, label) => { const n0 = await steps(); const v1 = (await vol(id))[key]; await p.evaluate(() => PD.cpro.store.undo()); const v2 = (await vol(id))[key]; await p.evaluate(() => PD.cpro.store.redo()); const v3 = (await vol(id))[key]; return { n0, v0, v1, v2, v3, label }; };
    // the track header fader, with a store change in the middle of the drag (a rebuild must not end it)
    await p.evaluate(() => PD.cpro.ui.go('arrange')); await p.waitForTimeout(400);
    let s0 = await steps(), v0 = (await vol(tid)).vol;
    await drag(p.locator('.ah-vol').first(), -40, 0, () => p.evaluate(() => { const C = PD.cpro, S = C.store; S.tx('meanwhile', () => S.setPath('meta.genre', 'mid-drag', 'meta')); }));
    let r = await undoBack(tid, 'vol', v0); let s1 = await steps();
    ok(r.v1 !== v0 && Math.abs(r.v2 - v0) < 1e-9 && r.v3 === r.v1 && s1 === s0 + 2, 'header fader ' + v0 + ' → ' + r.v1 + ' dB (a store change in the middle did not end the drag); Undo → ' + r.v2 + ', Redo → ' + r.v3, r);
    const kn = p.locator('.ah-pan .mx-knob').first();
    if (await kn.count()) { s0 = await steps(); v0 = (await vol(tid)).pan; await drag(kn, 0, -40); r = await undoBack(tid, 'pan', v0); ok(r.v1 !== v0 && Math.abs(r.v2 - v0) < 1e-9 && await steps() === s0 + 1, 'header pan ' + v0 + ' → ' + r.v1 + '; one Undo step → ' + r.v2, r); }
    else ok(false, 'header pan knob found');
    // the mixer strip fader and the master
    await p.evaluate(() => PD.cpro.ui.go('mixer')); await p.waitForTimeout(500);
    s0 = await steps(); v0 = (await vol(tid)).vol; await drag(p.locator('.mx-strip .mx-cap').first(), 0, 50); r = await undoBack(tid, 'vol', v0);
    ok(r.v1 !== v0 && Math.abs(r.v2 - v0) < 1e-9 && await steps() === s0 + 1, 'mixer fader ' + v0 + ' → ' + r.v1 + ' dB; one Undo step → ' + r.v2, r);
    const mv0 = (await vol('master')).vol; s0 = await steps(); await drag(p.locator('.mx-strip.master .mx-cap').first(), 0, 40); r = await undoBack('master', 'vol', mv0);
    ok(r.v1 !== mv0 && Math.abs(r.v2 - mv0) < 1e-9 && await steps() === s0 + 1, 'master fader ' + mv0 + ' → ' + r.v1 + ' dB; one Undo step → ' + r.v2, r);
    // an FX knob in its plugin window
    await p.evaluate(() => { const C = PD.cpro, S = C.store, a = S.P.tracks.find(t => t.kind === 'audio'); S.tx('fx', () => S.setTrack(a.id, { fx: [{ id: 'f1', type: 'comp', on: true, p: C.clone(C.eng.FX_DEF.comp) }] })); }); await p.waitForTimeout(300);
    await p.locator('.mx-slot .nm').first().click(); await p.waitForTimeout(400);
    const f0 = (await vol(tid)).fx; s0 = await steps(); await drag(p.locator('.cpw .pl-knobs .mx-knob').first(), 0, -50); r = await undoBack(tid, 'fx', f0);
    ok(r.v1 !== f0 && r.v2 === f0 && await steps() === s0 + 1, 'compressor knob: one Undo step restores every parameter exactly', { before: f0, after: r.v1, undone: r.v2 });
    await p.evaluate(() => PD.cpro.ui.closeFloats());
    ok(!p.errors.length, 'no page errors', p.errors); await p.context().close();
  }

  await b.close(); srv.close();
  console.log('\n' + passes + ' passed, ' + fails + ' failed'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
