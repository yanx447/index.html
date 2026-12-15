/* =====================================================================
   Rhythms (teacher-supplied data): list + rhythm page.
   Shows at the same time: stroke direction, stroke order, which strokes
   are accented (red + thicker/larger arrow + "აქცენტი" label; normal =
   blue), right-hand animation, current stroke and next stroke.
   Pitch is never required in rhythm practice — only the right hand,
   direction, accent and time.
   Hand schematic is drawn as the instrument is held: string A towards
   the ceiling, E towards the floor, so ↓ ჩაკვრა moves A → E downwards.
   ===================================================================== */
PD.i18n.add({
  'nav.rhythms': ['რიტმები', 'Rhythms'], 'rh.lead': ['მარჯვენა ხელის რიტმები — მასწავლებლის მიერ მოწოდებული.', 'Right-hand rhythms — supplied by the teacher.'],
  'rh.teacherSec': ['ფანდურის რითმები (მასწავლებლისგან)', 'Fanduri rhythms (from the teacher)'], 'rh.regionSec': ['ქართული რითმები', 'Georgian rhythms'], 'rh.regionD': ['რითმები, რომლებიც მასწავლებლის სიაში ჯერ არ არის. დარტყმების ადგილი ჩანაწერებიდან არის გაზომილი; „·“ — მოკლე პაუზა, რომლის ხანგრძლივობა სიმღერის ტემპს მიჰყვება.', 'Rhythms not yet in the teacher\'s list. Where the strokes fall is measured from recordings; “·” is a short pause whose length follows the song\'s tempo.'], 'rh.draft': ['ჯერ დაუდასტურებელი', 'Not yet confirmed'], 'rh.pause': ['პაუზა', 'Pause'], 'rh.pauseD': ['მოკლე პაუზა', 'Short pause'], 'rh.commonSec': ['ცნობილი რითმები', 'Famous rhythms'],
  'rh.commonD': ['ზოგადი რითმები, რომლებიც გიტარიდან და პოპულარული მუსიკიდანაა ცნობილი. დალაგებულია მარტივიდან რთულისკენ. ციფრი = დათვლა (1 2 3 4), „&“ = „და“ ორ დათვლას შორის.', 'General strumming patterns known from the guitar and popular music, easy to hard. A number = the count (1 2 3 4), “&” = “and” between two counts.'],
  'rh.gen': ['ზოგადი · გიტარიდან ცნობილი', 'General · known from guitar'], 'rh.genNote': ['ეს არ არის მასწავლებლის რითმი — ზოგადი, ცნობილი ნიმუშია. ისრის ზემოთ წერია, სად ეცემა დარტყმა თვლაში. სადაც თვლა გამოტოვებულია, ხელი მაინც მოძრაობს ჰაერში, სიმს არ ეხება.', 'This is not the teacher\'s rhythm — it is a general, well-known pattern. Above each arrow is where the stroke falls in the count. Where a count is skipped the hand still moves in the air without touching the strings.'],
  'rh.teacher': ['მასწავლებლის მონაცემი', "Teacher's data"], 'rh.usage': ['გამოიყენება: {u}', 'Used in: {u}'], 'rh.strokes': ['{n} დარტყმა', '{n} strokes'],
  'rh.accent': ['აქცენტი', 'Accent'], 'rh.stroke': ['დარტყმა {a} / {b}', 'Stroke {a} / {b}'], 'rh.normal': ['ჩვეულებრივი', 'Normal'], 'rh.now': ['ახლა', 'Now'], 'rh.next': ['შემდეგი', 'Next'],
  'rh.finger.index': ['საჩვენებელი თითი', 'Index finger'], 'rh.finger.thumb': ['ცერა თითი (T)', 'Thumb (T)'],
  'rh.fingerMarks': ['^ საჩვენებელი თითი · T ცერა თითი', '^ index finger · T thumb'],
  'rh.takes': ['დამატებითი ჩანაწერები', 'Additional recordings'],
  'rh.originalTakes': ['ორიგინალი შესრულებები', 'Original takes'],
  'rh.loopListen': ['▶ სავარჯიშო წრის დაკვრა', '▶ Play the practice loop'],
  'rh.referenceError': ['ჩანაწერი ვერ ჩაიტვირთა. სცადე თავიდან.', 'The recording could not be loaded. Try again.'],
  'rh.listen': ['▶ მოსმენა', '▶ Listen'], 'rh.stop': ['■ გაჩერება', '■ Stop'], 'rh.tempo': ['ტემპი', 'Tempo'], 'rh.hold': ['როგორც ხელში გიჭირავს: A ზემოთ, E ქვემოთ', 'As you hold it: A on top, E below'],
  'rh.timingDefault': ['აპის ხმაზე დარტყმები თანაბარია. საწყისი ტემპი 60 BPM-ია.', 'The app plays evenly spaced strokes at a starting tempo of 60 BPM.'],
  'rh.meter': ['თვლა (მუსიკალური ზომა)', 'The count (time signature)'],
  'rh.meterD': ['{b}/{u} — ითვლება {g} დაჯგუფებით: {c}. შებრუნებითაც ითვლება: {c2}.', '{b}/{u} — counted in groups of {g}: {c}. It is also counted the other way round: {c2}.'],
  'rh.meterPlay': ['მოუსმინე თვლას', 'Hear the count'],
  'rh.meterStop': ['გაჩერება', 'Stop'],
  'rh.meterNote': ['თვლა მასწავლებლის მონაცემია. რომელი დარტყმა ზუსტად რომელ თვლაზე მოდის, ჯერ არ არის მითითებული — ამას მასწავლებელი სტუდიაში დააყენებს.', 'The count is the teacher\'s own. Exactly which stroke falls on which number has not been given yet — the teacher sets that in the Studio.'],
  'rh.practice': ['ვარჯიში', 'Practice'], 'rh.noPitch': ['აქ ნოტის სიზუსტე არ მოწმდება — მხოლოდ მარჯვენა ხელი. მიკროფონი ზომავს დროს და აქცენტის სიძლიერეს; მიმართულებას (↓/↑) ხმიდან ვერ ვიგებთ — ისრებს მიჰყევი.', 'Pitch is not checked here — only the right hand. The microphone measures timing and accent strength; the direction (↓/↑) cannot be heard — follow the arrows.'],
  'rh.timing': ['დრო (ავტორი)', 'Timing (author)'], 'rh.bpm': ['BPM', 'BPM'], 'rh.dur': ['ხანგრძლივობა (დარტყმა)', 'Duration (beats)'], 'rh.saveTiming': ['შენახვა', 'Save'], 'rh.orderLocked': ['დარტყმების რიგი და აქცენტები მასწავლებლის მონაცემია და აქ არ იცვლება.', 'Stroke order and accents are teacher data and are not edited here.'],
  'st.watch': ['ხელის მოძრაობის ნახვა', 'Watch the hand'], 'std.watch': ['ნელა: აპი თავად უკრავს, ისარი აჩვენებს მარჯვენა ხელის მოძრაობას და აქცენტს ყოველ დარტყმაზე.', 'Slowly: the app plays it, and the arrow shows the right-hand motion and the accent on every stroke.'],
  'st.metro': ['მეტრონომთან ვარჯიში', 'With the metronome'], 'std.metro': ['უწყვეტად, მეტრონომით — დრო ფასდება.', 'Continuous, with the metronome — timing is scored.'],
  'rh.mu': ['შენს მუსიკასთან ერთად', 'Along with your own music'],
  'rh.muD': ['აირჩიე ჩანაწერი — აპი იპოვის ტემპს და ამ რითმის დარტყმებს მუსიკაზე ზემოდან დაუკრავს. ფაილი შენს ტელეფონში რჩება, არსად არ იგზავნება.', 'Pick a recording — the app finds the tempo and plays this rhythm\u2019s strokes over the music. The file stays on your phone; nothing is sent anywhere.'],
  'rh.muPick': ['აირჩიე მუსიკა', 'Choose music'],
  'rh.muHalf': ['ორჯერ ნელა', 'Half speed'], 'rh.muDouble': ['ორჯერ სწრაფად', 'Double speed'],
  'rh.muWork': ['ვუსმენ…', 'Listening…'],
  'rh.muFound': ['ტემპი: {b} BPM', 'Tempo: {b} BPM'],
  'rh.muGuess': ['ტემპი აპმა იპოვა — თუ არ ემთხვევა, გაასწორე.', 'The app worked the tempo out — if it does not fit, correct it.'],
  'rh.muPlay': ['▶ მუსიკა + დარტყმები', '▶ Music + strokes'],
  'rh.muStop': ['■ გაჩერება', '■ Stop'],
  'rh.muVol': ['მუსიკის ხმა', 'Music volume'],
  'rh.muOff': ['დარტყმის დრო', 'Stroke timing'],
  'rh.muOffD': ['თუ დარტყმები ადრე ან გვიან ხვდება — გადაწიე.', 'If the strokes land early or late, nudge them.'],
  'rh.muOnly': ['მხოლოდ დარტყმები', 'Strokes only'],
  'rh.muErr': ['ამ ფაილს ვერ წავიკითხე. სცადე mp3 ან m4a.', 'Could not read that file. Try an mp3 or m4a.'],
  'rh.muNote': ['ტემპს აპი თვითონ პოულობს და ცოცხალ ჩანაწერს მიჰყვება. თუ მუსიკაში ტემპი ძლიერ იცვლება, დარტყმები შეიძლება ჩამორჩეს — მაშინ ხელით გაასწორე.', 'The app finds the tempo itself and follows the live recording. If the tempo moves a lot the strokes can drift — then correct them by hand.'],
  'rh.micT': ['ვარჯიში ფანდურით', 'Practise on your fanduri'], 'rh.micD': ['1-2-3-4 ათვლა, მეტრონომი, წრეზე. მიკროფონი ზომავს თითოეული დარტყმის დროს, აქცენტის სიძლიერეს, გამოტოვებულ და ზედმეტ დარტყმებს. ↓/↑ მიმართულებას ხმიდან ვერ ვიგებთ — ისრებს მიჰყევი.', 'Count-in 1-2-3-4, metronome, looped. The microphone measures each stroke’s timing, accent strength, missed and extra strokes. ↓/↑ direction cannot be heard — follow the arrows.'],
  'rh.src': ['ხმა', 'Sound'], 'rh.srcRec': ['ნამდვილი ფანდური', 'A real fanduri'], 'rh.srcRecD': ['ჩანაწერი, ნელიდან სწრაფამდე', 'A recording, slow to fast'],
  'rh.srcSyn': ['აპის ხმა', 'The app plays'], 'rh.srcSynD': ['ნებისმიერ ტემპზე, მეტრონომით', 'At any tempo, with the metronome'],
  'rh.recSpeed': ['სისწრაფე', 'Speed'], 'rh.recLoad': ['იტვირთება…', 'Loading…'], 'rh.recErr': ['ჩანაწერი ვერ ჩაიტვირთა — აპის ხმა უკრავს.', 'The recording could not be loaded — the app plays instead.'],
  'rh.recNote': ['ჩანაწერი ნამდვილ ფანდურზე, წრეზე. ისრები ჩანაწერს მიჰყვება: თითოეული დარტყმის დრო აპმა თავად ჩანაწერიდან გამოითვალა.', 'A recording on a real fanduri, looped. The arrows follow the recording: the app worked out the time of every stroke from the recording itself.'],
  'rh.recTempoD': ['1 BPM = რითმის ერთი სრული წრე წუთში. ჩანაწერი ნელდება და ჩქარდება ბგერის სიმაღლის შეუცვლელად; აპი ტემპით ყველაზე ახლო ჩანაწერს იღებს. სისწრაფის ღილაკები ჩანაწერების საკუთარი ტემპებია.', '1 BPM = one whole cycle of the rhythm per minute. The recording slows down and speeds up without changing pitch; the app takes the recording nearest in tempo. The speed buttons are the recordings’ own tempos.'],
  'rh.recPrep': ['მზადდება…', 'Preparing…'],
  'rh.pv': ['მოუსმინე: {n} ნამდვილ ფანდურზე', 'Listen: {n} on a real fanduri'], 'rh.pvStop': ['გაჩერება', 'Stop'],
  'rh.pvLabel': ['▶ {n} — ნამდვილი ფანდური', '▶ {n} — a real fanduri'], 'rh.micRec': ['ჩანაწერთან ერთად · {b} BPM (ზემოთ არჩეული ტემპი)', 'With the recording · {b} BPM (the tempo chosen above)'],
  'rh.loopBars': ['წრის სიგრძე', 'Loop length'], 'rh.bars': ['{n} ტაქტი', '{n} bar(s)'], 'rh.micGo': ['დაწყება მიკროფონით', 'Start with microphone'],
  'st.loop': ['წრეზე (Loop)', 'Loop'], 'std.loop': ['ერთი ციკლი განუწყვეტლივ; ტემპი შეცვალე ↑ ↓ ან ტემპის ღილაკით.', 'One cycle over and over; change the tempo with ↑ ↓ or the tempo button.']
});

PD.rhythmsUI = (() => {
  const h = PD.h, C = PD.curriculum, LS = PD.lessons;
  const RED = '#e2574c', BLUE = '#d9b074';   // BLUE: the ordinary stroke, gold since 1.1.26 (owner: no blue)
  function strokeMark(s) {
    const arrow = s.direction === 'down' ? '↓' : '↑';
    const finger = s.rightFinger === 'index' ? '^' : s.rightFinger === 'thumb' ? 'T' : '';
    return s.accent ? '(' + finger + arrow + ')' : finger + arrow;
  }
  const strokeHint = s => [s.accent ? t('rh.accent') : null, s.rightFinger ? t('rh.finger.' + s.rightFinger) : null].filter(Boolean).join(' · ');
  const strokeLabel = s => strokeMark(s) + ' ' + t(s.direction === 'down' ? 'w.down' : 'w.up');
  /** one stroke card: colour + size + thickness + label (never colour alone) */
  function arrowSVG(dir, acc, size) {
    const s = size || 56, w = acc ? 7 : 3.2, col = acc ? RED : BLUE, L = acc ? s * .42 : s * .3, cx = s / 2, cy = s / 2, d = dir === 'down' ? 1 : -1;
    return '<svg viewBox="0 0 ' + s + ' ' + s + '" width="' + s + '" height="' + s + '" aria-hidden="true"><path d="M' + cx + ' ' + (cy - d * L) + 'L' + cx + ' ' + (cy + d * L) + 'M' + (cx - L * .55) + ' ' + (cy + d * L * .35) + 'L' + cx + ' ' + (cy + d * L) + 'L' + (cx + L * .55) + ' ' + (cy + d * L * .35) + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  /** where each stroke falls in the count: 1 · & · 2 … (only for rhythms whose timing is part of the pattern) */
  function counts(r) {
    if (!r.timing || r.timing.src !== 'general') return null;
    if (r.eighths) { let at = 0; return r.timing.durations.map(d => { const n = Math.round(at * 2) + 1; at += d; return String(n); }); }
    const sub = r.timing.durations.some(d => Math.abs(d * 4 - Math.round(d * 4)) > 1e-3) ? 3 : r.timing.durations.some(d => Math.abs(d * 2 - Math.round(d * 2)) > 1e-3) ? 4 : 2;
    const SYL = { 2: ['', '&'], 3: ['', '&', 'a'], 4: ['', 'e', '&', 'a'] }[sub];
    let at = 0; return r.timing.durations.map(d => { const b = Math.floor(at + 1e-6), k = Math.round((at - b) * sub); at += d; return k ? SYL[k] : String(b + 1); });
  }
  function patternRow(r, big) {
    const cn = counts(r);
    const row = h('div', { class: 'rh-row' + (big ? ' big' : '') + (cn ? ' counted' : ''), role: 'list' }, r.strokes.map((s, i) => h('div', { class: 'rh-card' + (s.accent ? ' acc' : '') + (cn && cn[i] && /\d/.test(cn[i]) ? ' onbeat' : ''), role: 'listitem', 'data-i': String(i), 'aria-label': (i + 1) + ' · ' + strokeLabel(s) + ' · ' + (strokeHint(s) || t('rh.normal')) }, [
      h('span', { class: 'mono rh-n', text: cn ? cn[i] : String(i + 1) }), h('span', { class: 'rh-ar', html: arrowSVG(s.direction, s.accent, big ? 64 : 40) }),
      h('b', { text: strokeLabel(s) }), h('small', { text: strokeHint(s) || t('rh.normal') })])));
    // a rhythm with a pause (Tushuri ↓ ↑ ·): the pause is a card of its own, after the stroke it follows
    if (r.rest) { const at = row.children[r.rest.after]; if (at) at.after(h('div', { class: 'rh-card rh-rest', role: 'listitem', 'data-rest': '1', 'aria-label': t('rh.pauseD') }, [h('span', { class: 'mono rh-n', text: '·' }), h('span', { class: 'rh-ar', style: 'display:flex;align-items:center;justify-content:center;font-size:' + (big ? 44 : 30) + 'px;opacity:.7', text: '·' }), h('b', { text: '· ' + t('rh.pause') }), h('small', { text: t('rh.pauseD') })])); }
    return row;
  }

  /** which stroke of a recording is sounding at second `pos` of it: { j: cycle, i: stroke } (null before it starts).
      rec.cycles holds the time of every stroke of every cycle inside the loop; before the loop's first stroke
      (the 12 ms at the seam) the last stroke of the last cycle is still ringing. */
  function strokeAt(rec, pos) {
    if (pos == null) return null;
    const C = rec.cycles; let j = C.length - 1, i = C[j].length - 1;
    for (let a = 0; a < C.length; a++) for (let b = 0; b < C[a].length; b++) if (C[a][b] <= pos + .008) { j = a; i = b; }
    return { j, i };
  }
  /* ---- ▶ a rhythm on a real panduri, anywhere in the app: the recording and tempo last chosen on its page ---- */
  let PV = null;
  const takesOf = rid => PD.SOUNDS?.rhythmTakes?.[rid] || [];
  const referenceTake = rid => rid === 'mtiuluri-2' ? takesOf(rid).find(take => PD.assets?.media?.[take.file]) : null;
  function recsOf(rid) {
    const count = C.anyRhythm(rid)?.strokes.length;
    return (PD.SOUNDS?.rhythms?.[rid] || []).filter(x => x.cycles[0]?.length === count && PD.assets?.media?.[x.file]);
  }
  function pvStop() { if (!PV) return; const p = PV; PV = null; if (p.lp) p.lp.stop(); p.paint(false); }
  PD.bus.on('route', pvStop);
  /** a play / stop button for rhythm rid (null when there is no recording of it); opts.label: a wide button with its name */
  function preview(rid, opts) {
    opts = opts || {}; const R = recsOf(rid), reference = referenceTake(rid); if (!reference && !R.length) return null;
    const r = C.anyRhythm ? C.anyRhythm(rid) : C.rhythms().find(x => x.id === rid), nm = r ? PD.i18n.pick(r.name) : rid;
    const btn = h('button', { class: 'btn ' + (opts.label ? 'rh-pvl' : 'small rh-pv'), 'aria-pressed': 'false', title: t('rh.pv', { n: nm }), 'aria-label': t('rh.pv', { n: nm }) });
    const paint = on => { btn.setAttribute('aria-pressed', String(on)); btn.textContent = opts.label ? (on ? '■ ' + t('rh.pvStop') : t('rh.pvLabel', { n: nm })) : on ? '■' : '▶'; };
    paint(false);
    btn.onclick = e => {
      e.stopPropagation(); e.preventDefault();
      if (PV && PV.btn === btn) return pvStop();
      pvStop(); if (!reference && !PD.audio.ensure()) return;
      const me = PV = { btn, paint, lp: null }; btn.textContent = '…';
      if (reference) {
        const audio = new Audio(PD.assets.media[reference.file]);
        me.lp = { stop: () => audio.pause() };
        audio.addEventListener('ended', () => { if (PV === me) pvStop(); }, { once: true });
        audio.play().then(() => { if (PV === me) paint(true); else audio.pause(); }, () => {
          if (PV === me) { pvStop(); PD.ui.toast(t('rh.referenceError')); }
        });
        return;
      }
      const rec = R.find(x => x.id === PD.store.get('rh.rec.' + rid, '')) || R[0], bpm = PD.store.get('rh.recBpm.' + rid, 0) || 60 / rec.period;
      PD.audio.loopRec(PD.assets.media[rec.file], rec.loop[0], rec.loop[1], bpm * rec.period / 60).then(lp => { if (PV !== me) { if (lp) lp.stop(); return; } me.lp = lp; paint(true); }, () => { if (PV === me) { PV = null; paint(false); PD.ui.toast(t('rh.recErr')); } });
    };
    return btn;
  }
  function list(w) {
    w.append(h('div', { class: 'row pg-head' }, [h('button', { class: 'btn small backbtn', html: PD.ic.back + '<span class="sr" data-t="back"></span>', onclick: () => PD.app.back('practice') }), h('div', { class: 'grow' }, [h('h1', { 'data-t': 'nav.rhythms' }), h('p', { class: 'muted', style: 'margin-top:6px', 'data-t': 'rh.lead' })])]));
    const item = (r, tag) => { const p = LS.progress.lesson('rhythm-' + r.id);
      return h('button', { class: 'card path', onclick: () => PD.app.go('rhythm', r.id) }, [
        h('div', { class: 'row', style: 'justify-content:space-between' }, [h('h2', { text: PD.i18n.pick(r.name) }), h('span', { class: 'tag' + (r.source === 'general' ? ' gen' : ''), text: tag })]),
        h('span', { class: 'muted', text: t('rh.usage', { u: PD.i18n.pick(r.usage).join(' · ') }) }), patternRow(r),
        p.plays ? h('div', { class: 'bar' }, [h('i', { style: 'width:' + Math.round((p.mastery || 0) * 100) + '%' })]) : null]); };
    const box = h('div', { class: 'paths' });
    C.rhythms().forEach(r => { const pv = preview(r.id); box.append(pv ? h('div', { class: 'rh-item' }, [item(r, t('rh.teacher')), pv]) : item(r, t('rh.teacher'))); });
    w.append(h('h2', { class: 'rh-sec', 'data-t': 'rh.teacherSec' }), box);
    const RG = C.regionalRhythms ? C.regionalRhythms() : [];
    if (RG.length) { const box3 = h('div', { class: 'paths' }); RG.forEach(r => box3.append(item(r, t('rh.draft')))); w.append(h('h2', { class: 'rh-sec', 'data-t': 'rh.regionSec' }), h('p', { class: 'muted', style: 'margin-top:-4px', 'data-t': 'rh.regionD' }), box3); }
    const box2 = h('div', { class: 'paths' });
    (C.commonRhythms ? C.commonRhythms() : []).slice().sort((a, b) => a.level - b.level).forEach(r => box2.append(item(r, t('lvl.' + Math.min(4, r.level)))));
    w.append(h('h2', { class: 'rh-sec', 'data-t': 'rh.commonSec' }), h('p', { class: 'muted', style: 'margin-top:-4px', 'data-t': 'rh.commonD' }), box2);
  }

  function detail(w, id) {
    const r = C.anyRhythm ? C.anyRhythm(id) : C.rhythms().find(x => x.id === id); if (!r) return list(w); const gen = r.source === 'general';
    const L = LS.fromRhythm(r);
    const reference = referenceTake(r.id), hasReference = !!reference;
    w.append(h('div', { class: 'row' }, [h('button', { class: 'btn small backbtn', html: PD.ic.back + '<span class="sr" data-t="back"></span>', onclick: () => PD.app.back('rhythms') })]),
      h('div', { style: 'display:flex;flex-direction:column;gap:6px' }, [h('span', { class: 'kicker', text: t('nav.rhythms') + ' · ' + t('rh.strokes', { n: r.strokes.length }) }), h('h1', { text: PD.i18n.pick(r.name) }),
        h('div', { class: 'row' }, [(gen ? null : h('span', { class: 'tag' + (r.source === 'draft' ? ' warn' : ''), text: t(r.source === 'draft' ? 'rh.draft' : 'rh.teacher') })), h('span', { class: 'muted', text: t('rh.usage', { u: PD.i18n.pick(r.usage).join(' · ') }) })])]));
    let doliPlayer = null;
    if (r.id === 'acharuli' && PD.doli?.available()) {
      const fanduri = h('div', { class: 'doli-mode-panel' });
      doliPlayer = PD.doli.player();
      const drum = h('section', { class: 'card doli-card' }, [
        h('small', { class: 'tag', 'data-t': 'doli.original' }),
        patternRow(r, true), doliPlayer.el,
        h('button', { class: 'btn', 'data-t': 'doli.drills', onclick: () => PD.app.go('doli', doliPlayer.firstLessonId) })
      ]);
      const fanduriButton = h('button', { 'data-t': 'doli.fanduri', onclick: () => select(false) });
      const doliButton = h('button', { 'data-t': 'doli.name', onclick: () => select(true) });
      function select(showDoli) {
        if (showDoli === fanduri.hidden) return;
        if (showDoli) stop(); else doliPlayer.stop();
        fanduri.hidden = showDoli;
        drum.hidden = !showDoli;
        fanduriButton.setAttribute('aria-pressed', String(!showDoli));
        doliButton.setAttribute('aria-pressed', String(showDoli));
      }
      fanduriButton.setAttribute('aria-pressed', 'true');
      doliButton.setAttribute('aria-pressed', 'false');
      drum.hidden = true;
      w.append(h('div', { class: 'seg doli-source', role: 'group', 'aria-label': t('doli.source') }, [fanduriButton, doliButton]), drum, fanduri);
      w = fanduri;
    }
    if (r.timing.src === 'default') w.append(h('p', { class: 'tag warn', style: 'display:block;padding:10px 12px;line-height:1.5', text: t('rh.timingDefault') }));
    if (r.strokes.some(s => s.rightFinger === 'index')) w.append(h('p', { class: 'muted', 'data-t': 'rh.fingerMarks' }));
    /* live preview: pattern + current/next + right-hand animation */
    const row = patternRow(r, true);
    const now = h('div', { class: 'rh-now' }, [h('div', {}, [h('small', { 'data-t': 'rh.now' }), h('b', { class: 'rn' })]), h('div', {}, [h('small', { 'data-t': 'rh.next' }), h('b', { class: 'rx' })])]);
    const cv = h('div', { class: 'rh-guide', 'aria-hidden': 'true' });
    const tempo = h('input', { type: 'range', min: '30', max: '160', step: '1', value: String(r.timing.bpm), 'aria-label': t('rh.tempo'), style: 'max-width:240px' });
    const bpmOut = h('span', { class: 'mono', text: r.timing.bpm + ' BPM' });
    const listenLabel = () => t(recMode && hasReference ? 'rh.loopListen' : 'rh.listen');
    const play = h('button', { class: 'btn primary' });
    const metro = h('input', { type: 'checkbox' }); metro.checked = true;
    /* the recordings of this rhythm on a real panduri (installable app; the single file has none).
       Tempo: 1 BPM = one whole cycle of the rhythm per minute (as in a song, where one beat = one ↓ ↓ ↑). The recording
       nearest in tempo is stretched to it, pitch kept. */
    const RECS = recsOf(r.id);
    const native = x => 60 / x.period, bpmLim = RECS.length ? [Math.max(hasReference ? 1 : 10, Math.floor(Math.min(...RECS.map(native)) * .6)), Math.ceil(Math.max(...RECS.map(native)) * 1.5)] : [0, 0];
    const sourceKey = hasReference ? 'rh.src.' + r.id : 'rh.src';
    let recMode = RECS.length > 0 && PD.store.get(sourceKey, 'rec') === 'rec';
    const savedRec = RECS.find(x => x.id === PD.store.get('rh.rec.' + r.id, ''));
    let recCur = savedRec || (reference && RECS.find(x => x.file === reference.file)) || RECS[0];
    let recBpm = recCur ? Math.min(bpmLim[1], Math.max(bpmLim[0], (savedRec && PD.store.get('rh.recBpm.' + r.id, 0)) || native(recCur))) : 0;
    /** the recording for a tempo: the current one while the stretch stays gentle, otherwise the nearest */
    const recFor = bpm => { const q = bpm / native(recCur); if (q > .72 && q < 1.4) return recCur; return RECS.reduce((b0, x) => Math.abs(Math.log(bpm / native(x))) < Math.abs(Math.log(bpm / native(b0))) ? x : b0, RECS[0]); };
    const recRate = () => recBpm / native(recCur);
    const tempoBox = h('label', { class: 'row', style: 'gap:6px' }, [h('span', { 'data-t': 'rh.tempo' }), tempo, bpmOut]);
    const metroBox = h('label', { class: 'row', style: 'gap:6px' }, [metro, h('span', { 'data-t': 'ws.metro' })]);
    const recBox = h('div', { class: 'rh-rec' });
    let recT = 0;
    let run = null, raf = 0;
    /** play on from the same place after a tempo or recording change */
    function restartRec() { if (!run || !run.rec) return; const same = run.lp && run.rec === recCur ? run.lp.pos(PD.audio.now()) : null; stop(); start(same); }
    function drawRec() {
      if (!run) play.textContent = listenLabel();
      recBox.innerHTML = ''; if (!RECS.length) return;
      const opt = (on, k, d, fn) => h('button', { class: 'snd-opt', 'aria-pressed': String(on), onclick: fn }, [h('b', { 'data-t': k }), h('small', { 'data-t': d })]);
      const setSrc = m => { const was = !!run; stop(); recMode = m; PD.store.set(sourceKey, m ? 'rec' : 'syn'); drawRec(); syncMic(); if (was) start(); };
      recBox.append(h('div', { class: 'snd-src', role: 'group', 'aria-label': t('rh.src') }, [opt(recMode, 'rh.srcRec', 'rh.srcRecD', () => setSrc(true)), opt(!recMode, 'rh.srcSyn', 'rh.srcSynD', () => setSrc(false))]));
      if (recMode) {
        const out = h('span', { class: 'mono', text: Math.round(recBpm) + ' BPM' });
        const sl = h('input', { type: 'range', min: String(bpmLim[0]), max: String(bpmLim[1]), step: '1', value: String(recBpm), 'aria-label': t('rh.tempo'), class: 'rh-bpm' });
        const chips = h('div', { class: 'seg rh-speeds', role: 'group', 'aria-label': t('rh.recSpeed') });
        const paintChips = () => chips.querySelectorAll('button').forEach((bt, i) => bt.setAttribute('aria-pressed', String(RECS[i] === recCur && Math.abs(recBpm - native(recCur)) < .6)));
        RECS.forEach(x => chips.append(h('button', { onclick: () => { recCur = x; recBpm = native(x); sl.value = String(recBpm); out.textContent = Math.round(recBpm) + ' BPM'; save(); paintChips(); syncMic(); restartRec(); } }, [h('span', { text: PD.i18n.pick(x.name) }), h('small', { class: 'mono', text: ' ' + Math.round(native(x)) })])));
        const save = () => { PD.store.set('rh.rec.' + r.id, recCur.id); PD.store.set('rh.recBpm.' + r.id, recBpm); };
        sl.oninput = () => { recBpm = +sl.value; out.textContent = recBpm + ' BPM'; recCur = recFor(recBpm); save(); paintChips(); syncMic(); clearTimeout(recT); recT = setTimeout(restartRec, 260); };
        paintChips();
        recBox.append(h('div', { class: 'rh-opts' }, [h('small', { 'data-t': 'rh.recSpeed' }), chips]),
          h('div', { class: 'rh-opts' }, [h('small', { 'data-t': 'rh.tempo' }), h('div', { class: 'row', style: 'gap:10px;flex-wrap:nowrap' }, [sl, out])]),
          h('small', { class: 'muted', style: 'line-height:1.5', text: t('rh.recNote') + ' ' + t('rh.recTempoD') }));
      }
      tempoBox.hidden = metroBox.hidden = recMode;
      PD.i18n.apply(recBox);
    }
    const extra = PD.ui.recordingPlayers(takesOf(r.id), stop);
    if (hasReference && extra) w.append(h('section', { class: 'card rh-original' }, [h('h2', { 'data-t': 'rh.originalTakes' }), extra.el]));
    w.append(h('section', { class: 'card', style: 'padding:16px;display:flex;flex-direction:column;gap:14px' }, [row,
      h('div', { class: 'rh-live' }, [h('div', { style: 'display:flex;flex-direction:column;gap:10px;min-width:0' }, [now, h('div', { class: 'row' }, [play, tempoBox, metroBox])]), cv]), recBox]));
    if (!hasReference && extra) w.append(h('section', { class: 'card' }, [h('h2', { 'data-t': 'rh.takes' }), extra.el]));
    /* practice with the microphone: speed, custom BPM, loop length; count-in and metronome come from the practice screen.
       With the recording chosen above, the practice plays along with it at the tempo chosen there. */
    const pr = PD.store.get('rh.prefs', { pct: 70, bars: 2 });
    const bpb = LS.bpb(L), endB = LS.end(L);
    const bpmTxt = h('span', { class: 'mono muted' });
    const custom = h('input', { type: 'number', class: 'input', min: '20', max: '240', style: 'width:92px', 'aria-label': t('ws.customBpm'), placeholder: 'BPM', value: pr.bpm ? String(pr.bpm) : '' });
    const updT = () => { bpmTxt.textContent = Math.round(pr.bpm || L.bpm * pr.pct / 100) + ' BPM'; PD.store.set('rh.prefs', pr); };
    const speed = h('div', { class: 'seg', role: 'group', 'aria-label': t('ws.speed') }, [40, 50, 60, 70, 80, 90, 100].map(v => h('button', { 'aria-pressed': String(!pr.bpm && pr.pct === v), text: v + '%', onclick: e => { pr.pct = v; pr.bpm = 0; custom.value = ''; speed.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); updT(); } })));
    custom.oninput = () => { const v = +custom.value; pr.bpm = v >= 20 && v <= 240 ? v : 0; speed.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(!pr.bpm && b.textContent === pr.pct + '%'))); updT(); };
    const bars = h('div', { class: 'seg', role: 'group', 'aria-label': t('rh.loopBars') }, [1, 2, 4].map(v => h('button', { 'aria-pressed': String(pr.bars === v), text: t('rh.bars', { n: v }), onclick: e => { pr.bars = v; bars.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); updT(); } })));
    /** the lesson to practise: along with the recording (one beat = one cycle) or the app's own strokes */
    const recLesson = () => recMode && recCur ? LS.fromRecording(r, recCur, 16) : null;
    const goMic = () => {
      extra?.pause(); stop(); const RL = recLesson();
      if (RL) return PD.practice.open(RL, { wait: false, tempo: recRate(), mode: 'practice', metro: false, loop: { a: 0, b: pr.bars, on: true } }, RL.id, 'loop');
      const tempo = pr.bpm ? pr.bpm / L.bpm : pr.pct / 100; PD.practice.open(L, { wait: false, tempo, mode: 'practice', metro: true, loop: { a: 0, b: Math.min(endB, pr.bars * bpb), on: true } }, L.id, 'loop');
    };
    updT();
    const speedRow = h('div', { class: 'rh-opts' }, [h('small', { 'data-t': 'ws.speed' }), h('div', { class: 'row', style: 'gap:8px' }, [speed, custom])]);
    const recTxt = h('small', { class: 'muted' });
    function syncMic() { const on = !!(recMode && recCur); speedRow.hidden = on; recTxt.hidden = !on; bpmTxt.hidden = on; recTxt.textContent = on ? t('rh.micRec', { b: Math.round(recBpm) }) : ''; }
    w.append(h('section', { class: 'card rh-mic' }, [h('div', { class: 'row', style: 'justify-content:space-between' }, [h('b', { 'data-t': 'rh.micT' }), bpmTxt]),
      h('p', { class: 'muted', style: 'font-size:12.5px', 'data-t': 'rh.micD' }), recTxt, speedRow,
      h('div', { class: 'rh-opts' }, [h('small', { 'data-t': 'rh.loopBars' }), bars]),
      h('div', { class: 'row' }, [h('button', { class: 'btn primary', html: PD.ic.mic + '<span data-t="rh.micGo"></span>', onclick: goMic })])]));
    drawRec(); syncMic();
    /* play along with a recording of his own — built below, once the engine exists */
    const muBox = h('section', { class: 'card rh-mu' });
    w.append(muBox);
    /* the dance's own count, when the teacher has given it */
    const meterStops = [];
    /** the dance's own count: 5/8 as 3+2 — numbers you can see and hear, with the first of each group heavy */
    function meterCard(r) {
      const M = r.meter, nums = [];
      M.groups.forEach((g, gi) => { for (let k = 1; k <= g; k++) nums.push({ n: k, first: k === 1, g: gi }); });
      const say = gs => gs.map(g => Array.from({ length: g }, (_, k) => k + 1).join('-')).join(', ');
      const row = h('div', { class: 'rh-count', role: 'list' });
      nums.forEach((x, i) => {
        if (x.first && i) row.append(h('span', { class: 'rh-bar', 'aria-hidden': 'true' }));
        row.append(h('span', { class: 'rh-cn' + (x.first ? ' acc' : ''), role: 'listitem', 'data-i': String(i), text: String(x.n) }));
      });
      let tid = 0, step = 0;
      const btn = h('button', { class: 'btn small', 'data-t': 'rh.meterPlay' });
      const paint = k => row.querySelectorAll('.rh-cn').forEach((c, j) => c.classList.toggle('on', j === k));
      const stopC = () => { if (!tid) return; clearInterval(tid); tid = 0; paint(-1); btn.textContent = t('rh.meterPlay'); };
      btn.onclick = () => {
        if (tid) return stopC();
        if (!PD.audio.ensure()) return;
        btn.textContent = t('rh.meterStop'); step = 0;
        const tick = () => { const k = step % nums.length; PD.audio.click(PD.audio.now() + .02, nums[k].first); paint(k); step++; };
        tick(); tid = setInterval(tick, 60000 / (+tempo.value || 60) / 2);   // one count = an eighth at the page's tempo
      };
      meterStops.push(stopC);
      return h('section', { class: 'card', style: 'padding:16px;display:flex;flex-direction:column;gap:10px' }, [
        h('b', { 'data-t': 'rh.meter' }),
        h('p', { class: 'muted', style: 'font-size:13px;line-height:1.5', text: t('rh.meterD', { b: M.beats, u: M.unit, g: M.groups.join('+'), c: say(M.groups), c2: say(M.groups.slice().reverse()) }) }),
        row, h('div', { class: 'row' }, [btn]),
        h('small', { class: 'muted', style: 'line-height:1.5', 'data-t': 'rh.meterNote' })]);
    }
    if (r.meter) w.append(meterCard(r));
    /* practice stages */
    const p = LS.progress.lesson(L.id), list = h('div', { class: 'list' });
    L.stages.forEach((s, i) => {
      const pct = p.stages && p.stages[s];
      list.append(h('div', { class: 'step' }, [h('span', { class: 'num' + (pct >= 80 ? ' done' : ''), text: pct >= 80 ? '✓' : String(i + 1) }), h('div', { class: 'body' }, [h('b', { 'data-t': 'st.' + s }), h('p', { 'data-t': 'std.' + s })]),
        h('button', { class: 'btn small', 'data-t': 'home.start', onclick: () => { extra?.pause(); stop(); PD.app.startStage(recLesson() || L, s); } })]));
    });
    w.append(h('h2', { 'data-t': 'rh.practice' }), h('p', { class: 'muted', style: 'font-size:13px', 'data-t': 'rh.noPitch' }), list);
    /* author: timing only (order and accents are locked teacher data) */
    if (PD.author() && !gen) {
      const durs = r.timing.durations.slice(); let bpm = r.timing.bpm;
      const ed = h('div', { class: 'row' }, r.strokes.map((s, i) => h('label', { class: 'field', style: 'width:84px' }, [h('span', { text: (i + 1) + ' ' + (s.direction === 'down' ? '↓' : '↑') + (s.accent ? ' ●' : '') }), h('input', { type: 'number', step: '.25', min: '.25', value: String(durs[i]), class: 'input', oninput: e => { durs[i] = Math.max(.125, +e.target.value || 1); } })])));
      w.append(h('section', { class: 'card', style: 'padding:16px;display:flex;flex-direction:column;gap:10px' }, [h('b', { 'data-t': 'rh.timing' }), h('p', { class: 'muted', style: 'font-size:12px', 'data-t': 'rh.orderLocked' }),
        h('label', { class: 'field', style: 'width:120px' }, [h('span', { 'data-t': 'rh.bpm' }), h('input', { type: 'number', class: 'input', value: String(bpm), oninput: e => { bpm = Math.max(20, Math.min(300, +e.target.value || 60)); } })]),
        h('span', { class: 'muted', 'data-t': 'rh.dur' }), ed, h('div', { class: 'row' }, [h('button', { class: 'btn primary', 'data-t': 'rh.saveTiming', onclick: () => { C.setRhythmTiming(r.id, { bpm, durations: durs }); PD.ui.toast(t('toast.saved')); PD.app.render(); } })])]));
    }

    /* ---- preview engine: look-ahead scheduler on the audio clock; visuals only read the clock ---- */
    const per = r.timing.durations.reduce((a, b) => a + b, 0);
    const starts = []; r.timing.durations.reduce((a, d, i) => { starts[i] = a; return a + d; }, 0);
    function stroke(i, when) { const s = r.strokes[i]; PD.audio.strum([0, 0, 0], s.direction, { when, vel: s.accent ? 1 : .55, gap: s.accent ? .011 : .02 }); }
    /** the recording: loaded once, then looped; the arrows follow the strokes found in it */
    function startRec(from) {
      if (!PD.audio.ensure()) return;
      const x = recCur, rate = recRate(), token = run = { rec: x, loading: true };
      play.textContent = t(Math.abs(rate - 1) > .004 ? 'rh.recPrep' : 'rh.recLoad');
      PD.audio.loopRec(PD.assets.media[x.file], x.loop[0], x.loop[1], rate, from).then(lp => {
        if (run !== token || !lp) { if (lp) lp.stop(); return; }
        token.lp = lp; token.loading = false; play.textContent = t('rh.stop'); loop();
      }, () => {
        if (run !== token) return;
        run = null;
        if (hasReference) { play.textContent = listenLabel(); PD.ui.toast(t('rh.referenceError')); return; }
        PD.ui.toast(t('rh.recErr')); recMode = false; drawRec(); syncMic(); start();
      });
    }
    function start(from) {
      extra?.pause();
      if (recMode && recCur) return startRec(typeof from === 'number' ? from : null);
      if (!PD.audio.ensure()) return; const bps = +tempo.value / 60, t0 = PD.audio.now() + .15;
      run = { t0, bps, n: 0, b: 0 };
      run.iv = setInterval(() => {
        const nowT = PD.audio.now();
        while (true) { const c = Math.floor(run.n / r.strokes.length), i = run.n % r.strokes.length, when = run.t0 + (c * per + starts[i]) / run.bps; if (when > nowT + .2) break; stroke(i, when); run.n++; }
        while (true) { const when = run.t0 + run.b / run.bps; if (when > nowT + .2) break; if (metro.checked) PD.audio.click(when, Math.abs(run.b % per) < 1e-6); run.b++; }
      }, 25);
      play.textContent = t('rh.stop'); loop();
    }
    function stop() { meterStops.forEach(f => f()); stopMusic(); if (muBox._sync) setTimeout(muBox._sync, 0); if (!run) return; clearInterval(run.iv); if (run.lp) run.lp.stop(); run = null; row._i = -1; cancelAnimationFrame(raf); play.textContent = listenLabel(); draw(-1); mark(-1); }
    play.onclick = () => run ? stop() : start();
    tempo.oninput = () => { bpmOut.textContent = tempo.value + ' BPM'; if (run && !run.rec) { stop(); start(); } };
    function mark(i, resting) {
      row.querySelectorAll('.rh-card:not(.rh-rest)').forEach((c, k) => { c.classList.toggle('cur', k === i && !resting); c.classList.toggle('nx', i >= 0 && k === (i + 1) % r.strokes.length); });
      const rc = row.querySelector('.rh-rest'); if (rc) rc.classList.toggle('cur', !!resting);
      const lab = k => k < 0 ? '—' : [strokeLabel(r.strokes[k]), strokeHint(r.strokes[k])].filter(Boolean).join(' · ');
      now.querySelector('.rn').textContent = lab(i); now.querySelector('.rn').style.color = i < 0 ? '' : r.strokes[i].accent ? RED : BLUE;
      now.querySelector('.rx').textContent = i < 0 ? lab(0) : lab((i + 1) % r.strokes.length);
    }
    /* stroke guide: the current stroke's direction as a moving path (no drawn hand) */
    function draw(i) {
      if (i < 0) { cv.className = 'rh-guide'; cv.innerHTML = ''; return; }
      const s = r.strokes[i], up = s.direction === 'up';
      cv.className = 'rh-guide pz-stroke ' + (up ? 'up' : 'down') + (s.accent ? ' acc' : '');
      cv.innerHTML = PD.practice.strokeSVG(up) + '<span class="pz-sa">' + strokeMark(s) + '</span>';
    }
    function loop() {
      if (!run || !cv.isConnected) { if (run && !cv.isConnected) stop(); return; }
      raf = requestAnimationFrame(loop);
      let i = 0;
      if (run.rec) { if (!run.lp) return; const at = strokeAt(run.rec, run.lp.pos(PD.audio.now())); if (!at) return; i = at.i; }
      else {
        const bt = (PD.audio.now() - run.t0) * run.bps; if (bt < 0) return;
        const inC = ((bt % per) + per) % per; for (let k = 0; k < starts.length; k++) if (inC >= starts[k] - 1e-6) i = k;
        if (r.rest && i === r.rest.after && inC >= starts[i] + r.timing.durations[i] * (1 - r.rest.frac)) i = -2 - i;   // in the pause after stroke i
      }
      if (row._i !== i) { row._i = i; if (i <= -2) { mark(-2 - i, true); draw(-1); } else { mark(i); draw(i); } }
    }
    /* ---- play along with a recording of his own ----
       The file is decoded here and never leaves the device. The tempo comes from the same beat
       tracker the AI studio uses, and the strokes are anchored to the tracked beats rather than
       to a fixed metronome, so they follow a live performance as it breathes. Detection can be
       wrong, so the tempo and the stroke timing are both adjustable by hand. */
    let MU = null;
    function stopMusic() { if (MU && MU.src) { try { MU.src.stop(); } catch (_) {} MU.src = null; } }
    (function musicPanel() {
      const file = h('input', { type: 'file', accept: 'audio/*,.mp3,.m4a,.wav,.ogg', hidden: true });
      const pick = h('button', { class: 'btn', 'data-t': 'rh.muPick', onclick: () => file.click() });
      const state = h('span', { class: 'muted', style: 'font-size:12.5px' });
      const body = h('div', { style: 'display:flex;flex-direction:column;gap:10px' }); body.hidden = true;
      const bpmIn = h('input', { type: 'number', class: 'input', style: 'width:92px', min: '30', max: '240', step: '.5' });
      const offIn = h('input', { type: 'range', min: '-300', max: '300', step: '5', value: '0', style: 'max-width:200px' });
      const offOut = h('span', { class: 'mono muted', text: '0 ms' });
      const vol = h('input', { type: 'range', min: '0', max: '100', step: '5', value: '80', style: 'max-width:160px' });
      const only = h('input', { type: 'checkbox' });
      const go = h('button', { class: 'btn primary', 'data-t': 'rh.muPlay' });
      muBox.append(h('div', { class: 'row', style: 'justify-content:space-between' }, [h('b', { 'data-t': 'rh.mu' }), state]),
        h('p', { class: 'muted', style: 'font-size:12.5px', 'data-t': 'rh.muD' }),
        h('div', { class: 'row' }, [pick, file]), body);
      body.append(
        h('div', { class: 'rh-opts' }, [h('small', { 'data-t': 'rh.tempo' }), h('div', { class: 'row', style: 'gap:8px' }, [bpmIn,
          h('button', { class: 'btn small', text: '÷2', title: t('rh.muHalf'), onclick: () => setBpm(MU && MU.bpm / 2) }),
          h('button', { class: 'btn small', text: '×2', title: t('rh.muDouble'), onclick: () => setBpm(MU && MU.bpm * 2) })])]),
        h('small', { class: 'muted', 'data-t': 'rh.muGuess' }),
        h('div', { class: 'rh-opts' }, [h('small', { 'data-t': 'rh.muOff' }), h('div', { class: 'row', style: 'gap:8px' }, [offIn, offOut])]),
        h('div', { class: 'rh-opts' }, [h('small', { 'data-t': 'rh.muVol' }), h('div', { class: 'row', style: 'gap:8px' }, [vol, h('label', { class: 'row', style: 'gap:6px' }, [only, h('span', { 'data-t': 'rh.muOnly' })])])]),
        h('div', { class: 'row' }, [go]),
        h('p', { class: 'muted', style: 'font-size:12px;line-height:1.5', 'data-t': 'rh.muNote' }));
      offIn.oninput = () => { offOut.textContent = offIn.value + ' ms'; if (MU) MU.off = +offIn.value / 1000; };
      vol.oninput = () => { if (MU) { MU.vol = +vol.value / 100; if (MU.gain) MU.gain.gain.value = only.checked ? 0 : MU.vol; } };
      only.onchange = () => { if (MU && MU.gain) MU.gain.gain.value = only.checked ? 0 : MU.vol; };
      function setBpm(v) {
        if (!MU || !(v >= 30 && v <= 240)) return;
        // a tempo the player chose by hand: the tracked beats belong to the old tempo, so they go
        MU.bpm = v; MU.beats = null; bpmIn.value = String(Math.round(v * 10) / 10);
        state.textContent = t('rh.muFound', { b: Math.round(v) });
        if (MU.src) playMusic();
      }
      bpmIn.oninput = () => setBpm(+bpmIn.value);
      file.onchange = async e => {
        const f = e.target.files[0]; if (!f) return;
        stop(); body.hidden = true; state.textContent = t('rh.muWork'); state.classList.remove('warn');
        try {
          if (!PD.audio.ensure()) return;
          const buf = await PD.audio.ctx.decodeAudioData(await f.arrayBuffer());
          const sr = buf.sampleRate, n = buf.length, mono = new Float32Array(n), ch = buf.numberOfChannels;
          for (let c = 0; c < ch; c++) { const d = buf.getChannelData(c); for (let i = 0; i < n; i++) mono[i] += d[i] / ch; }
          const seed = await seedTempo(mono, sr);
          let beats = null, bpm = seed;
          if (PD.ai && PD.ai._beatsOf) { const b = await PD.ai._beatsOf(mono, sr, seed, [], null); beats = b.beats; bpm = b.bpm; }
          MU = { buf, beats, bpm, off: +offIn.value / 1000, vol: +vol.value / 100, src: null, gain: null, name: f.name };
          bpmIn.value = String(Math.round(bpm * 10) / 10);
          state.textContent = t('rh.muFound', { b: Math.round(bpm) });
          body.hidden = false;
        } catch (_) { state.textContent = t('rh.muErr'); state.classList.add('warn'); }
      };
      go.onclick = () => { if (run && run.music) { stop(); } else { playMusic(); } };
      /** a coarse tempo from the percussive onset envelope: the beat tracker needs a seed to refine */
      async function seedTempo(mono, sr) {
        const on = await PD.aimus.percOnsets(mono, sr), env = on.env, dt = on.dt;
        let best = 100, bs = -1;
        for (let bpm = 50; bpm <= 200; bpm += .5) {
          const lag = 60 / bpm / dt; let sc = 0;
          for (let i = Math.ceil(lag); i < env.length; i++) { const a = i - lag, i0 = Math.floor(a), fr = a - i0; sc += env[i] * (env[i0] * (1 - fr) + env[i0 + 1] * fr); }
          sc /= Math.max(1, env.length - lag);
          // without this every tempo's own half scores higher, and the strokes come out at half speed
          sc *= Math.exp(-.5 * Math.pow(Math.log2(bpm / 120) / .9, 2));
          if (sc > bs) { bs = sc; best = bpm; }
        }
        return best;
      }
      function playMusic() {
        if (!MU || !PD.audio.ensure()) return;
        stop();
        extra?.pause();
        const ctx = PD.audio.ctx, T = ctx.currentTime + .3, bps = MU.bpm / 60;
        const src = ctx.createBufferSource(); src.buffer = MU.buf;
        const g = ctx.createGain(); g.gain.value = only.checked ? 0 : MU.vol;
        src.connect(g); g.connect(ctx.destination); src.start(T);
        MU.src = src; MU.gain = g;
        const b0 = (MU.beats && MU.beats.length ? MU.beats[0] : 0);
        // the cycle's anchor: a tracked beat where there is one, otherwise straight metronome time
        const at = c => { const k = Math.round(c * per); const bt = MU.beats && MU.beats[k] != null ? MU.beats[k] : b0 + c * per / bps; return T + bt + MU.off; };
        run = { t0: T + b0 + MU.off, bps, n: 0, b: 0, music: true };
        run.iv = setInterval(() => {
          const nowT = ctx.currentTime;
          while (true) {
            const c = Math.floor(run.n / r.strokes.length), i = run.n % r.strokes.length, when = at(c) + starts[i] / bps;
            if (when > nowT + .2) break;
            if (when > nowT - .06) stroke(i, when);
            run.n++;
            if (run.n > 1e5) break;
          }
        }, 25);
        src.onended = () => { if (run && run.music) stop(); };
        go.textContent = t('rh.muStop'); play.textContent = t('rh.listen');
        loop();
      }
      const unMu = PD.bus.on('route', () => { stopMusic(); unMu(); });   // once: a listener left behind would keep this page (and its decoded recording) alive
      muBox._sync = () => { go.textContent = t(run && run.music ? 'rh.muStop' : 'rh.muPlay'); };
      PD.i18n.apply(muBox);
    })();

    requestAnimationFrame(() => { draw(-1); mark(-1); });
    const un = PD.bus.on('route', () => { stop(); doliPlayer?.stop(); un(); });
  }
  return { list, detail, patternRow, arrowSVG, strokeMark, strokeAt, preview, hasRecording: rid => !!referenceTake(rid) || recsOf(rid).length > 0 };
})();
