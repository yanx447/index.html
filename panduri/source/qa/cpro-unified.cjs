/* PANDURI CREATOR PRO — the one system (2026-12-08), in Chromium on dist/app.
   node qa/cpro-unified.cjs [--only=entrance,legacy,types,status,access,doli,stretch,sync,quant,render,score,mobile,home,any] [--shots dir]
   · Entrance: one menu item „PANDURI CREATOR PRO", #creator (older links) opens it, a learner sees neither.
   · Legacy: a project of the retired PANDURI Creator (account draft and device copy) opens with its audio and type.
   · Types: all eight open in the one editor; the server's kind column only gets song · melody · solo · full.
   · Status: Draft · Ready for Preview · Published · Archived in the project browser; archive ⇄ status.
   · Access: Free / Premium reaches the learner copy and the app's premium gate.
   · Doli: the real doli recordings at the project's tempo (pitch kept), bar by bar on a Doli track.
   · Stretch, Sync, Audio Quantize, the mix as the lesson recording, the staff (notation) dock.
   · Phone: the owner's project manager and the student preview; the DAW stays on the computer. */
const path = require('path'), fs = require('fs'), http = require('http');
const { chromium, devices } = require(path.join(__dirname, '..', 'node_modules', 'playwright'));
const ROOT = path.join(__dirname, '..', '..', '..'), APPU = '/panduri/source/dist/app/';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.wav': 'audio/wav', '.wasm': 'application/wasm' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u.endsWith('/') ? u + 'index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
let fails = 0, passes = 0;
const ok = (c, m, x) => { if (c) { passes++; console.log('  ✓ ' + m); } else { fails++; console.log('  ✗ ' + m + (x !== undefined ? ' — ' + JSON.stringify(x).slice(0, 700) : '')); } };
const only = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7), want = k => !only || only.split(',').includes(k);
const shotsAt = process.argv.indexOf('--shots'), SHOTS = shotsAt > 0 ? process.argv[shotsAt + 1] : null; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const shot = async (p, n) => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, n + '.png') }); };

/* the account, as the SQL functions behave: owner only, revisions, the kind check of song_lessons */
function fakeServer() {
  const S = window.__srv = { d: {}, l: {}, files: {}, calls: [] };
  const strip = d => { const o = JSON.parse(JSON.stringify(d)); ['analysis', 'review', 'assets', 'edited', 'wip', 'private'].forEach(k => delete o[k]); return o; };
  const KINDS = ['song', 'melody', 'solo', 'full'];
  const db = {
    async rpc(fn, a) {
      S.calls.push({ fn, id: a.p_id, kind: a.p_draft && a.p_draft.creator && a.p_draft.creator.type });
      const id = a.p_id;
      if (fn === 'creator_create' && !/^cr-[a-z0-9][a-z0-9-]{3,60}$/.test(id)) throw Object.assign(new Error('bad-id'), { code: 'P0001' });   // as the SQL: only Creator ids
      if (fn === 'creator_create') { const k = a.p_draft.creator && a.p_draft.creator.type; if (k != null && !KINDS.includes(k)) { const e = new Error('new row for relation "song_lessons" violates check constraint "song_lessons_kind"'); e.code = '23514'; throw e; } S.d[id] = { id, draft: a.p_draft, rev: 1, creator: true, title: a.p_draft.title && a.p_draft.title.ka, status: 'not-analyzed', updated_at: new Date().toISOString() }; S.l[id] = { id, kind: k }; return 1; }
      if (fn === 'song_lesson_save') { const d = S.d[id]; const rev = (d ? d.rev : 0) + 1; S.d[id] = Object.assign(d || { id, creator: /^cr-/.test(id) }, { draft: a.p_draft, rev, status: a.p_status || 'manually-edited', updated_at: new Date().toISOString() }); return rev; }
      if (fn === 'song_lesson_publish') { const d = S.d[id]; S.l[id] = Object.assign(S.l[id] || { id }, { published: strip(d.draft), published_rev: d.rev, categories: a.p_categories }); d.status = 'published'; return d.rev; }
      if (fn === 'song_lesson_unpublish') { if (S.l[id]) S.l[id].published = null; if (S.d[id]) S.d[id].status = 'manually-edited'; return null; }
      if (fn === 'song_lesson_set_audio') { S.l[id] = Object.assign(S.l[id] || { id }, { audio_path: a.p_path }); return null; }
      return null;
    },
    async select(table, q) {
      if (table === 'song_lesson_drafts') return Object.values(S.d).filter(d => !q.id || q.id === 'eq.' + d.id).map(d => JSON.parse(JSON.stringify(d)));
      if (table === 'song_lessons') return Object.values(S.l).filter(l => l.published).map(l => ({ id: l.id, published: l.published, published_rev: l.published_rev, audio_path: l.audio_path || null, categories: l.categories || null }));
      return [];
    },
    insert: async () => null, update: async () => null, upsert: async () => null, remove: async () => null
  };
  const storage = { async upload(p, b, prog, bucket) { S.files[bucket + ':' + p] = b; return p; }, async read(p, bucket) { if (!S.files[bucket + ':' + p]) throw new Error('http-404'); return S.files[bucket + ':' + p]; }, async urls() { return {}; }, async remove() { return null; }, url: () => null };
  PD.cloud.db = db; PD.cloud.storage = storage;
  Object.defineProperty(PD.cloud, 'configured', { get: () => true, configurable: true });
  Object.defineProperty(PD.cloud, 'isOwner', { get: () => true, configurable: true }); Object.defineProperty(PD.cloud, 'user', { get: () => ({ id: 'owner' }), configurable: true });
}
/* page helpers (run in the page) */
const HELPERS = () => {
  window.__wavOf = (chs, sr) => new File([PD.cpro.eng.wav({ ch: chs, sr }, { bits: 16 })], 'x.wav', { type: 'audio/wav' });
  /** clicks (short decaying bursts) at the given seconds */
  window.__clicks = (times, len, sr, f) => { sr = sr || 44100; const L = new Float32Array(Math.round(len * sr)); times.forEach(s => { const i0 = Math.round(s * sr); for (let i = 0; i < 2200 && i0 + i < L.length; i++) L[i0 + i] += .6 * Math.exp(-i / 300) * Math.sin(2 * Math.PI * (f || 1200) * i / sr); }); return L; };
  window.__sine = (hz, len, sr) => { sr = sr || 44100; const L = new Float32Array(Math.round(len * sr)); for (let i = 0; i < L.length; i++) L[i] = .4 * Math.sin(2 * Math.PI * hz * i / sr); return L; };
  /** frequency by counting rising zero crossings over the middle of a channel */
  window.__hz = (x, sr) => { const a = Math.floor(x.length * .2), b = Math.floor(x.length * .8); let n = 0, first = -1, last = -1; for (let i = a + 1; i < b; i++) if (x[i - 1] < 0 && x[i] >= 0) { n++; if (first < 0) first = i; last = i; } return (n - 1) / ((last - first) / sr); };
  window.__fresh = async (title, type, bpm, files) => { document.querySelector('.cpr-scrim') && document.querySelector('.cpr-scrim').remove(); return PD.cpro.project.create({ title: { ka: title, en: title }, bpm: bpm || 120, type: type || 'song', sig: { bar: 0, num: 4, den: 4 }, files: files || [] }); };
};

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port + APPU;
  const b = await chromium.launch();
  const open = async (o) => {
    o = o || {};
    const ctx = await b.newContext(Object.assign({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block' }, o.device || {})); await ctx.route(/supabase\.co|googleapis|gstatic/, r => r.abort());
    const p = await ctx.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|supabase|404/.test(m.text())) p.errors.push('console: ' + m.text()); });
    await p.addInitScript(l => { for (const [k, v] of [['lang', l], ['language.chosen', true], ['onboarded', true], ['intro.done', true], ['first.done', true]]) localStorage.setItem('pd2:' + k, JSON.stringify(v)); }, o.lang || 'ka');
    await p.goto(base + 'index.html', { waitUntil: 'commit' }); await p.waitForFunction(() => window.PD && PD.app && PD.cpro && PD.cpro.ui && PD.cpro.hub, null, { timeout: 60000 }); await p.waitForTimeout(300);
    if (o.owner !== false) await p.evaluate(fakeServer);
    await p.evaluate(HELPERS); await p.evaluate(() => document.querySelectorAll('.ag, .ob, .ob-back').forEach(x => x.remove()));
    return p;
  };
  const daw = async p => { await p.evaluate(async () => { await PD.cpro.ui.open(); document.querySelector('.cpr-scrim') && document.querySelector('.cpr-scrim').remove(); }); await p.waitForTimeout(300); };

  if (want('entrance')) {
    console.log('\n# Entrance: one system, one menu item');
    const p = await open();
    await p.evaluate(() => { PD.app.go('profile'); }); await p.waitForTimeout(700);
    const menu = await p.evaluate(() => ({ pro: document.body.innerText.includes('PANDURI CREATOR PRO'), old: /PANDURI Creator(?! Pro)/.test(document.body.innerText) }));
    ok(menu.pro && !menu.old, 'the owner\'s profile menu has „PANDURI CREATOR PRO" and no separate „PANDURI Creator"', menu);
    await p.evaluate(() => PD.app.go('creator')); await p.waitForTimeout(1200);
    const r = await p.evaluate(() => ({ route: PD.app.route, open: PD.cpro.ui.isOpen(), creator: typeof PD.creator }));
    ok(r.route === 'creatorpro' && r.open && r.creator === 'undefined', '#creator (an older link) opens PANDURI CREATOR PRO; the old module is not in the app', r);
    await p.evaluate(() => document.querySelector('.cpr-scrim') && document.querySelector('.cpr-scrim').remove());
    const title = await p.evaluate(() => (document.querySelector('#cpro') || {}).getAttribute && document.querySelector('#cpro').getAttribute('aria-label'));
    ok(title === 'PANDURI CREATOR PRO', 'the workspace is named „' + title + '"');
    await p.evaluate(() => PD.cpro.ui.close()); await p.waitForTimeout(500);
    const back = await p.evaluate(() => ({ route: PD.app.route, open: PD.cpro.ui.isOpen() }));
    ok(back.route === 'profile' && !back.open, 'closing the workspace returns to the profile (it used to look for a page that no longer exists): ' + back.route, back);
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
    const l = await open({ owner: false });
    await l.evaluate(() => PD.app.go('profile')); await l.waitForTimeout(600);
    const lm = await l.evaluate(() => document.body.innerText.includes('PANDURI CREATOR PRO'));
    await l.evaluate(() => PD.app.go('creatorpro')); await l.waitForTimeout(600);
    const lp = await l.evaluate(() => ({ open: PD.cpro.ui.isOpen(), notice: !!document.querySelector('.cr .notice'), cph: !!document.querySelector('.cph') }));
    ok(!lm && !lp.open && lp.notice && !lp.cph, 'a learner: no menu item, the address shows only the notice (the server refuses him anyway)', { lm, lp });
    await l.context().close();
  }

  if (want('legacy')) {
    console.log('\n# Legacy: projects of the retired PANDURI Creator');
    const p = await open(); await daw(p);
    const r = await p.evaluate(async () => {
      const sr = 44100, L = __sine(220, 6, sr), blob = __wavOf([L, L], sr), id = 'cr-oldproject1', aid = 'a1';
      await PD.blobs.put('cr.a.' + id + '.' + aid, blob);
      const D = { schema: 'panduri-song', v: 2, id, title: { ka: 'ძველი', en: 'Old' }, kind: 'melody', level: 2, bpm: 100, meter: { label: '4/4', beatsPerBar: 4, sub: 2 }, beats: Array.from({ length: 11 }, (_, i) => +(i * .6).toFixed(3)),
        chords: [{ t: 0, chord: 'A' }, { t: 2.4, chord: 'D' }], strokes: [{ t: 0, k: 'D' }, { t: .6, k: 'u' }], notes: [[0, .5, 69, 3, 5]], lyrics: [], sections: [{ kind: 'verse', from: 0, to: 4 }],
        creator: { type: 'solo', categories: ['solos'], desc: { ka: 'ა', en: 'a' } }, assets: [{ id: aid, kind: 'audio', role: 'mix', name: 'old.wav', main: true, dur: 6, sr, ch: 2, ext: 'wav' }], status: 'manually-edited' };
      window.__srv.d[id] = { id, draft: D, rev: 3, creator: true, title: 'ძველი', status: 'manually-edited', updated_at: new Date().toISOString() };
      const listed = (await PD.cpro.project.list()).find(x => x.id === id);
      const okOpen = await PD.cpro.project.open(id); const P = PD.cpro.store.P;
      const a = P.assets[0], buf = a && await PD.cpro.eng.loadAsset(a);
      // a device-only draft of the older Creator (cr.local)
      const lid = 'cr-oldlocal22'; const loc = PD.store.get('cr.local', {}) || {}; loc[lid] = { draft: Object.assign({}, D, { id: lid, title: { ka: 'ლოკალური', en: 'Local' }, creator: { type: 'song' }, assets: [] }), at: Date.now() }; PD.store.set('cr.local', loc);
      const l2 = (await PD.cpro.project.list()).find(x => x.id === lid); const ok2 = await PD.cpro.project.open(lid);
      return { listed: !!listed, legacy: listed && listed.legacy, okOpen, type: P.meta.type, chords: P.events.filter(e => e.type === 'chord').length, notes: P.events.filter(e => e.type === 'note').length, strokes: P.events.filter(e => e.type === 'rhythm').length, audio: !!buf && Math.abs(buf.duration - 6) < .01, l2: !!l2, ok2, t2: PD.cpro.store.P.meta.title.ka };
    });
    ok(r.listed && r.okOpen && r.type === 'solo', 'an account draft of the older Creator is listed and opens as a project (its type „solo" kept)', r);
    ok(r.chords === 2 && r.notes === 1 && r.strokes === 2 && r.audio, 'its chords, notes, strokes and its recording (from this device\'s blob, 6.000 s) are all there', r);
    ok(r.l2 && r.ok2 && r.t2 === 'ლოკალური', 'a device-only draft (cr.local) opens too', r);
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
  }

  if (want('types')) {
    console.log('\n# Lesson types: eight, one editor, the server\'s kind column');
    const p = await open(); await daw(p);
    const r = await p.evaluate(async () => {
      const out = {};
      for (const ty of PD.cpro.LESSON_TYPES) {
        await __fresh('T ' + ty, ty); const P = PD.cpro.store.P, D = PD.cpro.compile(P, { public: true });
        await PD.cpro.project.save({ quiet: true }); const call = window.__srv.calls.filter(c => c.id === P.id && c.fn === 'creator_create').pop();
        out[ty] = { tracks: P.tracks.map(t => t.kind + (t.role ? ':' + t.role : '')).join(','), cats: P.meta.cats.join(','), kind: D.creator.type, lt: D.creator.lessonType, dk: D.kind, server: call && call.kind, saved: !!window.__srv.d[P.id], ws: PD.cpro.ws.active };
      }
      return out;
    });
    const kinds = Object.values(r).map(x => x.server);
    ok(Object.keys(r).length === 8 && Object.values(r).every(x => x.saved), 'all eight types make a project and save to the account: ' + Object.keys(r).join(' · '), r);
    ok(kinds.every(k => ['song', 'melody', 'solo', 'full'].includes(k)), 'the server only ever gets song · melody · solo · full (its check constraint): ' + kinds.join(','), r);
    ok(Object.entries(r).every(([k, x]) => x.lt === k), 'the exact type travels in the lesson (creator.lessonType)', r);
    ok(r.doli.tracks.includes('audio:doli') && r.solo.tracks.includes('solo') && r.technique.tracks === 'melody' && r.chords.cats === 'teaching' && r.song.cats === 'songs', 'each type starts with its tracks and shelf (doli → a Doli track, solo → a Solo track, chords → Teaching)', r);
    ok(new Set(Object.values(r).map(x => x.ws)).size === 1, 'every type opens in the same workspace (' + r.song.ws + ')');
    // the new project dialog shows the eight as cards
    const cards = await p.evaluate(async () => { const pr = PD.cpro.project.newDialog(); await new Promise(r => setTimeout(r, 300)); const n = document.querySelectorAll('.cpr-types [data-type]').length; document.querySelector('.cpr-types [data-type="doli"]').click(); await new Promise(r => setTimeout(r, 50)); const on = document.querySelector('.cpr-types [aria-checked="true"]').dataset.type; document.querySelector('.cpr-scrim') && [...document.querySelectorAll('.cpr-scrim button')].find(b => /გაუქმება|Cancel/.test(b.textContent)).click(); await pr; return { n, on }; });
    ok(cards.n === 8 && cards.on === 'doli', 'the New project dialog offers the eight types as cards (' + cards.n + ', picked „' + cards.on + '")', cards);
    await shot(p, 'types');
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
  }

  if (want('status')) {
    console.log('\n# Status: Draft · Ready for Preview · Published · Archived');
    const p = await open(); await daw(p);
    const r = await p.evaluate(async () => {
      const C = PD.cpro, S = C.store, mk = async (n, st) => { await __fresh(n, 'song'); if (st) S.setPath('lesson.status', st, 'meta'); await C.project.save({ quiet: true }); return S.P.id; };
      const a = await mk('A draft'), b2 = await mk('B ready', 'review'), c = await mk('C published', 'published'), d = await mk('D archived');
      C.project.archive(d, true);
      const L = await C.project.list(), g = id => { const x = L.find(y => y.id === id); return C.statusOf(x.status, x.archived); };
      // the browser: the tabs filter by the four
      const pr = C.project.browser(); await new Promise(r => setTimeout(r, 400));
      const count = async k => { [...document.querySelectorAll('.cpr-scrim .row button')].find(x => x.textContent === PD.i18n.t('cph.st.' + k)).click(); await new Promise(r => setTimeout(r, 250)); return [...document.querySelectorAll('.cpr-project-list > .row b')].map(x => x.textContent); };
      const tabs = { draft: await count('draft'), ready: await count('ready'), published: await count('published'), archived: await count('archived') };
      document.querySelector('.cpr-scrim') && [...document.querySelectorAll('.cpr-scrim button')].reverse().find(x => /დახურვა|Close/.test(x.textContent)).click(); await pr;
      // the Lesson page's status list sets the archive too
      await C.project.open(a); C.ui.go('lesson'); await new Promise(r => setTimeout(r, 300));
      const sel = [...document.querySelectorAll('#cpro select')].find(s => [...s.options].some(o => o.value === 'review') && [...s.options].some(o => o.value === 'archived'));
      const opts = sel ? [...sel.options].map(o => o.textContent) : null; sel.value = 'archived'; sel.dispatchEvent(new Event('change'));
      const L2 = await C.project.list(); const arch = L2.find(x => x.id === a).archived;
      return { g: [g(a), g(b2), g(c), g(d)], tabs, opts, arch };
    });
    ok(r.g.join() === 'draft,ready,published,archived', 'four projects → ' + r.g.join(' · '), r);
    ok(r.tabs.draft.includes('A draft') && !r.tabs.draft.includes('B ready') && r.tabs.ready.join() === 'B ready' && r.tabs.published.join() === 'C published' && r.tabs.archived.join() === 'D archived', 'the project browser\'s tabs show each status apart', r.tabs);
    ok(r.opts && r.opts.length === 3 && r.arch, 'the Lesson page offers Draft / Ready for Preview / Archived (' + (r.opts || []).join(' · ') + '); Archived moves it to the archive', r);
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
  }

  if (want('access')) {
    console.log('\n# Access: Free or Premium, all the way to the premium gate');
    const p = await open(); await daw(p);
    const r = await p.evaluate(async () => {
      const C = PD.cpro, out = {};
      for (const acc of ['premium', 'free']) {
        await __fresh('Acc ' + acc, 'melody'); const S = C.store; S.setPath('meta.access', acc, 'meta');
        const D = C.compile(S.P, { public: true }); PD.musicLib.setPreview(S.P.id, D); PD.lessons.reload();
        const l = PD.lessons.get(S.P.id); out[acc] = { free: D.creator.free || false, lfree: l && l.free, feature: PD.premium.featureOf(S.P.id) };
        PD.musicLib.setPreview(S.P.id, null);
      }
      // the assessment: strict timing and a 25-cent pitch window travel with the lesson to the engine
      C.store.setPath('meta.assess', { timing: 'strict', tol: 25 }, 'meta'); const DA = C.compile(C.store.P, { public: true }); PD.musicLib.setPreview(C.store.P.id, DA); PD.lessons.reload();
      const la = PD.lessons.get(C.store.P.id); out.assess = { d: DA.creator.assess, l: la && la.assess }; PD.musicLib.setPreview(C.store.P.id, null);
      // what the Lesson page's validator says
      C.ui.go('lesson'); const V = C.lesson.validate().find(x => x.key === 'cph.v.access'), VA = C.lesson.validate().find(x => x.key === 'cph.v.assess');
      return Object.assign(out, { v: V && V.detail, va: VA && VA.detail });
    });
    ok(r.premium.feature === 'songs.more' && !r.premium.free, 'Premium (the default): the learner copy has no free flag; the gate asks for Premium („songs.more")', r);
    ok(r.free.free === true && r.free.lfree === true && r.free.feature === null, 'Free: creator.free reaches the lesson and the premium gate lets everyone in', r);
    ok(!!r.v, 'the Check & publish report names the access („' + r.v + '")', r);
    ok(r.assess.d && r.assess.d.timing === 'strict' && r.assess.d.tol === 25 && r.assess.l && r.assess.l.tol === 25 && /±25/.test(r.va || ''), 'Assessment (strict timing, ±25 cents) reaches the learner\'s lesson and the report („' + r.va + '")', r.assess);
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
  }

  if (want('doli')) {
    console.log('\n# Doli: the real recordings at the project\'s tempo');
    const p = await open(); await daw(p);
    const r = await p.evaluate(async () => {
      const C = PD.cpro; await __fresh('Doli 90', 'doli', 90); const P = C.store.P, T = C.tm;
      const n = await C.flex.insertDoli('acharuli', { bar: 2, reps: 2 });
      const tr = P.tracks.filter(t => t.kind === 'audio' && t.role === 'doli'), regs = P.events.filter(e => e.type === 'audio'), a = P.assets.find(x => x.doli === 'acharuli');
      const bars = regs.map(e => T.positionToBarsBeatsTicks(C.ev.s(e) + 1e-6)).map(x => x.bar + '.' + x.beat + '.' + Math.round(x.tick));
      const buf = await C.eng.loadAsset(a), orig = await (await fetch('media/doli/acharuli-107.wav')).arrayBuffer().then(x => new AudioContext().decodeAudioData(x));
      // the same doli at 107 BPM: no stretch, the file's own samples
      await __fresh('Doli 107', 'doli', 107); await C.flex.insertDoli('acharuli-2', { bar: 1, reps: 4 }); const a2 = C.store.P.assets.find(x => x.doli === 'acharuli-2');
      return { n, tracks: tr.length, regs: regs.length, bars, dur: a.dur, origDur: orig.duration, ratio: a.dur / orig.duration, a2: a2 && a2.dur, stretch: a.stretch && a.stretch.ratio, regGap: C.ev.s(regs[1]) - C.ev.s(regs[0]), bar4: 4 * 4 * 60 / 90, n2: C.store.P.events.filter(e => e.type === 'audio').length, a2s: a2 && a2.stretch };
    });
    ok(r.n === 2 && r.tracks === 1 && r.regs === 2, 'two repeats on the project\'s one Doli track (the type made it)', r);
    ok(Math.abs(r.ratio - 107 / 90) < .002, 'at 90 BPM the 107 BPM recording is ×' + r.ratio.toFixed(4) + ' longer (' + r.origDur.toFixed(3) + ' → ' + r.dur.toFixed(3) + ' s; 107/90 = ' + (107 / 90).toFixed(4) + ')', r);
    ok(r.bars.join() === '2.1.0,6.1.0' && Math.abs(r.regGap - r.bar4) < .003, 'it starts on bar 2 and repeats every 4 bars (' + r.bars.join(' · ') + ', ' + r.regGap.toFixed(4) + ' s)', r);
    ok(Math.abs(r.a2 - 2.243) < .001 && !r.a2s && r.n2 === 4, 'at 107 BPM the recording is used as it is (' + r.a2 + ' s, not stretched), 4 × 1 bar', r);
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
  }

  if (want('stretch')) {
    console.log('\n# Time Stretch: the length changes, the pitch does not, the original stays');
    const p = await open(); await daw(p);
    const r = await p.evaluate(async () => {
      const C = PD.cpro, sr = 44100, L = __sine(440, 4, sr); await __fresh('Stretch', 'song', 120, [__wavOf([L, L], sr)]);
      const P = C.store.P, reg = P.events.find(e => e.type === 'audio'), a0 = reg.asset, d0 = C.ev.d(reg);
      C.sel.set([reg.id]); const t0 = performance.now(); await C.flex.stretchRegions([reg], 1.25); const ms = performance.now() - t0;
      const r2 = C.store.ev(reg.id), na = P.assets.find(a => a.id === r2.asset), buf = C.eng.buffers.get(na.id), hz = __hz(buf.getChannelData(0), buf.sampleRate);
      const origKept = !!P.assets.find(a => a.id === a0) && !!C.eng.buffers.get(a0), d1 = C.ev.d(r2);
      C.cmd.run('edit.undo'); const r3 = C.store.ev(reg.id);
      return { d0, d1, len: buf.duration, hz, origKept, undo: r3.asset === a0 && Math.abs(C.ev.d(r3) - d0) < 1e-6, ms: Math.round(ms) };
    });
    ok(Math.abs(r.d1 / r.d0 - 1.25) < .002 && Math.abs(r.len / r.d0 - 1.25) < .002, 'the region and its new file are ×1.25 long (' + r.d0.toFixed(3) + ' → ' + r.d1.toFixed(3) + ' s)', r);
    ok(Math.abs(r.hz - 440) < 2, 'the pitch stays: a 440 Hz tone measures ' + r.hz.toFixed(2) + ' Hz after the stretch', r);
    ok(r.origKept && r.undo, 'the original file is still in the project and one Undo brings the region back to it', r);
    console.log('    (4 s of stereo in ' + r.ms + ' ms)');
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
  }

  if (want('sync')) {
    console.log('\n# Sync: two recordings of one performance');
    const p = await open(); await daw(p);
    const r = await p.evaluate(async () => {
      const C = PD.cpro, sr = 44100, beats = [.5, 1.1, 1.45, 2.3, 2.9, 3.2, 4.05, 4.6, 5.5, 6.1, 6.35, 7.2], shift = .37;
      const A = __clicks(beats, 9, sr, 1200), B = __clicks(beats.map(s => s + shift), 9, sr, 700);   // the same rhythm, another sound, starting 370 ms later in its file
      for (let i = 0; i < B.length; i++) B[i] += (Math.random() - .5) * .02;
      await __fresh('Sync', 'song', 120, [__wavOf([A, A], sr)]); await C.project.importAudio(__wavOf([B, B], sr), { role: 'panduri' });
      const regs = C.store.P.events.filter(e => e.type === 'audio'); C.sel.set(regs.map(e => e.id));
      const res = await C.flex.syncRegions(); const moved = C.store.ev(regs[1].id);
      return { res, s1: C.ev.s(moved), s0: C.ev.s(C.store.ev(regs[0].id)) };
    });
    ok(r.res && r.res.length === 1 && Math.abs(r.s1 - (-0.37)) < .006 && r.s0 === 0, 'the second recording moved by ' + (r.s1 * 1000).toFixed(1) + ' ms (true: −370 ms); the reference stayed at 0', r);
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
  }

  if (want('quant')) {
    console.log('\n# Audio Quantize: slices on the grid, the file untouched');
    const p = await open(); await daw(p);
    const r = await p.evaluate(async () => {
      const C = PD.cpro, sr = 44100, off = [0, .028, -.022, .035, -.03, .018, -.025, .03];   // eighth notes at 120 BPM, played early and late
      const times = off.map((d, i) => .5 + i * .25 + d), L = __clicks(times, 3.5, sr, 900);
      await __fresh('Quant', 'song', 120, [__wavOf([L, L], sr)]); const reg = C.store.P.events.find(e => e.type === 'audio'), a = reg.asset;
      C.sel.set([reg.id]); const q = await C.flex.quantizeAudio({ grid: '1/8', strength: 1, max: .08 });
      const sl = C.store.P.events.filter(e => e.type === 'audio').sort((x, y) => C.ev.s(x) - C.ev.s(y));
      // where each slice's transient now sounds: its region start + (transient in file − its offset)
      const tr = await C.detectTransients(C.store.P.assets.find(x => x.id === a)), now = [];
      sl.forEach(e => tr.forEach(x => { const s = C.ev.s(e) + x - (e.off || 0); if (s >= C.ev.s(e) && s < C.ev.e(e)) now.push(s); }));
      const err = now.map(s => Math.abs(s - Math.round(s / .25) * .25));
      const overl = sl.some((e, i) => i && C.ev.s(e) < C.ev.e(sl[i - 1]) - 1e-6);
      return { q, n: sl.length, err: Math.max(...err), before: Math.max(...times.map(s => Math.abs(s - Math.round(s / .25) * .25))), same: sl.every(e => e.asset === a), overl, found: tr.length };
    });
    ok(r.q && r.q.slices >= 8 && r.q.moved >= 7, 'the region was cut at ' + (r.q && r.q.slices) + ' transients, ' + (r.q && r.q.moved) + ' slices moved', r);
    ok(r.err < .006, 'after: every transient within ' + (r.err * 1000).toFixed(1) + ' ms of its eighth (before: up to ' + (r.before * 1000).toFixed(0) + ' ms)', r);
    ok(r.same && !r.overl, 'every slice still plays the same file, and none overlaps the next', r);
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
  }

  if (want('render')) {
    console.log('\n# The mix as the lesson recording (a doli lesson that has no recording of its own)');
    const p = await open(); await daw(p);
    const r = await p.evaluate(async () => {
      const C = PD.cpro; await __fresh('Mix', 'doli', 107); await C.flex.insertDoli('acharuli-2', { bar: 1, reps: 4 });
      const before = C.lesson.validate().find(x => x.key === 'cph.v.audioMix');
      const a = await C.flex.renderLesson(), P = C.store.P;
      const main = P.assets.filter(x => x.main), buf = C.eng.buffers.get(a.id); let peak = 0; const ch = buf.getChannelData(0); for (let i = 0; i < ch.length; i++) peak = Math.max(peak, Math.abs(ch[i]));
      const after = C.lesson.validate().find(x => x.key === 'cph.v.audioMix');
      return { warned: before && before.lvl, main: main.length, isNew: main[0] && main[0].id === a.id, dur: a.dur, want: 4 * 2.243, peak, bits: a.bits, after: !!after, size: a.size };
    });
    ok(r.warned === 'warn' && !r.after, 'the report asked for a lesson recording, and stops asking once it exists', r);
    ok(r.main === 1 && r.isNew && r.bits === 16 && Math.abs(r.dur - (r.want + .5)) < .05 && r.peak > .05, 'the rendered mix is the one reference recording: ' + r.dur.toFixed(2) + ' s, 16-bit, peak ' + r.peak.toFixed(2) + ', ' + (r.size / 1048576).toFixed(2) + ' MB', r);
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
  }

  if (want('score')) {
    console.log('\n# The staff: the same notes as the Piano Roll and the tablature');
    const p = await open(); await daw(p);
    await p.evaluate(async () => {
      const C = PD.cpro, S = C.store; await __fresh('Score', 'melody', 120); const tr = S.P.tracks.find(t => t.kind === 'melody');
      S.tx('notes', () => [[0, 69], [.5, 71], [1, 73], [1.5, 64], [2, 57]].forEach(([s, m]) => S.add(Object.assign({ type: 'note', trackId: tr.id, tb: 'abs', s, d: .45, m, vel: 90 }, C.ed.tabFor(m)))));
      C.sel.track = tr.id; C.ui.go('arrange'); if (!C.ui.layout.showBottom) C.cmd.run('view.editor'); await new Promise(r => setTimeout(r, 300));
      const sel = [...document.querySelectorAll('#cpro .ar-pane-head select')].find(x => [...x.options].some(o => o.value === 'score')); sel.value = 'score'; sel.dispatchEvent(new Event('change'));
    });
    await p.waitForTimeout(800);
    const s0 = await p.evaluate(() => ({ n: document.querySelectorAll('.cps-n').length, ledger: [...document.querySelectorAll('.cps-n')].map(g => g.querySelectorAll('line').length) }));
    ok(s0.n === 5, 'the staff dock draws the five notes (' + s0.n + ')', s0);
    const first = await p.locator('.cps-n ellipse').first().boundingBox(); await p.mouse.click(first.x + first.width / 2, first.y + first.height / 2); await p.waitForTimeout(150);
    const sel = await p.evaluate(() => { const e = PD.cpro.sel.events()[0]; return e && { m: e.m, str: e.str, fret: e.fret }; });
    await p.keyboard.press('ArrowUp'); await p.waitForTimeout(200);
    const up = await p.evaluate(() => { const e = PD.cpro.sel.events()[0]; return e && { m: e.m, str: e.str, fret: e.fret, tabM: e.str ? PD.theory.midi(e.str, e.fret) : null }; });
    ok(sel && sel.m === 69 && up && up.m === 70 && up.fret != null && up.tabM === 70, 'a click selects A4 on the staff; ↑ makes it B♭/A♯4 and the tablature follows (string ' + (up && up.str) + ', fret ' + (up && up.fret) + ')', { sel, up });
    const svg = await p.locator('.cps-svg').boundingBox(); await p.mouse.dblclick(svg.x + 46 + 220 * 2 + 30, svg.y + 34 + 4 * 4.5); await p.waitForTimeout(250);
    const added = await p.evaluate(() => { const e = PD.cpro.sel.events()[0]; return e && { m: e.m, s: e.s, str: e.str, n: document.querySelectorAll('.cps-n').length }; });
    ok(added && added.n === 6 && added.s >= 4 - .01 && [72, 71, 74].includes(added.m) && added.str, 'a double click on bar 3 writes a natural note on the grid (' + JSON.stringify(added) + ')', added);
    await shot(p, 'score');
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
  }

  if (want('mobile')) {
    console.log('\n# Phone: the owner manages projects and previews them; the DAW stays on the computer');
    const p = await open({ device: devices['iPhone 13'] });
    await p.evaluate(async () => {
      const C = PD.cpro, sr = 44100, L = __sine(220, 4, sr), id = 'cr-phoneproj1';
      const P = C.newProject({ id, title: { ka: 'ტელეფონის პროექტი', en: 'Phone project' }, bpm: 100, type: 'song' }); P.lesson.status = 'review';
      const tr = P.tracks.find(t => t.kind === 'chords'), rt = P.tracks.find(t => t.kind === 'rhythm');
      P.events.push(C.ev.make({ type: 'chord', trackId: tr.id, tb: 'abs', s: 0, d: 4, name: 'A' }), C.ev.make({ type: 'rhythm', trackId: rt.id, tb: 'abs', s: 0, d: .3, k: 'd' }), C.ev.make({ type: 'rhythm', trackId: rt.id, tb: 'abs', s: .6, d: .3, k: 'u' }));
      P.assets.push({ id: 'a1', kind: 'audio', name: 'p.wav', main: true, dur: 4, ext: 'wav' }); await PD.blobs.put('cr.a.' + id + '.a1', __wavOf([L, L], sr));
      await PD.blobs.put('cpro.p.' + id, JSON.stringify(P)); const I = PD.store.get('cpro.projects', {}) || {}; I[id] = { title: P.meta.title, updated: Date.now(), status: 'review', type: 'song', local: true }; PD.store.set('cpro.projects', I);
      PD.app.go('creatorpro');
    });
    await p.waitForTimeout(1200);
    const m = await p.evaluate(() => ({ desk: PD.cpro.desktop(), open: PD.cpro.ui.isOpen(), cph: !!document.querySelector('.cph'), cards: [...document.querySelectorAll('.cph-card b')].map(b => b.textContent), pill: (document.querySelector('.cph-card .cph-pill') || {}).textContent, ready: PD.i18n.t('cph.st.ready'), over: document.documentElement.scrollWidth - innerWidth }));
    ok(!m.desk && !m.open && m.cph, 'on a phone #creatorpro is the project manager, not the DAW', m);
    ok(m.cards.includes('ტელეფონის პროექტი') && m.pill === m.ready, 'the project is listed with its status („' + m.pill + '")', m);
    ok(m.over <= 0, 'nothing runs off the 390 px screen (' + m.over + ' px)', m);
    await shot(p, 'mobile');
    await p.locator('.cph-card .btn.primary').first().click(); await p.waitForTimeout(1500);
    const pv = await p.evaluate(() => ({ route: PD.app.route, param: PD.app.param, student: !!document.querySelector('[data-t="mlx.student"]'), l: PD.lessons.get('cr-phoneproj1'), ev: (PD.lessons.get('cr-phoneproj1') || {}).events }));
    ok(pv.route === 'lesson' && pv.param === 'cr-phoneproj1' && pv.student && pv.ev && pv.ev.length >= 2, 'Student preview opens the learner\'s real lesson page with its strokes (' + (pv.ev || []).length + ' events)', { route: pv.route, student: pv.student, n: (pv.ev || []).length });
    await shot(p, 'mobile-preview');
    await p.evaluate(() => document.querySelector('[data-t="mlx.endPrev"]').click()); await p.waitForTimeout(800);
    const back = await p.evaluate(() => ({ route: PD.app.route, cph: !!document.querySelector('.cph') }));
    ok(back.route === 'creatorpro' && back.cph, 'ending the preview returns to the project manager', back);
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
  }

  if (want('home')) {
    console.log('\n# Home: a shortcut into the studio, only on the owner\'s account');
    const seed = () => { const I = PD.store.get('cpro.projects', {}) || {}; I['cr-home1'] = { title: { ka: 'პირველი', en: 'First' }, updated: Date.now(), status: 'editing', type: 'song', local: true }; I['cr-home2'] = { title: { ka: 'მეორე', en: 'Second' }, updated: Date.now(), status: 'published', type: 'doli', local: true }; PD.store.set('cpro.projects', I); PD.app.go('profile'); PD.app.go('home'); };
    const geo = () => { const c = document.querySelector('.hm-tools .cph-home'), tl = document.querySelector('.hm-tools'); if (!c) return null; const a = c.getBoundingClientRect(), t = tl.getBoundingClientRect();
      return { full: Math.abs(a.width - t.width) < 2, text: c.innerText, h: Math.round(a.height), over: document.documentElement.scrollWidth - innerWidth, inTools: c.parentElement === tl }; };
    for (const [nm, o] of [['desktop', {}], ['phone', { device: devices['iPhone 13'] }]]) {
      const p = await open(o); await p.evaluate(seed); await p.waitForTimeout(900);
      const g = await p.evaluate(geo);
      ok(g && g.inTools && g.full, nm + ': the owner sees „PANDURI CREATOR PRO" on Home, a full-width row under the quick tools', g);
      ok(g && /2 პროექტი · 1 Draft · 1 გამოქვეყნებული/.test(g.text), nm + ': the card counts the projects (' + (g && g.text.replace(/\n/g, ' | ')) + ')', g);
      ok(g && g.over <= 0, nm + ': nothing runs off the screen (' + (g && g.over) + ' px)', g);
      await p.evaluate(() => document.querySelector('.cph-home').scrollIntoView({ block: 'center' })); await p.waitForTimeout(300); await shot(p, 'home-' + nm);
      await p.locator('.cph-home').click(); await p.waitForTimeout(1200);
      const r = await p.evaluate(() => ({ route: PD.app.route, daw: PD.cpro.ui.isOpen(), cph: !!document.querySelector('.cph') }));
      ok(r.route === 'creatorpro' && (nm === 'desktop' ? r.daw : r.cph && !r.daw), nm + ': one tap opens ' + (nm === 'desktop' ? 'the DAW' : 'the phone\'s project manager'), r);
      ok(!p.errors.length, nm + ': no page errors', p.errors);
      await p.context().close();
    }
    const l = await open({ owner: false }); await l.evaluate(() => { PD.app.go('profile'); PD.app.go('home'); }); await l.waitForTimeout(800);
    const lh = await l.evaluate(() => ({ card: !!document.querySelector('.cph-home'), text: document.body.innerText.includes('PANDURI CREATOR PRO'), tools: document.querySelectorAll('.hm-tools .hm-tool').length }));
    ok(!lh.card && !lh.text && lh.tools >= 7, 'a learner\'s Home has no studio card (' + lh.tools + ' quick tools as before)', lh);
    await l.context().close();
  }

  if (want('any')) {
    console.log('\n# Any lesson of the app opens in PANDURI CREATOR PRO, and what the owner publishes replaces it');
    const p = await open();
    const lp = async id => { await p.evaluate(i => PD.app.go('lesson', i), id); await p.waitForTimeout(700); return p.evaluate(() => ({ pro: !!document.querySelector('[data-t="cpa.edit"]'), old: !!document.querySelector('[data-t="les.edit"]') })); };
    const b1 = await lp('m1');
    ok(b1.pro && !b1.old, 'the owner\'s lesson page („პირველი მელოდია") has „Edit in PANDURI CREATOR PRO", not the old Studio button', b1);
    await shot(p, 'any-lesson-page');
    await p.locator('[data-t="cpa.edit"]').first().click();
    await p.waitForFunction(() => PD.cpro.ui.isOpen() && PD.cpro.store.P && PD.cpro.store.P.id === 'm1', null, { timeout: 20000 }); await p.waitForTimeout(800);
    const m1 = await p.evaluate(() => { const C = PD.cpro, P = C.store.P, base = PD.cpro.any.baseLesson('m1'), sec = C.tm ? null : null;
      const notes = P.events.filter(e => e.type === 'note').sort((a, b) => C.ev.s(a) - C.ev.s(b)), plk = base.events.filter(e => !e.chordId).sort((a, b) => a.t - b.t || a.s - b.s);
      return { route: PD.app.route, ov: P.meta.override, n: notes.length, base: plk.length, same: plk.every((e, i) => notes[i] && notes[i].str === e.s && notes[i].fret === e.f && Math.abs(C.ev.s(notes[i]) - PD.lessons.timeOf(base, e.t)) < .002),
        secs: P.events.filter(e => e.type === 'section').length, bsecs: base.sections.length, banner: !!document.querySelector('#cpro') && document.querySelector('#cpro').innerText.includes('ჩაანაცვლებს') }; });
    ok(m1.route === 'creatorpro' && m1.ov && m1.ov.kind === 'lesson' && m1.ov.base === 'm1', 'one tap opens the lesson itself as a project with its own id (m1)', m1.ov);
    ok(m1.n === m1.base && m1.same, 'every note is there on its string, fret and second (' + m1.n + ' of ' + m1.base + ')', m1);
    ok(m1.secs === m1.bsecs, 'its parts too (' + m1.secs + ')', m1);
    // the owner changes it and publishes
    const pub = await p.evaluate(async () => { const C = PD.cpro, S = C.store, srv = window.__srv;
      const n0 = S.P.events.filter(e => e.type === 'note').sort((a, b) => C.ev.s(a) - C.ev.s(b))[0]; S.tx('fret', () => { S.set(n0.id, { fret: 2, m: Math.round(PD.theory.midi(n0.str, 2)) }); });
      const okC = C.ui.confirm; C.ui.confirm = async () => true; const r = await C.lesson.publish(); C.ui.confirm = okC;
      await PD.musicLib.loadPublished(); PD.lessons.reload(); const l = PD.lessons.get('m1'), e0 = l.events.slice().sort((a, b) => a.t - b.t)[0];
      return { r, calls: srv.calls.map(c => c.fn + ':' + c.id).filter(x => /m1/.test(x)), creatorCreate: srv.calls.some(c => c.fn === 'creator_create' && c.id === 'm1'), ov: srv.l.m1 && srv.l.m1.published && srv.l.m1.published.override,
        l: { edited: l.edited, demo: l.demo, path: l.path, type: l.type, level: l.level, n: l.events.length, f0: e0 && e0.f, s0: e0 && e0.s, inMusic: PD.musicLib.ids().includes('m1') } }; });
    ok(pub.r && !pub.creatorCreate && pub.ov && pub.ov.kind === 'lesson', 'Publish saves it under its own id (no Creator id) and marks what it replaces', pub);
    ok(pub.l.edited && pub.l.demo === false && pub.l.path === 'melody' && pub.l.type === 'melody' && pub.l.level === 1 && !pub.l.inMusic, 'learners get the edited lesson in its old place (path melody, level 1), not a new song', pub.l);
    ok(pub.l.f0 === 2 && pub.l.n === m1.base, 'the change reached the learner\'s lesson (first note fret 0 → ' + pub.l.f0 + ', ' + pub.l.n + ' notes)', pub.l);
    const un = await p.evaluate(async () => { await PD.cpro.lesson.unpublish.call ? null : null; const okC = PD.cpro.ui.confirm; PD.cpro.ui.confirm = async () => true; await PD.cpro.lesson.unpublish(); PD.cpro.ui.confirm = okC; const l = PD.lessons.get('m1'); return { edited: !!l.edited, demo: l.demo, f0: l.events.slice().sort((a, b) => a.t - b.t)[0].f }; });
    ok(!un.edited && un.demo === true && un.f0 === 0, 'Unpublish brings the shipped lesson back', un);
    // strums and chords survive the round trip (an exercise)
    const rt = await p.evaluate(() => { const C = PD.cpro, base = C.any.baseLesson('poc-rhythm'), P = C.any.seed('poc-rhythm', 'lesson'), D = C.compile(P); PD.musicLib.setPreview('poc-rhythm', D); PD.lessons.reload();
      const l = PD.lessons.get('poc-rhythm'), key = e => [e.t.toFixed(3), e.s, e.f, e.st, !!e.acc].join(':'), A = base.events.map(key).sort(), B = l.events.map(key).sort();
      const res = { n: A.length, m: B.length, same: A.join() === B.join(), chords: P.events.filter(e => e.type === 'chord').map(e => e.name), strokes: P.events.filter(e => e.type === 'rhythm').length, type: l.type, path: l.path, metro: l.metro };
      PD.musicLib.setPreview('poc-rhythm', null); PD.lessons.reload(); return res; });
    ok(rt.same && rt.n === rt.m, 'an exercise of strums comes back the same, stroke by stroke (' + rt.m + ' of ' + rt.n + '; chords ' + rt.chords.join(' ') + ', ' + rt.strokes + ' strokes)', rt);
    ok(rt.type === 'exercise' && rt.metro === true, 'and stays an exercise with its metronome', rt);
    // a MUSIC-library song and a recorded performance
    await p.evaluate(() => PD.app.go('lesson', 'sb-suliko')); await p.waitForTimeout(600);
    const sb = await p.evaluate(async () => { const C = PD.cpro; await C.any.open('sb-suliko'); const P = C.store.P; return { id: P.id, kind: P.meta.override && P.meta.override.kind, chords: P.events.filter(e => e.type === 'chord').length, beats: (P.tempo.anchors || []).length, audio: P.assets.filter(a => a.kind === 'audio').length }; });
    ok(sb.id === 'sb-suliko' && sb.kind === 'musiclib' && sb.chords > 5 && sb.beats > 20, 'a MUSIC-library song (Suliko) opens with its chords and beat map (' + sb.chords + ' chords, ' + sb.beats + ' beats, ' + sb.audio + ' recording)', sb);
    const pf = await p.evaluate(async () => { const C = PD.cpro; await C.any.open('diaco-solo'); const P = C.store.P; return { id: P.id, kind: P.meta.override && P.meta.override.kind, audio: P.assets.filter(a => a.kind === 'audio').map(a => a.name + ' ' + Math.round(a.dur) + 's') }; });
    ok(pf.id === 'diaco-solo' && pf.kind === 'lesson' && pf.audio.length === 1, 'the teacher\'s recorded solo opens with its recording on the timeline (' + pf.audio.join() + ')', pf);
    await shot(p, 'any-daw');
    await p.evaluate(() => { PD.cpro.ui.close && null; PD.app.go('creatorpro', 'new'); }); await p.waitForTimeout(1500);
    const nw = await p.evaluate(() => ({ dlg: [...document.querySelectorAll('.cpr-scrim')].some(x => !!x.querySelector('.cpr-types')), open: PD.cpro.ui.isOpen() }));
    ok(nw.open && nw.dlg, 'a new lesson from the lesson lists opens PANDURI CREATOR PRO\'s new-project dialog', nw);
    await p.evaluate(() => document.querySelectorAll('.cpr-scrim').forEach(x => x.remove()));
    ok(!p.errors.length, 'no page errors', p.errors);
    await p.context().close();
    const l = await open({ owner: false });
    await l.evaluate(() => PD.app.go('lesson', 'm1')); await l.waitForTimeout(700);
    const lb = await l.evaluate(() => ({ pro: !!document.querySelector('[data-t="cpa.edit"]'), old: !!document.querySelector('[data-t="les.edit"]') }));
    ok(!lb.pro && !lb.old, 'a learner sees no edit button on the lesson page', lb);
    await l.context().close();
  }

  await b.close(); srv.close();
  console.log('\n' + passes + ' passed, ' + fails + ' failed'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
