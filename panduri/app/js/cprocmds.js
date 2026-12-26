/* =====================================================================
   PANDURI Creator Pro — every command (menus, palette, shortcuts, MIDI
   Learn and the buttons all run these), and the entrance from the app.
   ===================================================================== */
PD.i18n.add({
  'cpro.c.note.addAt': ['ნოტის დამატება', 'Add note'],
  'cpro.c.section.addAt': ['მონაკვეთის მონიშვნა', 'Mark section'],
  'cpro.c.view.focusTime': ['Playhead-თან მიახლოება', 'Zoom around playhead'],
  'cpro.desk.noteLength': ['ხანგრძლივობა', 'Duration'],
  'cpro.desk.sectionTitle': ['მონაკვეთის სახელი', 'Section name'],
  'cpro.desk.selection': ['{a}–{b}', '{a}–{b}'],
  'cpro.c.file.new': ['ახალი პროექტი', 'New project'], 'cpro.c.file.open': ['პროექტის გახსნა…', 'Open project…'], 'cpro.c.file.browser': ['პროექტები', 'Project browser'], 'cpro.c.file.save': ['შენახვა', 'Save project'], 'cpro.c.file.saveAs': ['შენახვა როგორც…', 'Save as…'], 'cpro.c.file.versions': ['ვერსიების ისტორია', 'Version history'],
  'cpro.c.file.importPackage': ['.panduri-ის გახსნა', 'Open a .panduri package'], 'cpro.c.file.exportPackage': ['.panduri-ის ექსპორტი', 'Export a .panduri package'], 'cpro.c.file.close': ['Creator Pro-დან გასვლა', 'Close Creator Pro'],
  'cpro.c.edit.undo': ['Undo', 'Undo'], 'cpro.c.edit.redo': ['Redo', 'Redo'], 'cpro.c.edit.history': ['History', 'History view'], 'cpro.c.edit.cut': ['ამოჭრა', 'Cut'], 'cpro.c.edit.copy': ['კოპირება', 'Copy'], 'cpro.c.edit.paste': ['ჩასმა', 'Paste'], 'cpro.c.edit.duplicate': ['დუბლირება', 'Duplicate'], 'cpro.c.edit.delete': ['წაშლა', 'Delete selection'],
  'cpro.c.edit.selectAll': ['ყველას მონიშვნა', 'Select all'], 'cpro.c.edit.escape': ['გაუქმება / მონიშვნის მოხსნა', 'Cancel / deselect'], 'cpro.c.edit.split': ['გაყოფა Playhead-ზე', 'Split at playhead'], 'cpro.c.edit.glue': ['გაერთიანება', 'Glue'], 'cpro.c.edit.lock': ['დაბლოკვა / განბლოკვა', 'Lock / unlock'],
  'cpro.c.edit.quantize': ['Quantize', 'Quantize selection'], 'cpro.c.edit.unquantize': ['ორიგინალი დრო', 'Restore original timing'], 'cpro.c.edit.nudgeL': ['Nudge ←', 'Nudge left'], 'cpro.c.edit.nudgeR': ['Nudge →', 'Nudge right'], 'cpro.c.edit.nudgeLL': ['Nudge ← (დიდი)', 'Nudge left (large)'], 'cpro.c.edit.nudgeRR': ['Nudge → (დიდი)', 'Nudge right (large)'],
  'cpro.c.edit.timeBase': ['Time base: აბსოლუტური ⇄ მუსიკალური', 'Time base: absolute ⇄ musical'], 'cpro.c.edit.fadeIn': ['Fade in (50 ms)', 'Fade in (50 ms)'], 'cpro.c.edit.fadeOut': ['Fade out (50 ms)', 'Fade out (50 ms)'], 'cpro.c.edit.crossfade': ['Crossfade', 'Crossfade'], 'cpro.c.edit.loopSel': ['Loop მონიშნულზე', 'Loop selection'],
  'cpro.c.track.addAudio': ['აუდიო ტრეკი', 'Add audio track'], 'cpro.c.track.addChords': ['აკორდების ტრეკი', 'Add chord track'], 'cpro.c.track.addRhythm': ['რითმის ტრეკი (ვირტუალური ფანდური)', 'Add rhythm track (Virtual Panduri)'], 'cpro.c.track.addMelody': ['მელოდიის ტრეკი', 'Add melody track'], 'cpro.c.track.addSolo': ['სოლოს ტრეკი', 'Add solo track'], 'cpro.c.track.addLyrics': ['ტექსტის ტრეკი', 'Add lyrics track'],
  'cpro.c.track.addMidi': ['MIDI ტრეკი', 'Add MIDI track'], 'cpro.c.track.addBus': ['Group Bus', 'Add group bus'], 'cpro.c.track.addAux': ['FX / Aux', 'Add FX / aux'], 'cpro.c.track.duplicate': ['ტრეკის დუბლირება', 'Duplicate track'], 'cpro.c.track.rename': ['ტრეკის სახელი', 'Rename track'], 'cpro.c.track.delete': ['ტრეკის წაშლა', 'Delete track'], 'cpro.c.track.group': ['ჯგუფი', 'Group tracks'],
  'cpro.c.track.mute': ['Mute', 'Mute track'], 'cpro.c.track.solo': ['Solo', 'Solo track'], 'cpro.c.track.arm': ['Record arm', 'Record arm'], 'cpro.c.track.lock': ['ტრეკის დაბლოკვა', 'Lock track'],
  'cpro.c.audio.import': ['აუდიოს იმპორტი…', 'Import audio…'], 'cpro.c.audio.record': ['მიკროფონით ჩაწერა', 'Record audio'], 'cpro.c.audio.relink': ['დაკარგული ფაილების მიბმა', 'Relink missing files'], 'cpro.c.audio.settings': ['აუდიოს პარამეტრები', 'Audio settings'],
  'cpro.c.midi.connect': ['MIDI-ს დაკავშირება', 'Connect MIDI'], 'cpro.c.midi.typing': ['მუსიკალური ბეჭდვა', 'Musical typing'], 'cpro.c.midi.modeRhythm': ['MIDI: რითმის რეჟიმი', 'MIDI: rhythm mode'], 'cpro.c.midi.modeChord': ['MIDI: აკორდის რეჟიმი', 'MIDI: chord mode'], 'cpro.c.midi.modeMelody': ['MIDI: მელოდიის რეჟიმი', 'MIDI: melody mode'],
  'cpro.c.midi.step': ['Step ჩაწერა', 'Step recording'], 'cpro.c.midi.capture': ['Capture MIDI', 'Capture MIDI'], 'cpro.c.midi.monitor': ['MIDI Event Monitor', 'MIDI event monitor'], 'cpro.c.midi.import': ['MIDI-ს იმპორტი…', 'Import MIDI…'], 'cpro.c.midi.export': ['MIDI-ს ექსპორტი', 'Export MIDI'],
  'cpro.guide.title': ['მარჯვენა ხელის ნიშანი', 'Right-hand cue'],
  'cpro.guide.down': ['↓ ჩაკვრა', '↓ Downstroke'], 'cpro.guide.up': ['↑ ამოკვრა', '↑ Upstroke'],
  'cpro.guide.at': ['ნიშანი ზუსტად მიმდინარე წამზე', 'Mark the exact playhead time'],
  'cpro.c.rhythm.down': ['↓ ჩაკვრა Playhead-ზე', 'Insert downstroke'], 'cpro.c.rhythm.up': ['↑ ამოკვრა Playhead-ზე', 'Insert upstroke'], 'cpro.c.rhythm.downAcc': ['↓! აქცენტი', 'Insert accented downstroke'], 'cpro.c.rhythm.upAcc': ['↑! აქცენტი', 'Insert accented upstroke'], 'cpro.c.rhythm.rest': ['— პაუზა', 'Insert pause'], 'cpro.c.rhythm.triplet': ['↕ ტრიოლი', 'Insert triplet'], 'cpro.c.rhythm.mute': ['× ჩახშობილი', 'Insert muted stroke'],
  'cpro.c.rhythm.library': ['რითმების ბიბლიოთეკა', 'Rhythm library'], 'cpro.c.rhythm.expand': ['Pattern-ის დაშლა დარტყმებად', 'Expand pattern into strokes'], 'cpro.c.rhythm.insert': ['Pattern-ის ჩასმა', 'Insert pattern'], 'cpro.c.chord.add': ['აკორდის დამატება', 'Add chord'], 'cpro.c.chord.library': ['აკორდების ბიბლიოთეკა', 'Chord library'],
  'cpro.c.tempo.add': ['ტემპის წერტილი', 'Add tempo point'], 'cpro.c.tempo.tap': ['Tap Tempo', 'Tap tempo'], 'cpro.c.tempo.setAtPlayhead': ['BPM Playhead-ზე', 'Set BPM at playhead'], 'cpro.c.tempo.setSig': ['მუსიკალური ზომა…', 'Time signature…'], 'cpro.c.beat.anchorPlayhead': ['Beat Anchor Playhead-ზე', 'Beat anchor at playhead'], 'cpro.c.beat.reset': ['Tempo Map-ის განულება', 'Reset tempo map'],
  'cpro.c.beat.firstBeat': ['პირველი დარტყმის შესწორება', 'Correct first beat'], 'cpro.c.beat.freeRange': ['თავისუფალი ტემპი მონაკვეთში', 'Free tempo in the range'], 'cpro.c.marker.add': ['მარკერის დამატება', 'Add marker'],
  'cpro.c.view.zoomIn': ['Zoom +', 'Zoom in'], 'cpro.c.view.zoomOut': ['Zoom −', 'Zoom out'], 'cpro.c.view.zoomSel': ['Zoom მონიშნულზე', 'Zoom to selection'], 'cpro.c.view.fit': ['მთელი პროექტი', 'Fit entire project'], 'cpro.c.view.fitLoop': ['Loop-ზე მორგება', 'Fit loop range'], 'cpro.c.view.vzoomIn': ['ტრეკები მაღლა', 'Vertical zoom in'], 'cpro.c.view.vzoomOut': ['ტრეკები დაბლა', 'Vertical zoom out'],
  'cpro.c.view.follow': ['Playhead-ის მიყოლა', 'Follow playhead'], 'cpro.c.view.rulerTime': ['Ruler: დრო', 'Ruler: time'], 'cpro.c.view.rulerBars': ['Ruler: ტაქტები', 'Ruler: bars'], 'cpro.c.view.globals': ['საერთო ტრეკები', 'Global tracks'], 'cpro.c.view.browser': ['ბიბლიოთეკა', 'Toggle library'], 'cpro.c.view.inspector': ['Inspector', 'Toggle inspector'], 'cpro.c.view.editor': ['ქვედა რედაქტორი', 'Toggle bottom editor'],
  'cpro.c.view.maxTimeline': ['Timeline სრულად', 'Maximize timeline'], 'cpro.c.view.maxEditor': ['რედაქტორი სრულად', 'Maximize editor'], 'cpro.c.view.fullscreen': ['სრული ეკრანი', 'Fullscreen workspace'], 'cpro.c.view.layoutDefault': ['განლაგება: სტანდარტული', 'Layout: default'], 'cpro.c.view.layoutEdit': ['განლაგება: რედაქტირება', 'Layout: editing'], 'cpro.c.view.layoutMix': ['განლაგება: მიქსი', 'Layout: mixing'], 'cpro.c.view.layoutRecord': ['განლაგება: ჩაწერა', 'Layout: recording'],
  'cpro.c.view.saveLayout': ['განლაგების შენახვა', 'Save layout'], 'cpro.c.view.resetLayout': ['განლაგების აღდგენა', 'Restore default layout'],
  'cpro.c.transport.toggle': ['Play / Pause', 'Play / Pause'], 'cpro.c.transport.start': ['დასაწყისში', 'Return to start'], 'cpro.c.transport.stop': ['Stop', 'Stop'], 'cpro.c.transport.record': ['ჩაწერა', 'Record'], 'cpro.c.transport.loop': ['Cycle / Loop', 'Cycle / Loop'], 'cpro.c.transport.click': ['მეტრონომი', 'Toggle metronome'], 'cpro.c.transport.countIn': ['Count-in', 'Count-in'], 'cpro.c.transport.rewind': ['უკან (ტაქტი)', 'Rewind'], 'cpro.c.transport.forward': ['წინ (ტაქტი)', 'Forward'],
  'cpro.c.palette.open': ['Command Palette', 'Command palette'], 'cpro.c.help.shortcuts': ['Shortcut-ები', 'Keyboard shortcuts'], 'cpro.c.help.about': ['Creator Pro-ს შესახებ', 'About Creator Pro'], 'cpro.c.lesson.preview': ['მოსწავლის თვალით', 'Preview as student'], 'cpro.c.lesson.publish': ['გამოქვეყნება', 'Publish lesson'],
  'cpro.c.ai.region': ['მონიშნულის ანალიზი', 'Analyze selected region'], 'cpro.c.ai.run': ['AI ანალიზი', 'Run AI analysis'], 'cpro.c.note.transpose': ['ტრანსპოზიცია', 'Transpose notes'], 'cpro.c.lyrics.splitWords': ['ტექსტი სიტყვებად', 'Split lyrics into words'], 'cpro.c.lyrics.splitSyl': ['ტექსტი მარცვლებად', 'Split lyrics into syllables'],
  'cpro.c.tool.pointer': ['Pointer', 'Pointer tool'], 'cpro.c.tool.pencil': ['Pencil', 'Pencil tool'], 'cpro.c.tool.eraser': ['Eraser', 'Eraser tool'], 'cpro.c.tool.scissors': ['Scissors', 'Scissors tool'], 'cpro.c.tool.glue': ['Glue', 'Glue tool'], 'cpro.c.tool.marquee': ['Marquee', 'Marquee tool'], 'cpro.c.tool.hand': ['Hand', 'Hand tool'], 'cpro.c.tool.zoom': ['Zoom', 'Zoom tool'], 'cpro.c.tool.fade': ['Fade', 'Fade tool'], 'cpro.c.tool.velocity': ['Velocity', 'Velocity tool'], 'cpro.c.tool.automation': ['Automation', 'Automation tool'], 'cpro.c.tool.beatmap': ['Beat Mapping', 'Beat mapping tool'],
  'cpro.hist.title': ['History', 'History'], 'cpro.hist.now': ['ახლა', 'Now'], 'cpro.about': ['PANDURI Creator Pro — ფანდურის გაკვეთილების პროფესიონალური სამუშაო სივრცე. Web Audio · Web MIDI (Chromium: CoreMIDI / Windows MIDI) · 960 PPQ. ანალიზი მოწყობილობაზე. By Yanx.', 'PANDURI Creator Pro — a professional workspace for panduri lessons. Web Audio · Web MIDI (Chromium: CoreMIDI / Windows MIDI) · 960 PPQ. Analysis on the device. By Yanx.'],
  'cpro.sigQ': ['ზომა ამ ტაქტიდან (მაგ. 6/8 ან 7/8 2+2+3)', 'Time signature from this bar (e.g. 6/8 or 7/8 2+2+3)'], 'cpro.badSig': ['ზომას ვერ წავიკითხე', 'Could not read the time signature'], 'cpro.anchored': ['Tempo Map აუდიოზეა მიბმული (anchors) — ტემპს Beat Mapping-ში ცვლი.', 'The tempo map is pinned to the audio (anchors) — change the tempo in Beat Mapping.'],
  'cpro.recAudio': ['აუდიოს ჩაწერა: {t}', 'Recording audio: {t}'], 'cpro.recDone': ['ჩაიწერა {s} წმ', 'Recorded {s} s'], 'cpro.noRecTrack': ['მონიშნე ან ჩართე (R) ტრეკი ჩასაწერად', 'Select or arm (R) a track to record on'], 'cpro.cr.open': ['PANDURI CREATOR PRO', 'PANDURI CREATOR PRO'], 'cpro.cr.openD': ['პროფესიონალური DAW — Timeline · რითმი · MIDI · Beat Mapping · მიქსი', 'Professional DAW — timeline · rhythm · MIDI · beat mapping · mix']
});
PD.cpro = PD.cpro || {};
(() => {
  const C = PD.cpro, t = (k, v) => PD.i18n.t(k, v), S = () => C.store, E = () => C.eng, U = () => C.ui, A = () => C.arr, P = () => S().P, ka = () => PD.i18n.lang === 'ka', tm = () => C.tm, K = (a, b) => ka() ? a : b;
  const has = () => !!P(), sel = () => C.sel.ids.size > 0;
  const add = (id, cat, run, o) => C.cmd.add(Object.assign({ id, cat, label: 'cpro.c.' + id.replace(/2$/, ''), run, when: has }, o || {}));
  /* ---- file ---- */
  add('file.new', 'file', () => C.project.newDialog(), { when: () => true }); add('file.open', 'file', () => C.project.browser(), { when: () => true }); add('file.browser', 'file', () => C.project.browser(), { when: () => true });
  add('file.save', 'file', () => C.project.save()); add('file.saveAs', 'file', () => C.project.saveAs()); add('file.versions', 'file', () => C.project.versions());
  add('file.importPackage', 'file', async () => { const [f] = await U().pickFile('.panduri,.zip,.json'); if (f) C.project.importPackage(f); }, { when: () => true }); add('file.exportPackage', 'file', () => C.project.exportPackage('full')); add('file.close', 'file', () => U().close(), { when: () => true });
  /* ---- edit ---- */
  add('edit.undo', 'edit', () => { const l = S().undo(); if (l) U().toast(t('cpro.undone', { l }), { ms: 1500 }); }); add('edit.redo', 'edit', () => { const l = S().redo(); if (l) U().toast(t('cpro.redone', { l }), { ms: 1500 }); });
  add('edit.history', 'edit', () => { const H = S().history(); U().dialog({ title: t('cpro.hist.title'), width: 520, body: box => { const list = PD.h('div', { class: 'col', style: 'gap:2px;max-height:60vh;overflow:auto' }); H.undo.forEach((u, i) => list.append(PD.h('button', { class: 'ghost', style: 'text-align:left', text: (i + 1) + '. ' + u.label + ' · ' + new Date(u.at).toLocaleTimeString(), onclick: () => { S().jump(-(H.undo.length - 1 - i)); document.querySelector('.cpr-scrim').remove(); } }))); list.append(PD.h('div', { class: 'cu', style: 'padding:4px 8px', text: '● ' + t('cpro.hist.now') })); H.redo.forEach((u, i) => list.append(PD.h('button', { class: 'ghost dim', style: 'text-align:left', text: '↷ ' + u.label, onclick: () => { S().jump(i + 1); document.querySelector('.cpr-scrim').remove(); } }))); box.append(list); } }); });
  add('edit.cut', 'edit', () => A().copy(true), { when: sel }); add('edit.copy', 'edit', () => A().copy(false), { when: sel }); add('edit.paste', 'edit', () => A().paste(), { when: () => has() && !!(A().clip && A().clip.length) });
  add('edit.duplicate', 'edit', () => A().duplicate(), { when: sel }); add('edit.delete', 'edit', () => { const B = C.beatSel; if (C.ws.active === 'beat' && B && (B.many.size || B.sel != null)) { const n = B.delSel(); U().toast((PD.i18n.lang === 'ka' ? 'წაიშალა: ' : 'Deleted: ') + n, { ms: 1200 }); return; } A().del(); }, { when: () => (C.ws.active === 'beat' && C.beatSel && (C.beatSel.many.size || C.beatSel.sel != null)) || sel() }); add('edit.selectAll', 'edit', () => A().selectAll());
  add('edit.escape', 'edit', () => { U().closePop(); C.sel.clear(); if (C.midi.step.on) C.midi.step.on = false; });
  add('edit.split', 'edit', () => { const evs = C.sel.events().length ? C.sel.events() : P().events.filter(e => e.type === 'audio' && e.trackId === C.sel.track); A().split(evs, E().position()); });
  add('edit.glue', 'edit', () => { const e = C.sel.events()[0]; if (e) A().glue(e); }, { when: sel });
  add('edit.lock', 'edit', () => { const evs = C.sel.events(); const v = !evs.every(e => e.lock); S().tx(v ? 'Lock' : 'Unlock', () => evs.forEach(e => S().set(e.id, { lock: v }))); }, { when: sel });
  add('edit.quantize', 'edit', () => { if (C.quantizeNow) return C.quantizeNow(); const q = PD.store.get('cpro.q', { grid: '1/16', strength: 100 }); const evs = C.sel.events().filter(e => e.type !== 'audio'); if (!evs.length) return U().toast(t('cpro.q.none')); const n = C.quantize(evs, { grid: q.grid || '1/16', strength: (q.strength != null ? q.strength : 100) / 100, swing: (q.swing || 0) / 100 }); U().toast(t('cpro.q.done', { n })); });
  add('edit.unquantize', 'edit', () => { const evs = C.sel.events().length ? C.sel.events() : (S().track(C.sel.track) ? S().of(C.sel.track) : []); const n = C.unquantize(evs); U().toast(t('cpro.q.done', { n })); });
  add('edit.nudgeL', 'edit', () => A().nudge_(-1, false)); add('edit.nudgeR', 'edit', () => A().nudge_(1, false)); add('edit.nudgeLL', 'edit', () => A().nudge_(-1, true)); add('edit.nudgeRR', 'edit', () => A().nudge_(1, true));
  add('edit.timeBase', 'edit', () => { const evs = C.sel.events().filter(e => e.type !== 'audio'); if (!evs.length) return; const to = evs.every(e => e.tb === 'mus') ? 'abs' : 'mus'; S().tx('Time base', () => evs.forEach(e => S().set(e.id, C.ev.toTB(e, to)))); U().toast(to === 'mus' ? t('cpro.i.mus') : t('cpro.i.abs')); }, { when: sel });
  add('edit.fadeIn', 'edit', () => S().tx('Fade in', () => C.sel.events().filter(e => e.type === 'audio').forEach(e => S().set(e.id, { fin: .05 })))); add('edit.fadeOut', 'edit', () => S().tx('Fade out', () => C.sel.events().filter(e => e.type === 'audio').forEach(e => S().set(e.id, { fout: .05 }))));
  add('edit.crossfade', 'edit', () => { const evs = C.sel.events().filter(e => e.type === 'audio').sort((a, b) => C.ev.s(a) - C.ev.s(b)); S().tx('Crossfade', () => evs.forEach(e => { const nx = S().of(e.trackId).find(z => z.type === 'audio' && z.id !== e.id && C.ev.s(z) < C.ev.e(e) && C.ev.s(z) > C.ev.s(e)); if (!nx) return; const ov = C.ev.e(e) - C.ev.s(nx); if (ov > 0) { S().set(e.id, { fout: +ov.toFixed(4) }); S().set(nx.id, { fin: +ov.toFixed(4) }); } else { S().set(e.id, { fout: .02 }); S().set(nx.id, { fin: .02 }); } })); });
  add('edit.loopSel', 'edit', () => { const r = C.sel.range || (sel() ? { a: Math.min(...C.sel.events().map(C.ev.s)), b: Math.max(...C.sel.events().map(C.ev.e)) } : null); if (r) E().setLoop(r.a, r.b, true); });
  /* ---- tracks ---- */
  const addT = (k, o) => () => { const tr = S().tx('Add track', () => S().addTrack(Object.assign({ kind: k, tb: k === 'audio' ? 'abs' : 'mus' }, o || {}))); C.sel.track = tr.id; };
  [['addAudio', 'audio'], ['addChords', 'chords'], ['addRhythm', 'rhythm'], ['addMelody', 'melody'], ['addSolo', 'solo'], ['addLyrics', 'lyrics'], ['addMidi', 'midi'], ['addBus', 'bus'], ['addAux', 'aux']].forEach(([id, k]) => add('track.' + id, 'track', addT(k)));
  const curT = () => S().track(C.sel.track); const tw = () => has() && !!curT();
  add('track.duplicate', 'track', () => { const tr = curT(); S().tx('Duplicate track', () => { const c = C.clone(tr); delete c.id; c.name = (tr.name || tr.kind) + ' 2'; const n = S().addTrack(c, P().tracks.indexOf(tr) + 1); S().of(tr.id).forEach(e => { const z = C.clone(e); delete z.id; z.trackId = n.id; S().add(z); }); }); }, { when: tw });
  add('track.rename', 'track', async () => { const tr = curT(); const n = await U().prompt(ka() ? 'სახელი' : 'Name', tr.name || ''); if (n != null) S().tx('Rename track', () => S().setTrack(tr.id, { name: n })); }, { when: tw });
  add('track.delete', 'track', async () => { const tr = curT(); if (S().of(tr.id).length && !await U().confirm((ka() ? 'წავშალო ტრეკი და მისი ' : 'Delete the track and its ') + S().of(tr.id).length + (ka() ? ' მოვლენა? (Undo შესაძლებელია)' : ' events? (Undo works)'))) return; S().delTrack(tr.id); C.sel.track = null; }, { when: tw });
  add('track.group', 'track', async () => { const tr = curT(); const n = await U().prompt(ka() ? 'ჯგუფის სახელი (ცარიელი — მოხსნა)' : 'Group name (empty removes it)', tr.group || 'A'); if (n != null) S().tx('Group', () => S().setTrack(tr.id, { group: n || null })); }, { when: tw });
  ['mute', 'solo', 'arm', 'lock'].forEach(k => add('track.' + k, 'track', () => { const tr = curT(); const g = tr.group ? P().tracks.filter(x => x.group === tr.group) : [tr]; const v = !tr[k]; g.forEach(x => S().setTrack(x.id, { [k]: v }, { noUndo: k !== 'lock' })); A().paintHeads && A().paintHeads(); }, { when: tw, check: () => !!(curT() || {})[k] }));
  /* ---- audio ---- */
  add('audio.import', 'audio', async () => { const fs = await U().pickFile('audio/*,.wav,.flac,.aif,.aiff,.mp3,.m4a,.ogg,.mid,.midi,.panduri', true); await C.project.openFiles(fs); }, { when: () => true });
  add('audio.record', 'audio', () => C.cmd.run('transport.record')); add('audio.relink', 'audio', async () => { for (const a of P().assets.filter(x => x.missing)) await C.project.relink(a); }); add('audio.settings', 'audio', () => C.openSettings('audio'));
  /* ---- MIDI ---- */
  add('midi.connect', 'midi', async () => { try { const d = await C.midi.connect(); U().toast(d.inputs.length ? d.inputs.map(x => x.name).join(', ') : (ka() ? 'MIDI მოწყობილობა ვერ მოიძებნა — კლავიატურა ან ეკრანის კლავიშები' : 'No MIDI device — use the keyboard or the keys on screen')); } catch (e) { U().toast(ka() ? 'Web MIDI მიუწვდომელია' : 'Web MIDI is not available'); } }, { when: () => true });
  add('midi.typing', 'midi', () => { C.midi.setCfg('keys', !C.midi.cfg.keys); U().toast(C.midi.cfg.keys ? t('cpro.typingOn') : t('cpro.typing') + ' — off'); }, { when: () => true, check: () => C.midi.cfg.keys });
  [['modeRhythm', 'rhythm'], ['modeChord', 'chord'], ['modeMelody', 'melody']].forEach(([id, m]) => add('midi.' + id, 'midi', () => { C.midi.setCfg('mode', m); U().toast('MIDI · ' + m); }, { check: () => C.midi.cfg.mode === m }));
  add('midi.step', 'midi', () => { C.midi.step.on = !C.midi.step.on; U().toast((ka() ? 'Step ჩაწერა: ' : 'Step recording: ') + (C.midi.step.on ? 'on · ' + C.midi.cfg.stepGrid : 'off')); }, { check: () => C.midi.step.on });
  add('midi.capture', 'midi', () => { const n = C.midi.captureTake(); U().toast('Capture · ' + n); }); add('midi.monitor', 'midi', () => C.openSettings('midi'));
  add('midi.import', 'midi', async () => { const [f] = await U().pickFile('.mid,.midi'); if (f) C.project.openFiles([f]); }); add('midi.export', 'midi', () => C.exp.midi());
  /* ---- rhythm ---- */
  const stroke = k => () => { const tr = (curT() && curT().kind === 'rhythm' ? curT() : P().tracks.find(x => x.kind === 'rhythm')); if (!tr) return U().toast(t('cpro.rh.noTrack'));
    if (tr.lock) return U().toast(t('cpro.a.locked'));
    if (C.guideKinds.includes(k)) {
      const guide = C.putGuide(tr, E().position(), k);
      if (guide) {
        C.sel.set([guide.id]);
        A().scrollTo(C.ev.s(guide));
      }
      return;
    }
    const s = A().snap ? A().snap(E().position()) : E().position(), e = S().tx('Stroke', () => S().add({ type: 'rhythm', trackId: tr.id, tb: 'abs', s, d: .12, k, vel: /[DU]/.test(k) ? 112 : 90, src: 'manual' })); C.sel.set([e.id]); C.ed.audition(e); };
  [['down', 'd'], ['up', 'u'], ['downAcc', 'D'], ['upAcc', 'U'], ['rest', 'r'], ['triplet', 't'], ['mute', 'x']].forEach(([id, k]) => add('rhythm.' + id, 'rhythm', stroke(k)));
  add('rhythm.library', 'rhythm', () => U().go('rhythm')); add('rhythm.insert', 'rhythm', id => C.rhythmLib.insert(id || 'lib:kazbeguri', E().position()));
  add('rhythm.expand', 'rhythm', () => { const g = new Set(C.sel.events().map(e => e.grp).filter(Boolean)); S().tx('Expand pattern', () => P().events.filter(e => g.has(e.grp)).forEach(e => S().set(e.id, { grp: undefined, edited: true }))); }, { when: sel });
  /* ---- chords ---- */
  add('chord.add', 'chords', async arg => { let name = typeof arg === 'string' ? arg : arg && arg.name; const s = arg && arg.s != null ? arg.s : E().position(); if (!name) name = await U().prompt(t('cpro.a.chordQ'), 'Em'); if (!name) return; const e = C.placeChord(name, s, arg && arg.track); if (e) { C.sel.set([e.id]); C.ed.audition(e); } });
  add('chord.library', 'chords', () => U().go('chords'));
  add('note.addAt', 'lesson', async () => {
    const p = P(), at = E().position(), picked = curT();
    const tr = picked && ['melody', 'solo'].includes(picked.kind) ? picked : p.tracks.find(track => track.kind === 'melody');
    if (tr?.lock) return U().toast(t('cpro.a.locked'));
    const notes = PD.instrument.profile.strings.map((string, index) => [index + 1, string.label]);
    const string = U().sel(notes, 1);
    const listFrets = () => Array.from({ length: PD.instrument.fretCount + 1 }, (_, f) =>
      [f, f + ' · ' + PD.theory.name(PD.theory.midi(+string.value, f))]);
    const box = PD.h('div', { class: 'col' });
    let fret;
    const refill = () => {
      const next = U().sel(listFrets(), fret?.value || 0);
      const field = U().field(t('cpro.i.fret'), next);
      if (fret) fret.closest('label').replaceWith(field); else box.append(field);
      fret = next;
    };
    string.onchange = refill;
    box.append(U().field(t('cpro.i.str'), string));
    refill();
    const lengths = U().sel([['1/8', '♪ 1/8'], ['1/4', '♩ 1/4'], ['1/2', '𝅗𝅥 1/2'], ['1/1', '𝅝 1/1']], '1/4');
    box.append(U().field(t('cpro.desk.noteLength'), lengths));
    const ok = await U().dialog({
      title: t('cpro.c.note.addAt') + ' · ' + C.fmt(at), body: box,
      buttons: [{ label: t('cpro.cancel'), value: false }, { label: t('cpro.c.note.addAt'), value: true, pri: true }]
    });
    if (!ok || P() !== p || (tr && (!S().track(tr.id) || S().track(tr.id).lock))) return;
    const str = +string.value, f = +fret.value, tick = tm().secondsToTicks(at);
    const duration = tm().ticksToSeconds(tick + C.GRIDS[lengths.value]) - at;
    const e = S().tx('Add note', () => {
      const track = tr || S().addTrack({ kind: 'melody' });
      return S().add({ type: 'note', trackId: track.id, tb: 'abs', s: at, d: duration, m: PD.theory.midi(str, f), str, fret: f, vel: 90 });
    });
    C.sel.track = e.trackId;
    C.sel.set([e.id]);
  });
  add('section.addAt', 'lesson', async () => {
    const p = P(), range = C.sel.range, start = range && range.b > range.a ? range.a : E().position();
    const name = await U().prompt(t('cpro.desk.sectionTitle'), '');
    if (P() !== p || !name?.trim()) return;
    const tick = tm().secondsToTicks(start);
    const next = p.events.filter(e => e.type === 'section' && C.ev.s(e) > start + .001).sort((a, b) => C.ev.s(a) - C.ev.s(b))[0];
    const end = range && range.b > range.a ? range.b : next ? C.ev.s(next) : tm().ticksToSeconds(tick + tm().barAt(tick).len);
    const e = S().tx('Add section', () => S().add({ type: 'section', trackId: '_sections', tb: 'abs', s: start, d: end - start, name: name.trim(), kind: 'phrase' }));
    U().layout.globals = true;
    C.sel.set([e.id]);
  });
  /* ---- tempo ---- */
  add('tempo.add', 'tempo', arg => { if (tm().anchors.length) return U().toast(t('cpro.anchored')); const s = arg && arg.s != null ? arg.s : E().position(), bpm = arg && arg.bpm || Math.round(tm().getTempoAtTime(s)); const T = tm(), tk = T.snapTicks(T.secondsToTicks(s), 'beat'); S().tx('Tempo point', () => S().tempo(M => { M.tempos = M.tempos.filter(x => Math.abs(x.tk - tk) > 1).concat([{ tk, bpm }]).sort((a, b) => a.tk - b.tk); M.tempos[0].tk = 0; M.rebuild(); })); });
  add('tempo.tap', 'tempo', () => C.tapTempo && C.tapTempo());
  add('tempo.setAtPlayhead', 'tempo', async b => { if (typeof b !== 'number') { const v = await U().prompt(t('cpro.a.bpmQ'), Math.round(tm().getTempoAtTime(E().position()))); if (!v) return; b = +v; } if (!(b > 4 && b < 1000)) return; if (tm().anchors.length) return U().toast(t('cpro.anchored'), { ms: 4500 }); const T = tm(), B = T.barAt(T.secondsToTicks(E().position())); S().tx('Tempo ' + b, () => S().tempo(M => { if (B.tk <= 0 || M.tempos.length === 1 && B.bar === 0) M.tempos[M.tempos.findIndex(x => x.tk <= B.tk) >= 0 ? M.tempos.filter(x => x.tk <= B.tk).length - 1 : 0].bpm = b; else M.tempos = M.tempos.filter(x => x.tk !== B.tk).concat([{ tk: B.tk, bpm: b }]).sort((x, y) => x.tk - y.tk); M.rebuild(); })); });
  add('tempo.setSig', 'tempo', async arg => { let v = typeof arg === 'string' ? arg : null; const s = arg && arg.s != null ? arg.s : E().position(); if (!v) v = await U().prompt(t('cpro.sigQ'), (() => { const sg = tm().sigAtTime(s); return sg.num + '/' + sg.den + (sg.groups ? ' ' + sg.groups.join('+') : ''); })()); if (!v) return;
    const m = /^\s*(\d+)\s*\/\s*(\d+)\s*(?:\(?\s*([\d+\s]+)\)?)?\s*$/.exec(v); if (!m || ![1, 2, 4, 8, 16].includes(+m[2])) return U().toast(t('cpro.badSig')); const num = +m[1], den = +m[2], G = m[3] ? m[3].split('+').map(Number).filter(Boolean) : null; if (G && G.reduce((a, b) => a + b, 0) !== num) return U().toast(t('cpro.badSig'));
    const bar = tm().barAt(tm().secondsToTicks(s)).bar; S().tx('Time signature ' + num + '/' + den, () => S().tempo(M => { M.sigs = M.sigs.filter(x => x.bar !== bar).concat([{ bar, num, den, groups: G, manual: true }]).sort((a, b) => a.bar - b.bar); M.sigs[0].bar = 0; M.rebuild(); })); });
  add('beat.anchorPlayhead', 'tempo', kind => { const s = E().position(), T = tm(), sg = T.sigAtTime(s), unit = kind === 'bar' ? 'bar' : T.beatTicks(sg), tk = T.snapTicks(T.secondsToTicks(s), unit); S().tx('Beat anchor', () => S().tempo(M => { if (!M.anchors.length && tk > 0) M.addAnchor(0, M.ticksToSeconds(0)); M.addAnchor(tk, s, { kind: kind === 'bar' ? 'bar' : 'beat' }); })); });
  add('beat.reset', 'tempo', async () => { if (await U().confirm(ka() ? 'Tempo Map-ის განულება? (anchors წაიშლება; Undo შესაძლებელია)' : 'Reset the tempo map? (anchors are removed; Undo works)')) S().tx('Reset tempo map', () => S().tempo(M => M.reset())); });
  add('beat.firstBeat', 'tempo', () => { const s = E().position(), tr = C.transients ? C.transients(s - .1, s + .1) : [], at = tr.length ? tr.reduce((b, x) => Math.abs(x - s) < Math.abs(b - s) ? x : b) : s; S().tx('Correct first beat', () => S().tempo(M => M.addAnchor(0, at, { kind: 'bar' }))); });
  /** free tempo: every beat line drawn in the range (bar-relative, every metre) moves to its transient; locked anchors stay */
  add('beat.freeRange', 'tempo', () => { const r = C.sel.range || { a: E().T.loop.a, b: E().T.loop.b }, T = tm(), tr = C.transients ? C.transients(r.a - .2, r.b + .2) : []; if (!tr.length) return U().toast(ka() ? 'Transient-ები ჯერ არ არის დათვლილი — გახსენი Beat Mapping' : 'No transients yet — open Beat Mapping'); let n = 0, kept = 0;
    const lines = T.getGridPositions(r.a, r.b, 'beat', 5000), locked = new Set(T.anchors.filter(a => a.lock).map(a => Math.round(a.tk)));
    S().tx('Free tempo', () => S().tempo(M => { lines.forEach(q => { if (locked.has(Math.round(q.tk))) { kept++; return; } const want = q.s, near = tr.reduce((b, x) => Math.abs(x - want) < Math.abs(b - want) ? x : b); if (Math.abs(near - want) < 60 / T.tempoAtTicks(q.tk) * .35) { M.addAnchor(q.tk, near, { kind: q.lvl === 0 ? 'bar' : 'beat' }); n++; } }); })); U().toast(n + ' anchors' + (kept ? ' · 🔒 ' + kept : '')); });
  add('marker.add', 'edit', s => { const at = typeof s === 'number' ? s : E().position(), n = P().events.filter(e => e.type === 'marker').length + 1; const e = S().tx('Marker', () => S().add({ type: 'marker', trackId: '_markers', tb: 'abs', s: at, d: 0, name: (ka() ? 'მარკერი ' : 'Marker ') + n })); C.sel.set([e.id]); });
  /* ---- view ---- */
  add('view.focusTime', 'view', () => A().focusTime());
  const wsView = () => { const w = C.ws.get(C.ws.active); return w && w.view ? w.view() : null; };   // an editor with its own view (the Piano Roll) takes the zoom commands while it is open
  add('view.zoomIn', 'view', () => { const z = wsView(); if (z) z.h(1.4); else A().zoomAt(1.4); }); add('view.zoomOut', 'view', () => { const z = wsView(); if (z) z.h(1 / 1.4); else A().zoomAt(1 / 1.4); });
  add('view.zoomSel', 'view', () => { const r = C.sel.range || (sel() ? { a: Math.min(...C.sel.events().map(C.ev.s)), b: Math.max(...C.sel.events().map(C.ev.e)) } : null); if (r) A().zoomTo(r.a, Math.max(r.b, r.a + .05)); });
  add('view.fit', 'view', () => { const z = wsView(); if (z) z.fit(); else A().fit(); }); add('view.fitLoop', 'view', () => A().zoomTo(E().T.loop.a, E().T.loop.b)); add('view.vzoomIn', 'view', () => { const z = wsView(); if (z) z.v(1.25); else A().vzoom(1.25); }); add('view.vzoomOut', 'view', () => { const z = wsView(); if (z) z.v(.8); else A().vzoom(.8); });
  const lay = (k, label, pane) => add('view.' + label, 'view', () => {
    const visible = U().layoutOn(k);
    U().layout[k] = !visible;
    if (pane && U().layout.max) U().layout.max = null;
  }, { check: () => U().layoutOn(k), when: () => true });
  lay('follow', 'follow'); lay('rulerTime', 'rulerTime'); lay('rulerBars', 'rulerBars'); lay('globals', 'globals');
  lay('showLeft', 'browser', true); lay('showRight', 'inspector', true); lay('showBottom', 'editor', true);
  add('view.maxTimeline', 'view', () => { U().layout.max = U().layout.max === 'timeline' ? null : 'timeline'; if (C.ws.active !== 'arrange') U().go('arrange'); }, { check: () => U().layout.max === 'timeline' });
  add('view.maxEditor', 'view', () => { U().layout.max = U().layout.max === 'editor' ? null : 'editor'; if (C.ws.active !== 'arrange') U().go('arrange'); }, { check: () => U().layout.max === 'editor' });
  add('view.fullscreen', 'view', () => { if (document.fullscreenElement) document.exitFullscreen(); else (U().root() || document.documentElement).requestFullscreen().catch(() => {}); }, { when: () => true });
  [['layoutDefault', 'default'], ['layoutEdit', 'edit'], ['layoutMix', 'mix'], ['layoutRecord', 'record']].forEach(([id, n]) => add('view.' + id, 'view', () => U().layoutPreset(n), { when: () => true }));
  add('view.saveLayout', 'view', async () => { const n = await U().prompt(t('cpro.L.save'), 'My layout'); if (n) U().saveLayout(n); }, { when: () => true }); add('view.resetLayout', 'view', () => U().layoutPreset('default'), { when: () => true });
  /* ---- tools ---- */
  ['pointer', 'pencil', 'eraser', 'scissors', 'glue', 'marquee', 'hand', 'zoom', 'fade', 'velocity', 'automation', 'beatmap'].forEach(k => add('tool.' + k, 'tools', () => A().setTool(k), { check: () => A().tool === k }));
  /* ---- workspaces ---- */
  ['arrange', 'rhythm', 'piano', 'chords', 'beat', 'mixer', 'ai', 'sampler', 'lesson', 'export', 'settings'].forEach(id => add('ws.' + id, 'ws', () => id === 'settings' ? C.openSettings() : id === 'export' ? C.openExport() : U().go(id), { label: 'cpro.ws.' + id, check: () => C.ws.active === id }));   // Settings and Export open as windows of their own
  [['ws.beat2', 'beat'], ['ws.mixer2', 'mixer'], ['ws.export2', 'export']].forEach(([id, w]) => add(id, 'ws', () => U().go(w), { label: 'cpro.ws.' + w, hidden: true }));
  /* ---- transport ---- */
  add('transport.toggle', 'transport', () => { if (E().T.starting) return E().cancelStart(); if (E().T.playing) { if (C.midi.Rec.on) C.cmd.run('transport.record'); else if (E().R.on) C.cmd.run('transport.record'); else E().pause(); E().endPass(); } else E().play(); });
  add('transport.start', 'transport', () => { E().seek(E().T.loop.on ? E().T.loop.a : 0); A().scrollTo && A().scrollTo(0); });
  add('transport.stop', 'transport', () => { if (C.midi.Rec.on || E().R.on) return C.cmd.run('transport.record'); E().stop(); E().endPass(); });
  add('transport.rewind', 'transport', () => { const T = tm(), p = E().position(), B = T.barAt(T.secondsToTicks(p) - 1); E().seek(T.ticksToSeconds(B.tk)); });
  add('transport.forward', 'transport', () => { const T = tm(), B = T.barAt(T.secondsToTicks(E().position()) + 1); E().seek(T.ticksToSeconds(B.tk + B.len)); });
  add('transport.loop', 'transport', () => E().setLoop(null, null, !E().T.loop.on), { check: () => E().T.loop.on });
  add('transport.click', 'transport', () => E().setClick(!E().T.click), { check: () => E().T.click, when: () => true });
  add('transport.countIn', 'transport', () => { P().prefs.countIn = P().prefs.countIn ? 0 : 1; C.midi.setCfg('countIn', P().prefs.countIn); U().toast('Count-in · ' + P().prefs.countIn); }, { check: () => !!(P() && P().prefs.countIn) });
  /** Record: MIDI into an armed (or selected) chord / rhythm / melody track, audio into an audio track; again = stop and keep the take */
  add('transport.record', 'transport', async () => {
    if (C.midi.Rec.on) { const n = C.midi.Rec.stop(); E().pause(); U().toast((ka() ? 'ჩაიწერა: ' : 'Recorded: ') + n); return; }
    if (E().R.on) { const r = await E().recStop(); E().pause(); if (!r) return; const a = await E().putBuffer(r.buf, 'Recording ' + new Date().toLocaleTimeString() + '.wav', { role: 'recorded' }); S().tx('Record audio', () => { S().setPath('assets', P().assets.concat([a]), 'assets'); S().add({ type: 'audio', trackId: r.track, tb: 'abs', s: r.at, d: a.dur, asset: a.id, off: 0, gain: 0, src: 'mic', name: a.name }); }); E().sync(); U().toast(t('cpro.recDone', { s: a.dur.toFixed(2) })); return; }
    const armed = P().tracks.find(x => x.arm) || curT(); if (!armed) return U().toast(t('cpro.noRecTrack'));
    if (armed.kind === 'audio') { try { if (!armed.arm) S().setTrack(armed.id, { arm: true }, { noUndo: true }); await E().recStart(armed.id); E().monitor(armed.id, !!armed.mon); if (!E().T.playing) E().play({ countIn: P().prefs.countIn || 0 }); U().toast(t('cpro.recAudio', { t: armed.name || '' })); } catch (e) { U().toast(ka() ? 'მიკროფონზე წვდომა არ არის' : 'No access to the microphone'); } return; }
    C.midi.setCfg('mode', armed.kind === 'rhythm' ? 'rhythm' : armed.kind === 'chords' ? 'chord' : 'melody'); C.sel.track = armed.id; C.midi.Rec.start({ countIn: P().prefs.countIn || 0 });
  });
  /* ---- the rest ---- */
  add('palette.open', 'help', () => U().palette(), { when: () => true }); add('help.shortcuts', 'help', () => C.openSettings('keys'), { when: () => true });
  /** About: what this is and exactly which build runs (to compare two computers or a report with the source) */
  add('help.about', 'help', () => {
    const ua = navigator.userAgent, el = (ua.match(/Electron\/([\d.]+)/) || [])[1], cr = (ua.match(/Chrome\/([\d.]+)/) || [])[1], c = C.eng.raw;
    const rows = [['Build', PD.BUILD || 'dev'], ['Creator Pro', PD.CPRO_BUILD || 'dev'], [K('გარემო', 'Runtime'), (el ? 'Electron ' + el + ' · ' : '') + (cr ? 'Chromium ' + cr : ua.slice(0, 60)) + ' · ' + (navigator.platform || '')], ['Audio', c ? c.sampleRate + ' Hz · ' + Math.round(((c.baseLatency || 0) + (c.outputLatency || 0)) * 1000) + ' ms · ' + c.state : '—'], ['PANDURI VI', C.vi.bankReady().ok + '/' + C.vi.bankReady().n]];
    const txt = rows.map(r => r[0] + ': ' + r[1]).join('\n');
    return U().dialog({ title: 'PANDURI Creator Pro', body: PD.h('div', { class: 'col', style: 'gap:10px;max-width:520px' }, [PD.h('p', { style: 'line-height:1.6;margin:0', text: t('cpro.about') }), PD.h('table', { class: 'cpr-tbl mono', style: 'font-size:11.5px' }, rows.map(r => PD.h('tr', {}, [PD.h('th', { text: r[0], style: 'text-align:left;padding-right:12px' }), PD.h('td', { text: r[1] })])))]), buttons: [{ label: K('ასლი', 'Copy'), run: () => { navigator.clipboard && navigator.clipboard.writeText(txt).catch(() => {}); U().toast('✓'); return false; } }, { label: t('cpro.close'), pri: true }] });
  }, { when: () => true });
  add('lesson.preview', 'lesson', () => C.lesson.preview()); add('lesson.publish', 'lesson', () => C.lesson.publish());
  add('ai.region', 'ai', () => { U().go('ai'); C.ai.run({ scope: 'region' }); }); add('ai.run', 'ai', () => { U().go('ai'); C.ai.run(); });
  add('note.transpose', 'edit', k => { const evs = C.sel.events().filter(e => e.type === 'note'); S().tx('Transpose', () => evs.forEach(e => { if (e.lock) return; const m = e.m + (+k || 0); S().set(e.id, Object.assign({ m, edited: true }, C.ed.tabFor(m, e.str))); })); }, { when: sel, hidden: true });
  /* the finger of the selected notes: T the thumb, 1–4, none */
  ['T', 1, 2, 3, 4, null].forEach(v => add('note.finger' + (v == null ? '0' : v), 'edit', () => C.setFinger(v), { when: sel, label: () => v == null ? t('cpro.pr.fiNone') : t('cpro.pr.fiN', { n: v, name: t('fg.' + v) }) }));
  add('lyrics.splitWords', 'edit', () => C.lesson.splitWords(), { when: sel }); add('lyrics.splitSyl', 'edit', () => C.lesson.splitSyl(), { when: sel });

  /* ================= hide behind the student preview, and the entrance from the app ================= */
  U().hide = () => { const r = U().root(); if (r) r.style.display = 'none'; E().pause(); if (U().inertBehind) U().inertBehind(false); };   // the lesson page in front gets the focus order back
  U().show = () => { const r = U().root(); if (r) r.style.display = ''; if (U().inertBehind) U().inertBehind(true); };
  C.route = (r, w) => {
    if (r !== 'creatorpro') return false;
    if (!C.allowed()) { w.append(PD.h('div', { class: 'cr' }, [PD.h('h1', { text: t('cpro.app') }), PD.h('p', { class: 'notice', text: C.desktop() ? t('cpro.only') : t('cpro.onlyDesk') })])); return true; }
    w.append(PD.h('div', { class: 'cr' }, [PD.h('h1', { text: t('cpro.app') }), PD.h('button', { class: 'btn primary', text: t('cpro.cr.open'), onclick: () => U().open() })])); setTimeout(() => U().open(), 0); return true;
  };
})();
