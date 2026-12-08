/* =====================================================================
   PANDURI Creator Pro — Inspector, Event List, the editor dock, the browser.

   The Inspector follows the selection: an audio region, a chord, a stroke,
   a note, a lyric, a section, a marker; several events → batch editing;
   nothing → the track. Every exact value can be typed (00:06.125 or
   bars.beats.ticks 3.2.480) and every change is one Undo step that marks
   the event as edited by hand — which the AI may then never overwrite.
   The Event List shows every event of the project as a table: search,
   filter, edit in place; it draws only the rows in view.
   ===================================================================== */
PD.i18n.add({
  'cpro.desk.librarySearch': ['ბიბლიოთეკაში ძებნა', 'Search library'],
  'cpro.desk.libraryEmpty': ['შესაბამისი მასალა ვერ მოიძებნა', 'No matching items'],
  'cpro.desk.revealAudio': ['ჩანაწერზე გადასვლა', 'Locate recording'],
  'cpro.desk.reference': ['საცნობარო ჩანაწერი', 'Reference recording'],
  'cpro.i.title': ['Inspector', 'Inspector'], 'cpro.i.none': ['აირჩიე მოვლენა ან ტრეკი', 'Select an event or a track'], 'cpro.i.start': ['დასაწყისი', 'Start'], 'cpro.i.end': ['დასასრული', 'End'], 'cpro.i.dur': ['ხანგრძლივობა', 'Duration'], 'cpro.i.pos': ['მუსიკალური პოზიცია', 'Musical position'],
  'cpro.i.gain': ['Gain (dB)', 'Gain (dB)'], 'cpro.i.fin': ['Fade in (წმ)', 'Fade in (s)'], 'cpro.i.fout': ['Fade out (წმ)', 'Fade out (s)'], 'cpro.i.file': ['წყარო ფაილი', 'Source file'], 'cpro.i.tb': ['Time base', 'Time base'], 'cpro.i.abs': ['აბსოლუტური (აუდიოს დრო)', 'Absolute (audio time)'], 'cpro.i.mus': ['მუსიკალური (ტაქტი · დარტყმა)', 'Musical (bars · beats)'],
  'cpro.i.lock': ['დაბლოკილი (AI ვერ შეცვლის)', 'Locked (AI cannot change it)'], 'cpro.i.color': ['ფერი', 'Color'], 'cpro.i.chord': ['აკორდი', 'Chord'], 'cpro.i.root': ['ძირითადი ბგერა', 'Root'], 'cpro.i.type': ['ტიპი', 'Type'], 'cpro.i.inv': ['ინვერსია (ბანი)', 'Inversion (bass)'], 'cpro.i.voicing': ['ფანდურის პოზიცია', 'Panduri voicing'],
  'cpro.i.frets': ['ლადები (A · C♯ · E)', 'Frets (A · C♯ · E)'], 'cpro.i.conf': ['AI სანდოობა', 'AI confidence'], 'cpro.i.src': ['წყარო', 'Source'], 'cpro.i.alts': ['ალტერნატივები', 'Alternatives'], 'cpro.i.notes': ['ნოტები', 'Notes'],
  'cpro.i.kind': ['დარტყმის ტიპი', 'Stroke type'], 'cpro.i.dir': ['მიმართულება', 'Direction'], 'cpro.i.acc': ['აქცენტი', 'Accent'], 'cpro.i.vel': ['Velocity', 'Velocity'], 'cpro.i.str': ['სიმი', 'String'], 'cpro.i.off': ['Timing offset (ბადიდან)', 'Timing offset (from the grid)'], 'cpro.i.art': ['არტიკულაცია', 'Articulation'], 'cpro.i.q': ['Quantization', 'Quantization'],
  'cpro.i.n': ['დარტყმების რაოდენობა', 'Number of strokes'], 'cpro.i.rate': ['სიჩქარე (დარტყმა/წმ)', 'Rate (strokes/s)'], 'cpro.i.pitch': ['MIDI Pitch', 'MIDI pitch'], 'cpro.i.name': ['ნოტი', 'Note name'], 'cpro.i.fret': ['ლადი', 'Fret'], 'cpro.i.finger': ['თითი', 'Finger'], 'cpro.i.out': ['ფანდურზე ვერ იკვრება — ტრანსპოზიცია: {s}', 'Not playable on the panduri — transpose: {s}'],
  'cpro.i.text': ['ტექსტი', 'Text'], 'cpro.i.lkind': ['ერთეული', 'Unit'], 'cpro.i.sname': ['სახელი', 'Name'], 'cpro.i.skind': ['ნაწილი', 'Part'], 'cpro.i.hard': ['რთული მონაკვეთი', 'Hard passage'], 'cpro.i.instr': ['ინსტრუქცია', 'Instructions'], 'cpro.i.practice': ['ვარჯიში', 'Practice'],
  'cpro.i.batch': ['{n} მოვლენა — ერთად რედაქტირება', '{n} events — batch editing'], 'cpro.i.shift': ['გადაწევა (ms)', 'Shift (ms)'], 'cpro.i.setVel': ['Velocity ყველას', 'Velocity for all'], 'cpro.i.track': ['ტრეკი', 'Track'], 'cpro.i.out2': ['გამოსავალი', 'Output'], 'cpro.i.openMixer': ['მიქსერში გახსნა', 'Open in the mixer'],
  'cpro.i.unknown': ['უცნობია', 'Unknown'], 'cpro.i.orig': ['ორიგინალი: {s}', 'Original: {s}'], 'cpro.i.quantized': ['Quantized {g} · {p}%', 'Quantized {g} · {p}%'], 'cpro.i.notQ': ['ორიგინალი დრო', 'Original timing'], 'cpro.i.midi': ['MIDI: ნოტა {n} · velocity {v} · ch {c} · {b}', 'MIDI: note {n} · velocity {v} · ch {c} · {b}'],
  'cpro.el.title': ['Event List', 'Event List'], 'cpro.el.search': ['ძებნა', 'Search'], 'cpro.el.all': ['ყველა', 'All'], 'cpro.el.time': ['დრო', 'Time'], 'cpro.el.bbt': ['ტაქტი / დარტყმა', 'Bar / beat'], 'cpro.el.type': ['ტიპი', 'Type'], 'cpro.el.event': ['მოვლენა', 'Event'], 'cpro.el.len': ['სიგრძე', 'Length'], 'cpro.el.go': ['Go', 'Go'],
  'cpro.dock.rhythm': ['რითმი', 'Rhythm'], 'cpro.dock.piano': ['Piano Roll', 'Piano Roll'], 'cpro.dock.chords': ['აკორდები', 'Chords'], 'cpro.dock.tab': ['ტაბულატურა', 'Tablature'], 'cpro.dock.audio': ['აუდიო', 'Audio'], 'cpro.dock.mixer': ['მიქსერი', 'Mixer'], 'cpro.dock.auto': ['Automation', 'Automation'], 'cpro.dock.list': ['Event List', 'Event List'], 'cpro.dock.open': ['სრულ ეკრანზე ↗', 'Open editor ↗'],
  'cpro.b.tracks': ['ტრეკები', 'Tracks'], 'cpro.b.inst': ['ინსტრუმენტები', 'Instruments'], 'cpro.b.files': ['აუდიო ფაილები', 'Audio files'], 'cpro.b.samples': ['სემპლები', 'Samples'], 'cpro.b.chords': ['აკორდები', 'Chords'], 'cpro.b.rhythms': ['რითმები', 'Rhythms'], 'cpro.b.projects': ['პროექტები', 'Projects'], 'cpro.b.drag': ['გადაიტანე Timeline-ზე', 'Drag onto the timeline'],
  'cpro.b.import': ['აუდიოს იმპორტი', 'Import audio'], 'cpro.b.vi': ['PANDURI VI — რეალური ჩანაწერები (54 ნოტი + ღია აკორდი)', 'PANDURI VI — real recordings (54 notes + the open chord)'], 'cpro.b.unconf': ['დრო დაუდასტურებელია', 'timing unconfirmed'],
  'cpro.art.slide': ['Slide', 'Slide'], 'cpro.art.hammer': ['Hammer-on', 'Hammer-on'], 'cpro.art.pull': ['Pull-off', 'Pull-off'], 'cpro.art.vib': ['Vibrato', 'Vibrato'], 'cpro.art.trem': ['Tremolo', 'Tremolo'], 'cpro.art.acc': ['აქცენტი', 'Accent'], 'cpro.art.mute': ['ჩახშობილი', 'Muted'], 'cpro.art.pause': ['პაუზა', 'Pause']
});
PD.cpro = PD.cpro || {};
(() => {
  const C = PD.cpro, h = PD.h, t = (k, v) => PD.i18n.t(k, v), S = () => C.store, E = () => C.eng, U = () => C.ui, ka = () => PD.i18n.lang === 'ka';
  const ed = C.ed = {};
  const tm = () => C.tm, P = () => S().P;
  /** a time field: shows 00:06.125, accepts that or bars.beats.ticks */
  ed.timeIn = (s, on) => { const i = h('input', { type: 'text', class: 'mono', value: C.fmt(s), spellcheck: 'false' }); i.onchange = () => { const v = /^\s*-?\d+[.:]\d+[.:]\d+\s*$/.test(i.value) && i.value.split(/[.:]/).length === 3 && !/^\d{1,2}:\d{2}\.\d+$/.test(i.value) ? tm().parseBBT(i.value) : C.parseTime(i.value); if (v == null) { i.value = C.fmt(s); U().toast('00:06.125 · 3.2.480'); return; } on(v); }; return i; };
  const mark = p => Object.assign({ edited: true }, p);
  const setE = (e, label, p) => S().tx(label, () => S().set(e.id, mark(p)));
  ed.audition = e => { if (!e || e.guide) return; const c = E().ctx, dest = E().dest(e.trackId); if (e.type === 'rhythm') { const tr = S().track(e.trackId), ct = (tr && tr.chords) || (P().tracks.find(x => x.kind === 'chords') || {}).id, ca = ct && C.chordAt(ct, C.ev.s(e)), fr = ca ? (ca.ev.voicing || (C.voicingsOf(ca.ev.name)[0] || {}).frets) : (P().prefs.defaultVoicing || [0, 0, 0]); C.expandStroke(e, 0, C.ev.d(e)).forEach(x => x.rest ? C.vi.damp(c, dest, c.currentTime) : fr && C.vi.strum(c, dest, { frets: fr, dir: x.dir, vel: x.vel, acc: x.acc, art: x.art, str: x.str, when: c.currentTime + x.s + .01, dur: 1.2 })); }
    else if (e.type === 'note') C.vi.note(c, dest, Object.assign(e.str && e.fret != null ? { s: e.str, f: e.fret } : { m: e.m }, { vel: (e.vel || 90) / 127, dur: Math.min(1.5, C.ev.d(e)) }));
    else if (e.type === 'chord') { const fr = e.voicing || (C.voicingsOf(e.name)[0] || {}).frets; if (fr) C.vi.strum(c, E().dest((P().tracks.find(x => x.kind === 'rhythm') || { id: e.trackId }).id), { frets: fr, dir: 'down', vel: .8, dur: 2 }); } };
  /** a pitch → the panduri position the tab uses (the lowest comfortable fret), or nothing when it is out of range */
  ed.tabFor = (m, prefer) => { const ps = PD.theory.positions(m); if (!ps.length) return { str: null, fret: null }; const p = (prefer && ps.find(x => x.s === prefer)) || ps.sort((a, b) => a.f - b.f)[0]; return { str: p.s, fret: p.f }; };
  /** the semitone shift that puts every note of a list on the panduri (smallest first) */
  ed.fitShift = notes => { for (let d = 0; d <= 24; d++) for (const sg of d ? [1, -1] : [0]) { const k = d * sg; if (notes.every(e => PD.theory.positions(e.m + k).length)) return k; } return null; };

  /* ================= Inspector ================= */
  ed.inspector = host => {
    host.innerHTML = ''; const p = P(); if (!p) return; const evs = C.sel.events();
    const wrap = h('div', { class: 'col', style: 'padding:10px;gap:9px' }); host.append(wrap);
    const head = (k, extra) => wrap.append(h('div', { class: 'row' }, [h('span', { class: 'tag', text: k }), h('span', { class: 'sp' })].concat(extra || [])));
    const F = (label, el2) => wrap.append(U().field(label, el2)), row = (...k) => wrap.append(h('div', { class: 'cpr-fr', style: 'grid-template-columns:1fr 1fr' }, k));
    const tag = (el2, f) => { el2.dataset.f = f; return el2; };
    const timeRow = e => { row(U().field(t('cpro.i.start'), tag(ed.timeIn(C.ev.s(e), v => setE(e, 'Start', C.ev.at(e, v))), 'start')), U().field(t('cpro.i.end'), tag(ed.timeIn(C.ev.e(e), v => setE(e, 'End', C.ev.span(e, C.ev.s(e), Math.max(C.ev.s(e) + .001, v)))), 'end'))); row(U().field(t('cpro.i.dur'), (() => { const i = h('input', { type: 'text', class: 'mono', value: C.ev.d(e).toFixed(3) }); i.onchange = () => { const d = parseFloat(i.value); if (d > 0) setE(e, 'Duration', C.ev.span(e, C.ev.s(e), C.ev.s(e) + d)); }; return i; })()), U().field(t('cpro.i.pos'), (() => { const i = h('input', { type: 'text', class: 'mono', value: tm().fmtBBT(C.ev.s(e)) }); i.onchange = () => { const v = tm().parseBBT(i.value); if (v != null) setE(e, 'Position', C.ev.at(e, v)); }; return i; })())); };
    const tbSel = e => U().sel([['abs', t('cpro.i.abs')], ['mus', t('cpro.i.mus')]], e.tb, v => setE(e, 'Time base', C.ev.toTB(e, v)));
    const lockCb = e => { const c = h('input', { type: 'checkbox' }); c.checked = !!e.lock; c.onchange = () => S().tx('Lock', () => S().set(e.id, { lock: c.checked })); return h('label', { class: 'row' }, [c, h('span', { text: t('cpro.i.lock') })]); };
    const srcLine = e => h('div', { class: 'row', style: 'flex-wrap:wrap' }, [U().srcBadge(e), e.edited ? h('span', { class: 'cpr-badge man', text: ka() ? 'შესწორებული' : 'edited' }) : null, h('span', { class: 'mut', text: t('cpro.i.conf') + ': ' + U().conf(e) })]);
    if (evs.length > 1) return batch(wrap, evs, head);
    const e = evs[0];
    if (!e) return trackInspector(wrap, head, F);
    if (e.type === 'audio') {
      const a = p.assets.find(x => x.id === e.asset) || {}; head(ka() ? 'აუდიო რეგიონი' : 'Audio region', [srcLine(e)]); timeRow(e);
      row(U().field(t('cpro.i.gain'), U().num((e.gain || 0).toFixed(1), { step: .1, on: v => setE(e, 'Gain', { gain: C.clamp(v, -60, 24) }) })), U().field('Offset (s)', U().num((e.off || 0).toFixed(3), { step: .001, on: v => setE(e, 'Slip', { off: Math.max(0, v) }) })));
      row(U().field(t('cpro.i.fin'), U().num(e.fin || 0, { step: .01, on: v => setE(e, 'Fade in', { fin: Math.max(0, v) }) })), U().field(t('cpro.i.fout'), U().num(e.fout || 0, { step: .01, on: v => setE(e, 'Fade out', { fout: Math.max(0, v) }) })));
      F(t('cpro.i.file'), h('div', { class: 'mut', style: 'font-size:11px;line-height:1.5', text: [a.name, a.dur && C.fmt(a.dur), a.sr && a.sr + ' Hz', a.bits ? a.bits + '-bit' : (ka() ? 'bit depth უცნობია' : 'bit depth unknown'), a.ch && (a.ch === 1 ? 'mono' : a.ch + ' ch'), a.size && (a.size / 1048576).toFixed(1) + ' MB', a.peak != null && 'peak ' + a.peak + ' dBFS'].filter(Boolean).join(' · ') }));
      if (a.missing) wrap.append(h('button', { class: 'pri', text: t('cpro.relink'), onclick: () => C.project.relink(a) }));
      F(t('cpro.i.tb'), h('span', { class: 'mut', text: t('cpro.i.abs') })); wrap.append(lockCb(e));
      F(t('cpro.i.color'), U().sel([['', '—'], ['#D7A574', 'Copper'], ['#E58B88', 'Red'], ['#91B5D7', 'Blue'], ['#8BC7A9', 'Green'], ['#B3A0DC', 'Violet']], e.color || '', v => setE(e, 'Color', { color: v || undefined })));
    } else if (e.type === 'chord') {
      head(t('cpro.i.chord'), [srcLine(e)]); const name = h('input', { type: 'text', value: e.name || '', class: 'mono', style: 'font-size:16px;font-weight:700' });
      name.onchange = () => { const q = C.parseChord(name.value); if (!q) { U().toast(t('cpro.a.badChord', { n: name.value })); name.value = e.name; return; } setE(e, 'Chord', { name: name.value.trim(), root: q.root, q: q.q, bass: q.bass, voicing: null }); };
      F(t('cpro.i.chord'), name); const q = C.parseChord(e.name) || { root: 0, q: '' };
      row(U().field(t('cpro.i.root'), U().sel(PD.theory.ROOT_NAMES.map((n, i) => [i, n]), q.root, v => { const nm = C.chordName(+v, q.q, q.bass); setE(e, 'Chord', { name: nm, root: +v, voicing: null }); })), U().field(t('cpro.i.type'), U().sel(PD.theory.CHORD_TYPES.map(T => [T.k, (T.k || 'maj') + ' · ' + (ka() ? T.ka : T.en)]), q.q, v => setE(e, 'Chord', { name: C.chordName(q.root, v, q.bass), q: v, voicing: null }))));
      const ivs = (PD.theory.CHORD_TYPES.find(T => T.k === q.q) || { iv: [0, 4, 7] }).iv, tones = ivs.map(i => (q.root + i) % 12);
      F(t('cpro.i.inv'), U().sel([['', ka() ? 'ძირითადი (root)' : 'Root position']].concat(tones.slice(1).map((pc, i) => [pc, (i + 1) + ' · /' + PD.theory.ROOT_NAMES[pc]])), q.bass != null ? q.bass : '', v => setE(e, 'Inversion', { name: C.chordName(q.root, q.q, v === '' ? null : +v), bass: v === '' ? null : +v })));
      F(t('cpro.i.notes'), h('span', { class: 'mono', text: tones.map(pc => PD.theory.spell(pc + 60, PD.theory.ROOTS.indexOf(PD.theory.ROOTS[q.root]), q.q).name.replace(/\d+$/, '')).join(' · ') }));
      const V = C.voicingsOf(e.name), cur = (e.voicing || (V[0] || {}).frets || []).join('-');
      F(t('cpro.i.voicing'), U().sel(V.map(v => [v.frets.join('-'), v.frets.join('-') + (v.pos ? '  (' + v.pos + ' ' + (ka() ? 'ლადი' : 'fr') + ')' : '') + '  ' + v.fingers.join('')]).concat(V.length ? [] : [['', ka() ? 'სამ სიმზე ფორმა არ აქვს' : 'no three-string form']]), cur, v => setE(e, 'Voicing', { voicing: v ? v.split('-').map(Number) : null })));
      const fr = (e.voicing || (V[0] || {}).frets || [0, 0, 0]); const fi = h('div', { class: 'row' }, [0, 1, 2].map(i => { const inp = U().num(fr[i], { min: 0, max: PD.instrument.fretCount }); inp.style.width = '56px'; inp.onchange = () => { const nf = fr.slice(); nf[i] = C.clamp(Math.round(+inp.value), 0, PD.instrument.fretCount); setE(e, 'Frets', { voicing: nf }); }; return U().field(PD.instrument.profile.strings[i].label, inp); }));
      F(t('cpro.i.frets'), fi); wrap.append(ed.fretboard(fr, { small: true })); if (e.simplified) wrap.append(h('div', { class: 'cpr-note warn', text: (ka() ? 'გამარტივებული ფორმა: ' : 'Simplified form: ') + e.simplified + (ka() ? ' — ორიგინალის სრული აკორდი სამ სიმზე არ ჯდება.' : ' — the full chord does not fit on three strings.') }));
      timeRow(e); F(t('cpro.i.tb'), tbSel(e)); wrap.append(lockCb(e));
      if (e.alts && e.alts.length) F(t('cpro.i.alts'), h('div', { class: 'row', style: 'flex-wrap:wrap' }, e.alts.map(n => h('button', { text: n, onclick: () => { const q2 = C.parseChord(n) || {}; setE(e, 'Chord', { name: n, root: q2.root, q: q2.q, voicing: null }); } }))));
      wrap.append(h('button', { text: '▶ ' + (ka() ? 'მოსმენა' : 'Audition'), onclick: () => ed.audition(e) }));
    } else if (e.type === 'rhythm' && e.guide) {
      head(t('cpro.guide.title'), [srcLine(e)]);
      F(t('cpro.i.kind'), U().sel(C.guideKinds.map(k => {
        const stroke = C.STROKES[k];
        return [k, stroke.sym + ' ' + (ka() ? stroke.ka : stroke.en)];
      }), e.k, k => setE(e, 'Stroke guide', { k })));
      F(t('cpro.tr.time'), ed.timeIn(C.ev.s(e), s => setE(e, 'Stroke guide time', { s: Math.max(0, Math.round(s * 1000) / 1000) })));
      wrap.append(lockCb(e));
    } else if (e.type === 'rhythm') {
      const K = C.STROKES[e.k] || C.STROKES.d; head(ka() ? 'დარტყმა' : 'Stroke', [srcLine(e)]);
      F(t('cpro.i.kind'), U().sel(Object.keys(C.STROKES).map(k => [k, C.STROKES[k].sym + '  ' + (ka() ? C.STROKES[k].ka : C.STROKES[k].en)]), e.k, v => setE(e, 'Stroke', { k: v, sug: false })));
      if (['t', 'f', 'tr', 'x', 'g', 's', 'c'].includes(e.k)) F(t('cpro.i.dir'), U().sel([['down', '↓ ' + (ka() ? 'ჩაკვრა' : 'down')], ['up', '↑ ' + (ka() ? 'ამოკვრა' : 'up')]], e.dir || 'down', v => setE(e, 'Direction', { dir: v })));
      if (!['D', 'U', 'r'].includes(e.k)) { const c = h('input', { type: 'checkbox' }); c.checked = !!e.acc; c.onchange = () => setE(e, 'Accent', { acc: c.checked }); wrap.append(h('label', { class: 'row' }, [c, h('span', { class: 'red', text: '! ' + t('cpro.i.acc') })])); }
      timeRow(e);
      row(U().field(t('cpro.i.vel'), U().num(e.vel != null ? e.vel : 90, { min: 1, max: 127, on: v => setE(e, 'Velocity', { vel: C.clamp(Math.round(v), 1, 127) }) })), e.k === 's' ? U().field(t('cpro.i.str'), U().sel([1, 2, 3].map(s => [s, PD.instrument.profile.strings[s - 1].label + ' (' + s + ')']), e.str || 1, v => setE(e, 'String', { str: +v }))) : e.k === 'f' ? U().field(t('cpro.i.n'), U().num(e.n || 4, { min: 2, max: 16, on: v => setE(e, 'Count', { n: C.clamp(Math.round(v), 2, 16) }) })) : e.k === 'tr' ? U().field(t('cpro.i.rate'), U().num(e.rate || 12, { min: 4, max: 30, on: v => setE(e, 'Rate', { rate: v }) })) : h('span'));
      const grid = C.GRIDS[(p.prefs.snap && C.GRIDS[p.prefs.snap] != null) ? p.prefs.snap : '1/16'], gs = tm().getNearestGridPosition(C.ev.s(e), grid), off = (C.ev.s(e) - gs) * 1000;
      F(t('cpro.i.off'), h('span', { class: 'mono ' + (Math.abs(off) > 20 ? 'cu' : 'mut'), text: (off >= 0 ? '+' : '') + off.toFixed(1) + ' ms · ' + (p.prefs.snap || '1/16') }));
      F(t('cpro.i.art'), (() => { const i = h('input', { type: 'text', value: e.art || '', placeholder: ka() ? 'მაგ. ხელის დარტყმა' : 'e.g. slap' }); i.onchange = () => setE(e, 'Articulation', { art: i.value || null }); return i; })());
      F(t('cpro.i.q'), h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('span', { class: 'mut', text: e.q ? t('cpro.i.quantized', { g: e.q.grid, p: Math.round(e.q.strength * 100) }) : t('cpro.i.notQ') }), e.orig ? h('span', { class: 'mono dim', text: t('cpro.i.orig', { s: C.fmt(e.orig.s) }) }) : null, U().btn({ text: 'Q', cmd: 'edit.quantize' }), e.orig ? U().btn({ text: ka() ? 'აღდგენა' : 'Restore', cmd: 'edit.unquantize' }) : null]));
      if (e.midi) wrap.append(h('div', { class: 'mut mono', style: 'font-size:10.5px', text: t('cpro.i.midi', { n: e.midi.note, v: e.midi.vel, c: e.midi.ch || '—', b: e.midi.bbt || '' }) }));
      if (e.sug) wrap.append(h('div', { class: 'cpr-note', text: ka() ? 'AI-მ მიმართულება ნავარაუდევად დასვა (აუდიოდან ჩაკვრა/ამოკვრა ზუსტად არ ისმის) — შეამოწმე.' : 'AI suggested the direction (down/up cannot be heard reliably from audio) — check it.' }));
      F(t('cpro.i.tb'), tbSel(e)); wrap.append(lockCb(e)); wrap.append(h('button', { text: '▶ ' + (ka() ? 'მოსმენა' : 'Audition'), onclick: () => ed.audition(e) }));
    } else if (e.type === 'note') {
      head(ka() ? 'ნოტი' : 'Note', [srcLine(e)]); const out = !PD.theory.positions(e.m).length;
      row(U().field(t('cpro.i.pitch'), U().num(e.m, { min: 0, max: 127, on: v => { const m = C.clamp(Math.round(v), 0, 127); setE(e, 'Pitch', Object.assign({ m }, ed.tabFor(m, e.str))); } })), U().field(t('cpro.i.name'), h('span', { class: 'mono', style: 'font-size:15px', text: PD.theory.name(e.m) + ' · ' + PD.theory.nameKa(e.m) })));
      timeRow(e); F(t('cpro.i.vel'), U().num(e.vel || 90, { min: 1, max: 127, on: v => setE(e, 'Velocity', { vel: C.clamp(Math.round(v), 1, 127) }) }));
      const pos = PD.theory.positions(e.m);
      if (out) { const k = ed.fitShift(S().of(e.trackId).filter(z => z.type === 'note')); wrap.append(h('div', { class: 'cpr-note warn', text: t('cpro.i.out', { s: k != null ? (k > 0 ? '+' : '') + k + (ka() ? ' ნახევარტონი (მთელ ტრეკზე)' : ' semitones (whole track)') : '—' }) })); }
      else row(U().field(t('cpro.i.str') + ' / ' + t('cpro.i.fret'), U().sel(pos.map(q => [q.s + ':' + q.f, PD.instrument.profile.strings[q.s - 1].label + ' · ' + (ka() ? 'ლადი ' : 'fret ') + q.f]), e.str ? e.str + ':' + e.fret : '', v => { const [s2, f2] = v.split(':').map(Number); setE(e, 'String', { str: s2, fret: f2 }); })), U().field(t('cpro.i.finger'), U().sel([['', '—'], ['0', '0'], ['T', 'T'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']], e.fi != null ? String(e.fi) : '', v => setE(e, 'Finger', { fi: v === '' ? null : /\d/.test(v) ? +v : v }))));
      F(t('cpro.i.art'), U().sel([['', '—']].concat(['slide', 'hammer', 'pull', 'vib', 'trem', 'acc', 'mute', 'pause'].map(k => [k, t('cpro.art.' + k)])), e.art || '', v => setE(e, 'Articulation', { art: v || null })));
      F(t('cpro.i.tb'), tbSel(e)); wrap.append(lockCb(e)); wrap.append(h('button', { text: '▶ ' + (ka() ? 'მოსმენა' : 'Audition'), onclick: () => ed.audition(e) }));
    } else if (e.type === 'lyric') {
      head(t('cpro.i.text'), [srcLine(e)]); const ta = h('textarea', { rows: '2' }); ta.value = e.text || ''; ta.onchange = () => setE(e, 'Lyrics', { text: ta.value }); F(t('cpro.i.text'), ta);
      F(t('cpro.i.lkind'), U().sel([['line', ka() ? 'სტრიქონი' : 'Line'], ['word', ka() ? 'სიტყვა' : 'Word'], ['syl', ka() ? 'მარცვალი' : 'Syllable']], e.kind || 'line', v => setE(e, 'Lyrics', { kind: v }))); timeRow(e); F(t('cpro.i.tb'), tbSel(e)); wrap.append(lockCb(e));
      wrap.append(h('div', { class: 'row' }, [U().btn({ text: ka() ? 'სიტყვებად დაყოფა' : 'Split into words', cmd: 'lyrics.splitWords' }), U().btn({ text: ka() ? 'მარცვლებად' : 'Into syllables', cmd: 'lyrics.splitSyl' })]));
    } else if (e.type === 'section') {
      head(ka() ? 'გაკვეთილის ნაწილი' : 'Lesson section'); const nm = h('input', { type: 'text', value: e.name || '' }); nm.onchange = () => setE(e, 'Section', { name: nm.value }); F(t('cpro.i.sname'), nm);
      F(t('cpro.i.skind'), U().sel(['intro', 'verse', 'chorus', 'bridge', 'solo', 'outro', 'custom'].map(k => [k, k[0].toUpperCase() + k.slice(1)]), e.kind || 'custom', v => setE(e, 'Section', { kind: v }))); timeRow(e);
      const hd = h('input', { type: 'checkbox' }); hd.checked = !!e.hard; hd.onchange = () => setE(e, 'Section', { hard: hd.checked }); wrap.append(h('label', { class: 'row' }, [hd, h('span', { text: t('cpro.i.hard') })]));
      const ik = h('textarea', { rows: '2', placeholder: 'ქართულად' }), ie = h('textarea', { rows: '2', placeholder: 'English' }); ik.value = (e.instr || {}).ka || ''; ie.value = (e.instr || {}).en || ''; const si = () => setE(e, 'Instructions', { instr: { ka: ik.value, en: ie.value } }); ik.onchange = si; ie.onchange = si; F(t('cpro.i.instr'), h('div', { class: 'col' }, [ik, ie]));
      const pr = Object.assign({}, e.practice), box = h('div', { class: 'cpr-fr' }); ['chords', 'rhythm', 'melody', 'tab', 'loop', 'slow', 'mic'].forEach(k => { const c = h('input', { type: 'checkbox' }); c.checked = !!pr[k]; c.onchange = () => { pr[k] = c.checked; setE(e, 'Practice', { practice: Object.assign({}, pr) }); }; box.append(h('label', { class: 'row' }, [c, h('span', { text: { chords: ka() ? 'აკორდები' : 'Chords', rhythm: ka() ? 'რითმი' : 'Rhythm', melody: ka() ? 'მელოდია' : 'Melody', tab: ka() ? 'ტაბულატურა' : 'Tablature', loop: 'Loop', slow: ka() ? 'ნელა' : 'Slow', mic: ka() ? 'მიკროფონით შეფასება' : 'Microphone check' }[k] })])); }); F(t('cpro.i.practice'), box);
      wrap.append(h('button', { text: ka() ? 'Loop ამ ნაწილზე' : 'Loop this section', onclick: () => E().setLoop(C.ev.s(e), C.ev.e(e), true) }));
    } else {
      head(e.type); const nm = h('input', { type: 'text', value: e.name || '' }); nm.onchange = () => setE(e, 'Rename', { name: nm.value }); F(t('cpro.i.sname'), nm); timeRow(e);
    }
  };
  function batch(wrap, evs, head) {
    head(t('cpro.i.batch', { n: evs.length }));
    const sh = U().num(0, { step: 1 }), apply = h('button', { text: t('cpro.apply'), onclick: () => { const d = (+sh.value || 0) / 1000; if (!d) return; S().tx('Shift', () => evs.forEach(e => { if (!e.lock) S().set(e.id, mark(C.ev.at(e, C.ev.s(e) + d))); })); } });
    wrap.append(U().field(t('cpro.i.shift'), h('div', { class: 'row' }, [sh, apply])));
    if (evs.some(e => e.vel != null)) { const v = U().num(Math.round(evs.reduce((a, e) => a + (e.vel || 0), 0) / evs.length), { min: 1, max: 127 }); wrap.append(U().field(t('cpro.i.setVel'), h('div', { class: 'row' }, [v, h('button', { text: t('cpro.apply'), onclick: () => S().tx('Velocity', () => evs.forEach(e => { if (e.vel != null && !e.lock) S().set(e.id, mark({ vel: C.clamp(+v.value, 1, 127) })); })) })]))); }
    if (evs.every(e => e.type === 'rhythm')) wrap.append(U().field(t('cpro.i.kind'), U().sel([['', '—']].concat(Object.keys(C.STROKES).map(k => [k, C.STROKES[k].sym + ' ' + (ka() ? C.STROKES[k].ka : C.STROKES[k].en)])), '', v => v && S().tx('Strokes', () => evs.forEach(e => { if (!e.lock) S().set(e.id, mark({ k: v, sug: false })); })))));
    wrap.append(U().field(t('cpro.i.tb'), U().sel([['', '—'], ['abs', t('cpro.i.abs')], ['mus', t('cpro.i.mus')]], '', v => v && S().tx('Time base', () => evs.forEach(e => S().set(e.id, C.ev.toTB(e, v)))))));
    wrap.append(h('div', { class: 'row', style: 'flex-wrap:wrap' }, [U().btn({ text: 'Quantize', cmd: 'edit.quantize' }), U().btn({ text: ka() ? 'ორიგინალი დრო' : 'Restore timing', cmd: 'edit.unquantize' }), U().btn({ text: ka() ? 'დაბლოკვა' : 'Lock', cmd: 'edit.lock' }), U().btn({ text: ka() ? 'წაშლა' : 'Delete', cmd: 'edit.delete', cls: 'danger' })]));
    const types = {}; evs.forEach(e => { types[e.type] = (types[e.type] || 0) + 1; }); wrap.append(h('div', { class: 'mut', text: Object.keys(types).map(k => k + ' × ' + types[k]).join(' · ') }));
  }
  function trackInspector(wrap, head, F) {
    const tr = S().track(C.sel.track) || P().tracks[0]; if (!tr) { wrap.append(h('div', { class: 'cpr-empty', text: t('cpro.i.none') })); return; }
    head(t('cpro.i.track'), [h('span', { class: 'cpr-badge', text: tr.kind })]); wrap.append(h('div', { style: 'font-size:15px;font-weight:650', text: tr.name || t('cpro.k.' + tr.kind) }));
    const ST = (p, l) => S().tx(l, () => S().setTrack(tr.id, p));
    const nm = h('input', { type: 'text', value: tr.name || '' }); nm.onchange = () => ST({ name: nm.value }, 'Rename'); F(PD.i18n.lang === 'ka' ? 'სახელი' : 'Name', nm);
    if (tr.kind === 'audio') F(ka() ? 'ინსტრუმენტი' : 'Instrument', U().sel(C.ROLES.map(r => [r, t('cpro.r.' + r)]), tr.role || 'other', v => ST({ role: v, color: C.COLORS[v] }, 'Role')));
    const vol = h('input', { type: 'range', min: '-60', max: '6', step: '.1', value: tr.vol || 0 }), vl = h('span', { class: 'mono', text: (tr.vol || 0).toFixed(1) + ' dB' });
    vol.oninput = () => { S().setTrack(tr.id, { vol: +vol.value }, { noUndo: true, live: true }); vl.textContent = (+vol.value).toFixed(1) + ' dB'; E().autoTouch(tr.id, 'vol', +vol.value, 'move'); }; vol.onchange = () => { E().autoTouch(tr.id, 'vol', +vol.value, 'end'); ST({ vol: +vol.value }, 'Volume'); };
    F('Volume', h('div', { class: 'row' }, [vol, vl]));
    const pan = h('input', { type: 'range', min: '-1', max: '1', step: '.01', value: tr.pan || 0 }); pan.oninput = () => S().setTrack(tr.id, { pan: +pan.value }, { noUndo: true, live: true }); pan.onchange = () => ST({ pan: +pan.value }, 'Pan'); F('Pan', pan);
    wrap.append(h('div', { class: 'row' }, [h('button', { class: tr.mute ? 'on' : '', text: 'Mute', onclick: () => ST({ mute: !tr.mute }, 'Mute') }), h('button', { class: tr.solo ? 'on' : '', text: 'Solo', onclick: () => ST({ solo: !tr.solo }, 'Solo') }), h('button', { class: tr.lock ? 'on' : '', text: ka() ? 'ბლოკი' : 'Lock', onclick: () => ST({ lock: !tr.lock }, 'Lock track') })]));
    F(t('cpro.i.out2'), U().sel([['master', 'Master']].concat(P().tracks.filter(b => (b.kind === 'bus' || b.kind === 'aux') && b.id !== tr.id).map(b => [b.id, b.name || b.kind])), tr.out || 'master', v => ST({ out: v }, 'Route')));
    if (tr.kind !== 'audio') F(ka() ? 'ახალი მოვლენების Time base' : 'Time base for new events', U().sel([['mus', t('cpro.i.mus')], ['abs', t('cpro.i.abs')]], tr.tb || 'mus', v => ST({ tb: v }, 'Time base')));
    F('Automation', U().sel(['off', 'read', 'touch', 'latch', 'write'].map(m => [m, m[0].toUpperCase() + m.slice(1)]), tr.autoMode || 'read', v => S().setTrack(tr.id, { autoMode: v }, { noUndo: true })));
    wrap.append(h('div', { class: 'mut', text: (tr.fx || []).length ? 'FX: ' + tr.fx.map(f => C.eng.FX_NAMES[f.type]).join(' → ') : 'FX: —' }), U().btn({ text: t('cpro.i.openMixer'), cmd: 'ws.mixer' }));
    const n = S().of(tr.id).length; wrap.append(h('div', { class: 'mut', text: n + (ka() ? ' მოვლენა' : ' events') }));
  }

  /* ================= a small fretboard (3 strings × 17 frets) ================= */
  /** frets[3] (null = not played); o.onPick(s, f) makes it a builder; o.fingers */
  ed.fretboard = (frets, o) => {
    o = o || {}; const F = PD.instrument.fretCount, W = o.small ? 300 : 620, H = o.small ? 64 : 104, c = h('canvas', { width: W * 2, height: H * 2, style: 'width:100%;max-width:' + W + 'px;height:auto;cursor:' + (o.onPick ? 'pointer' : 'default'), 'aria-label': 'fretboard' }), g = c.getContext('2d');
    const x0 = 24, fw = (W - x0 - 6) / F, ys = { 3: H * .22, 2: H * .5, 1: H * .78 };
    const paint = fr => { g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#2A1E15'; g.fillRect(x0, 4, W - x0 - 4, H - 8);
      for (let f = 0; f <= F; f++) { g.strokeStyle = f === 0 ? '#E8DCC8' : '#8A7A66'; g.lineWidth = f === 0 ? 3 : 1; g.beginPath(); g.moveTo(x0 + f * fw, 4); g.lineTo(x0 + f * fw, H - 4); g.stroke(); if ([3, 5, 7, 9, 15].includes(f) || f === 12) { g.fillStyle = '#5A4A3A'; g.beginPath(); g.arc(x0 + (f - .5) * fw, H / 2, 2.5, 0, 7); g.fill(); } }
      [1, 2, 3].forEach(s => { g.strokeStyle = '#D8D0C0'; g.lineWidth = s === 1 ? 2 : 1.2; g.beginPath(); g.moveTo(x0, ys[s]); g.lineTo(W - 4, ys[s]); g.stroke(); g.fillStyle = '#C9C9CF'; g.font = '10px system-ui'; g.fillText(PD.instrument.profile.strings[s - 1].label, 3, ys[s] + 3); });
      g.fillStyle = '#77777F'; g.font = '8px system-ui'; for (let f = 1; f <= F; f += (o.small ? 2 : 1)) g.fillText(String(f), x0 + (f - .5) * fw - 3, H - 0);
      const fg = o.fingers || (PD.theory.teacherFingers(fr.map(f => f == null ? 0 : f)) || {}).fingers || [];
      fr.forEach((f, i) => { const s = i + 1, y = ys[s]; if (f == null) { g.fillStyle = '#FF8A82'; g.font = '700 11px system-ui'; g.fillText('×', x0 - 13, y + 4); return; } if (f === 0) { g.strokeStyle = '#F3C89E'; g.lineWidth = 1.5; g.beginPath(); g.arc(x0 - 8, y, 4, 0, 7); g.stroke(); return; } const x = x0 + (f - .5) * fw; g.fillStyle = '#D7A574'; g.beginPath(); g.arc(x, y, o.small ? 6.5 : 8, 0, 7); g.fill(); g.fillStyle = '#18110C'; g.font = '700 9px system-ui'; g.textAlign = 'center'; g.fillText(String(fg[i] || ''), x, y + 3); g.textAlign = 'left'; });
    };
    paint(frets); c.update = paint;
    if (o.onPick) c.onclick = e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H, s = [1, 2, 3].reduce((b, q) => Math.abs(ys[q] - y) < Math.abs(ys[b] - y) ? q : b, 1), f = x < x0 ? 0 : Math.min(F, Math.ceil((x - x0) / fw)); o.onPick(s, f, e.altKey); };
    return c;
  };

  /* ================= Event List (virtualized) ================= */
  ed.eventList = (host, o) => {
    o = o || {}; host.innerHTML = ''; const RH = 25; let q = '', type = o.type || '', trackF = o.track || '', rows = [], last = -1;
    const search = h('input', { type: 'search', placeholder: t('cpro.el.search'), style: 'width:160px' }), tsel = U().sel([['', t('cpro.el.all')], ['chord', 'Chord'], ['rhythm', 'Rhythm'], ['note', 'Note'], ['audio', 'Audio'], ['lyric', 'Lyric'], ['section', 'Section'], ['marker', 'Marker'], ['key', 'Key']], type, v => { type = v; build(); });
    const trSel = U().sel([['', t('cpro.el.all')]].concat(P().tracks.map(x => [x.id, x.name || t('cpro.k.' + x.kind)])), trackF, v => { trackF = v; build(); });
    const count = h('span', { class: 'mut' }), body = h('div', { style: 'flex:1;overflow:auto;position:relative;min-height:0' }), inner = h('div', { style: 'position:relative' }), tbl = h('table', { class: 'cpr-tbl', style: 'position:absolute;left:0;right:0;top:0' });
    const thead = h('thead', {}, [h('tr', {}, [t('cpro.el.time'), t('cpro.el.bbt'), t('cpro.el.type'), t('cpro.el.event'), t('cpro.el.len'), 'Vel', t('cpro.i.track'), t('cpro.i.src'), t('cpro.i.conf'), '🔒', ''].map(x => h('th', { text: x })))]), tb = h('tbody');
    tbl.append(thead, tb); inner.append(tbl); body.append(inner);
    host.append(h('div', { class: 'col', style: 'height:100%;gap:6px;padding:8px' }, [h('div', { class: 'row' }, [search, tsel, trSel, count, h('span', { class: 'sp' }), U().btn({ text: 'Quantize', cmd: 'edit.quantize' }), U().btn({ text: ka() ? 'წაშლა' : 'Delete', cmd: 'edit.delete' })]), body]));
    search.oninput = () => { q = search.value.toLowerCase(); build(); };
    const label = e => e.type === 'chord' ? e.name : e.type === 'rhythm' ? (C.STROKES[e.k] || {}).sym + ' ' + (ka() ? (C.STROKES[e.k] || {}).ka : (C.STROKES[e.k] || {}).en) : e.type === 'note' ? PD.theory.name(e.m) + (e.str ? ' · ' + ((PD.instrument.profile.strings[e.str - 1] || {}).label || '?' + e.str) + e.fret : '') : e.type === 'audio' ? e.name : e.text || e.name || '';
    function build() { const tn = id => { const x = S().track(id); return x ? x.name || t('cpro.k.' + x.kind) : id === '_sections' ? 'Sections' : ''; }; rows = P().events.filter(e => (!type || e.type === type) && (!trackF || e.trackId === trackF) && (!q || (label(e) + ' ' + tn(e.trackId) + ' ' + C.fmt(C.ev.s(e))).toLowerCase().includes(q))).sort((a, b) => C.ev.s(a) - C.ev.s(b)); count.textContent = rows.length + (ka() ? ' მოვლენა' : ' events'); inner.style.height = (rows.length * RH + 34) + 'px'; last = -1; paint(); }
    function paint() {
      const first = Math.max(0, Math.floor(body.scrollTop / RH) - 5), n = Math.ceil(body.clientHeight / RH) + 12, key = first + ':' + rows.length + ':' + S().seq + ':' + C.sel.ids.size; if (key === last) return; last = key;
      tbl.style.transform = 'translateY(' + first * RH + 'px)'; tb.innerHTML = '';
      rows.slice(first, first + n).forEach(e => {
        const tr = h('tr', { class: C.sel.ids.has(e.id) ? 'sel' : '', style: 'height:' + RH + 'px' }), td = x => { const c = h('td'); if (x instanceof Node) c.append(x); else c.textContent = x; tr.append(c); return c; };
        const tIn = h('input', { type: 'text', value: C.fmt(C.ev.s(e)), class: 'mono', style: 'width:96px' }); tIn.onchange = () => { const v = C.parseTime(tIn.value); if (v != null) setE(e, 'Time', C.ev.at(e, v)); }; td(tIn);
        td(tm().fmtBBT(C.ev.s(e))).className = 'mono dim'; td(e.type);
        if (e.type === 'rhythm') td(U().sel(Object.keys(C.STROKES).map(k => [k, C.STROKES[k].sym + ' ' + k]), e.k, v => setE(e, 'Stroke', { k: v, sug: false })));
        else if (e.type === 'chord') { const i = h('input', { type: 'text', value: e.name || '', style: 'width:80px' }); i.onchange = () => { const p2 = C.parseChord(i.value); if (p2) setE(e, 'Chord', { name: i.value, root: p2.root, q: p2.q, voicing: null }); else i.value = e.name; }; td(i); }
        else if (e.type === 'note') { const i = U().num(e.m, { min: 0, max: 127 }); i.style.width = '64px'; i.onchange = () => { const m = C.clamp(+i.value, 0, 127); setE(e, 'Pitch', Object.assign({ m }, ed.tabFor(m, e.str))); }; const c = td(i); c.append(h('span', { class: 'dim', text: ' ' + label(e) })); }
        else td(label(e)).style.maxWidth = '200px';
        const lIn = h('input', { type: 'text', value: C.ev.d(e).toFixed(3), class: 'mono', style: 'width:70px' }); lIn.onchange = () => { const d = parseFloat(lIn.value); if (d > 0) setE(e, 'Length', C.ev.span(e, C.ev.s(e), C.ev.s(e) + d)); }; td(lIn);
        if (e.vel != null) { const v = U().num(e.vel, { min: 1, max: 127 }); v.style.width = '56px'; v.onchange = () => setE(e, 'Velocity', { vel: C.clamp(+v.value, 1, 127) }); td(v); } else td('');
        const trk = S().track(e.trackId); td(trk ? trk.name || t('cpro.k.' + trk.kind) : '').className = 'dim'; td(U().srcBadge(e)); td(U().conf(e)).className = 'mono dim';
        const lk = h('input', { type: 'checkbox' }); lk.checked = !!e.lock; lk.onchange = () => S().tx('Lock', () => S().set(e.id, { lock: lk.checked })); td(lk);
        td(h('button', { text: t('cpro.el.go'), onclick: ev => { ev.stopPropagation(); E().seek(C.ev.s(e)); C.arr.scrollTo && C.arr.scrollTo(C.ev.s(e)); C.sel.set([e.id]); } }));
        tr.onclick = ev => { if (ev.target.closest('input,select,button')) return; if (ev.shiftKey || ev.metaKey || ev.ctrlKey) C.sel.toggle(e.id); else C.sel.set([e.id]); };
        tb.append(tr);
      });
    }
    body.addEventListener('scroll', () => paint(), { passive: true });
    const un1 = S().on(f => { if (f.ev || f.tempo) build(); }), un2 = C.sel.on(() => { last = -1; paint(); });
    host._un = () => { un1(); un2(); }; build(); return host;
  };

  /* ================= the editor dock under the arrangement ================= */
  const DOCK = ['rhythm', 'piano', 'tab', 'score', 'chords', 'audio', 'mixer', 'auto', 'list'];
  let dockHost = null, dockTab = PD.store.get('cpro.dock', 'rhythm'), dockBody = null;
  ed.mountDock = host => {
    if (dockHost === host && host.firstChild) return;
    dockHost = host;
    if (!DOCK.includes(dockTab)) dockTab = DOCK[0];
    const select = U().sel(DOCK.map(k => [k, k === 'score' ? t('cps.dock') : t('cpro.dock.' + k)]), dockTab, k => {
      dockTab = k;
      PD.store.set('cpro.dock', k);
      paintDock();
    });
    const header = h('div', { class: 'ar-pane-head' }, [
      h('label', {}, [h('span', { text: t('cpro.editor') }), select]),
      h('span', { class: 'sp' }),
      U().btn({ icon: 'exp', cmd: 'view.maxEditor', tip: t('cpro.c.view.maxEditor') }),
      U().btn({ icon: 'x', cmd: 'view.editor', tip: t('cpro.c.view.editor') })
    ]);
    dockBody = h('div', { class: 'ar-pane-dock' });
    host.replaceChildren(header, dockBody);
    paintDock();
  };
  function paintDock() {
    if (!dockBody) return; if (dockBody._un) dockBody._un(); if (dockBody._ws && dockBody._ws.unmount) dockBody._ws.unmount(); dockBody.innerHTML = ''; dockBody._un = null; dockBody._ws = null;
    if (dockTab === 'list') return ed.eventList(dockBody);
    const map = { rhythm: 'rhythm', piano: 'piano', tab: 'piano', score: 'score', chords: 'chords', mixer: 'mixer', audio: 'beat', auto: 'mixer' }, W = C.ws.get(map[dockTab]);
    if (W && W.dock) { W.dock(dockBody, { tab: dockTab }); dockBody._ws = (C.dockApi && C.dockApi.get(dockBody)) || null; }
  }
  ed.unmountDock = () => { if (dockBody) { if (dockBody._un) dockBody._un(); if (dockBody._ws && dockBody._ws.unmount) dockBody._ws.unmount(); } dockHost = null; dockBody = null; };
  ed.dockFrame = (pos, now) => { if (dockBody && dockBody._ws && dockBody._ws.frame) dockBody._ws.frame(pos, now, true); };

  /* ================= the browser (left) ================= */
  const BROWSER = ['inst', 'files', 'samples', 'chords', 'rhythms', 'doli', 'projects'];
  let bTab = PD.store.get('cpro.btab', 'files');
  const searchByTab = new Map();
  ed.browser = host => {
    if (!BROWSER.includes(bTab)) bTab = BROWSER[0];
    const select = U().sel(BROWSER.map(k => [k, k === 'doli' ? t('cpf.d.tab') : t('cpro.b.' + k)]), bTab, k => {
      bTab = k;
      PD.store.set('cpro.btab', k);
      ed.browser(host);
      host.querySelector('select').focus();
    });
    const header = h('div', { class: 'ar-pane-head' }, [h('label', {}, [h('span', { text: t('cpro.library') }), select])]);
    const tab = bTab, body = h('div', { class: 'col ar-pane-library' });
    const search = h('input', { class: 'ar-library-search', type: 'search',
      value: searchByTab.get(tab) || '', placeholder: t('cpro.desk.librarySearch'), 'aria-label': t('cpro.desk.librarySearch') });
    const empty = h('p', { class: 'ar-library-empty mut', text: t('cpro.desk.libraryEmpty'), hidden: true });
    const filter = () => {
      searchByTab.set(tab, search.value);
      const query = search.value.trim().toLocaleLowerCase();
      const items = Array.from(body.querySelectorAll('.cpr-bi'));
      items.forEach(card => { card.hidden = !!query && !card.textContent.toLocaleLowerCase().includes(query); });
      empty.hidden = !query || items.some(card => !card.hidden);
    };
    search.oninput = filter;
    host.replaceChildren(header, search, body);
    body.append(empty);
    const dragItem = (el2, d) => { el2.draggable = true; el2.ondragstart = e => { e.dataTransfer.setData('text/x-cpro', JSON.stringify(d)); e.dataTransfer.effectAllowed = 'copy'; }; return el2; };
    const item = (txt, sub, d, click) => {
      const card = h(click ? 'button' : 'div', { class: 'cpr-bi' + (d ? ' draggable' : ''), type: click ? 'button' : undefined,
        onclick: click || undefined }, [
        h('span', { class: 'ar-library-name', text: txt }),
        sub ? h('small', { class: 'mut', text: sub }) : null
      ]);
      return d ? dragItem(card, d) : card;
    };
    const p = P();
    if (bTab === 'inst') { body.append(h('p', { class: 'mut', style: 'margin:0', text: t('cpro.b.drag') })); ['chords', 'rhythm', 'melody', 'solo', 'lyrics', 'midi', 'bus', 'aux'].forEach(k => body.append(item(t('cpro.k.' + k), k === 'rhythm' ? t('cpro.b.vi') : '', { kind: 'track', k }, () => C.cmd.run('track.add' + k[0].toUpperCase() + k.slice(1))))); C.ROLES.forEach(r => body.append(item(t('cpro.r.' + r), ka() ? 'აუდიო ტრეკი' : 'Audio track', { kind: 'track', k: 'audio', role: r }))); }
    if (bTab === 'files') {
      body.prepend(U().btn({ icon: 'wave', text: t('cpro.b.import'), cmd: 'audio.import', cls: 'pri' }));
      p.assets.forEach(a => {
        const region = p.events.find(e => e.type === 'audio' && e.asset === a.id);
        const locate = a.missing ? () => C.project.relink(a) : region ? () => {
          E().seek(C.ev.s(region));
          C.arr.scrollTo(C.ev.s(region));
          C.sel.track = region.trackId;
          C.sel.set([region.id]);
        } : null;
        const card = item((a.missing ? '⚠ ' : '') + a.name, [
          a.main ? t('cpro.desk.reference') : a.role && t('cpro.r.' + a.role), C.fmt(a.dur || 0), a.ch && a.ch + ' ch'
        ].filter(Boolean).join(' · '), { kind: 'asset', id: a.id }, locate);
        if (locate) card.setAttribute('data-tip', t(a.missing ? 'cpro.relink' : 'cpro.desk.revealAudio'));
        body.append(card);
      });
    }
    if (bTab === 'samples') { const st = C.vi.bankReady(); body.append(h('div', { class: 'mut', text: 'PANDURI VI · ' + st.ok + '/' + st.n + (ka() ? ' ჩატვირთულია' : ' loaded') }), h('button', { text: ka() ? 'Sampler-ის გახსნა' : 'Open the sampler', onclick: () => U().go('sampler') })); (PD.samples ? PD.samples.list : []).slice(0, 200).forEach(x => body.append(item(x.name, [x.s && PD.instrument.profile.strings[x.s - 1].label, x.f != null && 'fr ' + x.f, x.art].filter(Boolean).join(' · '), null, () => PD.samples.play(x.id)))); }
    if (bTab === 'chords') { const key = (p.meta.key && C.parseChord(p.meta.key)) || null; ['', 'm', '7', 'm7', 'sus4', 'dim'].forEach(q => PD.theory.ROOT_NAMES.forEach((rn, r) => { if (q && !['', 'm', '7'].includes(q) && r % 2) return; const nm = rn + q, v = C.voicingsOf(nm)[0]; body.append(item(nm, v ? v.frets.join('-') : (ka() ? 'ფორმა არ აქვს' : 'no form'), { kind: 'chord', name: nm }, () => C.cmd.run('chord.add', nm))); })); }
    if (bTab === 'rhythms') { (C.rhythmLib ? C.rhythmLib.all() : []).forEach(R => body.append(item(PD.i18n.pick(R.name) + (R.unconfirmed ? ' · ⚠' : ''), [R.src === 'teacher' ? (ka() ? 'მასწავლებლის' : 'teacher') : R.src, R.sig && R.sig.num + '/' + R.sig.den, R.unconfirmed ? t('cpro.b.unconf') : ''].filter(Boolean).join(' · '), { kind: 'pattern', id: R.id }, () => C.cmd.run('rhythm.insert', R.id)))); }
    if (bTab === 'doli' && C.flex) { body.append(h('p', { class: 'mut', style: 'margin:0', text: t('cpf.d.hint') })); C.flex.DOLI.forEach(L => body.append(item(t(L.name), L.bpm + ' BPM · ' + L.beats + (ka() ? ' დარტყმა · 4/4' : ' beats · 4/4'), { kind: 'doli', id: L.id }, () => C.flex.doliDialog(L.id)))); }
    if (bTab === 'projects') { body.append(h('button', { class: 'pri', text: ka() ? 'პროექტები…' : 'Projects…', onclick: () => C.cmd.run('file.browser') })); C.project.list().then(L => {
      if (!body.isConnected) return;
      L.filter(x => !x.archived).slice(0, 30).forEach(x => body.append(item(PD.i18n.pick(x.title) || x.id, x.updated ? new Date(x.updated).toLocaleDateString() : '', null, () => C.project.open(x.id))));
      filter();
    }); }
    filter();
  };
  /** something dropped from the browser onto the timeline */
  ed.dropItem = (d, s, tr) => {
    if (d.kind === 'track') return S().tx('Add track', () => S().addTrack({ kind: d.k, role: d.role || null, tb: d.k === 'audio' ? 'abs' : 'mus' }));
    if (d.kind === 'chord') return C.cmd.run('chord.add', { name: d.name, s, track: tr && tr.kind === 'chords' ? tr.id : null });
    if (d.kind === 'doli') return C.flex && C.flex.insertDoli(d.id, { bar: tm().positionToBarsBeatsTicks(s).bar, reps: d.id === 'acharuli' ? 2 : 8 });
    if (d.kind === 'pattern') return C.rhythmLib && C.rhythmLib.insert(d.id, s, tr && tr.kind === 'rhythm' ? tr.id : null);
    if (d.kind === 'asset') { const a = P().assets.find(x => x.id === d.id); if (!a) return; S().tx('Place audio', () => { const t2 = tr && tr.kind === 'audio' ? tr : S().addTrack({ kind: 'audio', role: a.role || 'other', name: a.name, tb: 'abs' }); S().add({ type: 'audio', trackId: t2.id, tb: 'abs', s, d: a.dur, asset: a.id, off: 0, gain: 0, src: 'import', name: a.name }); }); }
  };
  /** double click on an event: the exact editor for it */
  ed.edit = async e => { if (e.type === 'chord') { const n = await U().prompt(t('cpro.a.chordQ'), e.name || ''); if (n) { const q = C.parseChord(n); if (!q) return U().toast(t('cpro.a.badChord', { n })); setE(e, 'Chord', { name: n.trim(), root: q.root, q: q.q, bass: q.bass, voicing: null }); } return; }
    if (e.type === 'lyric' || e.type === 'marker' || e.type === 'section') { const n = await U().prompt(t('cpro.i.text'), e.text || e.name || ''); if (n != null) setE(e, 'Text', e.type === 'lyric' ? { text: n } : { name: n }); return; }
    C.sel.set([e.id]); U().layout.showRight = true; };
})();
