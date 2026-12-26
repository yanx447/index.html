/* =====================================================================
   PANDURI Creator Pro — projects: browser, storage, autosave, recovery,
   versions, the .panduri package, and the Export Center.

   Where a project lives: on this computer at once (IndexedDB: the project,
   a recovery copy written a moment after every change, the last 30 saved
   versions), and — when the owner is signed in and the server has the
   lesson tables — as his private draft (song_lesson_drafts, owner-only on
   the server). The draft is the learner format compiled from the project,
   with the whole project inside it (draft.pro), so the older PANDURI
   Creator, the student preview and publishing all keep working.
   A project made in the older Creator opens here and is converted; the old
   draft is not changed until the owner saves.
   The .panduri file is a ZIP: project.json, manifest.json and, by choice,
   the audio and the owner's samples — it opens on another computer.
   ===================================================================== */
PD.i18n.add({
  'cpro.pb.files': ['ფაილიდან გახსნა', 'Open from file'],
  'cpro.pb.current': ['მიმდინარე პროექტი', 'Current project'],
  'cpro.pb.switching': ['პროექტი იხსნება…', 'Opening project…'],
  'cpro.pb.unsupported': ['ეს ფაილი ვერ გაიხსნა — {f}', 'Unsupported file — {f}'],
  'cpro.pb.abortedAudio': ['იმპორტის დროს სხვა პროექტი გაიხსნა. აუდიო იმ პროექტში აირჩიე, რომელშიც გინდა დამატება.', 'The project changed during import. Choose the audio in the project where it belongs.'],
  'cpro.pb.title': ['პროექტები', 'Projects'], 'cpro.pb.new': ['ახალი პროექტი', 'New project'], 'cpro.pb.open': ['გახსნა', 'Open'], 'cpro.pb.search': ['პროექტის ძებნა', 'Search projects'], 'cpro.pb.recent': ['ბოლოს გახსნილი', 'Recent'], 'cpro.pb.all': ['ყველა', 'All'], 'cpro.pb.archived': ['არქივი', 'Archived'],
  'cpro.pb.rename': ['სახელის შეცვლა', 'Rename'], 'cpro.pb.dup': ['დუბლირება', 'Duplicate'], 'cpro.pb.archive': ['არქივში', 'Archive'], 'cpro.pb.restore': ['აღდგენა', 'Restore'], 'cpro.pb.delete': ['წაშლა', 'Delete'], 'cpro.pb.none': ['ჯერ პროექტი არ გაქვს. შექმენი ახალი ან ჩააგდე აუდიო / .panduri ფაილი.', 'No projects yet. Create one or drop an audio / .panduri file.'],
  'cpro.pb.legacy': ['ძველი Creator', 'Older Creator'], 'cpro.pb.cloud': ['ანგარიშში', 'Account'], 'cpro.pb.local': ['ამ კომპიუტერზე', 'This computer'], 'cpro.pb.delQ': ['წავშალო „{t}"? ამ კომპიუტერიდან და (თუ შეინახე) ანგარიშიდან წაიშლება. გამოქვეყნებულ გაკვეთილს ეს არ ეხება.', 'Delete “{t}”? It is removed from this computer and (if saved there) from the account. A published lesson is not affected.'],
  'cpro.np.title': ['ახალი პროექტი', 'New project'], 'cpro.np.name': ['სახელი (ქართ.)', 'Title (Georgian)'], 'cpro.np.nameEn': ['სახელი (ინგლ.)', 'Title (English)'], 'cpro.np.bpm': ['საწყისი ტემპი (BPM)', 'Starting tempo (BPM)'], 'cpro.np.sig': ['ზომა', 'Time signature'], 'cpro.np.type': ['გაკვეთილის ტიპი', 'Lesson type'], 'cpro.np.audio': ['აუდიო (არჩევითი)', 'Audio (optional)'],
  'cpro.type.song': ['სიმღერის გაკვეთილი', 'Song lesson'], 'cpro.type.melody': ['მელოდიის გაკვეთილი', 'Melody lesson'], 'cpro.type.solo': ['სოლოს გაკვეთილი', 'Solo lesson'], 'cpro.type.full': ['კომბინირებული გაკვეთილი', 'Combined lesson'],
  'cpro.type.chords': ['აკორდების გაკვეთილი', 'Chords lesson'], 'cpro.type.rhythm': ['რითმის გაკვეთილი', 'Rhythm lesson'], 'cpro.type.doli': ['დოლის თანხლებით სავარჯიშო', 'Practice with doli'], 'cpro.type.technique': ['ტექნიკური სავარჯიშო', 'Technique exercise'],
  'cpro.typeD.song': ['აკორდები, რითმი, ტექსტი', 'Chords, rhythm, lyrics'], 'cpro.typeD.melody': ['ნოტები, ტაბულატურა, თითები', 'Notes, tablature, fingers'], 'cpro.typeD.solo': ['დეტალური მელოდიური ტრანსკრიფცია', 'A detailed melodic transcription'], 'cpro.typeD.full': ['აკორდები, რითმი და მელოდია ერთად', 'Chords, rhythm and melody together'],
  'cpro.typeD.chords': ['აკორდები და მათი შეცვლა', 'Chords and the changes between them'], 'cpro.typeD.rhythm': ['დარტყმები ↓ ↑ და აქცენტები', 'Strokes ↓ ↑ and accents'], 'cpro.typeD.doli': ['ფანდური და დოლი ერთ Timeline-ზე', 'Panduri and doli on one timeline'], 'cpro.typeD.technique': ['ნოტები, სიმები, ლადები', 'Notes, strings, frets'],
  'cpro.rec.q': ['„{t}" ავარიულად დაიხურა ან არ შეინახა ({d}). აღვადგინო ბოლო ავტომატური ასლი?', '“{t}” closed without saving ({d}). Restore the last automatic copy?'], 'cpro.rec.yes': ['აღდგენა', 'Restore'], 'cpro.rec.no': ['შენახული ვერსია', 'Saved version'],
  'cpro.saved': ['შენახულია', 'Saved'], 'cpro.savedCloud': ['შენახულია ანგარიშში (ვერსია {r})', 'Saved to the account (revision {r})'], 'cpro.noMig': ['სერვერზე Creator-ის ცხრილები ჯერ არ არის (migration 202611250001) — პროექტი ამ კომპიუტერზე ინახება.', 'The server has no Creator tables yet (migration 202611250001) — the project is kept on this computer.'],
  'cpro.conflict': ['ანგარიშში ამ პროექტის უფრო ახალი ვერსიაა (ვერსია {s}; ეს კომპიუტერი ვერსია {b}-ზე იყო). შენი ცვლილებები ამ კომპიუტერზე შენახულია, ანგარიში არ შეცვლილა.', 'The account has a newer version of this project (revision {s}; this computer was on revision {b}). Your changes are saved on this computer; the account was not changed.'], 'cpro.offline': ['ანგარიშში შენახვა ვერ მოხერხდა ({e}). ცვლილებები ამ კომპიუტერზეა; კავშირის აღდგენისას თავიდან ვცდი.', 'Could not save to the account ({e}). The changes are on this computer; I retry when the connection is back.'],
  'cpro.saveLocalErr': ['ამ კომპიუტერზე ჩაწერა ვერ მოხერხდა: {e}. პროექტი გახსნილი რჩება, ავტომატური ასლი შენახულია — სცადე თავიდან.', 'Could not write to this computer: {e}. The project stays open and the automatic copy is kept — try again.'],
  'cpro.sync.resolve': ['გადაწყვეტა…', 'Resolve…'], 'cpro.sync.retry': ['თავიდან ცდა', 'Retry'], 'cpro.sync.cfTitle': ['ვერსიების კონფლიქტი', 'Version conflict'],
  'cpro.sync.cfBody': ['ანგარიშში ვერსია {s}-ია ({at}). ეს კომპიუტერი ვერსია {b}-დან აგრძელებდა — სხვა მოწყობილობამ ან ფანჯარამ შეინახა მეტი.', 'The account has revision {s} ({at}). This computer continued from revision {b} — another device or window saved since.'],
  'cpro.sync.cfSafe': ['ამ კომპიუტერის ვერსია ნებისმიერ შემთხვევაში ვერსიების ისტორიაში რჩება.', 'Whatever you choose, this computer’s version stays in the version history.'],
  'cpro.sync.mine': ['ჩემი დარჩეს (ანგარიშში გადაიწეროს)', 'Keep mine (overwrite the account)'], 'cpro.sync.copy': ['ორივე: ჩემი — ახალ ასლად', 'Keep both: mine as a new copy'], 'cpro.sync.theirs': ['ანგარიშის ვერსიის გახსნა', 'Open the account’s version'], 'cpro.sync.loaded': ['გაიხსნა ანგარიშის ვერსია {r}', 'Opened the account’s revision {r}'],
  'cpro.sync.local': ['ამ კომპიუტერზე', 'This computer'], 'cpro.sync.acct': ['ანგარიში', 'Account'], 'cpro.sync.s.synced': ['ვერსია {r}', 'revision {r}'], 'cpro.sync.s.pending': ['ატვირთვას ელოდება', 'waiting to upload'], 'cpro.sync.s.offline': ['კავშირი არ არის — ელოდება', 'offline — waiting'], 'cpro.sync.s.error': ['შეცდომა', 'error'], 'cpro.sync.s.conflict': ['კონფლიქტი', 'conflict'], 'cpro.sync.s.stale': ['ანგარიშში უფრო ახალია', 'newer in the account'], 'cpro.sync.s.nomig': ['სერვერი მზად არ არის', 'server not ready'], 'cpro.sync.s.off': ['არ არის შესული', 'not signed in'],
  'cpro.ver.title': ['ვერსიების ისტორია', 'Version history'], 'cpro.ver.open': ['ამ ვერსიის გახსნა', 'Open this version'], 'cpro.ver.none': ['ჯერ შენახული ვერსია არ არის.', 'No saved versions yet.'], 'cpro.saveAs': ['შენახვა როგორც…', 'Save as…'],
  'cpro.pkg.what': ['რა ჩაიდოს', 'What goes in'], 'cpro.pkg.project': ['მხოლოდ პროექტი', 'Project only'], 'cpro.pkg.audio': ['პროექტი + აუდიო', 'Project with audio'], 'cpro.pkg.samples': ['პროექტი + სემპლები', 'Project with samples'], 'cpro.pkg.full': ['სრული პაკეტი', 'Full project package'],
  'cpro.pkg.bad': ['ეს ფაილი PANDURI-ს პროექტი არ არის.', 'This file is not a PANDURI project.'], 'cpro.pkg.opened': ['პროექტი გაიხსნა: {t}', 'Project opened: {t}'], 'cpro.relink': ['ფაილის მიბმა', 'Relink'], 'cpro.missing': ['ვერ მოიძებნა: {f}', 'Missing: {f}'],
  'cpro.x.title': ['Export Center', 'Export Center'], 'cpro.x.sub': ['აუდიო · MIDI · PDF · პროექტი — ყველაფერი რეალური ფაილებია ამ კომპიუტერზე', 'Audio · MIDI · PDF · project — real files on this computer'],
  'cpro.x.audio': ['აუდიო', 'Audio'], 'cpro.x.fmt': ['ფორმატი', 'Format'], 'cpro.x.sr': ['Sample rate', 'Sample rate'], 'cpro.x.ch': ['არხები', 'Channels'], 'cpro.x.mode': ['რა', 'What'], 'cpro.x.range': ['მონაკვეთი', 'Range'], 'cpro.x.norm': ['Normalize (−0.1 dBFS peak)', 'Normalize (−0.1 dBFS peak)'], 'cpro.x.dither': ['Dither (TPDF)', 'Dither (TPDF)'], 'cpro.x.tail': ['Render tail (წმ)', 'Render tail (s)'], 'cpro.x.click': ['მეტრონომით', 'With metronome'],
  'cpro.x.m.mix': ['სრული მიქსი', 'Full mix'], 'cpro.x.m.sel': ['მონიშნული ტრეკები', 'Selected tracks'], 'cpro.x.m.stems': ['ცალკეული Stem-ები (ZIP)', 'Individual stems (ZIP)'], 'cpro.x.m.vi': ['მხოლოდ ვირტუალური ფანდური', 'Virtual Panduri only'], 'cpro.x.m.orig': ['ორიგინალი აუდიო', 'Original audio'], 'cpro.x.m.backing': ['Backing Track (ფანდურის გარეშე)', 'Backing track (no panduri)'],
  'cpro.x.r.all': ['მთელი პროექტი', 'Whole project'], 'cpro.x.r.loop': ['Loop / Cycle', 'Loop / cycle'], 'cpro.x.r.sel': ['მონიშნული მონაკვეთი', 'Selected range'], 'cpro.x.r.sec': ['გაკვეთილის ნაწილი', 'Lesson section'],
  'cpro.x.render': ['Render და ჩამოტვირთვა', 'Render and download'], 'cpro.x.rendering': ['Render… {s}', 'Rendering… {s}'], 'cpro.x.done': ['მზადაა: {f}', 'Ready: {f}'], 'cpro.x.flac': ['FLAC და MP3: encoder ჯერ არ არის აპში (BLOCKED) — WAV უდანაკარგოა.', 'FLAC and MP3: no encoder in the app yet (BLOCKED) — WAV is lossless.'],
  'cpro.x.midi': ['MIDI · Standard MIDI File', 'MIDI · Standard MIDI File'], 'cpro.x.midiD': ['Format 1 · 960 PPQ · Tempo Map (ramp 1/16 ნაბიჯებით) · ზომები. რითმი დოკუმენტირებული ფანდურის mapping-ით (არხი 10); სიმი/ლადი/თითი ტექსტურ მეტა-მოვლენაშია (PD:s=…).', 'Format 1 · 960 PPQ · tempo map (ramps in 1/16 steps) · time signatures. Rhythm with the documented panduri mapping (channel 10); string/fret/finger in a text meta event (PD:s=…).'],
  'cpro.x.pdf': ['PDF · დასაბეჭდი გაკვეთილი', 'PDF · printable lesson'], 'cpro.x.pdfD': ['A4 · ქართული Unicode ფონტით. ტაბულატურა, აკორდების დიაგრამები, რითმის სქემა (აქცენტი წითლად), ტექსტი აკორდებით, მარტივი ნოტაცია.', 'A4 · with a Georgian Unicode font. Tablature, chord diagrams, rhythm scheme (accents in red), lyrics with chords, simple notation.'],
  'cpro.x.portrait': ['Portrait', 'Portrait'], 'cpro.x.landscape': ['Landscape', 'Landscape'], 'cpro.x.lang': ['ენა', 'Language'], 'cpro.x.proj': ['პროექტი · .panduri', 'Project · .panduri'], 'cpro.x.projD': ['ZIP: project.json + manifest.json (+ audio/ + samples/). სხვა კომპიუტერზე იხსნება; დაკარგული ფაილისთვის — Relink.', 'ZIP: project.json + manifest.json (+ audio/ + samples/). Opens on another computer; a missing file → Relink.'],
  'cpro.x.notation': ['ნოტაცია გამარტივებულია: სიმაღლეები ზუსტია, ხანგრძლივობა მერვედებზე მრგვალდება.', 'Notation is simplified: pitches are exact, lengths are rounded to eighths.']
});
PD.cpro = PD.cpro || {};
(() => {
  const C = PD.cpro, h = PD.h, t = (k, v) => PD.i18n.t(k, v), S = () => C.store;
  const IDX = 'cpro.projects', online = () => !!(PD.cloud && PD.cloud.configured && PD.cloud.user && PD.cloud.isOwner);
  const noMig = e => /PGRST20|relation|does not exist|404|42883|function/.test(e && (e.code || e.message) || '');
  const index = () => PD.store.get(IDX, {}) || {}, putIndex = (id, v) => { const m = index(); if (v) m[id] = Object.assign(m[id] || {}, v); else delete m[id]; PD.store.set(IDX, m); };
  const titleOf = P => PD.i18n.pick(P.meta ? P.meta.title : P.title) || P.id;

  /* ================= saving =================
     Two separate states: this computer (IndexedDB) and the account (the server draft).
     · every save of one project waits for the one before it (two quick Saves never race);
     · the snapshot written is the one taken when the save began: an edit made meanwhile stays "unsaved";
     · the account revision a project is based on is remembered (cloudRev) and sent as p_base_rev, so
       another device's newer draft is never overwritten silently — that is a conflict the owner resolves;
     · offline or a server error: the project is safe here, the account copy waits and is retried. */
  let timer = null, loadGen = 0; const rev = {}, chain = {}, sync = {}, loadP = P => { ++loadGen; S().load(P); };   // every project put in front counts, so an older open still waiting cannot replace it
  const errText = e => (e && (e.message || e.code || e.error_description)) || String(e || '');
  const isConflict = e => /conflict|40001/.test((e && (e.code || '')) + ' ' + errText(e));
  const baseRev = id => rev[id] != null ? rev[id] : (index()[id] && index()[id].cloudRev != null ? index()[id].cloudRev : null);
  const setSync = (id, o) => { sync[id] = Object.assign({ at: Date.now() }, o); if (o.rev != null) { rev[id] = o.rev; putIndex(id, { cloudRev: o.rev, cloud: true, cloudAt: Date.now() }); } if (C.ui && C.ui.repaint) C.ui.repaint(); };
  const serverRow = async id => { const r = await PD.cloud.db.select('song_lesson_drafts', { select: 'rev,updated_at,draft', id: 'eq.' + id }); return r && r[0] || null; };
  /** one draft to the account; → { ok, rev, state: 'synced' | 'conflict' | 'offline' | 'nomig' | 'error', msg } */
  async function pushCloud(P, D, o) {
    const id = P.id; let base = baseRev(id);
    try {
      if (base == null && !/^cr-/.test(id)) { const row = await serverRow(id).catch(() => null); if (row) { setSync(id, { state: 'conflict', server: { rev: row.rev, at: row.updated_at }, base: null }); return { ok: false, state: 'conflict' }; } }   // one of the app's lessons: song_lesson_save makes its first draft
      else if (base == null) {
        try { const r = await PD.cloud.db.rpc('creator_create', { p_id: id, p_draft: D }); setSync(id, { state: 'synced', rev: +r || 1 }); return { ok: true, rev: rev[id], state: 'synced' }; }
        catch (e) {
          if (!/exists|duplicate|23505/.test((e && e.code || '') + ' ' + errText(e))) throw e;
          // the account already has it and this computer does not know which revision it came from: only the same project,
          // never changed since its creation (a lost answer to our own create), is taken over; anything else is a conflict
          const row = await serverRow(id), sp = row && row.draft && row.draft.pro;
          if (row && row.rev === 1 && sp && sp.id === id && sp.created === P.created && (sp.updated || 0) <= (P.updated || 0)) base = 1;
          else { setSync(id, { state: 'conflict', server: row && { rev: row.rev, at: row.updated_at }, base: null }); return { ok: false, state: 'conflict' }; }
        }
      }
      const r = await PD.cloud.db.rpc('song_lesson_save', { p_id: id, p_draft: D, p_status: 'manually-edited', p_note: 'Creator Pro' + (o.label ? ' · ' + o.label : ''), p_base_rev: base });
      setSync(id, { state: 'synced', rev: +r });
      PD.cloud.db.rpc('creator_audit_log', { p_action: 'save', p_lesson: id, p_detail: { rev: +r, events: P.events.length } }).catch(() => {});
      return { ok: true, rev: +r, state: 'synced' };
    } catch (e) {
      if (noMig(e)) { setSync(id, { state: 'nomig', msg: errText(e) }); return { ok: false, state: 'nomig', msg: errText(e) }; }
      if (isConflict(e)) { const row = await serverRow(id).catch(() => null); setSync(id, { state: 'conflict', server: row && { rev: row.rev, at: row.updated_at }, base }); return { ok: false, state: 'conflict' }; }
      const off = navigator.onLine === false || /fetch|network|Failed|timeout|offline/i.test(errText(e));
      setSync(id, { state: off ? 'offline' : 'error', msg: errText(e) }); return { ok: false, state: off ? 'offline' : 'error', msg: errText(e) };
    }
  }
  const syncToast = (id, quiet) => {
    const s = sync[id]; if (!s) return;
    if (s.state === 'conflict') C.ui.toast(t('cpro.conflict', { s: s.server ? s.server.rev : '?', b: s.base == null ? '?' : s.base }), { ms: 9000, action: { label: t('cpro.sync.resolve'), run: () => project.resolve() } });
    else if (s.state === 'offline' || s.state === 'error') C.ui.toast(t('cpro.offline', { e: s.msg || '' }), { ms: 6000, action: { label: t('cpro.sync.retry'), run: () => project.retrySync() } });
    else if (s.state === 'nomig') C.ui.toast(t('cpro.noMig'), { ms: 5000 });
    else if (!quiet) C.ui.toast(t('cpro.savedCloud', { r: s.rev }));
  };
  async function doSave(o) {
    const P = S().P; if (!P) return { local: false };
    const at = S().seq; C.ui.setSaving(true);
    let json;
    try {
      P.updated = Date.now(); json = JSON.stringify(P);
      await PD.blobs.put('cpro.p.' + P.id, json); putIndex(P.id, { title: P.meta.title, updated: P.updated, status: P.lesson.status, type: P.meta.type, local: true, localAt: Date.now(), archived: index()[P.id] && index()[P.id].archived || false });
      // the last 30 saved versions stay on this computer
      const vk = 'cpro.ver.' + P.id, V = PD.store.get(vk, []), n = (V.length ? V[V.length - 1].n : 0) + 1; await PD.blobs.put('cpro.v.' + P.id + '.' + n, json); V.push({ n, at: Date.now(), label: o.label || (S().history().undo.slice(-1)[0] || {}).label || '', cloud: null });
      while (V.length > 30) { const x = V.shift(); PD.blobs.del('cpro.v.' + P.id + '.' + x.n); } PD.store.set(vk, V);
    } catch (e) {
      console.error('save', e); C.ui.localError = errText(e); C.ui.setSaving(false);
      C.ui.toast(t('cpro.saveLocalErr', { e: errText(e) }), { ms: 8000 }); return { local: false, msg: errText(e) };
    }
    C.ui.localError = null;
    // this snapshot is on disk: mark exactly it as saved, and only drop the recovery copy when nothing newer exists
    if (S().P === P) { S().markSaved(at); if (!S().dirty) project.dropRecovery(P.id); } else project.dropRecovery(P.id);
    let cloud = { ok: false, state: 'local' };
    if (online() && !o.localOnly) {
      const D = C.compile(JSON.parse(json)); if (o.noPro) delete D.pro;   // the revision a publish copies carries no Creator Pro project, whatever the server's version
      cloud = await pushCloud(P, D, o);
      if (cloud.ok) { uploadAssets(P).catch(e => console.warn('upload', e)); const V = PD.store.get('cpro.ver.' + P.id, []); if (V.length) { V[V.length - 1].cloud = cloud.rev; PD.store.set('cpro.ver.' + P.id, V); } }
    }
    if (online() && o.localOnly && !['conflict', 'stale'].includes(sync[P.id]?.state)) {
      sync[P.id] = { ...sync[P.id], state: 'pending' };
    }
    C.ui.setSaving(false, cloud.ok ? 'cloud' : 'local');
    if (cloud.state === 'local') { if (!o.quiet) C.ui.toast(t('cpro.saved')); } else syncToast(P.id, o.quiet);
    return { local: true, cloud, rev: cloud.rev, id: P.id };
  }
  async function saveBeforeSwitch(current) {
    if (!current) return true;
    await project.flush(current.id);
    while (S().P === current && S().dirty) {
      if (!await project.save({ localOnly: true, quiet: true, label: 'before switching projects' })) return false;
    }
    return S().P === current;
  }
  const project = C.project = {
    /** write the project here; with the account, also the draft on the server (one revision).
        → true when it is safe on this computer (o.requireCloud: only when the account has this snapshot too) */
    async save(o) {
      o = o || {}; const P = S().P; if (!P) return false; const id = P.id;
      const run = (chain[id] || Promise.resolve()).catch(() => {}).then(() => S().P === P ? doSave(o) : { local: false, msg: 'project closed' });
      chain[id] = run; const r = await run; if (chain[id] === run) delete chain[id];
      project.last = r;
      return o.requireCloud ? !!(r.local && r.cloud && r.cloud.ok) : !!r.local;
    },
    /** the account copy that waits (offline / an error): the last snapshot saved on this computer, not the unsaved edits */
    async retrySync() {
      const P = S().P; if (!P || !online()) return false; const raw = await PD.blobs.get('cpro.p.' + P.id).catch(() => null); if (!raw) return false;
      const run = (chain[P.id] || Promise.resolve()).catch(() => {}).then(async () => { C.ui.setSaving(true); const r = await pushCloud(P, C.compile(JSON.parse(raw)), { label: 'retry' }); C.ui.setSaving(false, r.ok ? 'cloud' : 'local'); syncToast(P.id); return r; });
      chain[P.id] = run; const r = await run; if (chain[P.id] === run) delete chain[P.id]; return r.ok;
    },
    /** wait for a save in progress (closing, switching project) */
    flush: id => chain[id || (S().P && S().P.id)] || Promise.resolve(),
    syncOf: id => sync[id || (S().P && S().P.id)] || (index()[id || (S().P && S().P.id)] && index()[id || (S().P && S().P.id)].cloudRev != null ? { state: 'known', rev: index()[id || S().P.id].cloudRev } : null),
    baseRev: id => baseRev(id || (S().P && S().P.id)),
    /** a conflict: the account has a newer draft than the one this computer started from */
    async resolve() {
      const P = S().P; if (!P) return; const s = sync[P.id] || {}; let row = null; try { row = await serverRow(P.id); } catch (_) {}
      const body = h('div', { class: 'col', style: 'gap:8px;max-width:520px' }, [
        h('p', { style: 'margin:0', text: t('cpro.sync.cfBody', { s: row ? row.rev : '?', at: row ? new Date(row.updated_at).toLocaleString() : '?', b: s.base == null ? '—' : s.base }) }),
        h('p', { class: 'dim', style: 'margin:0', text: t('cpro.sync.cfSafe') })]);
      const v = await C.ui.dialog({ title: t('cpro.sync.cfTitle'), body, buttons: [{ label: t('cpro.cancel'), value: null }, { label: t('cpro.sync.theirs'), value: 'theirs' }, { label: t('cpro.sync.copy'), value: 'copy' }, { label: t('cpro.sync.mine'), pri: true, value: 'mine' }] });
      if (v === 'mine' && row) { rev[P.id] = row.rev; putIndex(P.id, { cloudRev: row.rev }); return project.save({ label: 'overwrite after conflict' }); }
      if (v === 'copy') { const Q = C.clone(P); Q.id = 'cr-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6); Q.meta.title = { ka: (Q.meta.title.ka || '') + ' (ასლი)', en: (Q.meta.title.en || '') + ' (copy)' }; Q.lesson.status = 'draft'; Q.lesson.publishedRev = null;
        for (const a of Q.assets) { const b = await PD.blobs.get(C.eng.blobKey(P.id, a.id)).catch(() => null); if (b) await PD.blobs.put(C.eng.blobKey(Q.id, a.id), b); delete a.path; delete a.playPath; }
        loadP(Q); await project.save({ label: 'copy after conflict' }); C.ui.emit('project'); return true; }
      if (v === 'theirs' && row && row.draft) { const cp = row.draft.pro || C.fromLegacy(row.draft); rev[P.id] = row.rev; putIndex(P.id, { cloudRev: row.rev }); setSync(P.id, { state: 'synced', rev: row.rev }); loadP(cp); await PD.blobs.put('cpro.p.' + P.id, JSON.stringify(cp)); C.ui.emit('project'); C.ui.toast(t('cpro.sync.loaded', { r: row.rev })); return true; }
      return false;
    },
    /** the recovery copy: a moment after a change, never while the audio would notice (idle time) */
    autosave(now) {
      clearTimeout(timer); const go = () => { const P = S().P; if (!P || !S().dirty) return Promise.resolve(); const id = P.id, R = PD.store.get('cpro.recovery', {}); R[id] = Date.now(); PD.store.set('cpro.recovery', R); return PD.blobs.put('cpro.r.' + id, JSON.stringify(P)).catch(e => console.warn('recovery', e)); };
      if (now) return go(); timer = setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(go, { timeout: 3000 }) : go()), 1500);
    },
    dropRecovery(id) { id = id || (S().P && S().P.id); if (!id) return; const R = PD.store.get('cpro.recovery', {}); delete R[id]; PD.store.set('cpro.recovery', R); PD.blobs.del('cpro.r.' + id); },
    async open(id, o) {
      o = o || {};
      let P = null;
      const current = S().P, my = ++loadGen;
      if (current?.id === id && S().dirty && !o.noRecover) return true;
      if (current?.id !== id && !await saveBeforeSwitch(current)) return false;
      if (my !== loadGen) return false;
      const raw = await PD.blobs.get('cpro.p.' + id).catch(() => null);
      if (raw) {
        try { P = JSON.parse(raw); }
        catch (e) { C.ui.toast(t('cpro.err', { e: e.message })); }
      }
      if (online()) {
        try {
          const r = await PD.cloud.db.select('song_lesson_drafts', { select: 'draft,rev,updated_at', id: 'eq.' + id }), row = r && r[0];
          if (row && row.draft) {
            const cp = row.draft.pro, I = index()[id] || {};
            if (cp && (!P || (cp.updated || 0) > (P.updated || 0))) { P = cp; rev[id] = row.rev; putIndex(id, { cloudRev: row.rev, cloud: true }); }
            else if (!cp && !P) { P = C.fromLegacy(row.draft); rev[id] = row.rev; putIndex(id, { cloudRev: row.rev, cloud: true }); }
            else if (P && I.cloudRev == null && !I.localAt) { rev[id] = row.rev; putIndex(id, { cloudRev: row.rev, cloud: true }); }   // saved by an older version that kept no revision
            // the copy here keeps the revision it came from: when the account has moved on, the next save is a conflict, not an overwrite
            const b = baseRev(id); sync[id] = { state: b === row.rev ? ((cp && P === cp) || (P && (P.updated || 0) <= ((cp && cp.updated) || 0)) ? 'synced' : 'pending') : 'stale', rev: b, server: { rev: row.rev, at: row.updated_at }, at: Date.now() };
          }
        } catch (_) {}
      }
      if (!P) { const L = PD.store.get('cr.local', {})[id]; if (L && L.draft) P = L.draft.pro || C.fromLegacy(L.draft); }
      if (!P) { C.ui.toast(t('cpro.err', { e: id })); return false; }
      // crash recovery: save() drops the automatic copy, so one that is still here holds changes made after the last save
      const R = PD.store.get('cpro.recovery', {}); if (R[id] && !o.noRecover) { const rc = await PD.blobs.get('cpro.r.' + id).catch(() => null); if (rc && await C.ui.confirm(t('cpro.rec.q', { t: titleOf(P), d: new Date(R[id]).toLocaleString() }), { ok: t('cpro.rec.yes') })) P = JSON.parse(rc); }
      if (my !== loadGen) return false;
      if (current?.id !== id && !await saveBeforeSwitch(current)) return false;
      if (my !== loadGen) return false;
      delete P._sub; S().load(P); PD.store.set('cpro.last', id); putIndex(id, { title: P.meta.title, opened: Date.now(), updated: P.updated, type: P.meta.type, status: P.lesson.status, local: true, legacy: !!P.legacy });
      C.sel.track = null; C.sel.clear(); C.eng.stop(); C.eng.T.pos = 0; C.eng.setLoop(0, Math.min(8, Math.max(2, (P.assets[0] && P.assets[0].dur) || 8)), false);
      P.assets.filter(a => a.kind === 'audio').forEach(a => C.eng.loadAsset(a).then(b => { if (!b) C.ui.toast(t('cpro.missing', { f: a.name }), { action: { label: t('cpro.relink'), run: () => project.relink(a) }, ms: 8000 }); }));
      watch();
      C.ui.emit('project'); C.ui.repaint(); return true;
    },
    async openLast() { const id = PD.store.get('cpro.last', null); return id && index()[id] ? project.open(id) : false; },
    /** a new project: a title, a starting tempo and metre, and (by choice) audio files that become tracks */
    async create(o) {
      const my = ++loadGen;
      if (!await saveBeforeSwitch(S().P) || my !== loadGen) return false;
      const P = C.newProject({ title: o.title, bpm: o.bpm, type: o.type });
      if (o.sig) P.tempo.sigs = [o.sig];
      loadP(P);
      C.sel.track = null;
      C.sel.clear(); PD.store.set('cpro.last', P.id); putIndex(P.id, { title: P.meta.title, updated: P.updated, created: Date.now(), type: P.meta.type, status: 'draft', local: true });
      for (const f of o.files || []) {
        if (S().P !== P) break;
        try { await project.importAudio(f, { role: o.files.length === 1 ? 'original' : null }); }
        catch (e) { C.ui.toast(t('cpro.err', { e: f.name + ' — ' + e.message })); }
      }
      if (S().P !== P) return false;
      watch(); await project.save({ quiet: true, label: 'new' }); C.ui.emit('project'); return P;
    },
    /** an audio file → an asset, a track and a region at 0 (absolute time: it stays with the audio) */
    async importAudio(file, o) {
      o = o || {};
      const P = S().P;
      if (!P) return;
      const a = await C.eng.importFile(file, o);
      if (!a || S().P !== P) {
        C.ui.toast(t('cpro.pb.abortedAudio'));
        return;
      }
      const role = o.role || (P.assets.some(x => x.main) ? guessRole(file.name) : 'original');
      a.role = role; if (!P.assets.some(x => x.main)) a.main = true;
      S().tx('Import audio · ' + file.name, () => {
        S().setPath('assets', P.assets.concat([a]), 'assets');
        const tr = o.trackId ? S().track(o.trackId) : S().addTrack({ kind: 'audio', role, name: file.name.replace(/\.[^.]+$/, ''), tb: 'abs' }, P.tracks.filter(x => x.kind === 'audio').length);
        S().add({ type: 'audio', trackId: tr.id, tb: 'abs', s: o.at || 0, d: a.dur, asset: a.id, off: 0, gain: 0, fin: 0, fout: 0, src: 'import', name: a.name });
      });
      C.eng.sync(); return a;
    },
    async relink(a) { const [f] = await C.ui.pickFile('audio/*,.wav,.flac,.aif,.aiff,.mp3,.m4a,.ogg'); if (!f) return; try { await C.eng.relink(a, f); C.ui.toast('✓ ' + a.name); } catch (e) { C.ui.toast(t('cpro.err', { e: e.message })); } },
    async list() {
      const out = {}, I = index(); Object.keys(I).forEach(id => { out[id] = Object.assign({ id }, I[id]); });
      Object.keys(PD.store.get('cr.local', {})).forEach(id => { if (!out[id]) { const L = PD.store.get('cr.local', {})[id]; out[id] = { id, title: L.draft.title, updated: L.at, legacy: true, local: true, type: L.draft.creator && L.draft.creator.type }; } });
      if (online()) { try { const rows = await PD.cloud.db.select('song_lesson_drafts', { select: 'id,title,kind,status,rev,updated_at', order: 'updated_at.desc' }) || []; rows.forEach(r => { out[r.id] = Object.assign(out[r.id] || { id: r.id, title: { ka: r.title, en: r.title }, legacy: true }, { cloud: true, rev: r.rev, cloudUpdated: Date.parse(r.updated_at), status: (out[r.id] && out[r.id].status) || r.status }); }); } catch (_) {} }
      return Object.values(out).sort((a, b) => (b.opened || b.updated || b.cloudUpdated || 0) - (a.opened || a.updated || a.cloudUpdated || 0));
    },
    async duplicate(id) { if (S().P?.id !== id && !await project.open(id, { noRecover: true })) return false; const P = C.clone(S().P); P.id = 'cr-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6); P.meta.title = { ka: (P.meta.title.ka || '') + ' (ასლი)', en: (P.meta.title.en || '') + ' (copy)' }; P.lesson.status = 'draft'; P.lesson.publishedRev = null;
      for (const a of P.assets) { const b = await PD.blobs.get(C.eng.blobKey(id, a.id)).catch(() => null); if (b) await PD.blobs.put(C.eng.blobKey(P.id, a.id), b); delete a.path; delete a.playPath; }
      loadP(P); await project.save({ label: 'duplicate', localOnly: false }); return P.id; },
    async remove(id) {
      const I = index()[id] || {}; if (!await C.ui.confirm(t('cpro.pb.delQ', { t: PD.i18n.pick(I.title) || id }), { ok: t('cpro.pb.delete') })) return false;
      if (online() && I.cloud !== false) { try { await PD.cloud.db.rpc('song_lesson_delete', { p_id: id }); } catch (e) { if (/published/.test(e.message || '')) { C.ui.toast(PD.i18n.lang === 'ka' ? 'ჯერ გამოქვეყნება გააუქმე.' : 'Unpublish it first.'); return false; } } }
      const raw = await PD.blobs.get('cpro.p.' + id).catch(() => null); if (raw) { try { JSON.parse(raw).assets.forEach(a => PD.blobs.del(C.eng.blobKey(id, a.id))); } catch (_) {} }
      PD.blobs.del('cpro.p.' + id); PD.blobs.del('cpro.r.' + id); (PD.store.get('cpro.ver.' + id, [])).forEach(v => PD.blobs.del('cpro.v.' + id + '.' + v.n)); PD.store.del('cpro.ver.' + id); putIndex(id, null);
      if (S().P && S().P.id === id) S().close(); return true;
    },
    archive(id, v) { putIndex(id, { archived: !!v }); const P = S().P; if (P && P.id === id && (P.lesson.status === 'archived') !== !!v) S().setPath('lesson.status', v ? 'archived' : 'draft', 'meta'); },
    async versions() {
      const P = S().P; if (!P) return; const V = PD.store.get('cpro.ver.' + P.id, []).slice().reverse();
      await C.ui.dialog({ title: t('cpro.ver.title'), width: 620, body: box => { if (!V.length) return box.append(h('p', { class: 'mut', text: t('cpro.ver.none') }));
        const tb = h('table', { class: 'cpr-tbl' }, [h('tr', {}, [h('th', { text: '#' }), h('th', { text: PD.i18n.lang === 'ka' ? 'დრო' : 'Time' }), h('th', { text: PD.i18n.lang === 'ka' ? 'ბოლო ცვლილება' : 'Last change' }), h('th')])]);
        V.forEach(v => tb.append(h('tr', {}, [h('td', { class: 'mono', text: v.n }), h('td', { text: new Date(v.at).toLocaleString() }), h('td', { text: v.label || '' }), h('td', {}, [h('button', { text: t('cpro.ver.open'), onclick: async () => { const raw = await PD.blobs.get('cpro.v.' + P.id + '.' + v.n); if (!raw) return; loadP(JSON.parse(raw)); S().P.updated = Date.now(); C.ui.emit('project'); C.ui.toast('#' + v.n); document.querySelector('.cpr-scrim') && document.querySelector('.cpr-scrim').remove(); } })])])));
        box.append(tb); } });
    },
    async saveAs() { const P = S().P; if (!P) return; const n = await C.ui.prompt(t('cpro.saveAs'), titleOf(P) + ' 2'); if (!n) return; const old = P.id; P.id = 'cr-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6); P.meta.title = { ka: n, en: P.meta.title.en ? n : n };
      for (const a of P.assets) { const b = await PD.blobs.get(C.eng.blobKey(old, a.id)).catch(() => null); if (b) await PD.blobs.put(C.eng.blobKey(P.id, a.id), b); delete a.path; delete a.playPath; } P.lesson.status = 'draft'; P.lesson.publishedRev = null; await project.save({ label: 'save as' }); C.ui.emit('project'); }
  };
  const guessRole = n => { n = n.toLowerCase(); return /fandur|pandur|ფანდურ/.test(n) ? 'panduri' : /chongur|ჩონგურ/.test(n) ? 'chonguri' : /doli|dol\b|დოლ/.test(n) ? 'doli' : /garmon|გარმონ/.test(n) ? 'garmoni' : /duduk|დუდუკ/.test(n) ? 'duduki' : /salamur|სალამურ/.test(n) ? 'salamuri' : /vocal|voice|ვოკალ/.test(n) ? 'vocals' : /bass|ბას/.test(n) ? 'bass' : /drum/.test(n) ? 'drums' : 'other'; };
  /** the audio to the private bucket (≤ 50 MB) once the draft is saved; the project remembers the path */
  let watching = false;
  function watch() { if (watching) return; watching = true; S().on(f => { if (f.hist || f.ev || f.trk || f.tempo || f.meta) project.autosave(); }); window.addEventListener('online', () => { const s = project.syncOf(); if (s && (s.state === 'offline' || s.state === 'error')) project.retrySync(); }); }
  async function uploadAssets(P) {
    for (const a of P.assets) { if (a.path || a.kind !== 'audio' || (a.size || 0) > 50 * 1024 * 1024) continue; const b = await PD.blobs.get(C.eng.blobKey(P.id, a.id)).catch(() => null); if (!b) continue;
      try { a.path = await PD.cloud.storage.upload(P.id + '/' + a.id + '.' + (a.ext || 'wav'), b, null, 'creator-audio'); } catch (e) { a.upload = 'failed'; } }
  }

  /* ================= the project browser ================= */
  project.browser = async (o) => {
    o = o || {}; let filter = 'all', q = '', unBrowse = null;
    const v = await C.ui.dialog({
      title: t('cpro.pb.title'), width: 820, dismiss: !o.first, enter: false,
      buttons: [{ label: t('cpro.pb.files'), value: 'files' }, { label: t('cpro.pb.new'), pri: true, value: 'new' }].concat(o.first && !S().P ? [] : [{ label: t('cpro.close'), value: null }]),
      body: (box, close) => {
      unBrowse = C.ui.on(k => { if (k === 'project' && S().P) close('loaded'); });   // a project put in front another way (a dropped file, a command, the last one opening) closes the browser: it never stays over it, eating every click
      const search = h('input', { type: 'search', placeholder: t('cpro.pb.search'), 'aria-label': t('cpro.pb.search') });
      const tabs = h('div', { class: 'row' }), list = h('div', { class: 'col cpr-project-list', 'aria-live': 'polite' });
      let projects = project.list(), paintNumber = 0;
      const drop = h('div', { class: 'cpr-note', style: 'text-align:center;border-style:dashed', text: PD.i18n.lang === 'ka' ? 'ჩააგდე აქ .panduri, აუდიო ან MIDI ფაილი' : 'Drop a .panduri, audio or MIDI file here' });
      drop.ondragover = e => { e.preventDefault(); drop.style.borderColor = '#D7A574'; }; drop.ondragleave = () => { drop.style.borderColor = ''; };
      drop.ondrop = async e => { e.preventDefault(); const fs = [...e.dataTransfer.files]; close('drop'); await project.openFiles(fs); };
      // the four statuses (Draft · Ready for Preview · Published · Archived), recent ones, and the lesson type
      const grp = p => C.statusOf ? C.statusOf(p.status, p.archived) : (p.archived ? 'archived' : 'draft');
      ['all', 'recent', 'draft', 'ready', 'published', 'archived'].forEach(k => tabs.append(h('button', { text: k === 'all' || k === 'recent' ? t('cpro.pb.' + k) : t('cph.st.' + k), class: k === filter ? 'on' : '', onclick: ev => { filter = k; tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === ev.currentTarget)); paint(); } })));
      let tyF = ''; const tySel = C.ui.sel([['', t('cph.m.allTypes')]].concat((C.LESSON_TYPES || []).map(k => [k, t('cpro.type.' + k)])), '', v => { tyF = v; paint(); }); tySel.setAttribute('aria-label', t('cph.typeQ'));
      search.oninput = () => { q = search.value.toLowerCase(); paint(); };
      async function paint() {
        const draw = ++paintNumber;
        const L = (await projects).filter(p => (filter === 'archived' ? grp(p) === 'archived' : grp(p) !== 'archived') && (filter !== 'recent' || p.opened) && (!['draft', 'ready', 'published'].includes(filter) || grp(p) === filter) && (!tyF || (C.typeOf ? C.typeOf(p.type) : p.type) === tyF) && (!q || [p.title?.ka, p.title?.en, p.id].some(value => String(value || '').toLowerCase().includes(q))));
        if (draw !== paintNumber) return;
        list.innerHTML = ''; if (!L.length) list.append(h('p', { class: 'mut', text: t('cpro.pb.none') }));
        L.forEach(p => { const row = h('div', { class: 'row', style: 'padding:7px 9px;border:1px solid #2D2C2B;border-radius:7px;background:#1C1C20' }, [
          h('div', { class: 'col', style: 'gap:1px;flex:1' }, [h('b', { text: PD.i18n.pick(p.title) || p.id }), h('small', { class: 'mut', text: [p.type && t('cpro.type.' + (C.typeOf ? C.typeOf(p.type) : p.type)), t('cph.st.' + grp(p)), p.updated || p.cloudUpdated ? new Date(p.updated || p.cloudUpdated).toLocaleString() : '', p.legacy ? t('cpro.pb.legacy') : '', p.cloud ? '☁ ' + t('cpro.pb.cloud') : '', p.local ? t('cpro.pb.local') : ''].filter(Boolean).join(' · ') })]),
          h('button', {
            text: p.id === S().P?.id ? t('cpro.pb.current') : t('cpro.pb.open'),
            onclick: async e => {
              if (p.id === S().P?.id) return close('opened');
              const button = e.currentTarget;
              const previous = button.textContent;
              button.disabled = true;
              button.textContent = t('cpro.pb.switching');
              try { if (await project.open(p.id)) close('opened'); }
              finally { button.disabled = false; button.textContent = previous; }
            }
          }),
          h('button', { class: 'ghost', text: '⋯', onclick: e => { const r = e.currentTarget.getBoundingClientRect(); C.ui.menu(r.left - 140, r.bottom, [{ label: t('cpro.pb.rename'), run: async () => { const n = await C.ui.prompt(t('cpro.pb.rename'), PD.i18n.pick(p.title)); if (n) { if (S().P?.id !== p.id && !await project.open(p.id, { noRecover: true })) return; S().setPath('meta.title', { ka: n, en: S().P.meta.title.en || n }); await project.save({ quiet: true }); projects = project.list(); paint(); } } },
            { label: t('cpro.pb.dup'), run: async () => { await project.duplicate(p.id); projects = project.list(); paint(); } }, { label: p.archived ? t('cpro.pb.restore') : t('cpro.pb.archive'), run: () => { project.archive(p.id, !p.archived); projects = project.list(); paint(); } }, '-', { label: t('cpro.pb.delete'), run: async () => { if (await project.remove(p.id)) { projects = project.list(); paint(); } } }]); } })]);
          list.append(row); });
      }
      tabs.style.flexWrap = 'wrap'; box.append(h('div', { class: 'row', style: 'flex-wrap:wrap' }, [search, tySel, tabs]), list, drop); paint();
    } });
    if (unBrowse) unBrowse();
    if (v === 'new') return project.newDialog();
    if (v === 'files') {
      const files = await C.ui.pickFile('.panduri,.zip,.mid,.midi,audio/*,.wav,.flac,.aiff,.mp3,.m4a,.ogg', true);
      if (files.length) await project.openFiles(files);
      if (!S().P && o.first) project.browser({ first: true });
    }
  };
  /** the eight lesson types as cards (one editor opens them all); .value is the chosen one */
  function typePicker(v) {
    const el = h('div', { class: 'cpr-types', role: 'radiogroup', style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px' }), o = { el, get value() { return v; } };
    const paint = () => { el.innerHTML = ''; (C.LESSON_TYPES || ['song', 'melody', 'solo', 'full']).forEach(k => el.append(h('button', { type: 'button', role: 'radio', 'aria-checked': String(k === v), 'data-type': k, style: 'display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;min-width:0;height:auto;white-space:normal;overflow-wrap:anywhere;line-height:1.3;padding:9px 10px;border-radius:8px;border:1px solid ' + (k === v ? '#D7A574' : '#2D2C2B') + ';background:' + (k === v ? 'rgba(215,165,116,.12)' : '#1C1C20') + ';color:inherit;font:inherit;cursor:pointer', onclick: () => { v = k; paint(); } }, [h('b', { text: t('cpro.type.' + k), style: 'font-size:12.5px;white-space:normal' }), h('small', { class: 'mut', text: t('cpro.typeD.' + k), style: 'font-size:11px;white-space:normal' })]))); };
    paint(); return o;
  }
  project.newDialog = async () => {
    let files = []; const nm = h('input', { type: 'text' }), nmEn = h('input', { type: 'text' }), bpm = C.ui.num(90, { min: 20, max: 400 }), sig = C.ui.sel([['4/4', '4/4'], ['3/4', '3/4'], ['2/4', '2/4'], ['5/4', '5/4'], ['6/8', '6/8'], ['7/8', '7/8 (2+2+3)'], ['5/8', '5/8 (3+2)'], ['9/8', '9/8'], ['12/8', '12/8']], '4/4'), type = typePicker('song');
    const fl = h('small', { class: 'mut' }), pick = h('button', { text: t('cpro.np.audio'), onclick: async () => { files = await C.ui.pickFile('audio/*,.wav,.flac,.aif,.aiff,.mp3,.m4a,.ogg,.mp4,video/mp4', true); fl.textContent = files.map(f => f.name).join(' · '); } });
    const ok = await C.ui.dialog({ title: t('cpro.np.title'), body: h('div', { class: 'cpr-fr', style: 'grid-template-columns:1fr 1fr' }, [C.ui.field(t('cpro.np.name'), nm), C.ui.field(t('cpro.np.nameEn'), nmEn), C.ui.field(t('cpro.np.bpm'), bpm), C.ui.field(t('cpro.np.sig'), sig), h('div', { class: 'col' }, [pick, fl]), h('div', { class: 'cpr-f', style: 'grid-column:1/-1' }, [h('span', { text: t('cpro.np.type') }), type.el, h('small', { class: 'mut', text: t('cph.typeD') })])]),
      buttons: [{ label: t('cpro.cancel'), value: false }, { label: t('cpro.pb.new'), pri: true, value: true }] });
    if (!ok) return; const [n, d] = sig.value.split('/').map(Number), groups = { '7/8': [2, 2, 3], '5/8': [3, 2] }[sig.value] || null;
    await project.create({ title: { ka: nm.value.trim() || nmEn.value.trim() || 'ახალი პროექტი', en: nmEn.value.trim() || nm.value.trim() || 'New project' }, bpm: +bpm.value || 90, type: type.value, sig: Object.assign({ bar: 0, num: n, den: d }, groups ? { groups } : {}), files });
  };
  /** dropped or picked files: a .panduri package, audio, MIDI */
  project.openFiles = async (files, options = {}) => {
    let target = S().P;
    for (const file of files) {
      if (S().P !== target) return;
      try {
        if (/\.(?:panduri(?:\.json)?|zip)$/i.test(file.name)) {
          await project.importPackage(file);
          target = S().P;
          continue;
        }
        const midi = /\.(mid|midi)$/i.test(file.name);
        const audio = /^audio\//.test(file.type) || /\.(wav|flac|aif|aiff|mp3|m4a|ogg|opus|aac)$/i.test(file.name);
        if (!midi && !audio) {
          C.ui.toast(t('cpro.pb.unsupported', { f: file.name }));
          continue;
        }
        if (!target) {
          const name = file.name.replace(/\.[^.]+$/, '');
          target = await project.create({ title: { ka: name, en: name }, bpm: 90, type: 'song' });
          if (!target) return;
        }
        if (midi) {
          const bytes = new Uint8Array(await file.arrayBuffer());
          if (S().P !== target) return;
          const count = C.midi.importSMF(bytes, { name: file.name, tempo: !target.events.length });
          C.ui.toast('MIDI · ' + count);
        } else {
          const track = options.trackId && S().track(options.trackId);
          const trackId = track && !track.lock && !S().of(track.id).length ? track.id : null;
          await project.importAudio(file, { at: options.at, trackId });
        }
      } catch (e) {
        C.ui.toast(t('cpro.err', { e: file.name + ' — ' + e.message }));
      }
    }
  };

  /* ================= .panduri: a ZIP (store; deflate is read too) ================= */
  const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
    for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1;
    return n;
  });
  function crcUpdate(crc, bytes) {
    for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 255] ^ (crc >>> 8);
    return crc;
  }
  async function zipFile(name, blob) {
    let crc = 0xFFFFFFFF;
    const reader = blob.stream().getReader();
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) return { name, data: blob, crc: (crc ^ 0xFFFFFFFF) >>> 0 };
        crc = crcUpdate(crc, value);
      }
    } finally { reader.releaseLock(); }
  }
  C.zipFile = zipFile;
  C.zip = files => {
    const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
    if (files.length >= 0xFFFF) throw new Error('ZIP entry limit');
    files.forEach(f => {
      const nm = enc.encode(f.name), d = f.data, size = d instanceof Blob ? d.size : d.length;
      const crc = f.crc ?? ((crcUpdate(0xFFFFFFFF, d) ^ 0xFFFFFFFF) >>> 0);
      if (nm.length > 0xFFFF || off + 30 + nm.length + size >= 0xFFFFFFFF) throw new Error('ZIP size limit (4 GB)');
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint32(14, crc, true); lh.setUint32(18, size, true); lh.setUint32(22, size, true); lh.setUint16(26, nm.length, true);
      parts.push(new Uint8Array(lh.buffer), nm, d);
      const ch = new DataView(new ArrayBuffer(46)); ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint32(16, crc, true); ch.setUint32(20, size, true); ch.setUint32(24, size, true); ch.setUint16(28, nm.length, true); ch.setUint32(42, off, true);
      cen.push(new Uint8Array(ch.buffer), nm); off += 30 + nm.length + size;
    });
    const csz = cen.reduce((a, b) => a + b.length, 0), end = new DataView(new ArrayBuffer(22));
    if (off + csz + 22 >= 0xFFFFFFFF) throw new Error('ZIP size limit (4 GB)');
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, csz, true); end.setUint32(16, off, true);
    return new Blob(parts.concat(cen, [new Uint8Array(end.buffer)]), { type: 'application/zip' });
  };
  async function readZip(file) {
    const view = async (offset, size) => new DataView(await file.slice(offset, offset + size).arrayBuffer());
    const tail = await view(Math.max(0, file.size - 65557), 65557), dec = new TextDecoder(), entries = [];
    let end = tail.byteLength - 22;
    while (end >= 0 && (tail.getUint32(end, true) !== 0x06054b50 || end + 22 + tail.getUint16(end + 20, true) !== tail.byteLength)) end--;
    if (end < 0) throw new Error('ZIP directory missing');
    const start = tail.getUint32(end + 16, true), size = tail.getUint32(end + 12, true), count = tail.getUint16(end + 10, true);
    if (start + size > file.size - 22 || count === 0xFFFF) throw new Error('ZIP directory size');
    const dir = await view(start, size);
    let at = 0;
    for (let i = 0; i < count; i++) {
      if (at + 46 > size || dir.getUint32(at, true) !== 0x02014b50) throw new Error('ZIP directory entry');
      const method = dir.getUint16(at + 10, true), packed = dir.getUint32(at + 20, true);
      const nameLen = dir.getUint16(at + 28, true), extraLen = dir.getUint16(at + 30, true), commentLen = dir.getUint16(at + 32, true);
      const local = dir.getUint32(at + 42, true), name = dec.decode(new Uint8Array(dir.buffer, at + 46, nameLen));
      if (local + 30 > start) throw new Error('ZIP local offset');
      const header = await view(local, 30);
      if (header.getUint32(0, true) !== 0x04034b50) throw new Error('ZIP local entry');
      const body = local + 30 + header.getUint16(26, true) + header.getUint16(28, true);
      if (body + packed > start) throw new Error('ZIP file size');
      const blob = file.slice(body, body + packed);
      if (method !== 0 && method !== 8) throw new Error('ZIP compression ' + method);
      entries.push({ name, read: () => method === 0 ? blob : new Response(blob.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob() });
      at += 46 + nameLen + extraLen + commentLen;
    }
    if (at !== size) throw new Error('ZIP directory length');
    return entries;
  }
  C.unzip = async buf => {
    const entries = await readZip(new Blob([buf])), out = [];
    for (const entry of entries) out.push({ name: entry.name, data: new Uint8Array(await (await entry.read()).arrayBuffer()) });
    return out;
  };
  project.exportPackage = async (what) => {
    const P = S().P; if (!P) return; what = what || 'full'; const enc = new TextEncoder(), files = [], man = { app: 'PANDURI Creator Pro', schema: C.SCHEMA, version: C.VERSION, created: new Date().toISOString(), project: P.id, contents: what, assets: [], samples: [] };
    if (what === 'audio' || what === 'full') for (const a of P.assets) { const b = await PD.blobs.get(C.eng.blobKey(P.id, a.id)).catch(() => null) || await PD.blobs.get(C.eng.blobKey(P.id, a.id) + '.play').catch(() => null); if (!b) { man.assets.push({ id: a.id, name: a.name, missing: true }); continue; } const nm = 'audio/' + a.id + '.' + (a.ext || 'wav'); files.push(await zipFile(nm, b)); man.assets.push({ id: a.id, name: a.name, file: nm, size: b.size }); }
    if (what === 'samples' || what === 'full') { for (const it of (PD.samples ? PD.samples.list : [])) { const b = await PD.blobs.get(it.blobId).catch(() => null); if (!b) continue; const nm = 'samples/' + it.id + '-' + it.name; files.push(await zipFile(nm, b)); man.samples.push(Object.assign({}, it, { file: nm })); } files.push({ name: 'samples/manifest.json', data: enc.encode(JSON.stringify(C.vi.manifest(), null, 2)) }); }
    files.unshift({ name: 'manifest.json', data: enc.encode(JSON.stringify(man, null, 2)) }, { name: 'project.json', data: enc.encode(JSON.stringify(P)) });
    C.ui.download(C.zip(files), (titleOf(P) || 'project').replace(/[\\/:*?"<>|]+/g, '_') + '.panduri');
  };
  project.importPackage = async f => {
    let P, M = { assets: [], samples: [] };
    const files = new Map();
    try {
      const magic = new Uint8Array(await f.slice(0, 2).arrayBuffer());
      if (magic[0] === 0x50 && magic[1] === 0x4B) {
        for (const entry of await readZip(f)) files.set(entry.name, entry);
        const readJSON = async name => JSON.parse(await (await files.get(name).read()).text());
        P = await readJSON('project.json');
        if (files.has('manifest.json')) M = await readJSON('manifest.json');
      } else P = JSON.parse(await f.text());
      if (P.schema !== C.SCHEMA) throw new Error('Project schema');
    } catch (_) { C.ui.toast(t('cpro.pkg.bad')); return false; }
    if (!await saveBeforeSwitch(S().P)) return false;
    const I = index(); if (I[P.id]) P.id = P.id + '-' + Math.random().toString(36).slice(2, 5);
    for (const a of M.assets || []) {
      const entry = files.get(a.file);
      if (entry) await PD.blobs.put(C.eng.blobKey(P.id, a.id), await entry.read());
    }
    for (const sm of M.samples || []) {
      const entry = files.get(sm.file);
      if (!entry || !PD.samples || PD.samples.list.some(x => x.id === sm.id)) continue;
      const meta = Object.assign({}, sm); delete meta.file; delete meta.id; delete meta.blobId;
      await PD.samples.add(new File([await entry.read()], sm.name), meta);
    }
    P.assets.forEach(a => { delete a.path; delete a.playPath; });
    await PD.blobs.put('cpro.p.' + P.id, JSON.stringify(P)); putIndex(P.id, { title: P.meta.title, updated: Date.now(), type: P.meta.type, local: true });
    await project.open(P.id, { noRecover: true }); C.ui.toast(t('cpro.pkg.opened', { t: titleOf(P) })); return true;
  };

  /* ================= export: audio, MIDI, PDF ================= */
  const X = C.exp = {};
  /** which tracks sound in a mode (null = the mix as it is) */
  X.only = (mode, sel) => { const P = S().P, ids = k => new Set(P.tracks.filter(k).map(x => x.id)), isPand = x => x.role === 'panduri' || ['rhythm', 'melody', 'solo', 'midi'].includes(x.kind);
    if (mode === 'sel') return new Set(sel && sel.length ? sel : (C.sel.track ? [C.sel.track] : []));
    if (mode === 'vi') return ids(x => ['rhythm', 'melody', 'solo', 'midi'].includes(x.kind));
    if (mode === 'orig') return ids(x => x.kind === 'audio' && (x.role === 'original' || P.events.some(e => e.trackId === x.id && P.assets.find(a => a.id === e.asset && a.main))));
    if (mode === 'backing') return ids(x => !isPand(x) && !x.mute);
    return null; };
  X.range = r => { const P = S().P, T = C.eng.T, end = Math.max(1, ...P.events.map(e => C.ev.e(e)).filter(isFinite)); if (r === 'loop') return [T.loop.a, T.loop.b]; if (r === 'sel' && C.sel.range) return [C.sel.range.a, C.sel.range.b]; if (/^sec:/.test(r)) { const e = S().ev(r.slice(4)); if (e) return [C.ev.s(e), C.ev.e(e)]; } return [0, end]; };
  /** audio: WAV 16/24/32-float or FLAC 16/24 (lossless); the mix, a part, or one file per track (ZIP); o.noFx / o.noAuto leave the
      inserts / the automation out; say(label, i, n) reports each step; o.token.cancel stops before the next render (a render that
      has started runs to its end — OfflineAudioContext cannot be stopped — and its result is thrown away) */
  X.audio = async (o, say) => {
    const [a, b] = X.range(o.range), name = (titleOf(S().P) || 'mix').replace(/[\\/:*?"<>|]+/g, '_'), sr = +o.sr || 48000, tok = o.token || {}, isFlac = o.fmt === 'flac', ext = isFlac ? '.flac' : '.wav';
    const stop = () => { if (tok.cancel) { const e = new Error('cancelled'); e.cancelled = true; throw e; } };
    const one = async (only, label, i, n) => { stop(); say && say(label, i, n); const buf = await C.eng.render({ from: a, to: b, sr, tail: +o.tail || 0, click: !!o.click, only, noFx: !!o.noFx, noAuto: !!o.noAuto }); stop();
      let gain = 1; if (o.normalize) { let pk = 0; for (let c = 0; c < buf.numberOfChannels; c++) { const d = buf.getChannelData(c); for (let k = 0; k < d.length; k++) { const v = Math.abs(d[k]); if (v > pk) pk = v; } } if (pk > 0) gain = C.dbToGain(-.1) / pk; }
      return isFlac ? C.eng.flac(buf, { bits: +o.bits === 24 ? 24 : 16, dither: !!o.dither, mono: o.ch === 'mono', gain }) : new Uint8Array(C.eng.wav(buf, { bits: +o.bits || 24, float: +o.bits === 32, dither: !!o.dither && +o.bits !== 32, mono: o.ch === 'mono', gain })); };
    if (o.mode === 'stems') { const all = S().P.tracks.filter(x => !['bus', 'aux', 'lyrics', 'chords'].includes(x.kind)), L = o.tracks ? all.filter(x => o.tracks.includes(x.id)) : all, files = [];
      for (let k = 0; k < L.length; k++) { const tr = L[k]; files.push({ name: (tr.name || tr.kind).replace(/[\\/:*?"<>|]+/g, '_') + ext, data: await one(new Set([tr.id]), tr.name || tr.kind, k + 1, L.length) }); }
      say && say('ZIP', L.length, L.length); C.ui.download(C.zip(files), name + ' — stems.zip'); return files.length; }
    const data = await one(X.only(o.mode, o.sel), o.mode, 1, 1); C.ui.download(new Blob([data], { type: isFlac ? 'audio/flac' : 'audio/wav' }), name + (o.mode && o.mode !== 'mix' ? ' — ' + o.mode : '') + ext); return 1;
  };
  X.midi = w => { const d = C.midi.exportSMF(w); C.ui.download(new Blob([d], { type: 'audio/midi' }), (titleOf(S().P) || 'project').replace(/[\\/:*?"<>|]+/g, '_') + '.mid'); return d.length; };
  /** the printable lesson as HTML (the PDF is made from it by the desktop app, or by the browser's print → PDF) */
  X.lessonHTML = o => {
    o = o || {}; const P = S().P, en = o.lang === 'en', L = (ka, e) => en ? e : ka, tm = C.tm, esc = PD.esc, title = en ? (P.meta.title.en || P.meta.title.ka) : (P.meta.title.ka || P.meta.title.en);
    const kinds = k => P.tracks.filter(x => x.kind === k).map(x => x.id), evs = (ids, type) => P.events.filter(e => ids.includes(e.trackId) && e.type === type).sort((x, y) => C.ev.s(x) - C.ev.s(y));
    const chords = evs(kinds('chords'), 'chord'), strokes = evs(kinds('rhythm'), 'rhythm'), notes = evs(kinds('melody').concat(kinds('solo')), 'note'), lyr = evs(kinds('lyrics'), 'lyric').filter(e => e.kind !== 'word' && e.kind !== 'syl'), secs = P.events.filter(e => e.type === 'section').sort((x, y) => C.ev.s(x) - C.ev.s(y));
    const sg = tm.sigs[0], bpm = Math.round(tm.tempos[0].bpm), labels = PD.instrument.profile.strings.map(s => s.label);
    const diag = name => { const v = C.voicingsOf(name)[0]; if (!v) return '<div class="cd"><b>' + esc(name) + '</b><small>' + L('ფანდურზე ფორმა არ აქვს', 'no panduri form') + '</small></div>'; const lo = Math.max(1, Math.min(...v.frets.filter(f => f > 0).concat([99]))), base = lo > 3 ? lo : 1, W = 96, H = 70;
      let s = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">'; for (let i = 0; i < 3; i++) s += '<line x1="12" x2="' + (W - 6) + '" y1="' + (14 + i * 20) + '" y2="' + (14 + i * 20) + '" stroke="#222" stroke-width="' + (i ? 1 : 1.6) + '"/>';
      for (let f = 0; f <= 4; f++) s += '<line y1="10" y2="58" x1="' + (14 + f * 19) + '" x2="' + (14 + f * 19) + '" stroke="#555" stroke-width="' + (f === 0 && base === 1 ? 3 : 1) + '"/>';
      v.frets.forEach((f, i) => { const y = 14 + (2 - i) * 20; if (f === 0) s += '<circle cx="7" cy="' + y + '" r="3.2" fill="none" stroke="#222"/>'; else s += '<circle cx="' + (14 + (f - base + .5) * 19) + '" cy="' + y + '" r="6.5" fill="#B5793F"/><text x="' + (14 + (f - base + .5) * 19) + '" y="' + (y + 3.5) + '" font-size="9" text-anchor="middle" fill="#fff">' + (v.fingers[i] || '') + '</text>'; });
      return '<div class="cd"><b>' + esc(name) + '</b>' + s + '</svg><small>' + (base > 1 ? base + ' ' + L('ლადიდან', 'fr') + ' · ' : '') + labels.map((l, i) => l + ':' + v.frets[i]).join(' ') + '</small></div>'; };
    const uniq = [...new Set(chords.map(c => c.name).filter(Boolean))];
    // the rhythm scheme: one line per bar, strokes placed by their place in the bar
    const bars = new Map(); strokes.forEach(e => { const tk = tm.secondsToTicks(C.ev.s(e)), B = tm.barAt(tk); if (!bars.has(B.bar)) bars.set(B.bar, { len: B.len, xs: [] }); bars.get(B.bar).xs.push({ x: (tk - B.tk) / B.len, e }); });
    const rh = [...bars.entries()].slice(0, 48).map(([b, v]) => '<div class="bar"><span class="bn">' + (b + 1) + '</span>' + v.xs.map(z => { const K = C.STROKES[z.e.k] || C.STROKES.d, acc = K.acc || z.e.acc; return '<span class="st' + (acc ? ' acc' : '') + '" style="left:' + (8 + z.x * 88).toFixed(2) + '%">' + K.sym + '</span>'; }).join('') + '</div>').join('');
    // tablature: three lines, every note at its string and fret, 4 bars a row
    const tabRows = []; if (notes.length) { const rowTk = 4 * tm.barTicks(sg), first = tm.secondsToTicks(C.ev.s(notes[0])), last = tm.secondsToTicks(C.ev.s(notes[notes.length - 1])); for (let r0 = Math.floor(first / rowTk) * rowTk; r0 <= last && tabRows.length < 24; r0 += rowTk) { const ns = notes.filter(e => { const tk = tm.secondsToTicks(C.ev.s(e)); return tk >= r0 && tk < r0 + rowTk; }); if (!ns.length) continue;
      let s = '<svg class="tab" viewBox="0 0 1000 70" preserveAspectRatio="none">'; for (let i = 0; i < 3; i++) s += '<line x1="34" x2="996" y1="' + (14 + i * 20) + '" y2="' + (14 + i * 20) + '" stroke="#333"/><text x="4" y="' + (18 + i * 20) + '" font-size="11">' + esc(labels[2 - i]) + '</text>';
      for (let b2 = 0; b2 <= 4; b2++) s += '<line x1="' + (34 + b2 * 240.5) + '" x2="' + (34 + b2 * 240.5) + '" y1="14" y2="54" stroke="#999"/>';
      ns.forEach(e => { const tk = tm.secondsToTicks(C.ev.s(e)), x = 34 + (tk - r0) / rowTk * 962, pos = e.str ? { s: e.str, f: e.fret } : (PD.theory.positions(e.m).sort((a, b2) => a.f - b2.f)[0]); if (!pos) return; const y = 14 + (3 - pos.s) * 20; s += '<rect x="' + (x - 7) + '" y="' + (y - 7) + '" width="14" height="13" fill="#fff"/><text x="' + x + '" y="' + (y + 4) + '" font-size="12" font-weight="600" text-anchor="middle"' + (e.art === 'acc' ? ' fill="#C0302A"' : '') + '>' + pos.f + '</text>' + (e.fi ? '<text x="' + x + '" y="' + (y + 12.5) + '" font-size="8" font-weight="700" fill="#8A5A2B" text-anchor="middle">' + esc(String(e.fi)) + '</text>' : ''); });
      tabRows.push(s + '</svg>'); } }
    // simple notation: the pitches on a treble staff (lengths rounded to eighths)
    const STEP = { 0: [0, ''], 1: [0, '♯'], 2: [1, ''], 3: [1, '♯'], 4: [2, ''], 5: [3, ''], 6: [3, '♯'], 7: [4, ''], 8: [4, '♯'], 9: [5, ''], 10: [5, '♯'], 11: [6, ''] };
    const staff = notes.slice(0, 64).length ? (() => { const ns = notes.slice(0, 64), W2 = Math.max(600, ns.length * 30 + 60); let s = '<svg class="stf" viewBox="0 0 ' + W2 + ' 90" width="100%">'; for (let i = 0; i < 5; i++) s += '<line x1="10" x2="' + (W2 - 6) + '" y1="' + (25 + i * 8) + '" y2="' + (25 + i * 8) + '" stroke="#333"/>'; s += '<text x="12" y="57" font-size="40">𝄞</text>';
      ns.forEach((e, i) => { const m = Math.round(e.m), st = STEP[m % 12], oct = Math.floor(m / 12) - 1, diat = oct * 7 + st[0], y = 57 - (diat - 30) * 4, x = 50 + i * 30, eighths = Math.max(1, Math.round(C.ev.d(e) / (60 / tm.getTempoAtTime(C.ev.s(e)) / 2)));
        for (let ly = 65; ly <= y; ly += 8) s += '<line x1="' + (x - 8) + '" x2="' + (x + 8) + '" y1="' + ly + '" y2="' + ly + '" stroke="#333"/>'; for (let ly = 17; ly >= y; ly -= 8) s += '<line x1="' + (x - 8) + '" x2="' + (x + 8) + '" y1="' + ly + '" y2="' + ly + '" stroke="#333"/>';
        s += (st[1] ? '<text x="' + (x - 16) + '" y="' + (y + 4) + '" font-size="12">♯</text>' : '') + '<ellipse cx="' + x + '" cy="' + y + '" rx="5" ry="3.8" ' + (eighths >= 4 ? 'fill="#fff" stroke="#111" stroke-width="1.4"' : 'fill="#111"') + ' transform="rotate(-20 ' + x + ' ' + y + ')"/>' + (eighths < 8 ? '<line x1="' + (x + 4.6) + '" x2="' + (x + 4.6) + '" y1="' + y + '" y2="' + (y - 24) + '" stroke="#111" stroke-width="1.2"/>' : '') + (eighths === 1 ? '<path d="M' + (x + 4.6) + ' ' + (y - 24) + ' q6 6 3 14" fill="none" stroke="#111" stroke-width="1.2"/>' : ''); });
      return s + '</svg><p class="small">' + L('ნოტაცია გამარტივებულია: სიმაღლეები ზუსტია, ხანგრძლივობა მერვედებზე მრგვალდება.', 'Notation is simplified: pitches are exact, lengths are rounded to eighths.') + '</p>'; })() : '';
    // lyrics with the chord over the syllable where it changes
    const lyrHtml = lyr.map(l => { const s0 = C.ev.s(l), s1 = C.ev.e(l), cs = chords.filter(c => C.ev.s(c) >= s0 - .05 && C.ev.s(c) < s1); return '<div class="ly"><div class="lc">' + cs.map(c => '<span style="left:' + Math.max(0, Math.min(95, (C.ev.s(c) - s0) / Math.max(.1, s1 - s0) * 100)).toFixed(1) + '%">' + esc(c.name) + '</span>').join('') + '</div><div>' + esc(l.text || '') + '</div></div>'; }).join('');
    const exs = secs.map(e => '<li><b>' + esc(e.name || e.kind) + '</b> · ' + C.fmt(C.ev.s(e)) + '–' + C.fmt(C.ev.e(e)) + (e.instr ? ' — ' + esc(en ? (e.instr.en || e.instr.ka || '') : (e.instr.ka || e.instr.en || '')) : '') + (e.practice ? ' <small>(' + Object.keys(e.practice).filter(k => e.practice[k]).join(', ') + ')</small>' : '') + '</li>').join('');
    return '<!doctype html><html lang="' + (en ? 'en' : 'ka') + '"><head><meta charset="utf-8"><title>' + esc(title) + '</title><style>@page{size:A4 ' + (o.landscape ? 'landscape' : 'portrait') + ';margin:14mm}' +
      'body{font-family:"Noto Sans Georgian","BPG Nino Mtavruli","Sylfaen","DejaVu Sans","Arial Unicode MS",sans-serif;color:#151515;font-size:11pt;margin:0}h1{font-size:22pt;margin:0 0 2mm}h2{font-size:12.5pt;margin:7mm 0 2mm;border-bottom:1.5pt solid #B5793F;padding-bottom:1mm;color:#3A2A1A}' +
      '.meta{color:#555;font-size:10pt}.cds{display:flex;flex-wrap:wrap;gap:4mm}.cd{display:flex;flex-direction:column;align-items:center;font-size:9pt;break-inside:avoid}.cd b{font-size:12pt}.bar{position:relative;height:9mm;border-bottom:.4pt solid #ccc;break-inside:avoid}.bn{position:absolute;left:0;top:2mm;font-size:8pt;color:#888}' +
      '.st{position:absolute;top:1mm;font-size:14pt;transform:translateX(-50%)}.st.acc{color:#C0302A;font-weight:700}.tab{width:100%;height:20mm;break-inside:avoid;margin:1mm 0}.stf{break-inside:avoid}.ly{margin:2mm 0;break-inside:avoid}.lc{position:relative;height:5mm;color:#9A5A20;font-weight:700;font-size:10pt}.lc span{position:absolute}.small{font-size:8pt;color:#777}footer{margin-top:8mm;font-size:8pt;color:#888}</style></head><body>' +
      '<h1>' + esc(title) + '</h1><div class="meta">' + [P.meta.artist && esc(P.meta.artist), P.meta.author && (L('ავტორი', 'Author') + ': ' + esc(P.meta.author)), P.meta.key && (L('ტონალობა', 'Key') + ': ' + esc(P.meta.key)), L('ტემპი', 'Tempo') + ': ' + bpm + ' BPM' + (tm.tempos.length > 1 ? ' (' + L('ცვალებადი', 'variable') + ')' : ''), L('ზომა', 'Meter') + ': ' + sg.num + '/' + sg.den, L('წყობა', 'Tuning') + ': ' + labels.join(' · ')].filter(Boolean).join(' · ') + '</div>' +
      (P.meta.desc && (en ? P.meta.desc.en : P.meta.desc.ka) ? '<p>' + esc(en ? P.meta.desc.en : P.meta.desc.ka) + '</p>' : '') +
      (uniq.length ? '<h2>' + L('აკორდები', 'Chords') + '</h2><div class="cds">' + uniq.map(diag).join('') + '</div>' : '') +
      (rh ? '<h2>' + L('რითმი — ↓ ჩაკვრა · ↑ ამოკვრა · წითელი = აქცენტი', 'Rhythm — ↓ down · ↑ up · red = accent') + '</h2>' + rh : '') +
      (tabRows.length ? '<h2>' + L('ტაბულატურა', 'Tablature') + '</h2>' + tabRows.join('') : '') + (staff ? '<h2>' + L('ნოტები', 'Notation') + '</h2>' + staff : '') +
      (lyrHtml ? '<h2>' + L('ტექსტი აკორდებით', 'Lyrics with chords') + '</h2>' + lyrHtml : '') + (exs ? '<h2>' + L('სავარჯიშოები', 'Exercises') + '</h2><ol>' + exs + '</ol>' : '') +
      '<footer>PANDURI Creator Pro · ' + new Date().toLocaleDateString(en ? 'en-GB' : 'ka-GE') + '</footer></body></html>';
  };
  X.pdf = async o => {
    const html = X.lessonHTML(o), name = (titleOf(S().P) || 'lesson').replace(/[\\/:*?"<>|]+/g, '_') + '.pdf';
    if (window.panduriDesktop && window.panduriDesktop.pdf) { const bytes = await window.panduriDesktop.pdf(html, !!o.landscape); C.ui.download(new Blob([bytes], { type: 'application/pdf' }), name); return 'file'; }
    const fr = h('iframe', { style: 'position:fixed;right:0;bottom:0;width:0;height:0;border:0' }); document.body.append(fr); fr.contentDocument.open(); fr.contentDocument.write(html); fr.contentDocument.close();
    await new Promise(r => setTimeout(r, 400)); try { await fr.contentDocument.fonts.ready; } catch (_) {} fr.contentWindow.focus(); fr.contentWindow.print(); setTimeout(() => fr.remove(), 60000); return 'print';
  };

  /* ================= the Export workspace ================= */
  /* ================= Export Center: a window of its own ================= */
  function exportUI(host) {
    if (!document.getElementById('cpr-xp-css')) document.head.append(h('style', { id: 'cpr-xp-css', text: XCSS }));
    const P = S().P; if (!P) return () => {}; const K = (a, e) => PD.i18n.lang === 'ka' ? a : e;
    const st = Object.assign({ fmt: 'wav24', sr: 48000, ch: 'stereo', mode: 'mix', range: 'all', tail: 2, normalize: false, dither: true, click: false, fx: true, auto: true }, PD.store.get('cpro.x', {})), save = () => PD.store.set('cpro.x', st);
    const FMT = [['wav16', 'WAV 16-bit'], ['wav24', 'WAV 24-bit'], ['wav32', 'WAV 32-bit float'], ['flac16', 'FLAC 16-bit'], ['flac24', 'FLAC 24-bit'], ['mp3', 'MP3']];
    const job = { token: null };
    /* one progress line for every audio export: what is rendering, n of m, Cancel */
    const progress = () => { const bar = h('i'), lbl = h('span', { class: 'mut' }), cancel = h('button', { type: 'button', class: 'danger', text: K('გაუქმება', 'Cancel'), hidden: true, onclick: () => { if (job.token) { job.token.cancel = true; lbl.textContent = K('ჩერდება…', 'Stopping…'); } } });
      const el = h('div', { class: 'xp' }, [h('div', { class: 'xp-bar' }, [bar]), h('div', { class: 'row' }, [lbl, h('span', { class: 'sp' }), cancel])]);
      return { el, start() { cancel.hidden = false; bar.style.width = '0%'; bar.classList.add('run'); }, step(label, i, n) { lbl.textContent = t('cpro.x.rendering', { s: label + (n > 1 ? ' · ' + i + ' / ' + n : '') }); bar.classList.toggle('run', n <= 1); bar.style.width = n > 1 ? Math.round((i - 1) / n * 100) + '%' : '100%'; }, end(txt) { cancel.hidden = true; bar.classList.remove('run'); bar.style.width = '100%'; lbl.textContent = txt; } }; };
    const audioPane = (stems) => el => {
      const fmt = C.ui.sel(FMT.map(([k, l]) => [k, l + (k === 'mp3' ? ' — ' + K('encoder არ არის', 'no encoder') : '')]), st.fmt, v => { st.fmt = v; save(); sync(); });
      const sr = C.ui.sel([[44100, '44.1 kHz'], [48000, '48 kHz'], [96000, '96 kHz']], st.sr, v => { st.sr = +v; save(); }), ch = C.ui.sel([['stereo', 'Stereo'], ['mono', 'Mono']], st.ch, v => { st.ch = v; save(); });
      const mode = C.ui.sel(['mix', 'sel', 'vi', 'orig', 'backing'].map(k => [k, t('cpro.x.m.' + k)]), st.mode, v => { st.mode = v; save(); }), range = C.ui.sel([['all', t('cpro.x.r.all')], ['loop', t('cpro.x.r.loop')], ['sel', t('cpro.x.r.sel')]].concat(P.events.filter(e => e.type === 'section').map(e => ['sec:' + e.id, t('cpro.x.r.sec') + ': ' + (e.name || e.kind)])), st.range, v => { st.range = v; save(); });
      const tail = C.ui.num(st.tail, { min: 0, max: 20, on: v => { st.tail = C.clamp(v || 0, 0, 20); save(); } }); tail.style.width = '70px';
      const sw = k => C.ui.toggle(st[k], v => { st[k] = v; save(); }), dith = sw('dither');
      const all = S().P.tracks.filter(x => !['bus', 'aux', 'lyrics', 'chords'].includes(x.kind)), picked = new Set(all.map(x => x.id));
      const trs = stems ? h('div', { class: 'xp-trs' }, all.map(x => { const c = h('input', { type: 'checkbox' }); c.checked = true; c.onchange = () => { c.checked ? picked.add(x.id) : picked.delete(x.id); }; return h('label', { class: 'row' }, [c, h('span', { text: x.name || t('cpro.k.' + x.kind) })]); })) : null;
      const pr = progress(), go = h('button', { type: 'button', class: 'pri', text: stems ? K('Stem-ების ექსპორტი (ZIP)', 'Export stems (ZIP)') : t('cpro.x.render') });
      const sync = () => { go.disabled = st.fmt === 'mp3'; dith.disabled = st.fmt === 'wav32'; dith.style.opacity = st.fmt === 'wav32' ? .4 : 1; };
      go.onclick = async () => { go.disabled = true; job.token = { cancel: false }; pr.start(); const t0 = performance.now(), f2 = st.fmt;
        try { const n = await X.audio({ fmt: /^flac/.test(f2) ? 'flac' : 'wav', bits: +f2.replace(/\D/g, ''), sr: st.sr, ch: st.ch, mode: stems ? 'stems' : st.mode, tracks: stems ? [...picked] : null, range: st.range, normalize: st.normalize, dither: st.dither, click: st.click, tail: st.tail, noFx: !st.fx, noAuto: !st.auto, token: job.token }, (l, i, n2) => pr.step(l, i, n2)); pr.end(t('cpro.x.done', { f: n + ' · ' + ((performance.now() - t0) / 1000).toFixed(1) + ' s' })); }
        catch (e) { pr.end(e && e.cancelled ? K('გაუქმდა — ფაილი არ შეიქმნა', 'Cancelled — no file was made') : t('cpro.err', { e: e.message || e })); if (!(e && e.cancelled)) console.error(e); }
        job.token = null; sync(); };
      el.append(...[C.ui.setRow(t('cpro.x.fmt'), fmt, K('FLAC — დანაკარგის გარეშე, ნაკლები ზომა. MP3 — ბრაუზერში encoder არ არის, ამიტომ არ იქმნება.', 'FLAC — lossless, smaller. MP3 — there is no encoder in the browser, so it is not made.')), C.ui.setRow(t('cpro.x.sr'), sr), C.ui.setRow(t('cpro.x.ch'), ch),
        stems ? C.ui.setRow(K('ტრეკები', 'Tracks'), h('span', { class: 'mut', text: K('თითო ფაილი თითო ტრეკზე', 'one file per track') })) : C.ui.setRow(t('cpro.x.mode'), mode), stems ? trs : null, C.ui.setRow(t('cpro.x.range'), range), C.ui.setRow(t('cpro.x.tail'), tail, K('ბოლოში დამატებითი წამები (Reverb / Delay-ის კუდი).', 'Extra seconds at the end (reverb and delay tails).')),
        C.ui.setRow(K('ეფექტებით', 'Include effects'), sw('fx'), K('Insert-ები ჩართულია; გამორთვისას — მშრალი ხმა.', 'Inserts on; off — the dry sound.')), C.ui.setRow(K('ავტომატიზაციით', 'Include automation'), sw('auto'), K('Volume და Pan-ის ავტომატიზაცია; გამორთვისას — ფეიდერების მნიშვნელობები.', 'Volume and pan automation; off — the fader values.')),
        C.ui.setRow('Normalize', sw('normalize'), K('პიკი −0.1 dBFS-მდე.', 'Peak to −0.1 dBFS.')), C.ui.setRow('Dither', dith, K('TPDF, 16 და 24-bit-ისთვის.', 'TPDF, for 16 and 24-bit.')), C.ui.setRow(K('მეტრონომიც', 'With the metronome'), sw('click')),
        h('div', { class: 'row xp-act', style: 'margin-top:6px;position:sticky;bottom:0;z-index:2;padding:10px 0;background:linear-gradient(transparent,#181716 30%)' }, [go, h('span', { class: 'mut', style: 'font-size:11px', text: K('ფორმატი, sample rate და არხები ზემოთაა', 'Format, sample rate and channels are above') })]), pr.el].filter(Boolean)); sync(); };   // the action stays in view, however long the settings
    const legacy = h('div'); const lp = { el: legacy }; LEGACY_EXPORT(legacy); const byT = {}; legacy.querySelectorAll('.cpr-panel').forEach(p => { byT[(p.querySelector(':scope > .hd .tag') || {}).textContent] = p; });
    const items = [
      { k: 'audio', icon: 'wave', label: K('აუდიო', 'Audio'), desc: K('მთელი მიქსი, ნაწილი ან ცალკე ტრეკები — WAV ან FLAC.', 'The whole mix, a part or single tracks — WAV or FLAC.'), build: audioPane(false) },
      { k: 'midi', icon: 'piano', label: 'MIDI', desc: K('Tempo Map, ზომა, მელოდია, სოლო, აკორდები, რითმი.', 'Tempo map, time signature, melody, solo, chords, rhythm.'), build: el => { const p = byT[t('cpro.x.midi')]; if (p) el.append(p); } },
      { k: 'pdf', icon: 'text', label: 'PDF', desc: K('აკორდები, ტაბულატურა, რითმი, ტექსტი, ინსტრუქციები.', 'Chords, tablature, rhythm, lyrics, instructions.'), build: el => { const p = byT[t('cpro.x.pdf')]; if (p) el.append(p); } },
      { k: 'proj', icon: 'folder', label: K('პროექტი (.panduri)', 'Project (.panduri)'), desc: K('სრული პროექტი აუდიოთი — სარეზერვო ასლად ან სხვა კომპიუტერზე გასახსნელად.', 'The whole project with its audio — as a backup or to open on another computer.'), build: el => { const p = byT[t('cpro.x.proj')]; if (p) el.append(p); } },
      { k: 'stems', icon: 'mixer', label: K('Stem-ები', 'Individual stems'), desc: K('თითო ტრეკი ცალკე ფაილად, ერთ ZIP-ში.', 'Each track as its own file, in one ZIP.'), build: audioPane(true) },
      { k: 'lesson', icon: 'lesson', label: K('გაკვეთილის გამოქვეყნება', 'Publish the lesson'), desc: K('გამოქვეყნება მოწმდება და შენს დადასტურებას ითხოვს — ის Lesson Builder-შია.', 'Publishing is checked and asks for your confirmation — it lives in the Lesson Builder.'), build: el => el.append(h('button', { type: 'button', class: 'pri', text: K('Lesson Builder — შემოწმება და გამოქვეყნება', 'Lesson Builder — check & publish'), onclick: () => { PD.store.set('cpro.ls.tab', 'pub'); C.ui.go('lesson', true); } })) }
    ];
    const c = C.ui.center(host, items, 'cpro.x.cat'); host._show = c.show; return () => { c.destroy(); if (job.token) job.token.cancel = true; };
  }
  function LEGACY_EXPORT(el) {
    const page = h('div', { class: 'cpr-page' }); el.append(page);
    const P = S().P; if (!P) return;
    const fmt = C.ui.sel([['24', 'WAV 24-bit'], ['16', 'WAV 16-bit'], ['32', 'WAV 32-bit float'], ['flac', 'FLAC — BLOCKED'], ['mp3', 'MP3 — BLOCKED']], '24'), sr = C.ui.sel([[44100, '44.1 kHz'], [48000, '48 kHz'], [96000, '96 kHz']], 48000), ch = C.ui.sel([['stereo', 'Stereo'], ['mono', 'Mono']], 'stereo');
    const mode = C.ui.sel(['mix', 'sel', 'stems', 'vi', 'orig', 'backing'].map(k => [k, t('cpro.x.m.' + k)]), 'mix'), range = C.ui.sel([['all', t('cpro.x.r.all')], ['loop', t('cpro.x.r.loop')], ['sel', t('cpro.x.r.sel')]].concat(P.events.filter(e => e.type === 'section').map(e => ['sec:' + e.id, t('cpro.x.r.sec') + ': ' + (e.name || e.kind)])), 'all');
    const cb = (label, on) => { const c = h('input', { type: 'checkbox' }); c.checked = !!on; return { el: h('label', { class: 'row' }, [c, h('span', { text: label })]), c }; };
    const norm = cb(t('cpro.x.norm')), dith = cb(t('cpro.x.dither'), true), click = cb(t('cpro.x.click')), tail = C.ui.num(2, { min: 0, max: 20 }), say = h('div', { class: 'mut' }), go = h('button', { class: 'pri', text: t('cpro.x.render') });
    fmt.onchange = () => { go.disabled = /flac|mp3/.test(fmt.value); };
    go.onclick = async () => { go.disabled = true; const t0 = performance.now(); try { const n = await X.audio({ bits: +fmt.value, sr: +sr.value, ch: ch.value, mode: mode.value, range: range.value, normalize: norm.c.checked, dither: dith.c.checked, click: click.c.checked, tail: +tail.value }, s => { say.textContent = t('cpro.x.rendering', { s }); }); say.textContent = t('cpro.x.done', { f: n + ' · ' + Math.round(performance.now() - t0) + ' ms' }); } catch (e) { say.textContent = t('cpro.err', { e: e.message || e }); console.error(e); } go.disabled = false; };
    const audio = C.ui.panel(t('cpro.x.audio'), [h('div', { class: 'cpr-fr' }, [C.ui.field(t('cpro.x.fmt'), fmt), C.ui.field(t('cpro.x.sr'), sr), C.ui.field(t('cpro.x.ch'), ch), C.ui.field(t('cpro.x.mode'), mode), C.ui.field(t('cpro.x.range'), range), C.ui.field(t('cpro.x.tail'), tail)]), h('div', { class: 'row', style: 'flex-wrap:wrap;gap:14px' }, [norm.el, dith.el, click.el]), h('p', { class: 'cpr-note', text: t('cpro.x.flac') }), h('div', { class: 'row' }, [go, say])]);
    const mk = { melody: cb('Melody', true), solo: cb('Solo', true), chords: cb(PD.i18n.lang === 'ka' ? 'აკორდები' : 'Chords', true), rhythm: cb(PD.i18n.lang === 'ka' ? 'რითმი' : 'Rhythm', true), lyrics: cb(PD.i18n.lang === 'ka' ? 'ტექსტი' : 'Lyrics', true), markers: cb('Markers / sections', true) };
    const midi = C.ui.panel(t('cpro.x.midi'), [h('div', { class: 'row', style: 'flex-wrap:wrap;gap:12px' }, Object.values(mk).map(x => x.el)), h('p', { class: 'mut', text: t('cpro.x.midiD') }), h('button', { class: 'pri', text: 'Download .mid', onclick: () => { const w = {}; for (const k in mk) w[k] = mk[k].c.checked; const n = X.midi(w); C.ui.toast('MIDI · ' + n + ' B'); } })]);
    const orient = C.ui.sel([['p', t('cpro.x.portrait')], ['l', t('cpro.x.landscape')]], 'p'), lang = C.ui.sel([['ka', 'ქართული'], ['en', 'English']], PD.i18n.lang === 'ka' ? 'ka' : 'en');
    const pdf = C.ui.panel(t('cpro.x.pdf'), [h('div', { class: 'cpr-fr' }, [C.ui.field('A4', orient), C.ui.field(t('cpro.x.lang'), lang)]), h('p', { class: 'mut', text: t('cpro.x.pdfD') }), h('button', { class: 'pri', text: 'PDF', onclick: async () => { const r = await X.pdf({ landscape: orient.value === 'l', lang: lang.value }); if (r === 'print') C.ui.toast(PD.i18n.lang === 'ka' ? 'ბეჭდვის ფანჯარაში აირჩიე „Save as PDF"' : 'Choose “Save as PDF” in the print dialog'); } })]);
    const what = C.ui.sel(['project', 'audio', 'samples', 'full'].map(k => [k, t('cpro.pkg.' + k)]), 'full');
    const proj = C.ui.panel(t('cpro.x.proj'), [C.ui.field(t('cpro.pkg.what'), what), h('p', { class: 'mut', text: t('cpro.x.projD') }), h('div', { class: 'row' }, [h('button', { class: 'pri', text: 'Download .panduri', onclick: () => project.exportPackage(what.value) }), h('button', { text: PD.i18n.lang === 'ka' ? '.panduri-ის გახსნა' : 'Open a .panduri', onclick: async () => { const [f] = await C.ui.pickFile('.panduri,.zip,.json'); if (f) project.importPackage(f); } })])]);
    page.append(h('h1', { text: t('cpro.x.title') }), h('div', { class: 'sub', text: t('cpro.x.sub') }), h('div', { class: 'cpr-grid2e' }, [audio, midi, pdf, proj]));
  }
  C.openExport = cat => { const w = C.ui.float({ id: 'export', icon: 'export', title: t('cpro.x.title'), w: 900, h: 620 }); if (w.body.firstChild) { if (cat && w.body._show) w.body._show(cat); return w; } const un = exportUI(w.body); const close0 = w.close; w.close = () => { un(); close0(); }; if (cat) w.body._show(cat); return w; };
  C.ws.add('export', { mount(el) { const box = h('div', { style: 'position:absolute;inset:0' }); el.append(box); this._un = exportUI(box); }, unmount() { if (this._un) this._un(); } });
  var XCSS = '@keyframes cpXInd{from{transform:translateX(-100%)}to{transform:translateX(340%)}}.xp{display:flex;flex-direction:column;gap:6px;margin-top:4px}.xp-bar{height:6px;border-radius:3px;background:#222120;overflow:hidden}.xp-bar i{display:block;height:100%;width:0;background:var(--c);transition:width .2s}.xp-bar i.run{width:30%!important;animation:cpXInd 1.1s linear infinite}.xp-trs{display:flex;flex-wrap:wrap;gap:6px 16px;padding:4px 0 8px}';
})();
