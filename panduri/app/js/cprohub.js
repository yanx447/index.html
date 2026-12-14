/* =====================================================================
   PANDURI CREATOR PRO — one system for every lesson (2026-12-08).

   The older PANDURI Creator (creator.js + its page) is retired: every
   project it made is a draft (song_lesson_drafts, cr-…) or a device copy
   (cr.local) that Creator Pro already opens and converts (cprocore
   fromLegacy) with its audio (the same blob keys and private bucket).
   Here: the lesson types (eight, one editor), the four statuses, Free or
   Premium, the type's place in the server's kind column (it accepts only
   song · melody · solo · full), the entrance (#creatorpro, and #creator
   that older links still open), and — on a phone or tablet, where the
   DAW does not run — the projects with their status and the student
   preview.
   ===================================================================== */
PD.i18n.add({
  'cph.kicker': ['მფლობელის სტუდია', 'Owner\'s studio'],
  'cph.home.sub': ['გაკვეთილების შექმნა, რედაქტირება და გამოქვეყნება · მხოლოდ შენთვის', 'Create, edit and publish lessons · only you see this'],
  'cph.home.n': ['{a} პროექტი · {d} Draft · {p} გამოქვეყნებული', '{a} projects · {d} drafts · {p} published'],
  'cph.lead': ['ერთი სამუშაო გარემო ყველა გაკვეთილისთვის: აუდიო, AI ანალიზი, რედაქტირება, მიქსი, გაკვეთილი და გამოქვეყნება.', 'One workspace for every lesson: audio, AI analysis, editing, mixing, the lesson and publishing.'],
  'cph.m.desk': ['სრული DAW macOS-ისა და Windows-ის აპშია. აქ — პროექტები, სტატუსი და მოსწავლის თვალით ნახვა.', 'The full DAW is in the macOS and Windows app. Here: your projects, their status and the student preview.'],
  'cph.m.search': ['პროექტის ძებნა', 'Search projects'], 'cph.m.allTypes': ['ყველა ტიპი', 'Every type'],
  'cph.m.preview': ['მოსწავლის თვალით', 'Student preview'], 'cph.m.archive': ['არქივში', 'Archive'], 'cph.m.restore': ['აღდგენა', 'Restore'],
  'cph.m.unpub': ['გამოქვეყნების გაუქმება', 'Unpublish'], 'cph.m.unpubQ': ['მოსწავლეებს ეს გაკვეთილი აღარ გამოუჩნდებათ (პროექტი რჩება). გავაგრძელო?', 'Learners will no longer see this lesson (the project stays). Continue?'],
  'cph.m.none': ['ამ ფილტრით პროექტი არ არის.', 'No project matches.'], 'cph.m.cloud': ['ანგარიშში', 'Account'], 'cph.m.local': ['ამ მოწყობილობაზე', 'This device'],
  'cph.m.noDraft': ['ამ პროექტის მონაცემები ამ მოწყობილობაზე არ არის და ანგარიშიდანაც ვერ ჩაიტვირთა.', 'This project\'s data is not on this device and could not be loaded from the account.'],
  'cph.m.noAudio': ['ჩანაწერი ამ მოწყობილობაზე არ არის — preview უხმოდ, ნიშნებით გაიხსნება.', 'The recording is not on this device — the preview opens with the marks, without sound.'],
  'cph.m.open': ['DAW-ში გახსნა', 'Open in the DAW'], 'cph.m.n': ['{n} პროექტი', '{n} projects'],
  'cph.st.all': ['ყველა', 'All'], 'cph.st.draft': ['Draft', 'Draft'], 'cph.st.ready': ['Preview-სთვის მზადაა', 'Ready for Preview'], 'cph.st.published': ['გამოქვეყნებული', 'Published'], 'cph.st.archived': ['არქივი', 'Archived'],
  'cph.acc': ['წვდომა', 'Access'], 'cph.acc.premium': ['Premium', 'Premium'], 'cph.acc.free': ['უფასო', 'Free'],
  'cph.acc.D': ['Premium გაკვეთილს მხოლოდ Premium მოსწავლეები ხსნიან; უფასოს — ყველა.', 'A Premium lesson opens for Premium learners only; a free one for everybody.'],
  'cph.v.access': ['წვდომა', 'Access'], 'cph.v.doli': ['დოლის ტრეკზე ჩანაწერი არ არის (ბიბლიოთეკა → დოლი)', 'No recording on a Doli track (Library → Doli)'],
  'cph.v.audioMix': ['გაკვეთილის ჩანაწერი (Reference) არ არის, ტრეკებზე კი აუდიოა — „მიქსის ჩაწერა გაკვეთილის ჩანაწერად"', 'No lesson recording (reference), but the tracks hold audio — “Render the mix as the lesson recording”'],
  'cph.need.chord': ['დარტყმა აკორდზე ჟღერს: მოსწავლის გვერდი დარტყმას აკორდის გარეშე ვერ აჩვენებს. ღია სიმები (A · C♯ · E) A მაჟორია.', 'A stroke sounds on a chord: the learner\'s page cannot show a stroke without one. The open strings (A · C♯ · E) are A major.'],
  'cph.phr': ['ფრაზების შეთავაზება ნოტებიდან', 'Suggest phrases from the notes'], 'cph.phrD': ['ნოტებს შორის პაუზებით ყოფს; განმეორებული ფრაზა იმავე ასოს იღებს (A, B, A…). ყველა ნაწილი შემდეგ ხელით სწორდება.', 'Splits at the gaps between notes; a repeated phrase gets the same letter (A, B, A…). Every part stays editable.'],
  'cph.phrDone': ['{n} ფრაზა დაემატა', '{n} phrases added'], 'cph.phrNone': ['ჯერ ნოტები არ არის.', 'No notes yet.'],
  'cph.rend': ['მიქსის ჩაწერა გაკვეთილის ჩანაწერად', 'Render the mix as the lesson recording'],
  'cph.rendD': ['ყველა ტრეკი (დოლი, ფანდური, ჩანაწერები) ერთ WAV-ად, Mixer-ის პარამეტრებით; ის ხდება Reference — მოსწავლე მას მოისმენს. ორიგინალები უცვლელია.', 'Every track (doli, panduri, recordings) into one WAV, through the mixer; it becomes the reference the learner hears. The originals are not changed.'],
  'cph.rendNone': ['ტრეკებზე აუდიო არ არის.', 'There is no audio on the tracks.'], 'cph.rendDone': ['გაკვეთილის ჩანაწერი: {f}', 'Lesson recording: {f}'], 'cph.rending': ['მიქსი იწერება…', 'Rendering the mix…'],
  'cph.as': ['შეფასება', 'Assessment'], 'cph.as.timing': ['რითმის სიზუსტე', 'Timing'], 'cph.as.strict': ['მკაცრი (±28 / 63 მწმ)', 'Strict (±28 / 63 ms)'], 'cph.as.normal': ['ჩვეულებრივი (±40 / 90 მწმ)', 'Normal (±40 / 90 ms)'], 'cph.as.relaxed': ['თავისუფალი (±60 / 135 მწმ)', 'Relaxed (±60 / 135 ms)'],
  'cph.as.tol': ['ნოტის სიზუსტე (ცენტი)', 'Pitch tolerance (cents)'], 'cph.as.tolApp': ['მოსწავლის პარამეტრი (ნაგულისხმევი 35)', 'The learner\'s setting (default 35)'],
  'cph.as.D': ['მიკროფონით შემოწმება ამ წესებით მუშაობს: „ზუსტი / კარგი" დარტყმის ფანჯარა. ეტაპი ჩათვლილია 80%-ზე (აპის საერთო წესი).', 'The microphone check uses these rules: the “perfect / good” window of a stroke. A stage counts as passed at 80 % (the app\'s rule).'], 'cph.v.assess': ['შეფასება', 'Assessment'],
  'cph.typeQ': ['გაკვეთილის ტიპი', 'Lesson type'], 'cph.typeD': ['ყველა ტიპი ერთსა და იმავე რედაქტორში იხსნება; ტიპი ადგენს საწყის ტრეკებს და იმას, რა სჭირდება გაკვეთილს.', 'Every type opens in the same editor; the type sets the first tracks and what the lesson needs.']
});

// kept from the retired PANDURI Creator: the lesson's stage names (Lesson → Sections & practice) and the file roles the song editor still shows
PD.i18n.add({
  'cr.role.mix': ['სრული მუსიკა', 'Full mix'],
  'cr.role.panduri': ['ფანდური', 'Panduri'],
  'cr.role.vocals': ['ვოკალი', 'Vocals'],
  'cr.role.drums': ['დოლი', 'Drums'],
  'cr.role.bass': ['ბასი', 'Bass'],
  'cr.role.lead': ['წამყვანი ინსტრუმენტი', 'Lead instrument'],
  'cr.role.other': ['სხვა', 'Other'],
  'cr.role.midi': ['MIDI (ნოტები)', 'MIDI (notes)'],
  'cr.role.stem-vocals': ['ვოკალი (AI)', 'Vocals (AI)'],
  'cr.role.stem-drums': ['დრამი (AI)', 'Drums (AI)'],
  'cr.role.stem-bass': ['ბასი (AI)', 'Bass (AI)'],
  'cr.role.stem-other': ['დანარჩენი (AI)', 'The rest (AI)'],
  'cr.b.intro': ['1. მუსიკის გაცნობა', '1. Meet the music'],
  'cr.b.chords': ['2. გამოყენებული აკორდები', '2. The chords it uses'],
  'cr.b.rhythm': ['3. გამოყენებული რითმი', '3. The rhythm it uses'],
  'cr.b.notes': ['4. მელოდიის ნოტები', '4. The melody\'s notes'],
  'cr.b.phrases': ['5. ფრაზების ვარჯიში', '5. Phrase practice'],
  'cr.b.hard': ['6. რთული მონაკვეთები', '6. The hard passages'],
  'cr.b.full': ['7. სრული შესრულება', '7. The whole piece'],
  'cr.b.final': ['8. მიკროფონით საბოლოო შეფასება', '8. Final check with the microphone']
});

(() => {
  const C = PD.cpro, h = PD.h, t = PD.i18n.t, ka = () => PD.i18n.lang === 'ka';
  const U = () => C.ui;

  /* ================= the lesson types ================= */
  // 'full' is the older "Full lesson": the same thing as a combined lesson, kept under its id so no project changes
  C.LESSON_TYPES = ['song', 'melody', 'solo', 'chords', 'rhythm', 'doli', 'technique', 'full'];
  const KIND = { song: 'song', melody: 'melody', solo: 'solo', full: 'full', chords: 'song', rhythm: 'song', doli: 'song', technique: 'melody' };
  const CATS = { song: ['songs'], melody: ['melodies'], solo: ['solos'], full: ['songs', 'teaching'], chords: ['teaching'], rhythm: ['teaching'], doli: ['teaching'], technique: ['teaching'] };
  const NEEDS = { song: { chords: 1, rhythm: 1 }, melody: { melody: 1 }, solo: { melody: 1 }, full: { chords: 1, rhythm: 1, melody: 1 }, chords: { chords: 1 }, rhythm: { chords: 1, rhythm: 1 }, doli: { chords: 1, rhythm: 1, doli: 1 }, technique: { melody: 1 } };
  const TRACKS = { song: ['chords', 'rhythm', 'melody', 'lyrics'], melody: ['melody', 'chords'], solo: ['solo', 'chords'], full: ['chords', 'rhythm', 'melody', 'lyrics'], chords: ['chords', 'rhythm'], rhythm: ['rhythm', 'chords'], doli: ['rhythm', 'chords', 'doli'], technique: ['melody'] };
  C.typeOf = ty => C.LESSON_TYPES.includes(ty) ? ty : 'song';
  /** the server's kind column (song · melody · solo · full) and the learner page's way of playing it */
  C.kindOf = ty => KIND[C.typeOf(ty)];
  C.typeCats = ty => CATS[C.typeOf(ty)].slice();
  C.typeNeeds = ty => NEEDS[C.typeOf(ty)];

  // a new project gets the tracks its type works with (all of them can be added later from the library)
  const baseNew = C.newProject;
  C.newProject = o => {
    const P = baseNew(o); o = o || {};
    const ty = C.typeOf(P.meta.type); P.meta.type = ty; P.meta.cats = C.typeCats(ty); P.meta.access = 'premium';
    P.tracks = TRACKS[ty].map(k => k === 'doli' ? C.track({ kind: 'audio', role: 'doli', name: ka() ? 'დოლი' : 'Doli', tb: 'abs' }) : C.track({ kind: k, name: '' }));
    return P;
  };
  // the learner copy: the server kind, the exact type, Free / Premium
  const baseCompile = C.compile;
  C.compile = (P, o) => {
    const D = baseCompile(P, o), ty = C.typeOf(P.meta.type), kind = C.kindOf(ty);
    D.kind = kind === 'song' ? 'song' : 'melody';
    D.creator.type = kind; D.creator.lessonType = ty;
    if (P.meta.access === 'free') D.creator.free = true; else delete D.creator.free;
    const A = P.meta.assess || {}; if ((A.timing && A.timing !== 'normal') || A.tol) D.creator.assess = Object.assign({}, A.timing && A.timing !== 'normal' ? { timing: A.timing } : {}, A.tol ? { tol: +A.tol } : {}); else delete D.creator.assess;
    return D;
  };
  // an older draft (or a published copy) back into a project: the exact type and the access come with it
  const baseLegacy = C.fromLegacy;
  C.fromLegacy = D => {
    const P = baseLegacy(D), cr = (D && D.creator) || {};
    P.meta.type = C.typeOf(cr.lessonType || cr.type || P.meta.type); if (cr.goals) P.meta.goals = Object.assign({}, cr.goals); P.meta.access = cr.free ? 'free' : 'premium'; if (cr.assess) P.meta.assess = Object.assign({}, cr.assess);
    return P;
  };

  /* ================= the four statuses ================= */
  // inside a project the steps stay finer (analyzing, editing, unpublished…); everywhere the owner looks they are these four
  C.STATUSES = ['draft', 'ready', 'published', 'archived'];
  C.statusOf = (s, archived) => archived || s === 'archived' ? 'archived' : s === 'published' ? 'published' : s === 'review' ? 'ready' : 'draft';
  C.statusPill = (s, archived) => { const g = C.statusOf(s, archived); return h('span', { class: 'cph-pill s-' + g, text: t('cph.st.' + g) }); };

  /* ================= phrases from the notes (the older Creator's Lesson Builder) ================= */
  C.suggestPhrases = () => {
    const S = C.store, P = S.P, X = PD.crdsp; if (!P || !X || !X.phrases) return 0;
    const ns = P.events.filter(e => e.type === 'note' && !e.muted).map(e => ({ t: C.ev.s(e), d: C.ev.d(e), m: e.m })).sort((a, b) => a.t - b.t);
    if (!ns.length) { U().toast(t('cph.phrNone')); return 0; }
    const ph = X.phrases(ns), letters = X.repeats ? X.repeats(ph) : [];
    S.tx(t('cph.phr'), () => ph.forEach((p, i) => S.add({ type: 'section', trackId: '_sections', tb: 'abs', s: p.from, d: Math.max(.2, p.to - p.from), name: (ka() ? 'ფრაზა ' : 'Phrase ') + (i + 1) + (letters[i] ? ' · ' + letters[i] : ''), kind: 'phrase', letter: letters[i] || null, src: 'ai', practice: { notes: true, loop: true } })));
    U().toast(t('cph.phrDone', { n: ph.length })); return ph.length;
  };

  /* ================= the entrance ================= */
  const baseRoute = C.route;
  C.route = (r, w, p) => {
    if (r === 'creator') { setTimeout(() => PD.app.go('creatorpro', p || undefined, true), 0); return true; }   // the retired page: older links and the back button land here
    if (r !== 'creatorpro') return false;
    const owner = !!(PD.cloud && PD.cloud.isOwner);
    if (owner && !C.desktop()) { mobile(w); return true; }
    if (!C.allowed()) return baseRoute(r, w, p);
    const pid = /^p:/.test(p || '') ? p.slice(2) : null;
    const lid = /^l:/.test(p || '') ? p.slice(2) : null;   // a lesson of the app, from its page's „Edit in PANDURI CREATOR PRO"
    if (p === 'new') { w.append(h('div', { class: 'cr' }, [h('h1', { text: t('cpro.app') })])); setTimeout(async () => { if (await U().open()) { const sc = document.querySelector('.cpr-scrim'); if (sc) sc.remove(); C.project.newDialog(); } }, 0); return true; }   // a new lesson, from the lesson lists
    if (lid && C.any) {
      if (U().isOpen && U().isOpen()) { const bar = document.getElementById('cpro-back'); if (bar) bar.remove(); U().show(); }
      w.append(h('div', { class: 'cr' }, [h('h1', { text: t('cpro.app') })]));
      setTimeout(() => C.any.open(lid), 0); return true;
    }
    if (U().isOpen && U().isOpen()) {   // back from the student preview through the learner page's own button: the DAW behind it comes forward
      const bar = document.getElementById('cpro-back'); if (bar) bar.remove();
      if (pid && PD.musicLib) { PD.musicLib.setPreview(pid, null); PD.store.del('ml.student'); PD.lessons.reload(); }
      U().show();
    }
    w.append(h('div', { class: 'cr' }, [h('h1', { text: t('cpro.app') }), h('button', { class: 'btn primary', text: t('cpro.cr.open'), onclick: () => U().open(pid) })]));
    setTimeout(() => U().open(pid), 0); return true;
  };

  /* ================= phone and tablet: projects, status, the student preview ================= */
  function css() {
    if (document.getElementById('cph-css')) return;
    document.head.append(h('style', { id: 'cph-css', text: `
.cph{display:flex;flex-direction:column;gap:18px;max-width:1100px;width:100%;margin:0 auto;container-type:inline-size}
.cph-top h1{margin:4px 0 6px;letter-spacing:-.03em;font-size:var(--t-title1,28px)}.cph-top p{margin:0;color:var(--muted);line-height:1.5;max-width:620px}
.cph-note{padding:12px 14px;border-radius:16px;border:1px solid var(--acc-line,rgba(215,165,116,.35));background:var(--acc-wash,rgba(215,165,116,.08));color:var(--muted);font-size:var(--t-callout,14px);line-height:1.45}
.cph-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.cph-stat{display:flex;flex-direction:column;gap:2px;text-align:left;padding:12px 14px;border-radius:16px;border:1px solid var(--line);background:var(--surface);color:inherit;font:inherit;cursor:pointer}
.cph-stat b{font-size:var(--t-title2,22px);font-variant-numeric:tabular-nums}.cph-stat small{color:var(--faint);font-size:var(--t-caption,12px)}.cph-stat.on{border-color:var(--acc-line,#D7A574);background:var(--acc-wash,rgba(215,165,116,.08))}
.cph-bar{display:flex;gap:8px;flex-wrap:wrap}.cph-bar input,.cph-bar select{flex:1 1 180px;min-width:0;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:inherit;font:inherit}
.cph-list{display:flex;flex-direction:column;gap:8px}
.cph-card{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;border:1px solid var(--line);background:var(--surface);flex-wrap:wrap}
.cph-card .grow{flex:1 1 200px;min-width:0;display:flex;flex-direction:column;gap:3px}.cph-card b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cph-card small{color:var(--faint);font-size:var(--t-caption,12px)}
.cph-acts{display:flex;gap:6px;flex-wrap:wrap}
.cph-pill{flex:none;font-size:var(--t-over,11px);font-weight:600;padding:4px 10px;border-radius:999px;color:var(--muted);background:var(--surface2);white-space:nowrap}
.cph-pill.s-ready{color:#9fb7e6;background:rgba(132,168,220,.12)}.cph-pill.s-published{color:var(--ok,#7dd3a0);background:rgba(125,211,160,.10)}.cph-pill.s-archived{color:var(--faint)}
.cph-home{grid-column:1/-1;display:flex;align-items:center;gap:14px;min-width:0;padding:14px 16px;border-radius:var(--r-m,18px);border:1px solid var(--acc-line,rgba(215,165,116,.35));background:linear-gradient(120deg,var(--acc-wash,rgba(215,165,116,.10)),var(--surface));color:var(--fg);font:inherit;text-align:left;cursor:pointer}
.cph-home:hover{border-color:var(--acc,#D7A574)}.cph-home:focus-visible{outline:2px solid var(--acc,#D7A574);outline-offset:2px}
.cph-home-ic{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:var(--acc,#D7A574);color:#1a1209}.cph-home-ic svg{width:23px;height:23px}
.cph-home-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.cph-home-t b{font-size:var(--t-callout,15px);font-weight:750;letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cph-home-t small{color:var(--muted);font-size:var(--t-caption,12px);line-height:1.35;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.cph-home-go{flex:none;color:var(--acc,#D7A574)}.cph-home-go svg{width:20px;height:20px;display:block}
@container (max-width:520px){.cph-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.cph-card{padding:12px}}` }));
  }
  /** the learner copy of a project, from wherever it is: this device (Creator Pro or the older Creator), or the account */
  async function learnerCopy(id) {
    const raw = await PD.blobs.get('cpro.p.' + id).catch(() => null);
    if (raw) { try { const P = C.migrate(JSON.parse(raw)); return { D: C.compile(P, { public: true }), P }; } catch (e) { console.warn('cprohub: local project', e); } }
    const L = (PD.store.get('cr.local', {}) || {})[id]; if (L && L.draft) return { D: L.draft.pro ? C.compile(C.migrate(L.draft.pro), { public: true }) : L.draft, P: L.draft.pro || null };
    if (PD.cloud && PD.cloud.configured && PD.cloud.user) {
      const r = await PD.cloud.db.select('song_lesson_drafts', { select: 'draft', id: 'eq.' + id }).catch(() => null), d = r && r[0] && r[0].draft;
      if (d) return d.pro ? { D: C.compile(C.migrate(d.pro), { public: true }), P: d.pro } : { D: d, P: null };
    }
    return null;
  }
  async function previewOf(id) {
    const got = await learnerCopy(id); if (!got || !PD.musicLib) return PD.ui.toast(t('cph.m.noDraft'));
    const D = got.D, assets = (got.P && got.P.assets) || D.assets || [], a = assets.find(x => x.main && x.kind === 'audio');
    let key = null;
    if (a) {
      key = 'cr.a.' + id + '.' + a.id;
      let b = await PD.blobs.get(key).catch(() => null);
      if (!b && (a.path || a.playPath) && PD.cloud && PD.cloud.user && PD.cloud.storage) { b = await PD.cloud.storage.read(a.playPath || a.path, 'creator-audio').catch(() => null); if (b) await PD.blobs.put(key, b).catch(() => {}); }
      if (!b) { key = null; PD.ui.toast(t('cph.m.noAudio')); }
    }
    D.creator = Object.assign({}, D.creator, { preview: true });
    PD.store.set('ml.student', id); PD.musicLib.setPreview(id, D, { blobKey: key }); PD.lessons.reload(); PD.app.go('lesson', id);
  }
  function mobile(w) {
    css(); let all = [], st = PD.store.get('cph.m.st', 'all'), ty = '', q = '';
    const list = h('div', { class: 'cph-list', 'aria-live': 'polite' }, [h('p', { class: 'muted', text: '…' })]);
    const stats = h('div', { class: 'cph-stats' }), search = h('input', { type: 'search', placeholder: t('cph.m.search'), 'aria-label': t('cph.m.search') });
    const types = h('select', { 'aria-label': t('cph.typeQ') }, [h('option', { value: '', text: t('cph.m.allTypes') })].concat(C.LESSON_TYPES.map(k => h('option', { value: k, text: t('cpro.type.' + k) }))));
    search.oninput = () => { q = search.value.trim().toLowerCase(); paint(); }; types.onchange = () => { ty = types.value; paint(); };
    const grp = p => C.statusOf(p.status, p.archived);
    function paint() {
      stats.innerHTML = '';
      ['all', 'draft', 'ready', 'published'].forEach(k => stats.append(h('button', { class: 'cph-stat' + (st === k ? ' on' : ''), onclick: () => { st = st === k ? 'all' : k; PD.store.set('cph.m.st', st); paint(); } }, [h('b', { text: String(k === 'all' ? all.filter(p => !p.archived).length : all.filter(p => grp(p) === k).length) }), h('small', { text: t('cph.st.' + k) })])));
      const L = all.filter(p => (st === 'all' ? grp(p) !== 'archived' : grp(p) === st) && (!ty || C.typeOf(p.type) === ty) && (!q || [p.title && p.title.ka, p.title && p.title.en, p.id].some(v => String(v || '').toLowerCase().includes(q))));
      list.innerHTML = ''; if (!L.length) list.append(h('p', { class: 'muted', text: t('cph.m.none') }));
      L.forEach(p => {
        const pub = grp(p) === 'published', when = p.updated || p.cloudUpdated;
        list.append(h('div', { class: 'cph-card' }, [
          h('div', { class: 'grow' }, [h('b', { text: PD.i18n.pick(p.title) || p.id }), h('small', { text: [p.type ? t('cpro.type.' + C.typeOf(p.type)) : '', when ? new Date(when).toLocaleDateString() : '', p.cloud ? t('cph.m.cloud') : p.local ? t('cph.m.local') : ''].filter(Boolean).join(' · ') })]),
          C.statusPill(p.status, p.archived),
          h('div', { class: 'cph-acts' }, [
            h('button', { class: 'btn small primary', text: t('cph.m.preview'), onclick: () => previewOf(p.id) }),
            pub ? h('button', { class: 'btn small', text: t('cph.m.unpub'), onclick: () => PD.ui.confirm(t('cph.m.unpubQ'), async () => { try { await PD.cloud.db.rpc('song_lesson_unpublish', { p_id: p.id }); if (PD.musicLib) await PD.musicLib.loadPublished(); PD.lessons.reload(); load(); } catch (e) { PD.ui.toast(String(e && e.message || e)); } }) }) : null,
            h('button', { class: 'btn small ghost', text: p.archived ? t('cph.m.restore') : t('cph.m.archive'), onclick: () => { C.project.archive(p.id, !p.archived); load(); } })])]));
      });
    }
    async function load() { all = await C.project.list().catch(() => []); paint(); }
    w.append(h('div', { class: 'cph' }, [
      h('header', { class: 'cph-top' }, [h('span', { class: 'kicker', text: t('cph.kicker') }), h('h1', { text: t('cpro.app') }), h('p', { text: t('cph.lead') })]),
      h('div', { class: 'cph-note', text: t('cph.m.desk') }), stats, h('div', { class: 'cph-bar' }, [search, types]), list]));
    load();
  }
  /** Home's shortcut into the studio: only for the owner's account (the server checks it again on every write) */
  let homeN = null;
  function homeCard() {
    if (!(PD.cloud && PD.cloud.isOwner)) return null;
    css();
    const sub = h('small', { text: t('cph.home.sub') });
    const el = h('button', { class: 'cph-home', type: 'button', 'aria-label': t('cpro.app'), onclick: () => PD.app.go('creatorpro') }, [
      h('span', { class: 'cph-home-ic', html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18V6M7 18V9M11 18V4M15 18v-6M19 18V8"/><path d="M2 21h20"/></svg>' }),
      h('span', { class: 'cph-home-t' }, [h('b', { text: t('cpro.app') }), sub]),
      h('span', { class: 'cph-home-go', html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>' })]);
    const say = n => { if (n && n.a) sub.textContent = t('cph.home.n', n); };
    if (homeN && Date.now() - homeN.at < 60000) say(homeN.n);   // Home redraws often: the count is asked once a minute
    else C.project.list().then(all => {
      const live = (all || []).filter(p => C.statusOf(p.status, p.archived) !== 'archived'), n = { a: live.length, d: live.filter(p => C.statusOf(p.status, p.archived) === 'draft').length, p: live.filter(p => C.statusOf(p.status, p.archived) === 'published').length };
      homeN = { at: Date.now(), n }; say(n);
    }).catch(() => {});
    return el;
  }
  C.hub = { previewOf, learnerCopy, mobile, homeCard };
})();
