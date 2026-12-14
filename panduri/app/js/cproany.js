/* =====================================================================
   PANDURI CREATOR PRO — every lesson of the app opens here (2026-12-09).

   The owner asked: „Edit in Studio" must open the lesson in PANDURI
   CREATOR PRO, any lesson — a song, a melody, a solo, an exercise, a
   MUSIC-library song, a recorded performance — and what he publishes
   must replace it in the app for everyone. Only he may do it: the button
   is shown to the owner's account alone and every write is checked again
   by the server (song_lesson_save / _publish call lesson_owner()).

   One project per lesson, with the lesson's own id, so the published copy
   lands on the same id and the learners' progress carries over:
   · Creator lessons (cr-…)          — their project, as before;
   · MUSIC-library songs (sb-…, ml-…) — their draft or published copy
     (C.fromLegacy), with the recording the app plays;
   · the app's other lessons         — the lesson's notes, strums, chords
     and parts converted from beats to seconds (lessonToD), with its
     recording when it has one. Published, such a copy carries
     `override: { kind: 'lesson' }` and musiclib lays its content over the
     lesson in its own place (path, level, order, kind of practice stay);
     unpublishing brings the shipped lesson back.
   Nothing is uploaded until the owner saves; the shipped lesson itself is
   never changed.
   ===================================================================== */
PD.i18n.add({
  'cpa.edit': ['რედაქტირება PANDURI CREATOR PRO-ში', 'Edit in PANDURI CREATOR PRO'],
  'cpa.desk': ['სრული რედაქტირება კომპიუტერზეა (macOS · Windows) — აქ პროექტები და მოსწავლის თვალით ნახვაა.', 'Full editing is on the computer (macOS · Windows) — here you have the projects and the student preview.'],
  'cpa.opening': ['„{t}" იხსნება PANDURI CREATOR PRO-ში…', 'Opening „{t}" in PANDURI CREATOR PRO…'],
  'cpa.audio': ['ჩანაწერი დაემატა: {f}', 'Recording added: {f}'],
  'cpa.audioErr': ['ჩანაწერი ვერ ჩაიტვირთა ({e}) — ნოტები და რითმი მაინც რედაქტირდება.', 'The recording did not load ({e}) — the notes and rhythm can still be edited.'],
  'cpa.unknown': ['ეს გაკვეთილი ვერ ვიპოვე: {id}', 'Lesson not found: {id}'],
  'cpa.banner': ['ეს აპის არსებული გაკვეთილია — „{t}". გამოქვეყნება მას ყველა მოსწავლესთან ჩაანაცვლებს: ადგილი, დონე და პროგრესი იგივე რჩება. გამოქვეყნების გაუქმება წინა ვერსიას აბრუნებს.', 'This is one of the app\'s lessons — „{t}". Publishing replaces it for every learner: its place, level and progress stay. Unpublishing brings the previous version back.'],
  'cpa.v': ['ცვლის აპის გაკვეთილს', 'Replaces the app\'s lesson'],
  'cpa.k.lesson': ['სასწავლო გაკვეთილი', 'Course lesson'],
  'cpa.k.musiclib': ['MUSIC ბიბლიოთეკის სიმღერა', 'MUSIC library song']
});

(() => {
  const C = PD.cpro; if (!C) return;
  const h = PD.h, t = PD.i18n.t, pick = o => PD.i18n.pick(o), U = () => C.ui, S = () => C.store;
  const owner = () => !!(PD.cloud && PD.cloud.isOwner);
  const IDX = 'cpro.projects';
  const ML = () => PD.musicLib;
  const online = () => !!(PD.cloud && PD.cloud.configured && PD.cloud.user && owner());

  /** the shipped lesson behind an id, never an owner's published copy laid over it */
  function baseLesson(id) {
    const cur = PD.curriculum.lessons().find(l => l.id === id); if (cur) return PD.lessons.normalize(cur);
    const l = PD.lessons.get(id); if (!l) return null; if (l.overridden) return l.overridden;
    return !l.user && !l.musiclib && !l.creator ? l : null;
  }
  /** 'creator' · 'musiclib' · 'lesson' · null */
  function kindOf(id) {
    if (!id) return null;
    if (/^cr-/.test(id)) return 'creator';
    const M = ML(); if (M && M.ids && M.ids().includes(id)) return 'musiclib';
    const l = PD.lessons.get(id); if (!l || l.user || /^(rhythm-|tr-)/.test(id) || (l.derived && !l.overridden)) return null;
    return l.musiclib && !l.overridden ? 'musiclib' : 'lesson';
  }
  const TYPE = l => l.type === 'melody' ? 'melody' : l.type === 'solo' ? 'solo' : l.type === 'song' ? 'song' : (l.events || []).some(e => e.chordId) ? 'rhythm' : 'technique';
  const CATS = { melody: ['melodies'], solo: ['solos'], song: ['songs'], rhythm: ['teaching'], technique: ['teaching'] };

  /** a lesson of the app (beats, strings, frets) → the learner format Creator Pro reads (seconds) */
  function lessonToD(l) {
    if (!(l.bpm > 0)) l = Object.assign({}, l, { bpm: 90 });   // a recorded performance has no tempo of its own: a grid to start from, the owner sets it
    const LS = PD.lessons, [num, den] = Array.isArray(l.meter) ? l.meter : [4, 4];
    const endB = Math.ceil(Math.max(LS.end(l), ...(l.sections || []).map(s => s.to || 0), num)) + num;
    const beats = []; for (let b = 0; b <= endB; b++) beats.push(+LS.timeOf(l, b).toFixed(4));
    const sec = b => +LS.timeOf(l, b).toFixed(4), ev = (l.events || []).slice().sort((a, b) => a.t - b.t || a.s - b.s);
    const notes = ev.filter(e => !e.chordId).map(e => { const s0 = sec(e.t), s1 = sec(e.t + (e.d || .5)); return [s0, +Math.max(.04, s1 - s0).toFixed(4), Math.round(PD.theory.midi(e.s, e.f)), e.s, e.f, e.fi != null ? e.fi : null, e.technique && !/pluck|strum/.test(e.technique) ? e.technique : null]; });
    const groups = new Map(); ev.filter(e => e.chordId).forEach(e => { const k = e.chordId + '@' + e.t; if (!groups.has(k)) groups.set(k, { t: e.t, name: e.chord || '', st: e.st, acc: !!e.acc, f: [null, null, null] }); groups.get(k).f[e.s - 1] = e.f; });
    const G = [...groups.values()].sort((a, b) => a.t - b.t), chords = [], strokes = [];
    G.forEach(g => {
      const v = g.f.map(x => x == null ? 0 : x), last = chords[chords.length - 1];
      if (!last || last.chord !== g.name || String(last.v) !== String(v)) chords.push({ t: sec(g.t), chord: g.name || C.chordName(0, ''), v });
      strokes.push({ t: sec(g.t), k: g.st === 'up' ? (g.acc ? 'U' : 'u') : (g.acc ? 'D' : 'd') });
    });
    const sections = (l.sections || []).map(s => ({ kind: 'phrase', name: pick(s.name) || '', start: sec(s.from), end: sec(s.to), from: s.from, to: s.to }));
    const ty = TYPE(l);
    return { schema: 'panduri-song', v: 2, id: l.id, title: l.title, level: l.level || 1, bpm: l.bpm || 90, kind: ty === 'song' || ty === 'rhythm' ? 'song' : 'melody',
      meter: { beatsPerBar: num, sub: 2, label: num + '/' + den }, beats, duration: beats[beats.length - 1], chords, strokes, notes, sections,
      creator: { type: ty, lessonType: ty, desc: l.desc || { ka: '', en: '' }, categories: CATS[ty] } };
  }

  /** the recording the app plays for this lesson: { url, name, path? } or null */
  async function sourceAudio(id, kind) {
    if (kind === 'musiclib') {
      const a = ML() && ML().audioOf ? await ML().audioOf(id).catch(() => null) : null; if (!a || !a.url) return null;
      const pub = ML().published && ML().published()[id];
      return { url: a.url, name: id + '.' + ((/\.(\w{2,4})(?:$|\?)/.exec(a.url) || [])[1] || 'mp3'), path: a.kind === 'published' && pub ? pub.audio : null };
    }
    const l = baseLesson(id); if (!l) return null; const media = (PD.assets && PD.assets.media) || {};
    const take = (l.recordingTakes || [])[0], key = take ? take.file : l.stems && (l.stems.full || l.stems.music);
    if (!key) return null; const k = String(key).split('#')[0];
    if (/^blob:/.test(k)) { const b = await PD.blobs.get(k.slice(5)).catch(() => null); return b ? { blob: b, name: id + '.wav' } : null; }
    const url = media[k] || (/^(media|lesson-audio)\//.test(k) ? k : null); return url ? { url, name: k.split('/').pop() } : null;
  }
  async function attachAudio(id, kind) {
    const src = await sourceAudio(id, kind).catch(() => null); if (!src) return null;
    try {
      const blob = src.blob || await (await fetch(src.url)).blob(); if (!blob || blob.size < 64) throw new Error('empty');
      const file = new File([blob], src.name, { type: blob.type || 'audio/mpeg' });
      const a = await C.project.importAudio(file, { role: 'original' }); if (!a) return null;
      if (src.path) S().setPath('meta.keepAudio', { path: src.path, asset: a.id });   // published with this recording: publishing again keeps it
      U().toast(t('cpa.audio', { f: file.name })); return a;
    } catch (e) { U().toast(t('cpa.audioErr', { e: e.message || e }), { ms: 7000 }); return null; }
  }

  /** a project for the lesson, kept on this computer under the lesson's id (opened by C.project.open) */
  function seed(id, kind) {
    let D = null, base = null;
    if (kind === 'musiclib') { const d = ML().data(id); if (!d) return null; D = Object.assign({}, d, { id }); }
    else { base = baseLesson(id); if (!base) return null; D = lessonToD(base); }
    const P = C.fromLegacy(D); P.id = id; delete P.legacy;
    if (kind === 'musiclib') { const song = (D.kind || 'song') === 'song' || D.kind === 'dance'; P.meta.type = C.typeOf((D.creator && (D.creator.lessonType || D.creator.type)) || (song ? 'song' : 'melody')); if (!D.creator) P.meta.cats = D.kind === 'dance' ? ['melodies'] : ['songs']; }
    P.meta.override = { kind, base: id, title: D.title || null, dkind: D.kind || null };
    P.lesson.status = 'editing'; if (kind === 'lesson') P.lesson.stages = null;
    return P;
  }
  const remember = P => { const m = PD.store.get(IDX, {}) || {}; m[P.id] = Object.assign(m[P.id] || {}, { title: P.meta.title, updated: P.updated || Date.now(), created: Date.now(), type: P.meta.type, status: 'draft', local: true, override: P.meta.override.kind }); PD.store.set(IDX, m); };
  async function serverDraft(id) { if (!online()) return null; try { const r = await PD.cloud.db.select('song_lesson_drafts', { select: 'rev', id: 'eq.' + id }); return r && r[0] || null; } catch (_) { return null; } }

  let opening = null;
  /** open lesson id in the DAW (the workspace opens first when it is closed) */
  async function open(id) {
    if (!owner()) return false;
    if (opening) return opening;
    opening = (async () => {
      const kind = kindOf(id); if (!kind) { U().toast(t('cpa.unknown', { id })); return false; }
      if (kind === 'creator') return U().open(id);
      const l = PD.lessons.get(id); U().toast(t('cpa.opening', { t: pick(l && l.title) || id }), { ms: 2500 });
      const known = (PD.store.get(IDX, {}) || {})[id] || await PD.blobs.get('cpro.p.' + id).catch(() => null) || await serverDraft(id);
      let fresh = false;
      if (!known) { const P = seed(id, kind); if (!P) { U().toast(t('cpa.unknown', { id })); return false; } await PD.blobs.put('cpro.p.' + id, JSON.stringify(P)); remember(P); fresh = true; }
      if (!await U().open(id) || !S().P || S().P.id !== id) return false;
      const P = S().P;
      if (!P.meta.override) S().setPath('meta.override', { kind, base: id, title: (l && l.title) || null, dkind: null });   // a draft the older song editor saved
      if (!P.assets.some(a => a.kind === 'audio')) await attachAudio(id, kind);
      if (fresh || S().dirty) await C.project.save({ quiet: true, label: 'from the app' });
      U().go('arrange'); return true;
    })().finally(() => { opening = null; });
    return opening;
  }
  /** the lesson page's button: the DAW on a computer, the project manager on a phone */
  function edit(id) {
    if (!owner()) return;
    if (!C.desktop()) { PD.ui.toast(t('cpa.desk'), 5000); PD.app.go('creatorpro'); return; }
    PD.app.go('creatorpro', 'l:' + id);
  }
  /** a button for any lesson page (null for everyone but the owner, or a lesson the studio cannot hold) */
  function button(l, cls) {
    if (!owner() || !l || !kindOf(l.id)) return null;
    return h('button', { class: cls || 'btn small', type: 'button', html: (PD.ic && PD.ic.edit ? PD.ic.edit : '') + '<span data-t="cpa.edit"></span>', onclick: () => edit(l.id) });
  }

  // the learner copy of such a project names what it replaces (musiclib reads it), and keeps a MUSIC song's own kind
  const baseCompile = C.compile;
  C.compile = (P, o) => {
    const D = baseCompile(P, o), ov = P.meta && P.meta.override;
    if (ov) { D.override = { kind: ov.kind, base: ov.base }; if (ov.kind === 'musiclib' && ov.dkind === 'dance') D.kind = 'dance'; }
    return D;
  };

  C.any = { open, edit, button, kindOf, lessonToD, seed, baseLesson };
})();
