/* =====================================================================
   PANDURI Creator Pro — the musical editors: Rhythm, Piano Roll +
   Tablature, Chords. Every one of them edits the project's own events
   (a stroke set in the step sequencer is the stroke on the timeline), so
   there is nothing to keep in sync.

   Rhythm   · step sequencer on a window of bars (one stroke per step: a
              second kind on the same step replaces the first and says so),
              the strokes as lanes with free timing, live MIDI recording
              (C ↓ · D ↑ · E pause · F triplet · G ↓! · A ↑! · B ×), the
              pattern library: the teacher's four rhythms with his order and
              accents (their timing he did not give, so it is marked), the
              owner's draft Tushuri, the general strumming patterns, and his
              own patterns.
   Melody   · piano roll and the three-string tablature over the same notes:
              a pitch changed in the roll moves the tab, a fret changed in the
              tab changes the pitch. Panduri range, playability check.
   Chords   · library, events, the fretboard with the computed positions
              (theory.js, A · C♯ · E), the custom chord builder, MIDI chords.
   ===================================================================== */
PD.i18n.add({
  'cpro.pr.m.preview': ['მონიშვნა', 'Select'], 'cpro.pr.m.draw': ['ჩასმა', 'Draw'], 'cpro.pr.m.record': ['ჩაწერა', 'Record'],
  'cpro.pr.m.previewD': ['მონიშნე და გადაიტანე ნოტები, კიდით შეცვალე სიგრძე; კლავიში ან ლადი მხოლოდ ჟღერს', 'Select and move notes, drag an edge to change the length; a key or a fret only sounds'], 'cpro.pr.m.drawD': ['დააჭირე ბადეზე და გადაათრიე მარჯვნივ — ნოტი იმ სიგრძისაა, რამდენზეც გაწელავ. მარჯვენა ღილაკი შლის. კლავიში ან ლადი ნოტს Playhead-ზე სვამს', 'Press on the grid and drag right — the note is as long as you stretch it. The right button deletes. A key or a fret puts a note at the playhead'], 'cpro.pr.m.recordD': ['ჩაწერა რეალურ დროში: MIDI კლავიატურა, ეკრანის პიანინო ან ფანდური', 'Real-time recording: MIDI keyboard, the piano on screen or the panduri'],
  'cpro.pr.neck': ['გრიფი', 'Neck'], 'cpro.pr.tabT': ['ტაბულატურა', 'Tablature'], 'cpro.pr.side': ['პანელი', 'Panel'], 'cpro.pr.recGo': ['● ჩაწერის დაწყება', '● Start recording'], 'cpro.pr.recStop': ['■ ჩაწერის შეჩერება', '■ Stop recording'],
  'cpro.pr.out': ['{n} — ფანდურის დიაპაზონს გარეთაა, პოზიცია არ არსებობს', '{n} — outside the panduri\'s range, no position exists'], 'cpro.pr.at': ['{n} · {s} სიმი · ლადი {f}', '{n} · {s} string · fret {f}'], 'cpro.pr.places': ['{k} ადგილი', '{k} places'],
  'cpro.pr.fi': ['თითი', 'Finger'], 'cpro.pr.fiN': ['თითი {n} · {name}', 'Finger {n} · {name}'], 'cpro.pr.fiNone': ['თითის მოხსნა', 'Remove the finger'], 'cpro.pr.fiPick': ['ჯერ მონიშნე ნოტი', 'Select a note first'], 'cpro.pr.fiOpen': ['ღია სიმს თითი არ სჭირდება', 'An open string needs no finger'], 'cpro.pr.fiLock': ['ნოტი დაბლოკილია', 'The note is locked'],
  'cpro.pr.fiTip': ['მონიშნული ნოტის თითი. თუ არ მიუთითებ, მოსწავლე ავტომატურად შერჩეულ თითს ხედავს.', 'The finger of the selected notes. If you set none, the learner sees one chosen automatically.'], 'cpro.pr.fiType': ['თითი: 1–4 ან T (ცერა) · 0 — მოხსნა · ← → სხვა ნოტი', 'Finger: 1–4 or T (thumb) · 0 — remove · ← → another note'],
  'cpro.pr.moved': ['{n}: ახლა {s} სიმზე, ლადი {f}', '{n}: now on the {s} string, fret {f}'], 'cpro.pr.hint': ['აირჩიე კლავიში ან ლადი', 'Pick a key or a fret'], 'cpro.pr.midi': ['MIDI კლავიატურა', 'MIDI keyboard'],
  'cpro.rh.dockKeys': ['MIDI კლავიატურა და რითმის ნიმუშები', 'MIDI keyboard and rhythm presets'],
  'cpro.rh.title': ['Rhythm Editor', 'Rhythm Editor'], 'cpro.rh.sub': ['Step Sequencer · თავისუფალი დრო · Live ჩაწერა · ზუსტი დრო', 'Step sequencer · free timing · live recording · exact timing'], 'cpro.rh.pattern': ['PATTERN / {n}', 'PATTERN / {n}'], 'cpro.rh.bars': ['ტაქტები', 'Bars'], 'cpro.rh.steps': ['ნაბიჯი ტაქტში', 'Steps per bar'],
  'cpro.rh.moreArt': ['სხვა არტიკულაციები', 'More articulations'], 'cpro.rh.swing': ['Swing', 'Swing'], 'cpro.rh.vel': ['Velocity', 'Velocity'], 'cpro.rh.loop': ['Loop ამ ფანჯარაზე', 'Loop this window'], 'cpro.rh.play': ['Pattern-ის დაკვრა', 'Play the pattern'], 'cpro.rh.clear': ['ხილულის გასუფთავება', 'Clear visible'], 'cpro.rh.restore': ['ორიგინალი დრო', 'Restore timing'],
  'cpro.rh.replaced': ['ნაბიჯი {n}: {a} შეიცვალა {b}-ით (ერთ ადგილას ორი დარტყმა არ შეიძლება)', 'Step {n}: {a} replaced by {b} (two strokes on one step are not allowed)'], 'cpro.rh.noTrack': ['რითმის ტრეკი არ არის — დაამატე.', 'No rhythm track — add one.'], 'cpro.rh.velLane': ['VELOCITY — ზოლები ვერტიკალურად გადაათრიე', 'VELOCITY — drag the bars vertically'],
  'cpro.pr.zoomOut': ['დროის მასშტაბის შემცირება', 'Zoom time out'],
  'cpro.pr.zoomIn': ['დროის მასშტაბის გაზრდა', 'Zoom time in'],
  'cpro.pr.fitNotes': ['ნოტების მორგება', 'Fit notes'],
  'cpro.pr.pitchSize': ['ნოტის ხაზის სიმაღლე', 'Pitch row height'],
  'cpro.pr.hzoom': ['დრო — ჰორიზონტალური zoom (⌘/Ctrl + ბორბალი)', 'Time — horizontal zoom (⌘/Ctrl + wheel)'],
  'cpro.pr.vzoom': ['ნოტები — ვერტიკალური zoom (⌥/Alt + ბორბალი)', 'Pitch — vertical zoom (⌥/Alt + wheel)'],
  'cpro.pr.vzoomIn': ['ნოტის ხაზების გაზრდა', 'Taller pitch rows'], 'cpro.pr.vzoomOut': ['ნოტის ხაზების შემცირება', 'Shorter pitch rows'],
  'cpro.pr.fitAll': ['ყველა ნოტი ეკრანზე — დროშიც და სიმაღლეშიც', 'Every note on screen — in time and in pitch'],
  'cpro.pr.focus': ['გაფართოება', 'Expand'],
  'cpro.pr.exitFocus': ['პანელების დაბრუნება', 'Restore panels'],
  'cpro.pr.audition': ['დაჭერისას', 'On click'], 'cpro.pr.auditionD': ['ნოტის ჩასმისას, გადატანისას და კლავიშზე დაჭერისას ბგერა ისმის — იმდენ ხანს, რამდენსაც ღილაკს უჭერ', 'A note sounds while you draw, move or press it — for as long as you hold the button'],
  'cpro.pr.sound': ['ხმა', 'Sound'], 'cpro.pr.play': ['დაკვრისას', 'On playback'], 'cpro.pr.playD': ['Play-ზე ამ ტრეკის ნოტები PANDURI VI-ით ჟღერს, თითოეული თავისი სიგრძით (სიმის ბგერა ბუნებრივად ქრება ~2.4 წამში)', 'On Play this track’s notes sound on PANDURI VI, each for its own length (a plucked string fades out naturally in about 2.4 s)'],
  'cpro.pr.view': ['ხედი', 'View'], 'cpro.pr.len': ['სიგრძე', 'Length'], 'cpro.pr.lenD': ['ახალი ნოტის სიგრძე. ჩასმისას გადაათრიე მარჯვნივ — რამდენიც გინდა; ბოლოს გამოყენებული სიგრძე დამახსოვრდება', 'Length of a new note. Drag right while drawing to make it as long as you like; the last length used is remembered'], 'cpro.pr.lenBar': ['1 ტაქტი', '1 bar'], 'cpro.pr.lenGrid': ['ბადე (Snap)', 'Grid (snap)'],
  'cpro.pr.open': ['Piano Roll-ში გახსნა', 'Open in Piano Roll'],
  'cpro.pr.typing': ['კლავიატურით დაკვრა', 'Play with computer keys'],
  'cpro.rh.roll': ['Rhythm Piano Roll — თავისუფალი დრო', 'Rhythm piano roll — free timing'], 'cpro.rh.live': ['MIDI KEYBOARD / Rhythm mode', 'MIDI KEYBOARD / Rhythm mode'], 'cpro.rh.connect': ['MIDI-ს დაკავშირება', 'Connect MIDI'], 'cpro.rh.record': ['ჩაწერა', 'Record performance'], 'cpro.rh.stopRec': ['ჩაწერის შეწყვეტა', 'Stop recording'],
  'cpro.rh.take': ['ჩაწერის რეჟიმი', 'Take mode'], 'cpro.rh.overdub': ['Overdub (ემატება)', 'Overdub (adds)'], 'cpro.rh.replace': ['Replace (ცვლის მონაკვეთში)', 'Replace (in the recorded stretch)'], 'cpro.rh.countIn': ['Count-in (ტაქტი)', 'Count-in (bars)'], 'cpro.rh.autoQ': ['Auto Quantize', 'Auto quantize'], 'cpro.rh.keysHint': ['კომპიუტერის კლავიშები: A S D F G H J (ჩართე „მუსიკალური ბეჭდვა" — ⌘⇧K)', 'Computer keys: A S D F G H J (turn on “musical typing” — ⌘⇧K)'],
  'cpro.rh.pauseNote': ['პაუზის კლავიში (E) პაუზას წერს და ჩაწერილს არასდროს შლის. წაშლა მხოლოდ Replace რეჟიმში ან ხელით.', 'The pause key (E) writes a pause and never deletes what was recorded. Deleting happens only in Replace mode or by hand.'],
  'cpro.q.title': ['Quantization', 'Quantization'], 'cpro.q.grid': ['Grid', 'Grid'], 'cpro.q.strength': ['Strength', 'Strength'], 'cpro.q.swing': ['Swing', 'Swing'], 'cpro.q.offset': ['Timing offset (ms)', 'Timing offset (ms)'], 'cpro.q.human': ['Humanize (± ms)', 'Humanize (± ms)'], 'cpro.q.len': ['სიგრძეც', 'Note length too'],
  'cpro.q.vel': ['Velocity-ის გათანაბრება', 'Even out velocity'], 'cpro.q.scope': ['რას', 'What'], 'cpro.q.sel': ['მონიშნულს', 'Selected events'], 'cpro.q.track': ['მთელ ტრეკს', 'Entire track'], 'cpro.q.region': ['მონიშნულ მონაკვეთს', 'Selected range'], 'cpro.q.rel': ['ფარდობითი დროის შენარჩუნება', 'Preserve relative timing'],
  'cpro.q.do': ['Quantize', 'Quantize'], 'cpro.q.undo': ['ორიგინალზე დაბრუნება', 'Restore original'], 'cpro.q.listen': ['მოსმენა', 'Listen'], 'cpro.q.orig': ['ორიგინალი შესრულება', 'Original performance'], 'cpro.q.quant': ['Quantized', 'Quantized'], 'cpro.q.note': ['ცვალებად Tempo Map-ზე მუშაობს. ორიგინალი დრო ყოველ მოვლენაში ინახება — ნებისმიერ დროს დაბრუნდება. 50–70% ფოლკლორის ბუნებრივ დროს ინარჩუნებს.', 'Works on a moving tempo map. Every event keeps its original timing — it can always come back. 50–70 % keeps the folk timing natural.'],
  'cpro.q.done': ['Quantize: {n} მოვლენა', 'Quantized {n} events'], 'cpro.q.none': ['აირჩიე მოვლენები ან ტრეკი', 'Select events or a track'],
  'cpro.art.title': ['არტიკულაცია', 'Articulation'], 'cpro.lib.title': ['რითმების ბიბლიოთეკა', 'Rhythm library'], 'cpro.lib.teacher': ['მასწავლებლის', 'Teacher'], 'cpro.lib.general': ['ზოგადი', 'General'], 'cpro.lib.draft': ['დაუდასტურებელი', 'Unconfirmed'], 'cpro.lib.custom': ['ჩემი', 'Mine'],
  'cpro.lib.insert': ['ჩასმა', 'Insert'], 'cpro.lib.insertTip': ['Playhead-ზე, არსებულს ემატება', 'At the playhead, added to what is there'], 'cpro.lib.replace': ['მონაკვეთის ჩანაცვლება', 'Replace range'], 'cpro.lib.replaceTip': ['Playhead-იდან Pattern-ის სიგრძეზე (× გამეორება) არსებული დარტყმები იცვლება; დაბლოკილი რჩება', 'From the playhead over the pattern’s length (× repeat) the strokes there are replaced; locked ones stay'], 'cpro.lib.append': ['ბოლოში დამატება', 'Append'], 'cpro.lib.appendTip': ['ტრეკის ბოლო დარტყმის შემდეგი ტაქტიდან', 'From the bar after the track’s last stroke'], 'cpro.lib.preview': ['მოსმენა', 'Preview'], 'cpro.lib.previewTip': ['მხოლოდ მოსმენა ამ ტემპით — პროექტი არ იცვლება', 'Listen only, at this tempo — the project is not changed'], 'cpro.lib.removed': ['ჩანაცვლდა {n}', 'replaced {n}'], 'cpro.lib.save': ['ფანჯრის შენახვა Pattern-ად', 'Save the window as a pattern'], 'cpro.lib.saveSel': ['მონიშნულის შენახვა Pattern-ად', 'Save the selection as a pattern'], 'cpro.lib.times': ['გამეორება', 'Repeat'], 'cpro.lib.bpm': ['მოსმენის ტემპი', 'Listening tempo'], 'cpro.lib.cat': ['კატეგორია', 'Category'],
  'cpro.lib.timing': ['რიგი და აქცენტები — მასწავლებლის. დრო მას არ მოუცია: აპის ნაგულისხმევი თანაბარი ნაბიჯებია — შეასწორე და დაადასტურე.', 'Order and accents are the teacher\'s. He did not give the timing: these are the app\'s default even steps — correct and confirm them.'],
  'cpro.lib.drafttxt': ['მფლობელის აღწერა, მასწავლებლის დადასტურების გარეშე (draft).', 'The owner\'s description, not confirmed by the teacher (draft).'], 'cpro.lib.gen': ['ზოგადი რითმი (გიტარა / პოპულარული მუსიკა) — არა ფანდურის ტრადიცია.', 'A general strumming pattern (guitar / popular music) — not a panduri tradition.'], 'cpro.lib.inserted': ['ჩაისვა: {n} დარტყმა', 'Inserted: {n} strokes'],
  'cpro.pr.title': ['Piano Roll + ტაბულატურა', 'Piano Roll + Tablature'], 'cpro.pr.sub': ['ერთი და იგივე ნოტები ორ ხედში · A · C♯ · E · 17 ლადი', 'The same notes in two views · A · C♯ · E · 17 frets'], 'cpro.pr.range': ['ფანდურის დიაპაზონი', 'Panduri range'], 'cpro.pr.scale': ['გამის ჩვენება', 'Scale'], 'cpro.pr.chordHl': ['აკორდის ბგერები', 'Chord tones'], 'cpro.pr.ghost': ['Ghost notes', 'Ghost notes'],
  'cpro.pr.tools': ['ნოტების ხელსაწყოები', 'Note tools'], 'cpro.pr.legato': ['Legato', 'Legato'], 'cpro.pr.human': ['Humanize', 'Humanize'], 'cpro.pr.arp': ['Arpeggiator (აკორდებიდან)', 'Arpeggiator (from the chords)'], 'cpro.pr.repeat': ['Note repeat', 'Note repeat'], 'cpro.pr.fit': ['ფანდურზე მორგება', 'Fit to the panduri'], 'cpro.pr.autotab': ['ავტომატური ტაბულატურა', 'Automatic tablature'],
  'cpro.pr.tab': ['ტაბულატურა / სამი სიმი', 'Tablature / three strings'], 'cpro.pr.tabHint': ['დააჭირე ციფრს და ჩაწერე ლადი · ციფრის ქვეშ რგოლს — თითი · ↑↓ სიმი · Alt+დაჭერა — ტექნიკა', 'Click a number and type the fret · the ring under it — the finger · ↑↓ string · Alt+click — technique'], 'cpro.pr.valid': ['Playability Validator', 'Playability validator'], 'cpro.pr.ok': ['ყველა ნოტი ფანდურზე იკვრება.', 'Every note is playable on the panduri.'],
  'cpro.pr.v.range': ['{t} · {n}: ფანდურის დიაპაზონს გარეთაა — ვერ დაიკვრება', '{t} · {n}: outside the panduri’s range — cannot be played'], 'cpro.pr.v.fret': ['{t} · {n}: ლადი {f} არ არსებობს (0–{k})', '{t} · {n}: fret {f} does not exist (0–{k})'], 'cpro.pr.v.untab': ['{t} · {n}: იკვრება, მაგრამ სიმი და ლადი ჯერ არ არის მითითებული', '{t} · {n}: playable, but string and fret are not set yet'], 'cpro.pr.v.half': ['{t} · {n}: მითითებულია მხოლოდ სიმი ან მხოლოდ ლადი', '{t} · {n}: only the string or only the fret is set'], 'cpro.pr.v.str': ['{t} · {n}: სიმი {s} არ არსებობს (1–{k})', '{t} · {n}: string {s} does not exist (1–{k})'], 'cpro.pr.v.mismatch': ['{t}: სიმი {s}, ლადი {f} = {p}, ნოტი კი {n}-ია', '{t}: string {s}, fret {f} = {p}, but the note is {n}'], 'cpro.pr.okAll': ['ყველა ნოტი ფანდურზე იკვრება და ყველას აქვს სიმი და ლადი.', 'Every note is playable on the panduri and has a string and fret.'], 'cpro.pr.sumE': ['{n} შეცდომა', '{n} errors'], 'cpro.pr.sumW': ['{n} გაფრთხილება', '{n} warnings'], 'cpro.pr.sumU': ['{n} ნოტს ტაბულატურა აკლია', '{n} notes without tablature'], 'cpro.pr.fixTab': ['დაუნიშნავებს ავტომატური ტაბულატურა', 'Auto tab for the unset ones'], 'cpro.pr.v.same': ['{t}: ორი ნოტი ერთ სიმზე ერთდროულად', '{t}: two notes on one string at once'], 'cpro.pr.v.many': ['{t}: {k} ბგერა ერთდროულად (სიმი 3-ია)', '{t}: {k} notes at once (3 strings)'], 'cpro.pr.v.stretch': ['{t}: თითების გაშლა {d} ლადი', '{t}: a stretch of {d} frets'], 'cpro.pr.v.jump': ['{t}: დიდი ნახტომი ({d} ლადი) — შეამოწმე თითები', '{t}: a big jump ({d} frets) — check the fingering'],
  'cpro.pr.live': ['Live ჩაწერა', 'Live recording'], 'cpro.pr.melodyMode': ['Melody MIDI რეჟიმი', 'Melody MIDI mode'], 'cpro.pr.step': ['Step ჩაწერა', 'Step recording'], 'cpro.pr.noTrack': ['მელოდიის ტრეკი არ არის — დაამატე.', 'No melody track — add one.'],
  'cpro.ch.title': ['Chord Editor', 'Chord Editor'], 'cpro.ch.sub': ['ჰარმონია · ფანდურის ყელი · მოსმენა და დასმა', 'Harmony · the fingerboard · audition & placement'], 'cpro.ch.lib': ['აკორდების ბიბლიოთეკა / Playhead-ზე დასმა', 'Chord library / place at playhead'], 'cpro.ch.events': ['აკორდები', 'Chord events'], 'cpro.ch.fret': ['ფანდურის ყელი / {c}', 'Fretboard / {c}'],
  'cpro.ch.builder': ['Custom Chord Builder', 'Custom chord builder'], 'cpro.ch.builderHint': ['დააჭირე ყელზე: სიმი და ლადი. Alt+დაჭერა — სიმი არ იკვრება.', 'Click the board: string and fret. Alt+click — the string is not played.'], 'cpro.ch.detected': ['ამოცნობილი: {n}', 'Recognised: {n}'], 'cpro.ch.useSel': ['მონიშნულ აკორდზე', 'Use for the selected chord'], 'cpro.ch.addHere': ['Playhead-ზე დამატება', 'Add at playhead'],
  'cpro.ch.midi': ['აკორდი / MIDI', 'Chord / MIDI'], 'cpro.ch.window': ['ამოცნობის ფანჯარა (ms)', 'Recognition window (ms)'], 'cpro.ch.hold': ['Chord Hold (გაშვებამდე)', 'Chord hold (until released)'], 'cpro.ch.latch': ['Chord Latch (შემდეგ აკორდამდე)', 'Chord latch (until the next chord)'], 'cpro.ch.last': ['ბოლო დაკრული', 'Last played'], 'cpro.ch.computed': ['პოზიციები გამოთვლილია A · C♯ · E წყობიდან (theory.js) და მასწავლებლის თითების წესით. მასწავლებლის დადასტურებული ფორმები (თუ არის) პირველია.', 'Positions are computed from the A · C♯ · E tuning (theory.js) with the teacher\'s fingering rule. The teacher\'s confirmed shapes (where there are) come first.'],
  'cpro.ch.audition': ['▶ მოსმენა', '▶ Audition'], 'cpro.ch.locate': ['Locate', 'Locate'], 'cpro.ch.edit': ['Edit', 'Edit'], 'cpro.ch.inKey': ['ტონალობაში ({k})', 'In the key ({k})']
});
PD.cpro = PD.cpro || {};
(() => {
  const C = PD.cpro, h = PD.h, t = (k, v) => PD.i18n.t(k, v), S = () => C.store, E = () => C.eng, U = () => C.ui, ka = () => PD.i18n.lang === 'ka', tm = () => C.tm, P = () => S().P;
  const firstOf = k => P() && (P().tracks.find(x => x.id === C.sel.track && k.includes(x.kind)) || P().tracks.find(x => k.includes(x.kind)));
  const dockApi = C.dockApi = new WeakMap();   // the editor dock reads frame / unmount of what a workspace put in it

  /* ================= the rhythm pattern library ================= */
  const L = C.rhythmLib = {
    builtIn() {
      const out = [], from = (R, src) => { const dur = R.timing && R.timing.durations && R.timing.durations.length === R.strokes.length ? R.timing.durations : R.strokes.map(() => 1); let at = 0;
        const strokes = R.strokes.map((s, i) => { const x = { tk: Math.round(at * C.PPQ), dk: Math.round(Math.max(.25, dur[i]) * C.PPQ * .9), k: s.direction === 'up' ? (s.accent ? 'U' : 'u') : (s.accent ? 'D' : 'd'), vel: s.accent ? 112 : 88 }; at += dur[i]; return x; });
        if (R.rest && R.rest.after != null) { const i = R.rest.after, s0 = strokes[i]; if (s0) strokes.push({ tk: Math.round(s0.tk + (R.rest.frac || .5) * (dur[i] || 1) * C.PPQ), dk: 60, k: 'r', vel: 0 }); }
        out.push({ id: 'lib:' + R.id, name: R.name, src, strokes, lenTk: Math.round(at * C.PPQ), sig: R.meter ? { num: R.meter.beats, den: R.meter.unit, groups: R.meter.groups } : null, bpm: R.timing ? R.timing.bpm : 90, unconfirmed: src === 'teacher' && (!R.timing || R.timing.src === 'default'), draft: src === 'draft', usage: R.usage }); };
      try { (PD.curriculum.rhythms() || []).forEach(R => from(R, R.source === 'teacher' ? 'teacher' : 'draft')); (PD.curriculum.regionalRhythms ? PD.curriculum.regionalRhythms() : []).forEach(R => from(R, 'draft')); (PD.curriculum.commonRhythms() || []).forEach(R => from(R, 'general')); } catch (e) { console.warn('rhythm library', e); }
      return out;
    },
    mine: () => PD.store.get('cpro.patterns', []),
    all() { return L.builtIn().concat(L.mine().map(x => Object.assign({ src: 'custom' }, x))); },
    get: id => L.all().find(x => x.id === id),
    saveMine(list) { PD.store.set('cpro.patterns', list); },
    /** the strokes of a window (or the selection) → a pattern of my own */
    async save(evs, name) {
      if (!evs.length) return null; const t0 = Math.min(...evs.map(e => tm().secondsToTicks(C.ev.s(e)))), B = tm().barAt(t0), endTk = Math.max(...evs.map(e => tm().secondsToTicks(C.ev.e(e))));
      const lenBars = Math.max(1, Math.ceil((endTk - B.tk) / B.len - 1e-6)), sg = B.sig;
      const pat = { id: 'my:' + C.uid('p'), name: { ka: name, en: name }, cat: '', created: Date.now(), sig: { num: sg.num, den: sg.den, groups: sg.groups || null }, lenTk: lenBars * B.len, strokes: evs.map(e => ({ tk: Math.round(tm().secondsToTicks(C.ev.s(e)) - B.tk), dk: Math.round(tm().secondsToTicks(C.ev.e(e)) - tm().secondsToTicks(C.ev.s(e))), k: e.k, vel: e.vel, str: e.str || undefined, n: e.n || undefined, rate: e.rate || undefined, dir: e.dir || undefined, acc: e.acc || undefined })).sort((a, b) => a.tk - b.tk) };
      L.saveMine(L.mine().concat([pat])); return pat;
    },
    /** a pattern → strokes on a rhythm track (musical time: they follow the tempo map), repeated n times; one undo step */
    /** a pattern → strokes on a rhythm track (musical time: they follow the tempo map), repeated n times; one undo step.
        mode 'insert' — at the playhead, added to what is there; 'replace' — what is in that range is removed first (locked
        strokes stay, and nothing is put on top of them); 'append' — from the bar after the track's last stroke. */
    insert(id, s, trackId, reps, mode) {
      const R = L.get(id); if (!R) return 0; const tr = (trackId && S().track(trackId)) || firstOf(['rhythm']); if (!tr) { U().toast(t('cpro.rh.noTrack')); return 0; }
      mode = mode || 'insert'; const own = S().of(tr.id).filter(e => e.type === 'rhythm'); let start;
      if (mode === 'append') { const end = own.length ? Math.max(...own.map(e => tm().secondsToTicks(C.ev.e(e)))) : tm().secondsToTicks(E().position()), B = tm().barAt(end - 1); start = end <= B.tk + .5 ? B.tk : B.tk + B.len; }
      else start = tm().secondsToTicks(C.arr.snap ? C.arr.snap(s != null ? s : E().position()) : (s || 0));
      const grp = C.uid('g'), len = R.lenTk || C.PPQ * 4; let n = 0, removed = 0, kept = 0; reps = Math.max(1, reps || 1); const endTk = start + reps * len;
      const inR = e => { const a = tm().secondsToTicks(C.ev.s(e)); return a >= start - .5 && a < endTk - .5; }, locked = own.filter(e => e.lock && inR(e));
      S().tx((mode === 'replace' ? 'Replace with pattern · ' : mode === 'append' ? 'Append pattern · ' : 'Insert pattern · ') + PD.i18n.pick(R.name), () => {
        if (mode === 'replace') own.forEach(e => { if (!inR(e)) return; if (e.lock) { kept++; return; } S().del(e.id); removed++; });
        for (let r = 0; r < reps; r++) R.strokes.forEach(x => { const tk = start + r * len + x.tk; if (mode === 'replace' && locked.some(e => Math.abs(tm().secondsToTicks(C.ev.s(e)) - tk) < C.PPQ / 8)) return; S().add({ type: 'rhythm', trackId: tr.id, tb: 'mus', tk, dk: Math.max(20, x.dk || C.PPQ / 4), k: x.k, vel: x.vel || 90, str: x.str || null, n: x.n, rate: x.rate, dir: x.dir, acc: x.acc, src: 'preset', grp, pattern: R.id, unconfirmed: !!R.unconfirmed || !!R.draft }); n++; }); });
      U().toast(t('cpro.lib.inserted', { n }) + (removed ? ' · ' + t('cpro.lib.removed', { n: removed }) : '') + (kept ? ' · 🔒 ' + kept : '') + ' · ' + tm().fmtBBT(tm().ticksToSeconds(start)) + (R.unconfirmed ? ' · ⚠ ' + t('cpro.b.unconf') : '')); return n;
    },
    /** hear a pattern at a tempo of its own (the project is not touched) */
    preview(id, bpm, chord) {
      const R = L.get(id); if (!R) return; const c = E().ctx, t0 = c.currentTime + .08, k = 60 / (bpm || R.bpm || 90) / C.PPQ, dest = E().dest((firstOf(['rhythm']) || { id: 'master' }).id), fr = chord || (C.voicingsOf('Am')[0] || {}).frets || [0, 0, 0];
      for (let r = 0; r < 2; r++) R.strokes.forEach(x => C.expandStroke({ k: x.k, tb: 'abs', s: 0, d: (x.dk || 240) * k, vel: x.vel, n: x.n, rate: x.rate, dir: x.dir, acc: x.acc }).forEach(st => st.rest ? C.vi.damp(c, dest, t0 + (r * R.lenTk + x.tk) * k) : C.vi.strum(c, dest, { frets: fr, dir: st.dir, vel: st.vel, acc: st.acc, art: st.art, when: t0 + (r * R.lenTk + x.tk) * k + st.s, dur: 1.4 })));
    }
  };

  /* ================= a lanes canvas: rhythm lanes or piano keys ================= */
  /** o: { lanes: [{ key, label, color }], laneOf(e), events(), create(lane, s, dur), move(e, s, lane), resize(e, end), piano: bool, laneH, velocity: bool, decorate(g, lane, y, h) } */
  function Roll(host, o) {
    const wrap = h('div', { style: 'position:relative;display:flex;flex-direction:column;height:100%;min-height:0' }), top = h('div', { style: 'flex:1;display:grid;grid-template-columns:' + (o.keysW || 96) + 'px 1fr;min-height:0;overflow-y:auto;overflow-x:hidden', class: 'roll' });
    const keys = h('div', { style: 'position:relative;border-right:1px solid var(--line);background:#121215' }), lanesBox = h('div', { style: 'position:relative' }), cv = h('canvas', { style: 'position:sticky;top:0;display:block' }), vel = o.velocity ? h('canvas', { style: 'display:block;height:56px;border-top:1px solid var(--line);margin-left:' + (o.keysW || 96) + 'px;cursor:ns-resize' }) : null, vhd = vel && o.velResize ? h('div', { class: 'pr-vhd', title: PD.i18n.lang === 'ka' ? 'Velocity lane — გადაათრიე სიმაღლის შესაცვლელად' : 'Velocity lane — drag to resize' }) : null, kcv = o.pianoKeys ? h('canvas', { style: 'display:block;cursor:pointer;touch-action:none' }) : null;
    let VH = (o.velH && o.velH()) || 56;
    const ruler = o.rowLabels ? h('canvas', { class: 'pr-time', 'aria-label': t('cpro.tr.time') }) : null;
    if (ruler) wrap.append(ruler);
    lanesBox.append(cv); top.append(keys, lanesBox); wrap.append(top); if (vhd) wrap.append(vhd); if (vel) wrap.append(vel);
    const hb = o.hbar ? h('div', { class: 'pr-hb' }) : null, HB = hb ? 30 : 0; if (hb) wrap.append(hb); let lhF = 0;
    host.append(wrap);
    const g = cv.getContext('2d'), vg = vel && vel.getContext('2d'); let W = 100, H = 100, dpr = 1, dirty = true, drag = null;
    const V = { x0: o.x0 != null ? o.x0 : Math.max(0, E().position() - 1), pps: o.pps || 120 }; const LH = () => typeof o.laneH === 'function' ? o.laneH() : o.laneH || 18, total = () => o.lanes().length * LH();
    const xOf = s => (s - V.x0) * V.pps, sOf = x => V.x0 + x / V.pps, snap = (s, free) => (C.arr && C.arr.snap) ? C.arr.snap(s, { free }) : s;
    /* a real vertical piano: white keys share the octave as on the instrument (C–E in 5 semitones, F–B in 7), black keys over their own row */
    const WSPAN = { 0: [0, 5 / 3], 2: [5 / 3, 10 / 3], 4: [10 / 3, 5], 5: [5, 6.75], 7: [6.75, 8.5], 9: [8.5, 10.25], 11: [10.25, 12] }, BLACK = [1, 3, 6, 8, 10];
    function drawKeys() {
      const lanes = o.lanes(), lh = LH(), kw = o.keysW || 96, Ht = total(), mTop = lanes[0].m, mBot = lanes[lanes.length - 1].m, yU = u => (mTop + 1 - u) * lh, st = o.keyState ? o.keyState() : {}, lit = st.lit || new Set(), sel = st.sel || new Set(), sc = st.scale;
      if (kcv.parentNode !== keys) { keys.innerHTML = ''; keys.append(kcv); }
      kcv.width = kw * dpr; kcv.height = Ht * dpr; kcv.style.width = kw + 'px'; kcv.style.height = Ht + 'px'; const k = kcv.getContext('2d'); k.setTransform(dpr, 0, 0, dpr, 0, 0); k.fillStyle = '#0B0B0D'; k.fillRect(0, 0, kw, Ht);
      for (let m = mBot; m <= mTop; m++) { const p = m % 12; if (BLACK.includes(p)) continue; const b = m - p, y0 = yU(b + WSPAN[p][1]), y1 = yU(b + WSPAN[p][0]), on = lit.has(m), sl = sel.has(m);
        const gr = k.createLinearGradient(0, 0, kw, 0); gr.addColorStop(0, on ? '#F6CF9F' : sl ? '#E9BE8F' : '#E9E5DC'); gr.addColorStop(.85, on ? '#EDB884' : sl ? '#D9A673' : '#F7F4EE'); gr.addColorStop(1, on ? '#D99E66' : sl ? '#C38D5C' : '#CFCAC0'); k.fillStyle = gr; k.fillRect(0, y0 + .5, kw - 1, y1 - y0 - 1);
        k.fillStyle = 'rgba(0,0,0,.28)'; k.fillRect(0, y1 - 1, kw - 1, 1);
        if (!o.rowLabels && p === 0) { k.fillStyle = on || sl ? '#3A2414' : '#6B6760'; k.font = '600 9.5px var(--mono), monospace'; k.textAlign = 'right'; k.textBaseline = 'middle'; k.fillText(PD.theory.name(m), kw - 5, (y0 + y1) / 2); k.textAlign = 'left'; }
        if (!o.rowLabels && sc && sc.has(p)) { k.fillStyle = 'rgba(169,114,74,.55)'; k.beginPath(); k.arc(kw - (p === 0 ? 30 : 8), (y0 + y1) / 2, 2, 0, 7); k.fill(); } }
      for (let m = mBot; m <= mTop; m++) { const p = m % 12; if (!BLACK.includes(p)) continue; const y0 = yU(m + 1) + 1, hh = lh - 2, bw = kw * .6, on = lit.has(m), sl = sel.has(m);
        k.fillStyle = 'rgba(0,0,0,.45)'; k.fillRect(0, y0 + 1.5, bw + 2, hh);
        const gr = k.createLinearGradient(0, 0, bw, 0); gr.addColorStop(0, on ? '#E2A86F' : sl ? '#B57D4E' : '#2A2A2E'); gr.addColorStop(.8, on ? '#F3C89E' : sl ? '#CF9764' : '#141416'); gr.addColorStop(1, on ? '#C88A55' : sl ? '#9E6A40' : '#060607'); k.fillStyle = gr; k.fillRect(0, y0, bw, hh);
        k.fillStyle = 'rgba(255,255,255,.10)'; k.fillRect(2, y0 + 1, bw - 6, 1.2); }
      if (o.rowLabels) lanes.forEach((ln, i) => {
        const y = i * lh;
        k.fillStyle = lit.has(ln.m) ? '#E5B385' : sel.has(ln.m) ? '#C89265' : ln.black ? '#1D1C1B' : '#2F2E2D';
        k.fillRect(kw - 34, y, 34, lh - 1);
        k.fillStyle = lit.has(ln.m) || sel.has(ln.m) ? '#20130C' : '#F5F1EA';
        k.font = '600 ' + C.clamp(lh - 4, 7, 11) + 'px ui-monospace, monospace'; k.textAlign = 'center'; k.textBaseline = 'middle';
        if (lh >= 11 || ln.m % 12 === 0) k.fillText(PD.theory.name(ln.m), kw - 17, y + lh / 2);
      });
      lanes.forEach((ln, i) => { if (ln.mark) { k.globalAlpha = .7; k.fillStyle = ln.mark; k.fillRect(0, i * lh + 1, 2, lh - 2); k.globalAlpha = 1; } });
    }
    function keyAt(y, x) { const lanes = o.lanes(), lh = LH(), mTop = lanes[0].m, u = mTop + 1 - y / lh, m0 = C.clamp(Math.floor(u), lanes.at(-1).m, mTop); if (o.rowLabels && x >= (o.keysW || 96) - 34) return m0; if (BLACK.includes(((m0 % 12) + 12) % 12) && x < (o.keysW || 96) * .6) return m0; for (let m = m0 - 2; m <= m0 + 2; m++) { const p = ((m % 12) + 12) % 12; if (BLACK.includes(p)) continue; const b = m - p; if (u >= b + WSPAN[p][0] && u < b + WSPAN[p][1]) return m; } return m0; }
    if (kcv) { const held = new Map(); kcv.addEventListener('pointerdown', ev => { ev.preventDefault(); kcv.setPointerCapture(ev.pointerId); const m = keyAt(ev.offsetY, ev.offsetX); held.set(ev.pointerId, m); if (o.onKey) o.onKey(m, true, Math.round(50 + 77 * C.clamp(ev.offsetX / (o.keysW || 96), 0, 1))); });
      kcv.addEventListener('pointermove', ev => { if (!held.has(ev.pointerId)) return; const m = keyAt(ev.offsetY, ev.offsetX), was = held.get(ev.pointerId); if (m === was) return; held.set(ev.pointerId, m); if (o.onKey) { o.onKey(was, false); o.onKey(m, true, 90); } });
      const up = ev => { const m = held.get(ev.pointerId); if (m == null) return; held.delete(ev.pointerId); if (o.onKey) o.onKey(m, false); }; kcv.addEventListener('pointerup', up); kcv.addEventListener('pointercancel', up); kcv.addEventListener('lostpointercapture', up); }
    function paintKeys() { if (kcv) { keys.style.height = total() + 'px'; lanesBox.style.height = total() + 'px'; drawKeys(); return; } keys.innerHTML = ''; keys.style.height = total() + 'px'; lanesBox.style.height = total() + 'px'; o.lanes().forEach((ln, i) => { const k = h('div', { style: 'position:absolute;left:0;right:0;top:' + i * LH() + 'px;height:' + LH() + 'px;display:flex;align-items:center;padding:0 6px;font:11px system-ui,-apple-system,sans-serif;border-bottom:1px solid #1D1D21;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;' + (ln.black ? 'background:#0E0E10;color:#9A9AA3' : 'background:#17171A;color:#E2E2E6') + (ln.mark ? ';box-shadow:inset 3px 0 0 ' + ln.mark : ''), text: ln.label, title: ln.label }); k.onpointerdown = () => o.preview && o.preview(ln); keys.append(k); }); }
    function paintRuler() {
      if (!ruler) return;
      const ctx = ruler.getContext('2d'), kw = o.keysW || 96;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#1F1E1D'; ctx.fillRect(0, 0, kw + W, 24);
      ctx.fillStyle = '#C8C5CF'; ctx.font = '11px ui-monospace,monospace';
      ctx.fillText(t('cpro.tr.time'), 7, 15, kw - 12);
      const step = [0.01, .025, .05, .1, .25, .5, 1, 2, 5, 10, 30, 60].find(v => v * V.pps > 78) || 120;
      for (let s = Math.ceil(V.x0 / step) * step; s <= sOf(W); s += step) {
        const x = kw + xOf(s);
        ctx.fillRect(x, 18, 1, 6);
        ctx.fillText(C.fmt(s), x + 4, 15);
      }
    }
    if (ruler) ruler.addEventListener('pointerdown', ev => {
      if (ev.button === 0 && ev.offsetX >= (o.keysW || 96)) E().seek(snap(sOf(ev.offsetX - (o.keysW || 96)), ev.altKey));
    });
    function resize() { dpr = devicePixelRatio || 1; W = Math.max(50, top.clientWidth - (o.keysW || 96)); H = Math.max(40, top.getBoundingClientRect().height); cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; if (vel) { vel.width = W * dpr; vel.height = VH * dpr; vel.style.width = W + 'px'; vel.style.height = VH + 'px'; } if (ruler) {
      ruler.width = ((o.keysW || 96) + W) * dpr; ruler.height = 24 * dpr;
      ruler.style.width = ((o.keysW || 96) + W) + 'px';
    }
    if (kcv) drawKeys(); dirty = true; }
    function draw() {
      paintRuler();
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#0C0C0E'; g.fillRect(0, 0, W, H); const st = top.scrollTop, lanes = o.lanes(), lh = LH(), s0 = V.x0, s1 = sOf(W);
      lanes.forEach((ln, i) => { const y = i * lh - st; if (y > H || y + lh < 0) return; g.fillStyle = ln.bg || (ln.black ? '#0A0A0C' : '#101013'); g.fillRect(0, y, W, lh); if (o.decorate) o.decorate(g, ln, y, lh, W); g.strokeStyle = o.pianoKeys && ln.m % 12 === 0 ? '#31302F' : '#1A1A1E'; g.beginPath(); g.moveTo(0, y + lh - .5); g.lineTo(W, y + lh - .5); g.stroke(); });
      const step = [C.PPQ / 8, C.PPQ / 4, C.PPQ / 2, C.PPQ].find(q => q / C.PPQ * 60 / tm().getTempoAtTime(s0) * V.pps > 10) || 'bar';
      tm().getGridPositions(Math.max(s0, -10), s1, step, 3000).forEach(q => { const x = Math.round(xOf(q.s)) + .5; g.strokeStyle = q.lvl === 0 ? '#3E3D3C' : q.lvl === 1 ? '#282726' : '#18181C'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); });
      const Lp = E().T.loop; if (Lp.on) { g.fillStyle = 'rgba(215,165,116,.05)'; g.fillRect(xOf(Lp.a), 0, (Lp.b - Lp.a) * V.pps, H); }
      if (o.ghosts) o.ghosts().forEach(e => { const li = o.laneOf(e); if (li < 0) return; const y = li * lh - st, a = C.ev.s(e), b = C.ev.e(e); if (b < s0 || a > s1) return; g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(xOf(a), y + 2, Math.max(2, (b - a) * V.pps), lh - 4); });
      o.events().forEach(e => { const li = o.laneOf(e); if (li < 0) return; const y = li * lh - st; if (y > H || y + lh < 0) return; const a = C.ev.s(e), b = C.ev.e(e); if (b < s0 || a > s1) return; const x = xOf(a), w = Math.max(o.minW || 3, (b - a) * V.pps), sl = C.sel.ids.has(e.id), col = o.color ? o.color(e) : '#B3A0DC';
        g.fillStyle = sl ? (o.selFill || '#F3C89E') : col; g.globalAlpha = sl ? 1 : .35 + .65 * ((e.vel || 90) / 127); g.beginPath(); g.roundRect ? g.roundRect(x, y + 2, w, lh - 4, 3) : g.rect(x, y + 2, w, lh - 4); g.fill(); g.globalAlpha = 1; g.strokeStyle = sl ? '#fff' : col; g.stroke();
        const bd = o.badge && w >= 34 && lh >= 14 ? o.badge(e) : null, br = bd ? Math.min(7, lh / 2 - 3) : 0;
        if (o.text && w > 14) { g.save(); g.beginPath(); g.rect(x + 1, y, w - 2 - (bd ? br * 2 + 4 : 0), lh); g.clip(); g.fillStyle = sl ? '#111' : (o.textColor ? o.textColor(e) : '#fff'); g.font = '600 ' + C.clamp(lh - 6, 8, 12) + 'px system-ui'; if (lh >= 10) g.fillText(o.text(e, w), x + 4, y + lh / 2 + 3.5); g.restore(); }
        if (bd) { const bx = x + w - br - 4, by = y + lh / 2; g.fillStyle = bd.color; g.beginPath(); g.arc(bx, by, br, 0, 7); g.fill(); g.strokeStyle = 'rgba(0,0,0,.55)'; g.stroke(); g.fillStyle = '#16100B'; g.font = '700 ' + Math.round(br * 1.5) + 'px system-ui'; g.textAlign = 'center'; g.fillText(bd.text, bx, by + br * .54); g.textAlign = 'left'; }
        if (e.orig && Math.abs(e.orig.s - a) > .001) { g.strokeStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.moveTo(xOf(e.orig.s), y + lh - 2); g.lineTo(x, y + lh - 2); g.stroke(); } });
      if (drag && drag.marq) { const m = drag.marq; g.strokeStyle = '#D7A574'; g.setLineDash([4, 3]); g.strokeRect(Math.min(m.x0, m.x1), Math.min(m.y0, m.y1) - st, Math.abs(m.x1 - m.x0), Math.abs(m.y1 - m.y0)); g.setLineDash([]); }
      if (vg) { vg.setTransform(dpr, 0, 0, dpr, 0, 0); vg.fillStyle = '#0E0E10'; vg.fillRect(0, 0, W, VH); vg.strokeStyle = '#1F1E1D'; [.25, .5, .75].forEach(q => { const yy = Math.round(VH - 2 - q * (VH - 8)) + .5; vg.beginPath(); vg.moveTo(0, yy); vg.lineTo(W, yy); vg.stroke(); });
        o.events().forEach(e => { if (e.vel == null) return; const x = xOf(C.ev.s(e)); if (x < -4 || x > W) return; const hh = (e.vel / 127) * (VH - 8), col = C.sel.ids.has(e.id) ? '#F3C89E' : (o.color ? o.color(e) : '#D7A574'); vg.fillStyle = col; vg.fillRect(x, VH - 2 - hh, 2, hh); vg.beginPath(); vg.arc(x + 1, VH - 2 - hh, 3.2, 0, 7); vg.fill(); }); }
    }
    const hover = o.rowLabels ? h('output', { class: 'pr-hover', hidden: true }) : null;
    if (hover) {
      lanesBox.append(hover);
      cv.addEventListener('pointermove', ev => {
        const { e, li, s } = hit(ev.offsetX, ev.offsetY), lane = o.lanes()[li];
        if (!lane || drag || ev.buttons) { hover.hidden = true; return; }
        const position = e && e.str ? { s: e.str, f: e.fret } : PD.theory.positions(lane.m)[0];
        hover.textContent = (position ? t('cpro.pr.at', { n: PD.theory.name(lane.m), s: strLabel(position.s), f: position.f }) : t('cpro.pr.out', { n: PD.theory.name(lane.m) })) + ' · ' + C.fmt(e ? C.ev.s(e) : snap(s, ev.altKey));
        const y = ev.offsetY < 32 ? ev.offsetY + 18 : ev.offsetY - 27;
        hover.hidden = false;
        hover.style.transform = 'translate(' + Math.min(ev.offsetX + 12, Math.max(0, W - hover.offsetWidth - 8)) + 'px,' + (top.scrollTop + y) + 'px)';
      });
      cv.addEventListener('pointerleave', () => { hover.hidden = true; });
      cv.addEventListener('pointerdown', () => { hover.hidden = true; });
    }
    function hit(x, y) { const st = top.scrollTop, li = Math.floor((y + st) / LH()), s = sOf(x), L2 = o.events(); for (let i = L2.length - 1; i >= 0; i--) { const e = L2[i]; if (o.laneOf(e) !== li) continue; const a = C.ev.s(e), b = C.ev.e(e), x0 = xOf(a), x1 = x0 + Math.max(o.minW || 3, (b - a) * V.pps); if (x >= x0 - 2 && x <= x1 + 2) { const w = x1 - x0, z = Math.min(9, Math.max(4, w / 3)); return { e, li, s, edge: x1 - x < z && w > 6, edgeL: !!o.resizeL && x - x0 < z && w > 16 && !(x1 - x < z) }; } } return { li, s }; }
    /* the pointer tells what a press will do: an end = length, a note = move, empty grid = draw */
    cv.addEventListener('pointermove', ev => { if (ev.buttons) return; const H2 = hit(ev.offsetX, ev.offsetY); cv.style.cursor = H2.e ? (H2.edge || H2.edgeL ? 'ew-resize' : 'grab') : (o.canDraw ? o.canDraw() : C.arr.tool === 'pencil') ? 'crosshair' : 'default'; });
    /* the right button deletes what it passes over (as in a DAW's piano roll) */
    if (o.rightErase) cv.addEventListener('contextmenu', ev => { ev.preventDefault(); ev.stopPropagation(); });
    cv.addEventListener('pointerdown', ev => {
      if (ev.button === 2 && o.rightErase) {
        cv.setPointerCapture(ev.pointerId); S().begin('Delete');
        const er = m => { const z = hit(m.offsetX, m.offsetY).e; if (z && !z.lock && !S().track(z.trackId)?.lock) { S().del(z.id); dirty = true; } };
        const end = () => { cv.removeEventListener('pointermove', er); cv.removeEventListener('pointerup', end); cv.removeEventListener('lostpointercapture', end); S().commit(); dirty = true; };
        er(ev); cv.addEventListener('pointermove', er); cv.addEventListener('pointerup', end); cv.addEventListener('lostpointercapture', end); return;
      }
      if (ev.button !== 0) return;
      cv.setPointerCapture(ev.pointerId); const x = ev.offsetX, y = ev.offsetY, H2 = hit(x, y), lanes = o.lanes();
      if (!H2.e) {
        if ((o.canDraw ? o.canDraw() : C.arr.tool === 'pencil') || ev.metaKey || ev.ctrlKey) { const ln = lanes[H2.li]; if (!ln) return;
          if (!o.drawDrag) { const e = o.create(ln, snap(H2.s, ev.altKey)); if (e) C.sel.set([e.id]); dirty = true; return; }
          // draw = press and stretch: the note starts where pressed and ends where the button is let go, in one Undo step
          S().begin('Add note'); const e = o.create(ln, snap(H2.s, ev.altKey)); if (!e) { S().cancel(); return; } C.sel.set([e.id]); dirty = true; let stretched = false;
          const mv = m => { if (!stretched && Math.abs(m.offsetX - x) < 4) return; stretched = true; const z = S().ev(e.id); if (!z) return; const a = C.ev.s(z); o.resize(z, Math.max(a + (o.minLen ? o.minLen(z) : .01), snap(sOf(m.offsetX), m.altKey))); dirty = true; };
          const done = () => { cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', done); cv.removeEventListener('lostpointercapture', done); S().commit(); dirty = true; const z = S().ev(e.id); if (o.drawEnd) o.drawEnd(z, stretched); };
          cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', done); cv.addEventListener('lostpointercapture', done); return; }
        const st = top.scrollTop, add = ev.shiftKey, before = new Set(C.sel.ids); drag = { marq: { x0: x, y0: y + st, x1: x, y1: y + st } };
        const mv = m => { drag.marq.x1 = m.offsetX; drag.marq.y1 = m.offsetY + top.scrollTop; const a = Math.min(sOf(drag.marq.x0), sOf(drag.marq.x1)), b = Math.max(sOf(drag.marq.x0), sOf(drag.marq.x1)), la = Math.floor(Math.min(drag.marq.y0, drag.marq.y1) / LH()), lb = Math.floor(Math.max(drag.marq.y0, drag.marq.y1) / LH()); C.sel.set((add ? [...before] : []).concat(o.events().filter(e => { const li = o.laneOf(e); return li >= la && li <= lb && C.ev.e(e) >= a && C.ev.s(e) <= b; }).map(e => e.id))); dirty = true; };
        const up = m => { cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); if (drag && Math.abs(drag.marq.x1 - drag.marq.x0) < 3 && !add) { C.sel.clear(); E().seek(snap(sOf(x), ev.altKey)); } drag = null; dirty = true; };
        const cancel = () => { cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); drag = null; dirty = true; };
        cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up, { once: true }); cv.addEventListener('lostpointercapture', cancel, { once: true }); return;
      }
      if (C.arr.tool === 'eraser') { if (!H2.e.lock) S().tx('Delete', () => S().del(H2.e.id)); return; }
      const e = H2.e; if (ev.shiftKey) { C.sel.toggle(e.id); return; } if (!C.sel.ids.has(e.id)) C.sel.set([e.id]); if (e.lock) return;
      if (o.preview) o.preview(o.lanes()[H2.li], e);
      if (S().track(e.trackId)?.lock) return;
      const ids = [...C.sel.ids].filter(id => S().ev(id) && !S().ev(id).lock && o.events().includes(S().ev(id))), st0 = new Map(ids.map(id => [id, { s: C.ev.s(S().ev(id)), li: o.laneOf(S().ev(id)) }])), a0 = C.ev.s(e), grab = H2.s - a0, li0 = H2.li; let moved = false, copies = null;
      S().begin(H2.edge || H2.edgeL ? 'Resize' : ev.altKey ? 'Duplicate' : 'Move');
      const ends = new Map(ids.map(id => [id, C.ev.e(S().ev(id))])), b0 = C.ev.e(e);
      const mv = m => { if (!moved && Math.abs(m.offsetX - x) < 3 && Math.abs(m.offsetY - y) < 3) return; moved = true;
        if (H2.edge) { const d = Math.max(C.ev.s(e) + .01, snap(sOf(m.offsetX), m.altKey)) - b0; ids.forEach(id => { const z = S().ev(id); if (z) o.resize(z, Math.max(C.ev.s(z) + (o.minLen ? o.minLen(z) : .01), ends.get(id) + d)); }); dirty = true; return; }
        if (H2.edgeL) { const ns = Math.min(b0 - (o.minLen ? o.minLen(e) : .01), snap(sOf(m.offsetX), m.altKey)); o.resizeL(e, Math.max(0, ns)); dirty = true; return; }
        if (ev.altKey && !copies) copies = ids.map(id => { const z = C.clone(S().ev(id)); delete z.id; delete z.orig; return S().add(z).id; });
        const ns = snap(sOf(m.offsetX) - grab, m.altKey && !ev.altKey), d = ns - a0, dl = Math.floor((m.offsetY + top.scrollTop) / LH()) - li0;
        (copies || ids).forEach((id, i) => { const z = S().ev(id), o0 = st0.get(ids[i]); if (z) o.move(z, o0.s + d, C.clamp(o0.li + dl, 0, o.lanes().length - 1)); }); dirty = true; };
      const finish = event => {
        cv.removeEventListener('pointermove', mv);
        cv.removeEventListener('lostpointercapture', finish);
        cv.removeEventListener('pointerup', finish);
        if (moved && event.type === 'pointerup') { S().commit(); if ((H2.edge || H2.edgeL) && o.resized) o.resized(S().ev(e.id)); } else S().cancel();
        dirty = true;
      };
      cv.addEventListener('pointermove', mv);
      cv.addEventListener('lostpointercapture', finish);
      cv.addEventListener('pointerup', finish);
    });
    cv.addEventListener('dblclick', ev => { const H2 = hit(ev.offsetX, ev.offsetY); if (H2.e) { if (H2.e.lock) return; if (o.dblEvent) return o.dblEvent(H2.e); S().tx('Delete', () => S().del(H2.e.id)); dirty = true; return; }
      const ln = o.lanes()[H2.li]; if (ln) { const e = o.create(ln, snap(H2.s, ev.altKey)); if (e) C.sel.set([e.id]); dirty = true; } });   // a double-click on an empty place adds (pointerdown.detail is 0 in Chromium, so it is the dblclick event that counts)
    cv.addEventListener('wheel', ev => { if (ev.altKey && o.setLaneH) { ev.preventDefault(); api.vzoom(Math.exp(-ev.deltaY * .0025), ev.offsetY); return; } if (ev.ctrlKey || ev.metaKey) { ev.preventDefault(); const s = sOf(ev.offsetX); V.pps = C.clamp(V.pps * Math.exp(-ev.deltaY * .0025), 8, 6000); V.x0 = Math.max(0, s - ev.offsetX / V.pps); dirty = true; if (o.onView) o.onView(); } else if (Math.abs(ev.deltaX) > Math.abs(ev.deltaY) || ev.shiftKey) { ev.preventDefault(); V.x0 = Math.max(0, V.x0 + (ev.deltaX || ev.deltaY) / V.pps); dirty = true; } }, { passive: false });
    if (vel) vel.addEventListener('pointerdown', ev => { vel.setPointerCapture(ev.pointerId); S().begin('Velocity'); const go = m => { const x = m.offsetX, v = C.clamp(Math.round((VH - 2 - m.offsetY) / (VH - 8) * 127), 1, 127); o.events().forEach(e => { if (e.vel != null && Math.abs(xOf(C.ev.s(e)) - x) < 5 && (!C.sel.ids.size || C.sel.ids.has(e.id))) S().set(e.id, { vel: v, edited: true }); }); dirty = true; }; go(ev); vel.onpointermove = go; vel.onpointerup = () => { vel.onpointermove = null; S().commit(); }; });
    if (vhd) vhd.addEventListener('pointerdown', ev => { ev.preventDefault(); vhd.setPointerCapture(ev.pointerId); const y0 = ev.clientY, h0 = VH; vhd.onpointermove = m => { VH = C.clamp(Math.round(h0 - (m.clientY - y0)), 32, 200); ph.style.bottom = (VH + 7 + HB) + 'px'; resize(); }; vhd.onpointerup = vhd.onlostpointercapture = () => { vhd.onpointermove = null; if (o.velH) o.velH(VH); }; });
    top.addEventListener('scroll', () => { dirty = true; }, { passive: true });
    if (o.setLaneH) keys.addEventListener('wheel', ev => { if (!(ev.altKey || ev.ctrlKey || ev.metaKey)) return; ev.preventDefault(); api.vzoom(Math.exp(-ev.deltaY * .0025), ev.clientY - top.getBoundingClientRect().top); }, { passive: false });
    if (ruler) ruler.addEventListener('wheel', ev => { const x = ev.offsetX - (o.keysW || 96); if (x < 0) return; ev.preventDefault(); if (Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) { V.x0 = Math.max(0, V.x0 + ev.deltaX / V.pps); dirty = true; return; } api.zoom(Math.exp(-ev.deltaY * .003), sOf(x), x); }, { passive: false });
    const ro = new ResizeObserver(resize); ro.observe(top); resize(); paintKeys();
    const un = [S().on(() => { dirty = true; }), C.sel.on(() => { dirty = true; })];
    const ph = h('div', { style: 'position:absolute;top:' + (ruler ? 24 : 0) + 'px;bottom:' + ((vel ? VH + (vhd ? 7 : 0) : 0) + HB) + 'px;width:1.5px;background:#F5F5F7;pointer-events:none;left:' + (o.keysW || 96) + 'px;will-change:transform;z-index:3' }); wrap.append(ph);
    const api = { V, zoom(factor, pos, atX) {
      const x = atX != null ? atX : C.clamp(xOf(pos), 0, W * .85);
      V.pps = C.clamp(V.pps * factor, 8, 6000);
      V.x0 = Math.max(0, pos - x / V.pps); dirty = true; if (o.onView) o.onView();
    }, vzoom(factor, y) {
      if (!o.setLaneH) return; const lo = o.minLaneH || 8, hi = o.maxLaneH || 48, yy = y == null ? top.clientHeight / 2 : y, lh0 = LH(), u = (top.scrollTop + yy) / lh0;
      lhF = C.clamp((Math.abs(lhF - lh0) < 1 ? lhF : lh0) * factor, lo, hi); const nh = Math.round(lhF);   // a trackpad's small steps add up instead of being lost to rounding
      if (nh === lh0) return; o.setLaneH(nh);
      paintKeys(); top.scrollTop = u * LH() - yy; dirty = true; if (o.onView) o.onView();
    }, setLaneH(v) { if (!o.setLaneH) return; api.vzoom(v / LH()); }, get laneH() { return LH(); }, fit(a, b) {
      V.pps = C.clamp((W - 24) / Math.max(.1, b - a), 8, 6000);
      V.x0 = Math.max(0, a - 12 / V.pps); dirty = true;
    }, revealTime(pos) {
      if (xOf(pos) < 0 || xOf(pos) > W * .9) { V.x0 = Math.max(0, pos - W / V.pps * .15); dirty = true; }
    }, refreshPitch(update) {
      const center = (top.scrollTop + top.clientHeight / 2) / LH();
      update(); paintKeys(); top.scrollTop = center * LH() - top.clientHeight / 2; dirty = true;
    }, frame(pos) { if (E().T.playing && (pos > V.x0 + W / V.pps * .9 || pos < V.x0)) { V.x0 = Math.max(0, pos - W / V.pps * .1); dirty = true; } if (dirty) { dirty = false; draw(); if (hbar) hbar.paint(); } const x = xOf(pos); ph.style.transform = 'translateX(' + x + 'px)'; ph.style.display = x < 0 || x > W ? 'none' : ''; }, mark() { dirty = true; }, relanes() { paintKeys(); dirty = true; }, keys() { if (kcv) drawKeys(); }, scrollToLane(i) { top.scrollTop = Math.max(0, i * LH() - top.clientHeight / 2); }, destroy() { ro.disconnect(); un.forEach(f => f()); }, xOf, sOf, get W() { return W; }, get viewH() { return top.clientHeight; }, get span() { return span(); } };
    /* the whole length in view: the project, or further if the view went past it */
    function span() { return Math.max(o.span ? o.span() : 60, V.x0 + W / V.pps); }
    /* FL-style scrollbar: drag the bar to scroll, either end of it to zoom, double-click it for everything; zoom sliders beside it */
    const hbar = hb && (() => {
      const thumb = h('div', { class: 'pr-hb-th', 'data-tip': PD.i18n.lang === 'ka' ? 'გადაათრიე — გადახვევა · კიდე — zoom · ორმაგი დაჭერა — ყველაფერი' : 'Drag to scroll · drag an edge to zoom · double-click for everything' }, [h('i', { class: 'l' }), h('i', { class: 'r' })]), track = h('div', { class: 'pr-hb-tr' }, [thumb]);
      hb.append(h('span', { class: 'pr-hb-k', style: 'width:' + (o.keysW || 96) + 'px' }), track, ...(o.viewTools ? o.viewTools(api) : []));
      thumb.addEventListener('pointerdown', ev => { if (ev.button !== 0) return; ev.preventDefault(); ev.stopPropagation(); thumb.setPointerCapture(ev.pointerId);
        const part = ev.target.classList.contains('l') ? 'l' : ev.target.classList.contains('r') ? 'r' : 'm', tw = track.clientWidth, T = span(), x00 = V.x0, e00 = V.x0 + W / V.pps, cx = ev.clientX;
        thumb.classList.add('drag');
        thumb.onpointermove = m => { const ds = (m.clientX - cx) / tw * T;
          if (part === 'm') V.x0 = C.clamp(x00 + ds, 0, Math.max(0, T - (e00 - x00)));
          else if (part === 'l') { const a = C.clamp(x00 + ds, 0, e00 - W / 6000); V.pps = C.clamp(W / (e00 - a), 8, 6000); V.x0 = Math.max(0, e00 - W / V.pps); }
          else { const b = Math.max(x00 + W / 6000, e00 + ds); V.pps = C.clamp(W / (b - x00), 8, 6000); V.x0 = x00; }
          dirty = true; if (o.onView) o.onView(); };
        thumb.onpointerup = thumb.onlostpointercapture = () => { thumb.onpointermove = null; thumb.classList.remove('drag'); }; });
      thumb.addEventListener('dblclick', () => { api.fit(0, o.span ? o.span() : span()); if (o.onView) o.onView(); });
      track.addEventListener('pointerdown', ev => { if (ev.target !== track) return; const r = track.getBoundingClientRect(), c = (ev.clientX - r.left) / r.width * span(); V.x0 = Math.max(0, c - W / V.pps / 2); dirty = true; if (o.onView) o.onView(); });
      return { paint() { const tw = track.clientWidth, T = span(), w = Math.max(18, (W / V.pps) / T * tw); thumb.style.width = w + 'px'; thumb.style.transform = 'translateX(' + Math.min(tw - w, V.x0 / T * tw) + 'px)'; } };
    })();
    return api;
  }
  C.Roll = Roll;

  /* ================= Rhythm workspace ================= */
  const ROWS_MAIN = ['d', 'u', 'D', 'U', 'r'], ROWS_MORE = ['t', 'f', 'x', 'g'], ROWS = ROWS_MAIN.concat(ROWS_MORE);   // the first view: down, up, their accents and the rest
  const RW = { bar: 0, bars: PD.store.get('cpro.seq.bars', 1), steps: null, vel: 100, more: PD.store.get('cpro.seq.more', false) };
  const KC = { d: '#8BC7A9', u: '#91B5D7', D: '#FF6B61', U: '#FF6B61', r: '#8A8A92', t: '#E0B0E8', f: '#C9B48A', x: '#B0B0B8', g: '#6F8F80', tr: '#E0A06A', s: '#D7A574', c: '#B3A0DC' };
  function seqSteps(sg) { return RW.steps || (sg.den >= 8 ? sg.num * 2 : sg.num * 4); }
  /** the step sequencer of a window of bars on a rhythm track */
  function sequencer(host) {
    const box = h('div', { class: 'col', style: 'gap:6px' }); host.append(box); let grid = null, cells = [], velBars = [], win = null;
    function paint() {
      box.innerHTML = ''; const tr = firstOf(['rhythm']); if (!tr) { box.append(h('div', { class: 'cpr-empty', text: t('cpro.rh.noTrack') }), U().btn({ cmd: 'track.addRhythm', text: '+ ' + t('cpro.k.rhythm') })); return; }
      const B0 = tm().barStartTk(RW.bar), bars = []; for (let b = 0; b < RW.bars; b++) { const tk = tm().barStartTk(RW.bar + b), B = tm().barAt(tk + 1); bars.push(B); }
      const steps = []; bars.forEach(B => { const n = seqSteps(B.sig), st = B.len / n; for (let i = 0; i < n; i++) steps.push({ tk: B.tk + i * st, len: st, beat: i % (n / B.sig.num) === 0, bar: i === 0 }); });
      win = { a: tm().ticksToSeconds(B0), b: tm().ticksToSeconds(bars[bars.length - 1].tk + bars[bars.length - 1].len), steps, tr };
      const evs = S().of(tr.id).filter(e => e.type === 'rhythm'), at = new Map();
      evs.forEach(e => { const tk = tm().secondsToTicks(C.ev.s(e)); const i = steps.findIndex(s => tk >= s.tk - s.len / 2 && tk < s.tk + s.len / 2); if (i >= 0 && !at.has(i)) at.set(i, e); });
      const sg = bars[0].sig, nav = h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('div', { class: 'row' }, [h('button', { class: 'ico', text: '‹', 'data-tip': ka() ? 'წინა' : 'Previous', onclick: () => { RW.bar = Math.max(0, RW.bar - RW.bars); paint(); } }), h('button', { class: 'ico', text: '›', 'data-tip': ka() ? 'შემდეგი' : 'Next', onclick: () => { RW.bar += RW.bars; paint(); } }),
        h('span', { class: 'mono mut', text: (ka() ? 'ტაქტი ' : 'Bar ') + (RW.bar + 1) + (RW.bars > 1 ? '–' + (RW.bar + RW.bars) : '') + ' · ' + sg.num + '/' + sg.den + ' (' + tm().groups(sg).join('+') + ')', title: C.fmt(win.a) + ' — ' + C.fmt(win.b) }), h('span', { class: 'cpr-badge', text: '♪ ' + (tr.name || t('cpro.k.rhythm')), title: ka() ? 'არჩეული რითმის ტრეკი' : 'The rhythm track being edited' })]), h('span', { class: 'sp' }), h('button', { type: 'button', class: RW.more ? 'on' : '', 'aria-pressed': String(!!RW.more), text: t('cpro.rh.moreArt') + (RW.more ? ' ▴' : ' ▾'), onclick: () => { RW.more = !RW.more; PD.store.set('cpro.seq.more', RW.more); paint(); } }),
        U().field(t('cpro.rh.bars'), U().sel([1, 2, 4, 8].map(n => [n, n]), RW.bars, v => { RW.bars = +v; PD.store.set('cpro.seq.bars', RW.bars); paint(); })), U().field(t('cpro.rh.steps'), U().sel([['', 'auto']].concat([4, 6, 8, 12, 16, 24, 32].map(n => [n, n])), RW.steps || '', v => { RW.steps = v ? +v : null; paint(); })),
        U().field(t('cpro.rh.vel'), U().num(RW.vel, { min: 1, max: 127, on: v => { RW.vel = C.clamp(v, 1, 127); } })), h('button', { text: t('cpro.rh.loop'), onclick: () => E().setLoop(win.a, win.b, true) }), h('button', { text: '▶ ' + t('cpro.rh.play'), onclick: () => { E().setLoop(win.a, win.b, true); E().seek(win.a); if (!E().T.playing) E().play({ from: win.a }); } })]);
      grid = h('div', { class: 'seq', style: 'display:grid;grid-template-columns:168px repeat(' + steps.length + ',minmax(16px,1fr));gap:2px;align-items:center;user-select:none' }); cells = []; const spb = Math.max(1, Math.round(seqSteps(sg) / sg.num)), shade = i => Math.floor(i / spb) % 2 ? '#1D1C1B' : '#141518';
      grid.append(h('span')); steps.forEach((s, i) => grid.append(h('span', { class: 'mono dim', style: 'font-size:9px;text-align:center;' + (s.bar ? 'color:#D7A574' : ''), text: s.beat ? String(Math.round(i % seqSteps(sg) / (seqSteps(sg) / sg.num)) + 1) : '' })));
      const more = RW.more || [...at.values()].some(e => ROWS_MORE.includes(e.k)), rows = more ? ROWS : ROWS_MAIN;   // a stroke of the other kinds in view opens them
      rows.forEach(k => { const K = C.STROKES[k]; if (k === ROWS_MORE[0]) grid.append(h('span', { class: 'lbl', style: 'grid-column:1/-1;margin-top:4px;font-size:10px', text: t('cpro.rh.moreArt') })); grid.append(h('span', { style: 'font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:' + ((K.acc) ? '#FF8A82' : '#C9C9CF'), title: K.sym + ' ' + (ka() ? K.ka : K.en), text: K.sym + ' ' + (ka() ? K.ka : K.en) + (K.acc ? ' ●' : '') }));
        steps.forEach((s, i) => { const e = at.get(i), on = e && e.k === k, c = h('button', { class: 'cell', 'aria-pressed': String(!!on), 'aria-label': K.en + ' ' + (i + 1), style: 'height:24px;min-height:0;padding:0;border-radius:3px;font-weight:700;' + (s.bar && i ? 'box-shadow:-2px 0 0 #D8A57355;' : '') + (on ? 'background:' + KC[k] + ';border-color:' + KC[k] + ';color:#111' : 'background:' + shade(i) + ';border-color:#282726'), text: on ? K.sym : '' });
          c.onclick = () => toggle(tr, k, i, steps, at); cells.push({ c, i }); grid.append(c); }); });
      // velocity lane
      const vl = h('div', { style: 'display:grid;grid-template-columns:110px repeat(' + steps.length + ',minmax(14px,1fr));gap:2px;height:46px;align-items:end;margin-top:4px' }, [h('span', { class: 'lbl', text: 'VEL' })]); velBars = [];
      steps.forEach((s, i) => { const e = at.get(i), bar = h('div', { style: 'height:' + (e && e.vel != null ? Math.round(e.vel / 127 * 44) : 2) + 'px;background:' + (e ? (KC[e.k] || '#D7A574') + 'AA' : '#222') + ';border-radius:2px;cursor:ns-resize' }); if (e) bar.onpointerdown = ev => { ev.preventDefault(); bar.setPointerCapture(ev.pointerId); const r = vl.getBoundingClientRect(); S().begin('Velocity'); const go = m => { const v = C.clamp(Math.round((r.bottom - m.clientY) / 44 * 127), 1, 127); S().set(e.id, { vel: v, edited: true }); bar.style.height = Math.round(v / 127 * 44) + 'px'; }; go(ev); bar.onpointermove = go; bar.onpointerup = () => { bar.onpointermove = null; S().commit(); }; }; velBars.push(bar); vl.append(bar); });
      box.append(nav, h('div', { style: 'overflow-x:auto' }, [grid, vl]), h('div', { class: 'mut', style: 'font-size:10.5px', text: t('cpro.rh.velLane') }));
    }
    function toggle(tr, k, i, steps, at) {
      const s = steps[i], e = at.get(i), sw = P().prefs.seqSwing || 0, tk = s.tk + (i % 2 ? sw * s.len / 3 : 0);
      if (tr.lock || (e && e.lock)) return;
      const guide = C.guideKinds.includes(k);
      if (e && e.k === k && !!e.guide === guide) { S().tx('Step off', () => S().del(e.id)); return; }
      if (guide) {
        S().tx('Stroke guide', () => {
          if (e) {
            const s = C.ev.s(e);
            S().set(e.id, { k, tb: 'abs', s, d: .12, guide: true, edited: true, sug: false, unconfirmed: false });
          } else S().add(C.guideEvent(tr.id, tm().ticksToSeconds(steps[i].tk), k));
        });
        return;
      }
      S().tx('Step', () => { if (e) { S().del(e.id); U().toast(t('cpro.rh.replaced', { n: i + 1, a: C.STROKES[e.k].sym, b: C.STROKES[k].sym })); } const ne = S().add({ type: 'rhythm', trackId: tr.id, tb: 'mus', tk, dk: Math.round(s.len), k, vel: /[DU]/.test(k) ? Math.max(RW.vel, 110) : k === 'g' ? 40 : RW.vel, src: 'manual' }); C.ed.audition(ne); });
    }
    const un = S().on(f => { if (f.ev || f.tempo || f.all) paint(); }); paint();
    return { paint, frame(pos) { if (!win || !grid) return; const on = E().T.playing && pos >= win.a && pos < win.b, tk = tm().secondsToTicks(pos), i = on ? win.steps.findIndex((s, j) => tk >= s.tk && (j === win.steps.length - 1 || tk < win.steps[j + 1].tk)) : -1; if (i === sequencer._last) return; sequencer._last = i; cells.forEach(x => { x.c.style.outline = x.i === i ? '1px solid #F3C89E' : ''; }); }, destroy: un, get win() { return win; } };
  }
  function rhythmRoll(host) {
    const lanes = () => ROWS.concat(['tr', 's', 'c']).map(k => ({ key: k, label: C.STROKES[k].sym + ' ' + (ka() ? C.STROKES[k].ka : C.STROKES[k].en), color: KC[k], mark: C.STROKES[k].acc ? '#FF6B61' : null }));
    const tr = () => firstOf(['rhythm']);
    const keysW = (() => { const g = document.createElement('canvas').getContext('2d'); g.font = '11px system-ui,-apple-system,sans-serif'; return C.clamp(Math.ceil(Math.max(...lanes().map(l => g.measureText(l.label).width))) + 20, 150, 260); })();   // the whole Georgian name of every stroke, never cut
    return Roll(host, { keysW, laneH: 20, velocity: true, minW: 8, lanes, events: () => tr() ? S().of(tr().id).filter(e => e.type === 'rhythm') : [], laneOf: e => lanes().findIndex(l => l.key === e.k), color: e => (C.STROKES[e.k] || {}).acc || e.acc ? '#FF6B61' : KC[e.k] || '#8BC7A9', text: e => (C.STROKES[e.k] || C.STROKES.d).sym,
      create: (ln, s) => { const T = tr(); if (!T || T.lock) return null; if (C.guideKinds.includes(ln.key)) return C.putGuide(T, s, ln.key); const d = tm().ticksToSeconds(tm().secondsToTicks(s) + C.PPQ / 4) - s; return S().tx('Add stroke', () => S().add(Object.assign(T.tb === 'abs' ? { tb: 'abs', s, d } : { tb: 'mus', tk: tm().secondsToTicks(s), dk: C.PPQ / 4 }, { type: 'rhythm', trackId: T.id, k: ln.key, vel: /[DU]/.test(ln.key) ? 112 : 90, src: 'manual' }))); },
      move: (e, s, li) => S().set(e.id, Object.assign(C.ev.at(e, s), { k: e.guide && !C.guideKinds.includes(lanes()[li].key) ? e.k : lanes()[li].key, edited: true })), resize: (e, end) => S().set(e.id, Object.assign(C.ev.span(e, C.ev.s(e), end), { edited: true })), preview: (ln, e) => { if (e || !C.guideKinds.includes(ln.key)) C.ed.audition(e || { type: 'rhythm', k: ln.key, tb: 'abs', s: 0, d: .2, trackId: (tr() || {}).id, vel: 100 }); } });
  }
  function quantPanel() {
    const q = Object.assign({ grid: '1/16', strength: 100, swing: 0, offset: 0, human: 0, len: false, vel: false, scope: 'sel', rel: false }, PD.store.get('cpro.q', {})), sv = () => PD.store.set('cpro.q', q);
    const st = h('span', { class: 'mono', text: q.strength + '%' }), sr = h('input', { type: 'range', min: '0', max: '100', value: q.strength }); sr.oninput = () => { q.strength = +sr.value; st.textContent = q.strength + '%'; sv(); };
    const sw = h('input', { type: 'range', min: '0', max: '100', value: q.swing }); sw.oninput = () => { q.swing = +sw.value; sv(); };
    const cb = (k, label) => { const c = h('input', { type: 'checkbox' }); c.checked = !!q[k]; c.onchange = () => { q[k] = c.checked; sv(); }; return h('label', { class: 'row' }, [c, h('span', { text: label })]); };
    const scopeEvs = () => { if (q.scope === 'track') { const tr = S().track(C.sel.track) || firstOf(['rhythm', 'melody', 'solo', 'midi']); return tr ? S().of(tr.id) : []; } if (q.scope === 'region' && C.sel.range) return P().events.filter(e => C.ev.s(e) >= C.sel.range.a && C.ev.s(e) < C.sel.range.b && (!C.sel.range.rows || C.sel.range.rows.includes(e.trackId))); return C.sel.events(); };
    const run = () => { const evs = scopeEvs().filter(e => e.type !== 'audio'); if (!evs.length) return U().toast(t('cpro.q.none')); const n = C.quantize(evs, { grid: q.grid, strength: q.strength / 100, swing: q.swing / 100, offsetMs: q.offset, humanizeMs: q.human, length: q.len, velocity: q.vel ? 96 : null, relative: q.rel }); U().toast(t('cpro.q.done', { n })); };
    C.quantizeNow = run;
    const listen = h('div', { class: 'row' }, [h('span', { class: 'mut', text: t('cpro.q.listen') + ':' }), h('button', { text: t('cpro.q.orig'), onclick: e => { E().T.previewOrig = true; e.currentTarget.classList.add('on'); e.currentTarget.nextSibling.classList.remove('on'); if (E().T.playing) E().seek(E().position()); } }), h('button', { class: 'on', text: t('cpro.q.quant'), onclick: e => { E().T.previewOrig = false; e.currentTarget.classList.add('on'); e.currentTarget.previousSibling.classList.remove('on'); if (E().T.playing) E().seek(E().position()); } })]);
    return U().panel(t('cpro.q.title'), [h('div', { class: 'cpr-fr', style: 'grid-template-columns:1fr 1fr' }, [U().field(t('cpro.q.grid'), U().sel(['1/1', '1/2', '1/4', '1/8', '1/16', '1/32', '1/64', '1/4T', '1/8T', '1/16T', '1/4.', '1/8.', '1/16.', 'beat', 'bar'].map(g2 => [g2, g2]), q.grid, v => { q.grid = v; sv(); })), U().field(t('cpro.q.scope'), U().sel([['sel', t('cpro.q.sel')], ['track', t('cpro.q.track')], ['region', t('cpro.q.region')]], q.scope, v => { q.scope = v; sv(); }))]),
      U().field(t('cpro.q.strength'), h('div', { class: 'row' }, [sr, st])), U().field(t('cpro.q.swing'), sw), h('div', { class: 'cpr-fr', style: 'grid-template-columns:1fr 1fr' }, [U().field(t('cpro.q.offset'), U().num(q.offset, { on: v => { q.offset = v || 0; sv(); } })), U().field(t('cpro.q.human'), U().num(q.human, { min: 0, on: v => { q.human = Math.max(0, v || 0); sv(); } }))]),
      cb('len', t('cpro.q.len')), cb('vel', t('cpro.q.vel')), cb('rel', t('cpro.q.rel')), h('div', { class: 'row' }, [h('button', { class: 'pri', text: t('cpro.q.do'), onclick: run }), U().btn({ text: t('cpro.q.undo'), cmd: 'edit.unquantize' })]), listen, h('div', { class: 'cpr-note', text: t('cpro.q.note') })]);
  }
  function midiPanel(mode) {
    const M = C.midi, st = h('span', { class: 'mut' }), mon = h('div', { class: 'mono', style: 'font-size:10.5px;max-height:90px;overflow:auto;color:#9A9AA3' });
    const lab = n => { const a = M.actionOf(n); if (mode !== 'rhythm') return null; const kk = { 60: 'A', 61: 'W', 62: 'S', 63: 'E', 64: 'D', 65: 'F', 66: 'T', 67: 'G', 68: 'Y', 69: 'H', 70: 'U', 71: 'J', 72: 'K', 73: 'O', 74: 'L', 75: 'P', 76: ';' }[n] || ''; return a ? [a[0] === 's' ? a.toUpperCase() : (C.STROKES[a === 't' ? M.cfg.triplet : a] || {}).sym, PD.theory.pcName(n) + ' · ' + kk] : ['', PD.theory.pcName(n) + ' · ' + kk]; };
    const kb = U().keyboard(mode === 'rhythm' ? 60 : 48, mode === 'rhythm' ? 76 : 84, lab, (n, on, v) => { const c = E().ctx; if (on) M.noteOn(n, v || 100, c.currentTime - E().outLat(), { src: 'screen', ts: performance.now() }); else M.noteOff(n, c.currentTime - E().outLat()); });
    const rec = h('button', { class: 'pri', text: M.Rec.on ? t('cpro.rh.stopRec') : t('cpro.rh.record') });
    rec.onclick = () => { M.setCfg('mode', mode); if (M.Rec.on) { const n = M.Rec.stop(); E().pause(); U().toast((ka() ? 'ჩაიწერა: ' : 'Recorded: ') + n); } else M.Rec.start(); rec.textContent = M.Rec.on ? t('cpro.rh.stopRec') : t('cpro.rh.record'); };
    const conn = h('button', { text: t('cpro.rh.connect'), onclick: async () => { try { const d = await M.connect(); st.textContent = d.inputs.length ? d.inputs.map(x => x.name).join(', ') : (ka() ? 'MIDI მოწყობილობა არ არის — გამოიყენე კლავიატურა ან ეკრანის კლავიშები' : 'No MIDI device — use the computer keyboard or the keys on screen'); } catch (e) { st.textContent = ka() ? 'Web MIDI მიუწვდომელია ამ გარემოში' : 'Web MIDI is not available here'; } } });
    const d0 = M.devices(); st.textContent = d0.on ? (d0.inputs.map(x => x.name).join(', ') || '—') : (ka() ? 'არ არის დაკავშირებული' : 'Not connected');
    const opts = h('div', { class: 'cpr-fr' }, [U().field(t('cpro.rh.take'), U().sel([['overdub', t('cpro.rh.overdub')], ['replace', t('cpro.rh.replace')]], M.cfg.take, v => M.setCfg('take', v))), U().field(t('cpro.rh.countIn'), U().sel([[0, '0'], [1, '1'], [2, '2']], M.cfg.countIn, v => M.setCfg('countIn', +v))), U().field(t('cpro.rh.autoQ'), U().sel([['', 'Off'], ['1/8', '1/8 · 50%'], ['1/16', '1/16 · 50%'], ['1/16f', '1/16 · 100%']], M.cfg.autoQ ? M.cfg.autoQ.grid + (M.cfg.autoQ.strength === 1 ? 'f' : '') : '', v => M.setCfg('autoQ', v ? { grid: v.replace('f', ''), strength: /f$/.test(v) ? 1 : .5 } : null))), U().field(ka() ? 'Time base' : 'Time base', U().sel([['abs', t('cpro.i.abs')], ['mus', t('cpro.i.mus')]], M.cfg.recTB, v => M.setCfg('recTB', v)))]);
    if (mode === 'rhythm') opts.append(U().field(ka() ? 'F კლავიში' : 'The F key', U().sel([['t', C.STROKES.t.sym + ' ' + (ka() ? C.STROKES.t.ka : C.STROKES.t.en)], ['f', C.STROKES.f.sym + ' ' + (ka() ? C.STROKES.f.ka : C.STROKES.f.en)]], M.cfg.triplet, v => M.setCfg('triplet', v))));
    const un = M.on(k => { if (k === 'activity') { const m = M.monitor.slice(-6).reverse(); mon.textContent = m.map(x => x.type + ' ' + x.d1 + ' v' + x.d2 + ' ch' + x.ch + ' · ' + x.dev).join('\n'); mon.style.whiteSpace = 'pre'; } if (k === 'rec') rec.textContent = M.Rec.on ? t('cpro.rh.stopRec') : t('cpro.rh.record'); });
    const p = U().panel(mode === 'rhythm' ? t('cpro.rh.live') : t('cpro.pr.live'), [kb, h('div', { class: 'row', style: 'flex-wrap:wrap' }, [conn, rec, U().btn({ text: ka() ? 'მუსიკალური ბეჭდვა' : 'Musical typing', cmd: 'midi.typing' }), mode !== 'rhythm' ? U().btn({ text: t('cpro.pr.step'), cmd: 'midi.step' }) : null, U().btn({ text: 'Capture', cmd: 'midi.capture' }), st]), opts, mode === 'rhythm' ? h('div', { class: 'cpr-note', text: t('cpro.rh.pauseNote') }) : null, h('div', { class: 'mut', style: 'font-size:11px', text: t('cpro.rh.keysHint') }), mon]);
    p._un = un; return p;
  }
  function articulation() { const M = C.midi; return U().panel(t('cpro.art.title'), Object.keys(C.STROKES).map(k => { const n = M.map[k] != null ? M.map[k] : null; return h('div', { class: 'row', style: 'padding:3px 0;border-bottom:1px solid #222226' }, [h('span', { style: 'width:30px;font-size:16px;color:' + (C.STROKES[k].acc ? '#FF6B61' : KC[k] || '#ccc'), text: C.STROKES[k].sym }), h('span', { style: 'flex:1', text: ka() ? C.STROKES[k].ka : C.STROKES[k].en }), h('span', { class: 'mono dim', text: n != null ? PD.theory.name(n) + ' · ' + n : '—' })]); })); }
  function library() {
    const body = h('div', { class: 'col', style: 'gap:5px;max-height:420px;overflow:auto' }), bpm = U().num(90, { min: 30, max: 300 }), reps = U().num(1, { min: 1, max: 64 });
    const paint = () => { body.innerHTML = ''; [['teacher', t('cpro.lib.teacher')], ['draft', t('cpro.lib.draft')], ['general', t('cpro.lib.general')], ['custom', t('cpro.lib.custom')]].forEach(([src, label]) => { const L2 = L.all().filter(R => R.src === src); if (!L2.length) return; body.append(h('div', { class: 'lbl', style: 'margin-top:4px', text: label }));
      L2.forEach(R => { const row = h('div', { class: 'col', style: 'gap:3px;padding:6px 8px;border:1px solid #292827;border-radius:6px;background:#17171A', draggable: 'true' }, [h('div', { class: 'row' }, [h('b', { text: PD.i18n.pick(R.name) }), R.cat ? h('span', { class: 'cpr-badge', text: R.cat }) : null, h('span', { class: 'sp' }), h('span', { class: 'mono', text: R.strokes.map(x => (C.STROKES[x.k] || {}).sym).join(' ') })]),
        R.unconfirmed ? h('small', { class: 'cu', text: '⚠ ' + t('cpro.lib.timing') }) : R.draft ? h('small', { class: 'cu', text: '⚠ ' + t('cpro.lib.drafttxt') }) : R.src === 'general' ? h('small', { class: 'mut', text: t('cpro.lib.gen') }) : null,
        h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('button', { text: '▶ ' + t('cpro.lib.preview'), 'data-tip': t('cpro.lib.previewTip'), onclick: () => L.preview(R.id, +bpm.value) }), h('button', { class: 'pri', text: t('cpro.lib.insert'), 'data-tip': t('cpro.lib.insertTip'), onclick: () => L.insert(R.id, E().position(), null, +reps.value, 'insert') }), h('button', { text: t('cpro.lib.replace'), 'data-tip': t('cpro.lib.replaceTip'), onclick: () => L.insert(R.id, E().position(), null, +reps.value, 'replace') }), h('button', { text: t('cpro.lib.append'), 'data-tip': t('cpro.lib.appendTip'), onclick: () => L.insert(R.id, null, null, +reps.value, 'append') }),
          R.src === 'custom' ? h('button', { class: 'ghost', text: '⋯', onclick: e => { const r = e.currentTarget.getBoundingClientRect(); U().menu(r.left, r.bottom, [{ label: ka() ? 'სახელის შეცვლა' : 'Rename', run: async () => { const n = await U().prompt(ka() ? 'სახელი' : 'Name', PD.i18n.pick(R.name)); if (n) { L.saveMine(L.mine().map(x => x.id === R.id ? Object.assign(x, { name: { ka: n, en: n } }) : x)); paint(); } } }, { label: t('cpro.lib.cat'), run: async () => { const n = await U().prompt(t('cpro.lib.cat'), R.cat || ''); if (n != null) { L.saveMine(L.mine().map(x => x.id === R.id ? Object.assign(x, { cat: n }) : x)); paint(); } } }, { label: ka() ? 'დუბლირება' : 'Duplicate', run: () => { const c = C.clone(L.mine().find(x => x.id === R.id)); c.id = 'my:' + C.uid('p'); c.name = { ka: PD.i18n.pick(R.name) + ' 2', en: PD.i18n.pick(R.name) + ' 2' }; L.saveMine(L.mine().concat([c])); paint(); } }, { label: ka() ? 'ექსპორტი (JSON)' : 'Export (JSON)', run: () => U().download(JSON.stringify(L.mine().find(x => x.id === R.id), null, 2), PD.i18n.pick(R.name) + '.rhythm.json', 'application/json') }, '-', { label: ka() ? 'წაშლა' : 'Delete', run: () => { L.saveMine(L.mine().filter(x => x.id !== R.id)); paint(); } }]); } }) : null])]);
        row.ondragstart = e => e.dataTransfer.setData('text/x-cpro', JSON.stringify({ kind: 'pattern', id: R.id })); body.append(row); }); }); };
    paint();
    const saveWin = h('button', { text: t('cpro.lib.saveSel'), onclick: async () => { const evs = C.sel.events().filter(e => e.type === 'rhythm'); const src = evs.length ? evs : (RWin && RWin.win ? S().of(RWin.win.tr.id).filter(e => e.type === 'rhythm' && C.ev.s(e) >= RWin.win.a - 1e-6 && C.ev.s(e) < RWin.win.b) : []); if (!src.length) return U().toast(t('cpro.q.none')); const n = await U().prompt(ka() ? 'Pattern-ის სახელი' : 'Pattern name', ka() ? 'ჩემი რითმი' : 'My rhythm'); if (!n) return; await L.save(src, n); paint(); } });
    const imp = h('button', { text: ka() ? 'იმპორტი' : 'Import', onclick: async () => { const [f] = await U().pickFile('.json'); if (!f) return; try { const j = JSON.parse(await f.text()); const list = (Array.isArray(j) ? j : [j]).filter(x => x && Array.isArray(x.strokes)).map(x => Object.assign(x, { id: 'my:' + C.uid('p') })); L.saveMine(L.mine().concat(list)); paint(); } catch (e) { U().toast(t('cpro.pkg.bad')); } } });
    return U().panel(t('cpro.lib.title'), [h('div', { class: 'row', style: 'flex-wrap:wrap' }, [U().field(t('cpro.lib.bpm'), bpm), U().field(t('cpro.lib.times'), reps)]), h('div', { class: 'row', style: 'flex-wrap:wrap' }, [saveWin, imp]), body]);
  }
  let RWin = null, RRoll = null, RPanels = [];
  let REd = null;
  C.ws.add('rhythm', {
    mount(el) {
      if (RW.bar === 0) RW.bar = Math.max(0, tm().barAt(tm().secondsToTicks(E().position())).bar);
      const seqBox = h('div', { style: 'padding:8px 12px 10px' }), rollBox = h('div', { style: 'position:absolute;inset:0' }), listBox = h('div', { style: 'height:260px' });
      const M = C.midi, rec = h('button', { class: 'pr-rec' + (M.Rec.on ? ' on' : ''), type: 'button', 'data-tip': t('cpro.rh.keysHint') }, [U().icon('rec'), h('span', { text: M.Rec.on ? t('cpro.rh.stopRec') : t('cpro.rh.record') })]);
      rec.onclick = () => { M.setCfg('mode', 'rhythm'); if (M.Rec.on) { const n = M.Rec.stop(); E().pause(); U().toast((ka() ? 'ჩაიწერა: ' : 'Recorded: ') + n); } else M.Rec.start(); rec.classList.toggle('on', M.Rec.on); rec.lastChild.textContent = M.Rec.on ? t('cpro.rh.stopRec') : t('cpro.rh.record'); };
      const clear = h('button', { type: 'button', text: t('cpro.rh.clear'), onclick: () => { if (!RWin || !RWin.win) return; const w = RWin.win; const evs = S().of(w.tr.id).filter(e => e.type === 'rhythm' && C.ev.s(e) >= w.a - 1e-6 && C.ev.s(e) < w.b && !e.lock); S().tx('Clear visible', () => evs.forEach(e => S().del(e.id))); } });
      const lp = midiPanel('rhythm'), lib = library(); lib._open = true;
      REd = U().editor(el, { id: 'rhythm', bar: [h('span', { class: 'cpe-t', text: t('cpro.rh.title') }), rec, h('span', { class: 'cpe-sep' }), U().btn({ text: 'Quantize', cmd: 'edit.quantize' }), U().btn({ text: t('cpro.rh.restore'), cmd: 'edit.unquantize' }), clear],
        main: U().stack('rhythm', [{ k: 'seq', title: 'Step Sequencer', el: seqBox, h: 'auto' }, { k: 'roll', title: t('cpro.rh.roll'), el: rollBox, fill: true }]),
        side: [lib, quantPanel(), articulation(), lp, U().panel(t('cpro.el.title'), [listBox])] });
      RPanels = [];
      RWin = sequencer(seqBox); RRoll = rhythmRoll(rollBox); C.ed.eventList(listBox, { type: 'rhythm' });
      this._list = listBox;
    },
    unmount() { if (REd) REd.unmount(); REd = null; if (RWin) RWin.destroy(); if (RRoll) RRoll.destroy(); RPanels.forEach(p => p._un && p._un()); if (this._list && this._list._un) this._list._un(); RWin = RRoll = null; },
    frame(pos) { if (RWin) RWin.frame(pos); if (RRoll) RRoll.frame(pos); },
    dock(host) {
      const wrap = h('div', { style: 'height:100%;padding:8px 12px;overflow:auto' });
      const sb = h('div'), side = h('div', { class: 'col', style: 'gap:8px;margin-top:8px;max-width:380px' });
      const keys = h('details', { style: 'margin-top:12px' }, [h('summary', { text: t('cpro.rh.dockKeys') }), side]);
      wrap.append(sb, keys); host.append(wrap);
      const sq = sequencer(sb);
      side.append(U().keyboard(60, 71, n => { const a = C.midi.actionOf(n); return a ? [(C.STROKES[a] || {}).sym || a, PD.theory.pcName(n)] : ['', PD.theory.pcName(n)]; }, (n, on, v) => on ? C.midi.noteOn(n, v || 100, E().ctx.currentTime, { src: 'screen' }) : C.midi.noteOff(n, E().ctx.currentTime)), h('small', { class: 'mut', text: 'A / S / D / F / G / H / J' }), h('div', { class: 'row', style: 'flex-wrap:wrap' }, L.builtIn().filter(R => R.src === 'teacher').map(R => h('button', { text: PD.i18n.pick(R.name), 'data-tip': t('cpro.lib.insert'), onclick: () => L.insert(R.id, E().position()) }))));
      dockApi.set(host, { frame: p => sq.frame(p), unmount: () => sq.destroy() });
    }
  });

  /* ================= Piano Roll + Tablature ================= */
  let PRoll = null, PTab = null, PR = Object.assign({ range: true, scale: true, chordHl: true, ghost: true }, PD.store.get('cpro.pr', {}));
  const melTrack = () => firstOf(['melody', 'solo', 'midi']);
  const SCALES = { '': [0, 2, 4, 5, 7, 9, 11], m: [0, 2, 3, 5, 7, 8, 10] };
  const auditionNotes = C.pianoAudition = () => !!PRM.audition;
  const noteGrid = tk => {
    const snap = P().prefs.snap, bar = tm().barAt(tk);
    return typeof C.GRIDS[snap] === 'number' ? C.GRIDS[snap] : snap === 'bar' ? bar.len : snap === 'beat' ? tm().beatTicks(bar.sig) : C.PPQ / 4;
  };
  /** the length of a new note in ticks: 'grid' = one snap step, else the length chosen or last drawn */
  const noteLen = tk => PRM.len === 'grid' || !(+PRM.len > 0) ? noteGrid(tk) : Math.round(+PRM.len);
  const LENS = () => [['grid', t('cpro.pr.lenGrid')], [C.PPQ / 4, '1/16'], [C.PPQ / 2, '1/8'], [C.PPQ, '1/4'], [C.PPQ * 2, '1/2'], [C.PPQ * 4, t('cpro.pr.lenBar')]];
  let lenSel = null;
  const rememberLen = e => { if (!e) return; const a = tm().secondsToTicks(C.ev.s(e)), dk = Math.max(1, Math.round(tm().secondsToTicks(C.ev.e(e)) - a)); PRM.len = dk; savePRM(); if (lenSel) lenSel.sync(); };
  const pianoNotes = () => melTrack() ? S().of(melTrack().id).filter(e => e.type === 'note') : [];
  function insertPianoNote(m, s, vel, position) {
    const track = melTrack();
    if (!track) { U().toast(t('cpro.pr.noTrack')); return null; }
    if (track.lock) { U().toast(t('cpro.a.locked')); return null; }
    const tk = tm().secondsToTicks(s), dk = noteLen(tk);
    return S().tx('Add note', () => S().add(Object.assign(
      track.tb === 'abs' ? { tb: 'abs', s, d: tm().ticksToSeconds(tk + dk) - s } : { tb: 'mus', tk, dk },
      { type: 'note', trackId: track.id, m, vel, src: 'manual' }, position || C.ed.tabFor(m)
    )));
  }
  function pianoLanes() { const out = []; for (let m = 96; m >= 36; m--) { const pc = m % 12, black = [1, 3, 6, 8, 10].includes(pc), inP = PD.theory.positions(m).length > 0; out.push({ key: m, m, black, label: PD.theory.name(m) + (inP && PR.range ? ' ·' : ''), mark: PR.range ? (inP ? '#30D158' : null) : null }); } return out; }
  const PRM = Object.assign({ mode: 'draw', neck: true, tab: true, side: false, velH: 48, pitchH: 20, audition: true, len: C.PPQ || 480 }, PD.store.get('cpro.prm', {})), savePRM = () => PD.store.set('cpro.prm', PRM);
  const KEYS = { press: new Set(), lit: new Set() };            // keys lit now: pressed on screen, sounding at the playhead
  const strLabel = st => (PD.instrument.profile.strings[st - 1] || {}).label || '?' + st;
  const placeOf = e => e.str && e.fret != null ? { str: e.str, fret: e.fret } : C.ed.tabFor(e.m);
  /** the finger of notes (the selected ones by default): 'T' the thumb, 1–4, null = not set. An open string has none; a locked note stays */
  C.setFinger = (v, list, o) => {
    const ns = (list || C.sel.events()).filter(e => e.type === 'note'); if (!ns.length) { U().toast(t('cpro.pr.fiPick')); return false; }
    const free = ns.filter(e => !e.lock && !S().track(e.trackId)?.lock); if (!free.length) { U().toast(t('cpro.pr.fiLock')); return false; }
    const on = free.filter(e => placeOf(e).fret > 0); if (v != null && !on.length) { U().toast(t('cpro.pr.fiOpen')); return false; }
    if (o && o.toggle && v != null && on.every(e => e.fi === v)) v = null;
    const todo = v == null ? free.filter(e => e.fi != null) : on.filter(e => e.fi !== v);
    if (todo.length) S().tx('Finger', () => todo.forEach(e => S().set(e.id, Object.assign({ fi: v, edited: true }, e.str ? {} : placeOf(e)))));
    return true;
  };
  const scaleSet = () => { const k = P().meta.key && C.parseChord(P().meta.key); if (!PR.scale || !k) return null; return new Set((SCALES[/^m/.test(k.q) ? 'm' : ''] || SCALES['']).map(i => (k.root + i) % 12)); };
  function pianoRoll(host, hk) {
    hk = hk || {};
    /* a note pressed, drawn or dragged sounds for as long as the button is held — up to the recording's own length */
    let held = null;
    const release = () => { const v = held; held = null; if (v && v.g) { try { const c = E().ctx; v.g.gain.setTargetAtTime(0, c.currentTime, .04); v.src.stop(c.currentTime + .3); } catch (_) {} } };
    const hold = q => { release(); if (!auditionNotes()) return; held = C.vi.note(E().ctx, E().dest((melTrack() || { id: 'master' }).id), Object.assign({ vel: .8, dur: 3 }, q)); addEventListener('pointerup', release, { once: true }); addEventListener('pointercancel', release, { once: true }); };
    const lanes = pianoLanes, key = () => P().meta.key && C.parseChord(P().meta.key);
    let syncView = () => {};
    const viewTools = api => {
      const ico = (icon, tip, run) => U().btn({ icon, tip, cls: 'pr-ico', run });
      const HL = Math.log(6000 / 8), hs = h('input', { type: 'range', min: 0, max: 1000, step: 1, class: 'pr-zs', 'aria-label': t('cpro.pr.hzoom'), 'data-tip': t('cpro.pr.hzoom') });
      const vs = h('input', { type: 'range', min: 8, max: 48, step: 1, class: 'pr-zs v', 'aria-label': t('cpro.pr.vzoom'), 'data-tip': t('cpro.pr.vzoom') });
      hs.oninput = () => { const pps = 8 * Math.exp(+hs.value / 1000 * HL), c = api.sOf(api.W / 2); api.zoom(pps / api.V.pps, c, api.W / 2); };
      vs.oninput = () => api.setLaneH(+vs.value);
      syncView = () => { if (document.activeElement !== hs) hs.value = String(Math.round(Math.log(api.V.pps / 8) / HL * 1000)); if (document.activeElement !== vs) vs.value = String(api.laneH); };
      const fit = ico('zoom', t('cpro.pr.fitAll'), () => {
        const notes = pianoNotes(), pos = E().position();
        const a = notes.length ? Math.min(...notes.map(C.ev.s)) : Math.max(0, pos - 2), b = notes.length ? Math.max(...notes.map(C.ev.e)) : a + 8;
        api.fit(a, Math.max(a + .5, b));
        if (notes.length) { const hi = Math.max(...notes.map(e => e.m)), lo = Math.min(...notes.map(e => e.m)), rows = hi - lo + 3, room = api.viewH || 300; api.setLaneH(C.clamp(Math.floor(room / rows), 8, 28)); api.scrollToLane(96 - (lo + hi) / 2); }
        syncView();
      });
      fit.classList.add('pr-fit');
      api.view = { h: f => api.zoom(f, E().position()), v: f => api.vzoom(f), fit: () => fit.click() };   // the View menu's zoom commands and their keys act here while the Piano Roll is open
      setTimeout(syncView, 0);
      return [h('div', { class: 'pr-zg', role: 'group', 'aria-label': t('cpro.pr.hzoom') }, [h('span', { class: 'pr-zl', text: '↔' }), ico('minus', t('cpro.pr.zoomOut'), () => api.zoom(1 / 1.45, E().position())), hs, ico('plus', t('cpro.pr.zoomIn'), () => api.zoom(1.45, E().position()))]),
        h('div', { class: 'pr-zg', role: 'group', 'aria-label': t('cpro.pr.vzoom') }, [h('span', { class: 'pr-zl', text: '↕' }), ico('minus', t('cpro.pr.vzoomOut'), () => api.vzoom(1 / 1.25)), vs, ico('plus', t('cpro.pr.vzoomIn'), () => api.vzoom(1.25))]),
        fit];
    };
    const roll = Roll(host, { keysW: 78, laneH: () => PRM.pitchH, velocity: true, velResize: true, pianoKeys: true, rowLabels: true, selFill: '#FFFFFF', lanes,
      hbar: true, viewTools, onView: () => syncView(), span: () => C.projEnd ? C.projEnd() : 60, minLaneH: 8, maxLaneH: 48,
      setLaneH: v => { PRM.pitchH = v; savePRM(); },
      velH: v => { if (v == null) return PRM.velH; PRM.velH = v; savePRM(); },
      keyState: () => ({ lit: new Set([...KEYS.press, ...KEYS.lit]), sel: new Set(C.sel.events().filter(e => e.type === 'note').map(e => Math.round(e.m))), scale: scaleSet() }),
      onKey: (m, on, v) => { if (hk.onKey) return hk.onKey(m, on, v); if (on && auditionNotes()) C.vi.note(E().ctx, E().dest((melTrack() || { id: 'master' }).id), { m, vel: (v || 96) / 127, dur: .8 }); },
      canDraw: () => !hk.noDraw && PRM.mode === 'draw', drawDrag: true, rightErase: !hk.noDraw,
      minLen: e => { const tk = tm().secondsToTicks(C.ev.s(e)); return Math.max(.01, tm().ticksToSeconds(tk + noteGrid(tk)) - C.ev.s(e)); },
      drawEnd: e => { if (e) rememberLen(e); },
      resized: e => rememberLen(e),
      resizeL: (e, ns) => S().set(e.id, Object.assign(C.ev.span(e, ns, C.ev.e(e)), { edited: true })),
      events: pianoNotes, laneOf: e => 96 - Math.round(e.m),
      ghosts: () => PR.ghost ? P().tracks.filter(x => ['melody', 'solo', 'midi'].includes(x.kind) && x.id !== (melTrack() || {}).id).flatMap(x => S().of(x.id).filter(e => e.type === 'note')) : [],
      color: e => !PD.theory.positions(e.m).length ? '#EF6262' : e.str ? PD.instrument.color(e.str) : '#B3A0DC', textColor: e => e.str && PD.theory.positions(e.m).length ? '#17110C' : '#fff',
      badge: e => e.fi && C.neck.FINGER[e.fi] ? { text: String(e.fi), color: C.neck.FINGER[e.fi] } : null,
      text: (e, w) => PD.theory.name(e.m) + (e.str && w > 70 ? '   ' + strLabel(e.str) + ' · ' + e.fret : ''),
      decorate: (g, ln, y, lh, W) => { const k = key(); if (PR.scale && k) { const sc = SCALES[/^m/.test(k.q) ? 'm' : ''] || SCALES[''], rel = ((ln.m - k.root) % 12 + 12) % 12; if (sc.includes(rel)) { g.fillStyle = 'rgba(215,165,116,.05)'; g.fillRect(0, y, W, lh); } } if (PR.range && !PD.theory.positions(ln.m).length) { g.fillStyle = 'rgba(255,69,58,.035)'; g.fillRect(0, y, W, lh); }
        if (PR.chordHl) { const ct = P().tracks.find(x => x.kind === 'chords'); if (ct) S().of(ct.id).forEach(c => { const q = C.parseChord(c.name); if (!q) return; const T = PD.theory.CHORD_TYPES.find(x => x.k === q.q); if (!T || !T.iv.map(i => (q.root + i) % 12).includes(ln.m % 12)) return; const x0 = roll ? roll.xOf(C.ev.s(c)) : 0, x1 = roll ? roll.xOf(C.ev.e(c)) : 0; g.fillStyle = 'rgba(139,199,169,.07)'; g.fillRect(x0, y, x1 - x0, lh); }); } },
      create: (ln, s) => {
        const e = insertPianoNote(ln.m, s, 90);
        if (e) hold(e.str ? { s: e.str, f: e.fret } : { m: e.m });
        return e;
      },
      move: (e, s, li) => { const m = 96 - li, p = C.ev.at(e, s); if (m !== e.m) { Object.assign(p, { m }, C.ed.tabFor(m, e.str)); hold({ m }); } S().set(e.id, Object.assign(p, { edited: true })); },
      resize: (e, end) => S().set(e.id, Object.assign(C.ev.span(e, C.ev.s(e), end), { edited: true })), dblEvent: e => { if (PRM.mode === 'preview') C.ed.edit(e); }, preview: (ln, e) => hold(e && e.str ? { s: e.str, f: e.fret } : { m: e ? e.m : ln.m }) });
    const un = [C.sel.on(() => roll.keys()), S().on(f => { if (f.ev) roll.keys(); })]; const d0 = roll.destroy; roll.destroy = () => { un.forEach(f => f()); d0(); };
    const selected = C.sel.events().find(e => e.type === 'note' && e.trackId === melTrack()?.id);
    const notes = pianoNotes();
    const pitch = selected?.m ?? (notes.length ? notes.reduce((sum, e) => sum + e.m, 0) / notes.length : 69);
    roll.scrollToLane(96 - Math.round(pitch));
    return roll;
  }
  /** Piano Roll · panduri neck · tablature are three views of the same notes: what is played, chosen or moved in one shows in the others */
  function melodyLink(o) {
    const dest = () => E().dest((melTrack() || { id: 'master' }).id), M = C.midi, voices = new Map();
    const lat = () => E().ctx.currentTime - E().outLat();
    const timers = new Set(), recordingKeys = new Set();
    const after = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); };
    /* a dot on the neck carries the finger; without one it stays blank (the fret's number is under the neck) */
    const dot = q => Object.assign({}, q, { label: q.fi ? String(q.fi) : q.f ? '' : '0' }), at = e => ({ s: e.str, f: e.fret, fi: e.fi });
    function show(m, chosen) { const ps = PD.theory.positions(m); if (o.neck()) o.neck().show({ chosen: chosen && chosen.s ? [dot(chosen)] : [], cand: ps.filter(p => !chosen || p.s !== chosen.s || p.f !== chosen.f) }); o.info(m, chosen, ps); }
    function insert(m, sf) {
      const e = insertPianoNote(m, E().position(), 96, sf ? { str: sf.s, fret: sf.f } : null);
      if (e) { C.sel.set([e.id]); E().seek(C.ev.e(e)); o.roll().revealTime(E().position()); }
      return e;
    }
    function key(m, on, v) {
      if (on) { KEYS.press.add(m); if (PRM.mode === 'record') { M.setCfg('mode', 'melody'); M.noteOn(m, v || 100, lat(), { src: 'screen', ts: performance.now() }); recordingKeys.add(m); }
        else { if (auditionNotes()) voices.set(m, C.vi.note(E().ctx, dest(), { m, vel: (v || 96) / 127, dur: 4 })); if (PRM.mode === 'draw') { const e = insert(m); show(m, e && e.str ? { s: e.str, f: e.fret } : null); o.roll().keys(); return; } }
        show(m, null); }
      else { KEYS.press.delete(m); const vo = voices.get(m); voices.delete(m); if (vo && vo.g) { try { vo.g.gain.setTargetAtTime(0, E().ctx.currentTime, C.vi.params.release / 3000); vo.src.stop(E().ctx.currentTime + .6); } catch (_) {} } if (recordingKeys.delete(m)) M.noteOff(m, lat()); }
      o.roll().keys();
    }
    function fret(s, f) {
      const m = Math.round(PD.theory.midi(s, f)), one = C.sel.events().filter(e => e.type === 'note');
      if (PRM.mode === 'preview' && one.length === 1 && Math.round(one[0].m) === m && (one[0].str !== s || one[0].fret !== f) && !one[0].lock) {   // another place of the selected note's pitch: move it there
        S().tx('String', () => S().set(one[0].id, { str: s, fret: f, edited: true })); if (auditionNotes()) C.vi.note(E().ctx, dest(), { s, f, vel: .8, dur: 1.2 }); U().toast(t('cpro.pr.moved', { n: PD.theory.name(m), s: strLabel(s), f }), { ms: 1400 }); show(m, { s, f }); return; }
      KEYS.press.add(m); o.roll().keys(); after(() => { KEYS.press.delete(m); o.roll().keys(); }, 260);
      if (PRM.mode === 'record') { M.setCfg('mode', 'melody'); M.noteOn(m, 100, lat(), { src: 'screen', ts: performance.now(), sf: { s, f } }); recordingKeys.add(m); after(() => { if (recordingKeys.delete(m)) M.noteOff(m, lat()); }, 300); }
      else { if (auditionNotes()) C.vi.note(E().ctx, dest(), { s, f, vel: .8, dur: 1.5 }); if (PRM.mode === 'draw') insert(m, { s, f }); }
      show(m, { s, f });
    }
    function selection() { const ns = C.sel.events().filter(e => e.type === 'note'); if (!ns.length) return; if (ns.length === 1) { const e = ns[0]; show(Math.round(e.m), e.str ? at(e) : null); return; }
      if (o.neck()) o.neck().show({ chosen: ns.filter(e => e.str).map(e => dot(at(e))), cand: [] }); o.info(null); }
    let lastLit = '';
    function frame(pos) { const T = melTrack(); let on = []; if (E().T.playing && T) on = S().of(T.id).filter(e => e.type === 'note' && C.ev.s(e) <= pos && C.ev.e(e) > pos); const k = on.map(e => e.id).join();
      if (k === lastLit) return; lastLit = k; KEYS.lit = new Set(on.map(e => Math.round(e.m))); o.roll().keys(); if (o.neck()) o.neck().show({ lit: on.filter(e => e.str).map(at) }); if (on.length && o.neck()) on.forEach(e => e.str && o.neck().pluck(e.str, e.fret)); }
    const un = [C.sel.on(selection), S().on(f => { if (f.ev) selection(); })];
    return { key, fret, frame, destroy() { un.forEach(f => f()); timers.forEach(clearTimeout); recordingKeys.forEach(m => M.noteOff(m, lat())); voices.forEach((voice, m) => key(m, false)); KEYS.press.clear(); KEYS.lit.clear(); } };
  }
  const TABH = 106;
  /** the tablature under the roll: E on top, C♯, A (the bass) at the bottom — as everywhere in the app */
  function tablature(host, roll) {
    const cv = h('canvas', { style: 'display:block;width:100%;height:' + TABH + 'px;cursor:text', tabindex: '0', 'aria-label': t('cpro.pr.tab'), 'data-tip': t('cpro.pr.tabHint') }), fin = h('input', { type: 'text', class: 'pr-fin', maxlength: '1', autocomplete: 'off', 'aria-label': t('cpro.pr.fiType'), title: t('cpro.pr.fiType'), style: 'position:absolute;width:22px;height:20px;min-height:0;padding:0;display:none;font:700 11px var(--mono);text-align:center;z-index:4' }), edit = h('input', { type: 'text', style: 'position:absolute;width:34px;display:none;font:600 12px var(--mono);text-align:center;z-index:4' }), box = h('div', { style: 'position:relative' }, [cv, edit, fin]); host.append(box);
    const g = cv.getContext('2d'); let W = 0, dpr = 1, dirty = true, focus = null; const ys = { 3: 18, 2: 50, 1: 82 }, KX = 78, FY = 15;   // FY: the finger sits under its fret number
    const ART = { slide: '/', hammer: 'h', pull: 'p', vib: '~', trem: 'tr', acc: '>', mute: 'x', pause: '—' };
    const notes = pianoNotes;
    function draw() { dpr = devicePixelRatio || 1; W = box.getBoundingClientRect().width; cv.width = W * dpr; cv.height = TABH * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#0E0E10'; g.fillRect(0, 0, W, TABH);
      [3, 2, 1].forEach(s => { g.strokeStyle = '#4A4A52'; g.lineWidth = s === 1 ? 2 : 1.2; g.beginPath(); g.moveTo(KX, ys[s]); g.lineTo(W, ys[s]); g.stroke(); g.fillStyle = '#C9C9CF'; g.font = '600 11px system-ui'; g.fillText(PD.instrument.profile.strings[s - 1].label, 10, ys[s] + 4); }); g.lineWidth = 1;
      const xo = x => KX + x; notes().forEach(e => { const x = xo(roll.xOf(C.ev.s(e))); if (x < KX - 10 || x > W + 10) return; const sl = C.sel.ids.has(e.id), out = !PD.theory.positions(e.m).length;
        if (out) { g.fillStyle = '#FF6B61'; g.font = '700 12px system-ui'; g.fillText('!', x, 52); return; }   // not on the panduri: an error
        if (!e.str || e.fret == null || !ys[e.str]) { if (!e.str && e.fret == null) { g.strokeStyle = sl ? '#D7A574' : '#C99A4E'; g.setLineDash([2, 2]); g.strokeRect(x - 7, 41, 16, 15); g.setLineDash([]); g.fillStyle = '#E0B25E'; g.font = '700 11px system-ui'; g.fillText('?', x - 2, 52); } else { g.fillStyle = '#FF6B61'; g.font = '700 12px system-ui'; g.fillText('!', x, 52); } return; }
        const y = ys[e.str]; g.fillStyle = sl ? '#D7A574' : '#0E0E10'; g.fillRect(x - 8, y - 8, 18, 15); g.fillStyle = sl ? '#111' : Math.abs(PD.theory.midi(e.str, e.fret) - e.m) > .5 ? '#FF6B61' : '#F2F2F4'; g.font = '700 12px var(--mono), monospace'; g.textAlign = 'center'; g.fillText(String(e.fret), x + 1, y + 4);
        const fc = C.neck.FINGER[e.fi]; if (fc) { g.fillStyle = fc; g.beginPath(); g.arc(x + 1, y + FY, 6.5, 0, 7); g.fill(); g.fillStyle = '#16100B'; g.font = '700 10px system-ui'; g.fillText(String(e.fi), x + 1, y + FY + 3.6); }
        else if (e.fret > 0) { g.strokeStyle = sl ? '#D7A574' : '#4B4844'; g.beginPath(); g.arc(x + 1, y + FY, 4, 0, 7); g.stroke(); }   // a finger can still be written here
        g.textAlign = 'left';
        if (e.art && ART[e.art]) { g.fillStyle = '#F3C89E'; g.font = '10px system-ui'; g.fillText(ART[e.art], x + 10, y - 6); } }); }
    /* the finger row: 1–4 or T writes the finger and steps to the next fretted note, so a whole melody is fingered from the keyboard */
    let fid = null;
    const putFin = () => { const e = S().ev(fid); if (!e || !ys[e.str]) { fin.style.display = 'none'; return; } fin.style.left = (KX + roll.xOf(C.ev.s(e)) - 10) + 'px'; fin.style.top = (ys[e.str] + FY - 10) + 'px'; };
    const openFin = e => { fid = e.id; C.sel.set([e.id]); roll.revealTime(C.ev.s(e)); fin.value = e.fi ? String(e.fi) : ''; fin.style.display = 'block'; putFin(); fin.focus({ preventScroll: true }); fin.select(); };
    const stepFin = d => { const L = notes().filter(n => n.str && n.fret > 0 && !n.lock).sort((a, b) => C.ev.s(a) - C.ev.s(b) || b.str - a.str), nx = L[L.findIndex(n => n.id === fid) + d]; if (nx) openFin(nx); else if (d > 0) fin.blur(); };
    fin.onblur = () => { fin.style.display = 'none'; fid = null; };
    fin.oninput = () => { const e = S().ev(fid); fin.value = e && e.fi ? String(e.fi) : ''; };                 // only the keys below write
    fin.onkeydown = ev => {
      const e = S().ev(fid), k = /^(Digit|Numpad)[1-4]$/.test(ev.code) ? +ev.code.slice(-1) : ev.code === 'KeyT' ? 'T' : null; if (!e || ev.code === 'Escape') return;
      if (ev.metaKey || ev.ctrlKey) { if (ev.code === 'KeyZ') { ev.preventDefault(); C.cmd.run(ev.shiftKey ? 'edit.redo' : 'edit.undo'); fin.oninput(); fin.select(); } return; }
      ev.preventDefault();
      if (k) { if (C.setFinger(k, [e])) stepFin(1); }
      else if (/^(Digit0|Numpad0|Backspace|Delete)$/.test(ev.code)) { C.setFinger(null, [e]); fin.value = ''; }
      else if (ev.code === 'ArrowRight' || (ev.code === 'Tab' && !ev.shiftKey)) stepFin(1);
      else if (ev.code === 'ArrowLeft' || ev.code === 'Tab') stepFin(-1);
      else if (/Enter$/.test(ev.code)) fin.blur();
    };
    cv.onmousedown = ev => ev.preventDefault();   // the press must not take the focus back from the field it opens
    cv.onpointerdown = ev => { const r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, far = n => Math.abs(KX + roll.xOf(C.ev.s(n)) - x), row = ev.altKey ? 0 : [3, 2, 1].find(q => Math.abs(ys[q] + FY - y) <= 7), fe = row && notes().filter(n => n.str === row && n.fret > 0 && far(n) < 10).sort((a, b) => far(a) - far(b))[0];
      if (fe) { if (fe.lock || S().track(fe.trackId)?.lock) { C.sel.set([fe.id]); U().toast(t('cpro.pr.fiLock')); } else openFin(fe); return; }
      const s = [3, 2, 1].reduce((b, q) => Math.abs(ys[q] - y) < Math.abs(ys[b] - y) ? q : b, 3);
      const e = notes().find(n => Math.abs(KX + roll.xOf(C.ev.s(n)) - x) < 10 && (n.str === s || !n.str)); if (!e) return; C.sel.set([e.id]); if (e.lock || S().track(e.trackId)?.lock) return; focus = e.id;
      if (ev.altKey) { const ks = [null, 'slide', 'hammer', 'pull', 'vib', 'trem', 'acc', 'mute', 'pause'], i = ks.indexOf(e.art || null); S().tx('Technique', () => S().set(e.id, { art: ks[(i + 1) % ks.length], edited: true })); return; }
      edit.style.display = 'block'; edit.style.left = (KX + roll.xOf(C.ev.s(e)) - 16) + 'px'; edit.style.top = (ys[e.str || s] - 10) + 'px'; edit.value = e.fret != null ? e.fret : ''; edit.dataset.s = e.str || s; edit.focus(); edit.select(); };
    edit.onkeydown = ev => { const e = S().ev(focus); if (!e) return; if (ev.key === 'Enter') { const f = parseInt(edit.value, 10), s = +edit.dataset.s; edit.style.display = 'none'; if (!(f >= 0 && f <= PD.instrument.fretCount)) { U().toast(t('cpro.pr.v.fret', { n: PD.theory.name(e.m), f: edit.value })); return; } const m = Math.round(PD.theory.midi(s, f)); S().tx('Fret', () => S().set(e.id, { str: s, fret: f, m, edited: true })); if (auditionNotes()) C.vi.note(E().ctx, E().dest(e.trackId), { s, f, vel: .7, dur: .4 }); }
      else if (ev.key === 'Escape') edit.style.display = 'none';
      else if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') { ev.preventDefault(); const s = C.clamp((e.str || 1) + (ev.key === 'ArrowUp' ? 1 : -1), 1, 3), f = PD.theory.positions(e.m).find(q => q.s === s); if (f) { S().tx('String', () => S().set(e.id, { str: s, fret: f.f, edited: true })); edit.dataset.s = s; edit.value = f.f; edit.style.top = (ys[s] - 10) + 'px'; } else U().toast(ka() ? 'ამ სიმზე ეს ნოტი არ არის' : 'This note is not on that string'); } };
    edit.onblur = () => { edit.style.display = 'none'; };
    const un = [S().on(() => { dirty = true; }), C.sel.on(() => { dirty = true; })];
    return { frame() { if (dirty || roll._lastX0 !== roll.V.x0 || roll._lastPps !== roll.V.pps) { dirty = false; roll._lastX0 = roll.V.x0; roll._lastPps = roll.V.pps; draw(); if (fid) putFin(); } }, destroy() { un.forEach(f => f()); } };
  }
  /** the playability check: range, frets, strings, simultaneous notes, stretches, jumps */
  C.validateNotes = notes => {
    const out = [], ns = notes.slice().sort((a, b) => C.ev.s(a) - C.ev.s(b));
    // one note at a time: four different things, never one answer for all of them
    //   range — the pitch is not on the panduri at all · untab — playable, but string / fret not set yet (a warning)
    //   str / fret — a string or fret that does not exist · mismatch — the string and fret sound another pitch
    const SC = PD.instrument.stringCount || 3, FC = PD.instrument.fretCount, lab = n => (PD.instrument.profile.strings[n - 1] || {}).label || String(n);
    ns.forEach(e => { const nm = PD.theory.name(e.m), tt = C.fmt(C.ev.s(e)), has = v => v != null && v !== '';
      if (!PD.theory.positions(e.m).length) return out.push({ e, kind: 'range', msg: t('cpro.pr.v.range', { n: nm, t: tt }), lvl: 'err' });
      if (!has(e.str) && !has(e.fret)) return out.push({ e, kind: 'untab', msg: t('cpro.pr.v.untab', { n: nm, t: tt }), lvl: 'warn' });
      if (!has(e.str) || !has(e.fret)) return out.push({ e, kind: 'half', msg: t('cpro.pr.v.half', { n: nm, t: tt }), lvl: 'err' });
      if (!(Number.isInteger(+e.str) && +e.str >= 1 && +e.str <= SC)) return out.push({ e, kind: 'str', msg: t('cpro.pr.v.str', { n: nm, t: tt, s: e.str, k: SC }), lvl: 'err' });
      if (!(Number.isInteger(+e.fret) && +e.fret >= 0 && +e.fret <= FC)) return out.push({ e, kind: 'fret', msg: t('cpro.pr.v.fret', { n: nm, t: tt, f: e.fret, k: FC }), lvl: 'err' });
      const pm = PD.theory.midi(+e.str, +e.fret); if (Math.abs(pm - e.m) > .5) out.push({ e, kind: 'mismatch', msg: t('cpro.pr.v.mismatch', { t: tt, s: lab(+e.str), f: e.fret, p: PD.theory.name(pm), n: nm }), lvl: 'err' }); });
    for (let i = 0; i < ns.length; i++) { const a = ns[i], on = ns.filter(b => b !== a && C.ev.s(b) < C.ev.e(a) - .01 && C.ev.e(b) > C.ev.s(a) + .01 && C.ev.s(b) >= C.ev.s(a)); if (!on.length) continue; const all = [a].concat(on), tt = C.fmt(C.ev.s(a));
      if (all.length > 3) out.push({ e: a, msg: t('cpro.pr.v.many', { t: tt, k: all.length }), lvl: 'err' });
      const strs = all.map(x => x.str).filter(Boolean); if (new Set(strs).size < strs.length) out.push({ e: a, msg: t('cpro.pr.v.same', { t: tt }), lvl: 'err' });
      const fr = all.map(x => x.fret).filter(f => f > 0); if (fr.length > 1 && Math.max(...fr) - Math.min(...fr) > 4) out.push({ e: a, msg: t('cpro.pr.v.stretch', { t: tt, d: Math.max(...fr) - Math.min(...fr) }), lvl: 'warn' }); }
    for (let i = 1; i < ns.length; i++) { const a = ns[i - 1], b = ns[i]; if (a.fret > 0 && b.fret > 0 && Math.abs(a.fret - b.fret) > 7 && C.ev.s(b) - C.ev.e(a) < .12) out.push({ e: b, msg: t('cpro.pr.v.jump', { t: C.fmt(C.ev.s(b)), d: Math.abs(a.fret - b.fret) }), lvl: 'warn' }); }
    return out;
  };
  function noteTools(valid) {
    const sel = () => { const evs = C.sel.events().filter(e => e.type === 'note'); return evs.length ? evs : (melTrack() ? S().of(melTrack().id).filter(e => e.type === 'note') : []); };
    const tr = (k) => { const evs = sel(); S().tx('Transpose ' + k, () => evs.forEach(e => { if (!e.lock) { const m = e.m + k; S().set(e.id, Object.assign({ m, edited: true }, C.ed.tabFor(m, e.str))); } })); };
    const legato = () => { const evs = sel().slice().sort((a, b) => C.ev.s(a) - C.ev.s(b)); S().tx('Legato', () => evs.forEach((e, i) => { const nx = evs[i + 1]; if (nx && !e.lock) S().set(e.id, C.ev.span(e, C.ev.s(e), C.ev.s(nx))); })); };
    const human = () => { const evs = sel(); S().tx('Humanize', () => evs.forEach(e => { if (e.lock) return; const p = C.ev.at(e, C.ev.s(e) + (Math.random() * 2 - 1) * .012); p.vel = C.clamp(Math.round((e.vel || 90) + (Math.random() * 2 - 1) * 10), 1, 127); p.orig = e.orig || { s: C.ev.s(e), d: C.ev.d(e), vel: e.vel }; S().set(e.id, p); })); };
    const arp = mode => { const T = melTrack(), ct = P().tracks.find(x => x.kind === 'chords'); if (!T || !ct) return; const a = C.sel.range ? C.sel.range.a : E().T.loop.a, b = C.sel.range ? C.sel.range.b : E().T.loop.b, grid = C.GRIDS[P().prefs.snap] && typeof C.GRIDS[P().prefs.snap] === 'number' ? C.GRIDS[P().prefs.snap] : C.PPQ / 2;
      S().tx('Arpeggiate', () => S().of(ct.id).forEach(c => { const s0 = Math.max(a, C.ev.s(c)), s1 = Math.min(b, C.ev.e(c)); if (s1 <= s0) return; const fr = c.voicing || (C.voicingsOf(c.name)[0] || {}).frets; if (!fr) return; let ms = fr.map((f, i) => ({ s: i + 1, f, m: Math.round(PD.theory.midi(i + 1, f)) })).sort((x, y) => x.m - y.m); if (mode === 'down') ms.reverse(); if (mode === 'updown') ms = ms.concat(ms.slice(1, -1).reverse());
        let tk = tm().secondsToTicks(s0), i = 0; while (tm().ticksToSeconds(tk) < s1 - .01) { const q = ms[i % ms.length]; S().add({ type: 'note', trackId: T.id, tb: 'mus', tk, dk: grid, m: q.m, str: q.s, fret: q.f, vel: 86, src: 'manual', arp: true }); tk += grid; i++; } })); };
    const rep = () => { const grid = C.GRIDS[P().prefs.snap] && typeof C.GRIDS[P().prefs.snap] === 'number' ? C.GRIDS[P().prefs.snap] : C.PPQ / 4; const evs = C.sel.events().filter(e => e.type === 'note'); S().tx('Note repeat', () => evs.forEach(e => { const a = tm().secondsToTicks(C.ev.s(e)), b = tm().secondsToTicks(C.ev.e(e)); if (b - a < grid * 1.5) return; S().set(e.id, { tb: 'mus', tk: a, dk: grid, s: undefined, d: undefined }); for (let tk = a + grid; tk < b - 1; tk += grid) { const z = C.clone(e); delete z.id; Object.assign(z, { tb: 'mus', tk, dk: grid, s: undefined, d: undefined }); S().add(z); } })); };
    const fit = () => { const evs = sel(), k = C.ed.fitShift(evs); if (k == null) return U().toast(ka() ? 'მთლიანი ტრანსპოზიციით ვერ ჯდება — ცალკეული ნოტები შეასწორე' : 'No single transposition fits — fix the notes one by one'); if (!k) return U().toast(t('cpro.pr.ok')); tr(k); U().toast((k > 0 ? '+' : '') + k); };
    const autotab = () => { const evs = sel().slice().sort((a, b) => C.ev.s(a) - C.ev.s(b)); const T2 = PD.crdsp.tabulate(evs.map(e => ({ t: C.ev.s(e), d: C.ev.d(e), m: e.m })), { open: [1, 2, 3].map(s => Math.round(PD.theory.midi(s, 0))), frets: PD.instrument.fretCount });
      let kept = 0; S().tx('Automatic tablature', () => evs.forEach((e, i) => { const r = T2.tab[i]; if (!r) return; if (e.lock || (e.edited && e.str != null)) { kept++; return; } S().set(e.id, { str: r.s, fret: r.f, fi: r.fi != null ? r.fi : null }); })); U().toast((ka() ? 'ტაბულატურა: ' : 'Tablature: ') + (evs.length - kept) + (kept ? ' · ' + t('cpro.pr.tabKept', { n: kept }) : '') + (T2.out.length ? ' · ' + T2.out.length + ' ✗' : '')); };
    return U().panel(t('cpro.pr.tools'), [h('div', { class: 'row', style: 'flex-wrap:wrap' }, [U().btn({ text: 'Quantize', cmd: 'edit.quantize' }), U().btn({ text: ka() ? 'აღდგენა' : 'Restore', cmd: 'edit.unquantize' }), h('button', { text: t('cpro.pr.legato'), onclick: legato }), h('button', { text: t('cpro.pr.human'), onclick: human })]),
      h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('button', { text: '−12', onclick: () => tr(-12) }), h('button', { text: '−1', onclick: () => tr(-1) }), h('button', { text: '+1', onclick: () => tr(1) }), h('button', { text: '+12', onclick: () => tr(12) })]),
      h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('span', { class: 'mut', text: t('cpro.pr.arp') }), h('button', { text: '↑', onclick: () => arp('up') }), h('button', { text: '↓', onclick: () => arp('down') }), h('button', { text: '↑↓', onclick: () => arp('updown') })]),
      h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('button', { text: t('cpro.pr.repeat'), onclick: rep }), h('button', { text: t('cpro.pr.fit'), onclick: fit }), h('button', { class: 'pri', text: t('cpro.pr.autotab'), onclick: autotab })]),
      h('div', { class: 'row', style: 'flex-wrap:wrap;gap:12px' }, [['range', t('cpro.pr.range')], ['scale', t('cpro.pr.scale')], ['chordHl', t('cpro.pr.chordHl')], ['ghost', t('cpro.pr.ghost')]].map(([k, l]) => { const c = h('input', { type: 'checkbox' }); c.checked = !!PR[k]; c.onchange = () => { PR[k] = c.checked; PD.store.set('cpro.pr', PR); if (PRoll) { PRoll.relanes(); } }; return h('label', { class: 'row' }, [c, h('span', { text: l })]); })), valid]);
  }
  function validPanel() { const body = h('div', { class: 'col', style: 'gap:3px;max-height:220px;overflow:auto' }); const paint = () => { body.innerHTML = ''; const T = melTrack(); const L2 = T ? C.validateNotes(S().of(T.id).filter(e => e.type === 'note')) : [], ne = L2.filter(x => x.lvl === 'err').length, nw = L2.filter(x => x.lvl === 'warn').length, un = L2.filter(x => x.kind === 'untab');
      if (!L2.length) body.append(h('div', { class: 'cpr-note ok', text: t('cpro.pr.okAll') }));
      else body.append(h('div', { class: 'cpr-note' + (ne ? ' warn' : ''), text: [ne ? '✗ ' + t('cpro.pr.sumE', { n: ne }) : '', nw ? '! ' + t('cpro.pr.sumW', { n: nw }) : '', un.length ? '(' + t('cpro.pr.sumU', { n: un.length }) + ')' : ''].filter(Boolean).join(' · ') }), un.length ? h('button', { type: 'button', style: 'white-space:normal;text-align:left;height:auto;padding:5px 9px', text: t('cpro.pr.fixTab') + ' (' + un.length + ')', onclick: () => { S().tx('Auto tab (unset)', () => un.forEach(x => { if (!x.e.lock) { const p2 = C.ed.tabFor(x.e.m); if (p2 && p2.str) S().set(x.e.id, p2); } })); } }) : null);
      L2.slice(0, 120).forEach(x => { const go = () => { E().seek(C.ev.s(x.e)); C.sel.set([x.e.id]); if (C.pianoReveal) C.pianoReveal(x.e); }; body.append(h('button', { type: 'button', class: 'row pr-vi ' + x.kind, style: 'font-size:11.5px;text-align:left;justify-content:flex-start;align-items:flex-start;flex-wrap:nowrap;white-space:normal;height:auto;background:transparent;border:0;padding:2px 0;gap:6px', title: PD.i18n.lang === 'ka' ? 'მონიშვნა Piano Roll-სა და ტაბულატურაში' : 'Select it in the Piano Roll and the tablature', onclick: go }, [h('span', { class: x.lvl === 'err' ? 'red' : 'cu', text: x.lvl === 'err' ? '✗' : x.kind === 'untab' ? '?' : '!' }), h('span', { style: 'flex:1', text: x.msg })])); }); };
    const un = S().on(f => { if (f.ev && !f.live) paint(); }); paint(); const p = h('div', { class: 'col' }, [h('div', { class: 'lbl', text: t('cpro.pr.valid') }), body]); p._un = un; return p; }
  let PPanels = [], PNeck = null, PLink = null;
  function prCss() { if (document.getElementById('cpr-pr-css')) return; document.head.append(h('style', { id: 'cpr-pr-css', text: `
.cpr-pr{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr);background:#0E0F12}
.cpr-pr .pr-bar{grid-column:1/-1;display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;padding:7px 12px;border-bottom:1px solid var(--line);background:#181716;min-width:0}
.cpr-pr .pr-grp{display:flex;align-items:center;gap:6px;flex:none}.cpr-pr .pr-cap{font:600 9.5px/1 var(--mono);letter-spacing:.09em;text-transform:uppercase;color:#7C7F89;margin-right:2px}
.cpr-pr .pr-grp+.pr-grp,.cpr-pr .pr-info+.pr-grp{padding-left:10px;border-left:1px solid #2A2928}
.cpr-pr .pr-bar button,.cpr-pr .pr-bar select{height:28px;min-height:28px}.cpr-pr .pr-bar select{padding:0 8px;border-radius:6px}
.cpr-pr .pr-edit select{max-width:150px}.cpr-pr .pr-sep{width:1px;height:20px;background:#2E2D2C}
.cpr-pr .pr-ico{width:28px;padding:0!important;display:inline-grid;place-items:center;background:transparent;border-color:transparent;color:#B9BAC2}.cpr-pr .pr-ico:hover{background:#272625;border-color:#383736;color:var(--fg)}.cpr-pr .pr-ico.on{background:rgba(216,165,115,.16);color:var(--c2)}
.cpr-pr .pr-seg{display:inline-flex;border:1px solid #323130;border-radius:7px;overflow:hidden;background:#101114}.cpr-pr .pr-seg button{border:0;border-radius:0;background:transparent;padding:0 12px;color:var(--mut);display:inline-flex;align-items:center;gap:6px}.cpr-pr .pr-seg button+button{border-left:1px solid #323130}
.cpr-pr .pr-seg button.on{background:rgba(216,165,115,.18);color:var(--c2)}.cpr-pr .pr-seg button.rec.on{background:rgba(239,98,98,.16);color:#EF8A8A}
.cpr-pr .pr-pill{display:inline-flex;align-items:center;gap:7px;padding:0 11px;border-radius:999px;background:transparent;border:1px solid #323130;color:#9C9EA7}.cpr-pr .pr-pill i{width:7px;height:7px;border-radius:50%;border:1.5px solid #5B5E67;flex:none}
.cpr-pr .pr-pill:hover{border-color:#41444C;color:var(--fg)}.cpr-pr .pr-pill.on{background:rgba(216,165,115,.14);border-color:rgba(216,165,115,.45);color:#F1DCC6}.cpr-pr .pr-pill.on i{background:var(--c);border-color:var(--c)}
.cpr-pr .pr-info{flex:1 1 80px;min-width:0;font:500 11.5px var(--mono);color:#D4D4D8;padding:6px 10px;border-radius:6px;background:#1F1E1D;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cpr-pr .pr-info.out{color:#EF6262;background:rgba(239,98,98,.08)}.cpr-pr .pr-info.idle{color:var(--dim)}
.cpr-pr .pr-rec{background:rgba(239,98,98,.12);border-color:#6B2E2E;color:#EF8A8A}.cpr-pr .pr-rec.on{background:#EF6262;color:#1A0B0B;border-color:#EF6262;animation:recP 1s infinite}
.cpr-pr .pr-len{max-width:104px}
.pr-hb{flex:0 0 30px;height:30px;display:flex;align-items:center;gap:8px;padding-right:8px;background:#161514;border-top:1px solid var(--line)}
.pr-hb-k{flex:none;align-self:stretch;border-right:1px solid var(--line);background:#121215}
.pr-hb-tr{flex:1;position:relative;height:16px;min-width:60px;border-radius:8px;background:#0B0B0D;border:1px solid #262524;cursor:pointer}
.pr-hb-th{position:absolute;left:0;top:1px;bottom:1px;border-radius:7px;background:linear-gradient(#4A3A2C,#3A2D22);border:1px solid #6E5037;cursor:grab;touch-action:none}.pr-hb-th:hover,.pr-hb-th.drag{background:linear-gradient(#5C4734,#4A3829);border-color:var(--c)}.pr-hb-th.drag{cursor:grabbing}
.pr-hb-th i{position:absolute;top:-1px;bottom:-1px;width:9px;cursor:ew-resize}.pr-hb-th i.l{left:-1px;border-radius:7px 0 0 7px}.pr-hb-th i.r{right:-1px;border-radius:0 7px 7px 0}.pr-hb-th i::after{content:'';position:absolute;top:4px;bottom:4px;left:4px;width:1.5px;border-radius:1px;background:#E9C49C;opacity:.75}.pr-hb-th i:hover{background:rgba(215,165,116,.35)}
.pr-hb .pr-zg{display:flex;align-items:center;gap:2px;flex:none;padding-left:8px;border-left:1px solid var(--line)}.pr-hb .pr-zl{color:var(--mut);font-size:13px;width:16px;text-align:center}
.pr-hb .pr-ico{width:26px;height:24px;min-height:24px;padding:0;display:inline-grid;place-items:center;background:transparent;border-color:transparent;color:#B9BAC2}.pr-hb .pr-ico:hover{background:#272625;border-color:#383736;color:var(--fg)}
.pr-hb .pr-zs{width:96px;min-width:60px}.pr-hb .pr-zs.v{width:72px}.pr-hb .pr-fit{margin-left:4px;border-left:1px solid var(--line)!important;border-radius:0!important;padding-left:6px!important;width:34px!important}
@media (max-width:1180px){.pr-hb .pr-zs{width:64px}.pr-hb .pr-zs.v{width:52px}}
.cpr-pr .pr-main{display:flex;flex-direction:column;min-height:0;min-width:0}
.cpr-pr .pr-neck{display:flex;align-items:center;gap:12px;padding:8px 12px 4px 0;border-bottom:1px solid var(--line);background:linear-gradient(#141312,#0E0F12)}
.cpr-pr .pr-nk{flex:1;min-width:0}
.cpr-pr .pr-fg{flex:none;width:92px;display:flex;flex-direction:column;gap:4px;padding-left:12px;border-left:1px solid var(--line)}.cpr-pr .pr-fgc{font:600 11px/1.5 system-ui;color:#B9BAC2;text-align:center}
.cpr-pr .pr-fg>div{display:grid;grid-template-columns:1fr 1fr;gap:5px}.cpr-pr .pr-fg button{height:31px;min-height:0;padding:0;display:grid;place-items:center;border-radius:8px;border:1px solid #383634;background:#1B1A19;color:var(--fc,#9C9EA7);font:700 14px/1 var(--mono)}
.cpr-pr .pr-fg button:hover{border-color:var(--fc,#5B5E67);background:#242321}.cpr-pr .pr-fg button.on{background:var(--fc);border-color:var(--fc);color:#16100B}.cpr-pr .pr-fg.idle button{opacity:.55}.cpr-pr .pr-fg button svg.i{width:13px;height:13px}
.pr-fin{border:1.5px solid var(--c)!important;border-radius:11px!important;background:#211A14!important;color:#fff!important}
.cpr-pr .pr-roll{flex:1;min-height:90px;position:relative}
.pr-time{display:block;flex:0 0 24px;height:24px;cursor:col-resize}
.cpr-pr .pr-hover{position:absolute;top:0;left:0;pointer-events:none;z-index:5;white-space:nowrap;font:11px ui-monospace,monospace;padding:4px 7px;background:#262127;color:#ffe4cc;border:1px solid #6b5245;border-radius:5px}
.cpr-pr .pr-tab{border-top:1px solid var(--line);background:#0E0E10}
.cpr-pr .pr-side{width:300px;min-height:0;border-left:1px solid var(--line);background:#151413;overflow:auto;display:flex;flex-direction:column;gap:10px;padding:10px}.cpr-pr .pr-side>*{flex:none}.cpr-pr .pr-side .cpr-panel>.bd{overflow:visible}
.cpr-pr .pr-side details{border:1px solid var(--line);border-radius:9px;background:var(--panel)}.cpr-pr .pr-side summary{padding:8px 11px;cursor:pointer;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#D9D9DE;font-weight:650}.cpr-pr .pr-side details>div{padding:0 10px 10px}
.cpr-pr .hide{display:none!important}
.pr-vhd{height:7px;cursor:ns-resize;background:#181716;border-top:1px solid var(--line);position:relative;flex:none}.pr-vhd::after{content:'';position:absolute;left:50%;top:2px;width:28px;height:2px;margin-left:-14px;border-radius:2px;background:#3E3D3C}.pr-vhd:hover::after{background:var(--c)}
@media (max-width:1180px){.cpr-pr .pr-side{width:260px}}
@media (max-width:1440px){.cpr-pr .pr-cap{display:none}}
@media (max-width:1180px){.cpr-pr .pr-grp+.pr-grp,.cpr-pr .pr-info+.pr-grp{padding-left:8px}.cpr-pr .pr-bar{column-gap:8px}}
` })); }
  C.ws.add('piano', {
    mount(el) {
      prCss(); const root = h('div', { class: 'cpr-pr' }); el.append(root);
      let focused = false;
      const neckBox = h('div', { class: 'pr-neck' }), rollBox = h('div', { class: 'pr-roll' }), tabBox = h('div', { class: 'pr-tab' }), listBox = h('div', { style: 'height:240px' });
      const trs = P().tracks.filter(x => ['melody', 'solo', 'midi'].includes(x.kind)), tsel = U().sel(trs.map(x => [x.id, x.name || t('cpro.k.' + x.kind)]), (melTrack() || {}).id || '', v => { if (C.midi.Rec.on) C.cmd.run('transport.record'); C.sel.track = v; C.sel.clear(); PRoll.mark(); playPill.sync(); });
      const info = h('div', { class: 'pr-info idle', text: t('cpro.pr.hint') });
      const setInfo = (m, ch, ps) => { if (m == null) { info.className = 'pr-info idle'; info.textContent = C.sel.events().filter(e => e.type === 'note').length + ' ' + t('le.t.notes'); return; }
        if (!ps.length) { info.className = 'pr-info out'; info.textContent = t('cpro.pr.out', { n: PD.theory.name(m) }); return; }
        info.className = 'pr-info'; info.textContent = (ch && ch.s ? t('cpro.pr.at', { n: PD.theory.name(m), s: strLabel(ch.s), f: ch.f }) + (ch.fi ? ' · ' + t('cpro.pr.fi') + ' ' + ch.fi : '') : PD.theory.name(m)) + '  ·  ' + t('cpro.pr.places', { k: ps.length }) + ': ' + ps.map(p => strLabel(p.s) + p.f).join(' '); };
      const modeBtn = k => h('button', { type: 'button', 'aria-pressed': String(PRM.mode === k), class: (PRM.mode === k ? 'on' : '') + (k === 'record' ? ' rec' : ''), 'data-mode': k, 'data-tip': t('cpro.pr.m.' + k + 'D'), onclick: () => { PRM.mode = k; savePRM(); seg.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b.dataset.mode === k); b.setAttribute('aria-pressed', String(b.dataset.mode === k)); }); recBtn.classList.toggle('hide', k !== 'record'); if (k === 'record') C.midi.setCfg('mode', 'melody'); else if (C.midi.Rec.on) C.cmd.run('transport.record'); } }, [U().icon(k === 'preview' ? 'ptr' : k === 'draw' ? 'pen' : 'rec'), h('span', { text: t('cpro.pr.m.' + k) })]);
      const seg = h('div', { class: 'pr-seg', role: 'group' }, ['preview', 'draw', 'record'].map(modeBtn));
      const recBtn = h('button', { class: 'pr-rec' + (PRM.mode === 'record' ? '' : ' hide') + (C.midi.Rec.on ? ' on' : ''), text: C.midi.Rec.on ? t('cpro.pr.recStop') : t('cpro.pr.recGo'), onclick: () => { const M = C.midi; M.setCfg('mode', 'melody'); if (M.Rec.on) { const n = M.Rec.stop(); E().pause(); U().toast((ka() ? 'ჩაიწერა: ' : 'Recorded: ') + n); } else M.Rec.start({ trackId: melTrack()?.id }); recBtn.classList.toggle('on', M.Rec.on); recBtn.textContent = M.Rec.on ? t('cpro.pr.recStop') : t('cpro.pr.recGo'); } });
      /* a toggle that shows its state: a dot, a tint, aria-pressed */
      const pill = (k, label, tip, get, set) => { const b = h('button', { type: 'button', class: 'pr-pill', 'data-k': k, 'data-tip': tip || label, 'aria-label': tip || label }, [h('i'), h('span', { text: label })]); b.sync = () => { const on = !!get(); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }; b.onclick = () => { set(!get()); b.sync(); }; b.sync(); return b; };
      const tg = (k, label) => pill(k, label, null, () => PRM[k], v => { PRM[k] = v; savePRM(); apply(); });
      const side = h('aside', { class: 'pr-side' });
      const apply = () => { neckBox.classList.toggle('hide', focused || !PRM.neck); tabBox.classList.toggle('hide', focused || !PRM.tab); side.classList.toggle('hide', focused || !PRM.side); focus.classList.toggle('on', focused); focus.setAttribute('aria-pressed', String(focused)); if (PNeck) PNeck.mark(); };
      const focus = U().btn({ icon: 'exp', tip: t('cpro.pr.focus'), cls: 'pr-ico', run: () => { focused = !focused; const l = t(focused ? 'cpro.pr.exitFocus' : 'cpro.pr.focus'); focus.setAttribute('data-tip', l); focus.setAttribute('aria-label', l); apply(); } });
      /* the length of a new note: chosen here, or the last one drawn or stretched */
      const gcd = (a, b) => b ? gcd(b, a % b) : a, lenText = tk => { const q = tk / (C.PPQ / 4); if (Number.isInteger(q)) { const g = gcd(q, 16); return (q / g) + '/' + (16 / g); } return (tk / C.PPQ).toFixed(2).replace(/\.?0+$/, '') + ' ♩'; };
      lenSel = h('select', { class: 'pr-len', 'aria-label': t('cpro.pr.len'), 'data-tip': t('cpro.pr.lenD') });
      lenSel.sync = () => { const cur = PRM.len === 'grid' ? 'grid' : String(Math.round(+PRM.len) || C.PPQ), L = LENS().map(([v, l]) => [String(v), l]); if (!L.some(([v]) => v === cur)) L.push([cur, lenText(+cur)]); lenSel.replaceChildren(...L.map(([v, l]) => h('option', { value: v, text: l }))); lenSel.value = cur; };
      lenSel.onchange = () => { PRM.len = lenSel.value === 'grid' ? 'grid' : +lenSel.value; savePRM(); lenSel.sync(); };
      lenSel.sync();
      /* sound: the track on Play (saved in the project, one Undo step) and a note under the mouse */
      const playPill = pill('play', t('cpro.pr.play'), t('cpro.pr.playD'), () => { const tr = melTrack(); return !!tr && C.trackSounds(tr, P()); }, v => { const tr = melTrack(); if (tr) S().tx('Track sound', () => S().setTrack(tr.id, { sound: v })); });
      const audPill = pill('audition', t('cpro.pr.audition'), t('cpro.pr.auditionD'), () => PRM.audition, v => { PRM.audition = v; savePRM(); });
      const grp = (cls, cap, kids) => h('div', { class: 'pr-grp ' + cls }, (cap ? [h('span', { class: 'pr-cap', text: cap })] : []).concat(kids));
      root.append(h('div', { class: 'pr-bar' }, [
        grp('pr-edit', null, [tsel, U().btn({ cmd: 'track.addMelody', icon: 'plus', tip: t('cpro.k.melody'), cls: 'pr-ico' }), h('span', { class: 'pr-sep' }), seg, recBtn, U().btn({ icon: 'key', tip: t('cpro.pr.typing'), cmd: 'midi.typing', cls: 'pr-ico' })]),
        grp('pr-lens', t('cpro.pr.len'), [lenSel]),
        info,
        grp('pr-snd', t('cpro.pr.sound'), [playPill, audPill]),
        grp('pr-tg', t('cpro.pr.view'), [tg('neck', t('cpro.pr.neck')), tg('tab', t('cpro.pr.tabT')), tg('side', t('cpro.pr.side')), focus])]),
        h('div', { class: 'pr-main' }, [neckBox, rollBox, tabBox]), side);
      const vp = validPanel(), lp = midiPanel('melody'); PPanels = [vp, lp];
      side.append(noteTools(vp), quantPanel(), h('details', {}, [h('summary', { text: t('cpro.pr.midi') }), h('div', {}, [lp])]), h('details', {}, [h('summary', { text: t('cpro.el.title') }), h('div', {}, [listBox])]));
      const nkBox = h('div', { class: 'pr-nk' }), fgB = ['T', 1, 2, 3, 4, null].map(v => { const tip = v == null ? t('cpro.pr.fiNone') : t('cpro.pr.fiN', { n: v, name: t('fg.' + v) }), b = h('button', { type: 'button', 'data-fi': v == null ? '' : String(v), 'aria-label': tip, 'data-tip': tip + ' · ' + U().keysOf('note.finger' + (v == null ? '0' : v)), style: v == null ? '' : '--fc:' + C.neck.FINGER[v], onclick: () => C.setFinger(v, null, { toggle: true }) }, [v == null ? U().icon('x') : h('span', { text: String(v) })]); b._v = v; return b; });
      const fgSync = () => { const ns = C.sel.events().filter(e => e.type === 'note' && e.fret > 0); fgB.forEach(b => { const on = b._v != null && ns.length > 0 && ns.every(e => e.fi === b._v); b.classList.toggle('on', on); if (b._v != null) b.setAttribute('aria-pressed', String(on)); }); fg.classList.toggle('idle', !ns.length); };
      const fg = h('div', { class: 'pr-fg', role: 'group', 'aria-label': t('cpro.pr.fi') }, [h('span', { class: 'pr-fgc', text: t('cpro.pr.fi'), 'data-tip': t('cpro.pr.fiTip') }), h('div', {}, fgB)]);
      neckBox.append(nkBox, fg); this._offFg = [C.sel.on(fgSync), S().on(f => { if (f.ev) fgSync(); })]; fgSync();
      PNeck = C.neck(nkBox, { height: 138, onPick: (s2, f) => PLink && PLink.fret(s2, f) });
      PLink = melodyLink({ neck: () => PNeck, roll: () => PRoll, info: setInfo });
      PRoll = pianoRoll(rollBox, { onKey: (m, on, v) => PLink.key(m, on, v) });
      C.pianoTyping = (m, on) => {
        if (PRM.mode === 'record' || C.midi.Rec.on) return false;
        PLink.key(m, on, 100); return true;
      };
      if (!C.midi.Rec.on) C.midi.setCfg('mode', 'melody');
      C.pianoReveal = e => { PRoll.revealTime(C.ev.s(e)); PRoll.scrollToLane(96 - Math.round(e.m)); };
      this._offRec = C.midi.on(k => {
        if (k !== 'rec') return;
        recBtn.classList.toggle('on', C.midi.Rec.on);
        recBtn.textContent = t(C.midi.Rec.on ? 'cpro.pr.recStop' : 'cpro.pr.recGo');
        tsel.disabled = C.midi.Rec.on;
      }); PTab = tablature(tabBox, PRoll); C.ed.eventList(listBox, { type: 'note' }); this._list = listBox; apply();
      this._offTrk = S().on(f => { if (f.trk || f.hist) playPill.sync(); });
    },
    get neck() { return PNeck; }, get roll() { return PRoll; }, view() { return PRoll && PRoll.view; },
    unmount() { this._offRec?.(); this._offTrk?.(); (this._offFg || []).forEach(f => f()); lenSel = null; C.pianoReveal = C.pianoTyping = null; if (PRoll) PRoll.destroy(); if (PTab) PTab.destroy(); if (PNeck) PNeck.destroy(); if (PLink) PLink.destroy(); PPanels.forEach(p => p._un && p._un()); if (this._list && this._list._un) this._list._un(); PRoll = PTab = PNeck = PLink = null; },
    frame(pos) { if (PRoll) PRoll.frame(pos); if (PTab) PTab.frame(pos); if (PLink) PLink.frame(pos); },
    dock(host) { const a = h('div', { style: 'height:calc(100% - ' + (TABH + 4) + 'px)' }), b = h('div'); host.append(a, b); const r = pianoRoll(a, { noDraw: true }), tb = tablature(b, r); dockApi.set(host, { frame: p => { r.frame(p); tb.frame(p); }, unmount: () => { r.destroy(); tb.destroy(); } }); }
  });

  /* ================= Chord Editor ================= */
  let CH = { builder: [0, 0, 0], fb: null }, CPanels = [];
  const chordTrack = () => firstOf(['chords']);
  /** place a chord at a second on a chord track: it lasts until the next chord (or one bar) */
  C.placeChord = (name, s, trackId) => { const tr = (trackId && S().track(trackId)) || chordTrack(); if (!tr) { U().toast(ka() ? 'აკორდების ტრეკი არ არის' : 'No chord track'); return null; } const q = C.parseChord(name); if (!q) { U().toast(t('cpro.a.badChord', { n: name })); return null; } s = C.arr.snap ? C.arr.snap(s) : s;
    const next = S().of(tr.id).find(z => C.ev.s(z) > s + .01), B = tm().barAt(tm().secondsToTicks(s)), end = next ? C.ev.s(next) : tm().ticksToSeconds(B.tk + B.len);
    return S().tx('Add chord ' + name, () => { const same = S().of(tr.id).find(z => Math.abs(C.ev.s(z) - s) < .01); if (same) { S().set(same.id, { name, root: q.root, q: q.q, bass: q.bass, voicing: null, edited: true }); return same; } const prev = S().of(tr.id).filter(z => C.ev.s(z) < s - .01).pop(); if (prev && C.ev.e(prev) > s) S().set(prev.id, C.ev.span(prev, C.ev.s(prev), s)); return S().add(Object.assign(tr.tb === 'abs' ? { tb: 'abs', s, d: Math.max(.1, end - s) } : { tb: 'mus', tk: tm().secondsToTicks(s), dk: Math.max(10, tm().secondsToTicks(end) - tm().secondsToTicks(s)) }, { type: 'chord', trackId: tr.id, name, root: q.root, q: q.q, bass: q.bass, src: 'manual' })); }); };
  function chordLib() {
    const k = P().meta.key && C.parseChord(P().meta.key), names = []; if (k) { const sc = /^m/.test(k.q) ? [[0, 'm'], [2, 'dim'], [3, ''], [5, 'm'], [7, 'm'], [7, ''], [8, ''], [10, '']] : [[0, ''], [2, 'm'], [4, 'm'], [5, ''], [7, ''], [7, '7'], [9, 'm'], [11, 'dim']]; sc.forEach(([i, q]) => names.push(PD.theory.ROOT_NAMES[(k.root + i) % 12] + q)); }
    ['Em', 'Am', 'G', 'D', 'F', 'C', 'Dm', 'Bm', 'E', 'A', 'B7', 'G7', 'Gm', 'E7', 'A7', 'F♯m'].forEach(n => { if (!names.includes(n)) names.push(n); });
    const grid = h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:6px' }, names.slice(0, 24).map(n => { const v = C.voicingsOf(n)[0], b = h('button', { style: 'height:46px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px', draggable: 'true', 'data-tip': ka() ? 'დააჭირე — Playhead-ზე · გადაათრიე Timeline-ზე' : 'Click — at the playhead · drag onto the timeline' }, [h('b', { style: 'font-size:15px', text: n }), h('small', { class: 'mono dim', text: v ? v.frets.join('-') : '—' })]); b.onclick = () => { const e = C.placeChord(n, E().position()); if (e) { C.sel.set([e.id]); C.ed.audition(e); } }; b.ondragstart = e => e.dataTransfer.setData('text/x-cpro', JSON.stringify({ kind: 'chord', name: n })); return b; }));
    const any = h('input', { type: 'text', placeholder: ka() ? 'ნებისმიერი: F♯m7, B♭, C/E…' : 'Any: F♯m7, B♭, C/E…', style: 'width:220px' }); any.onkeydown = e => { if (e.key === 'Enter' && any.value.trim()) { const ev = C.placeChord(any.value.trim(), E().position()); if (ev) { C.sel.set([ev.id]); C.ed.audition(ev); } } };
    return U().panel(t('cpro.ch.lib'), [k ? h('div', { class: 'mut', text: t('cpro.ch.inKey', { k: P().meta.key }) }) : null, grid, h('div', { class: 'row' }, [any, h('small', { class: 'mut', text: 'Enter' })])]);
  }
  function chordEvents() { const body = h('div', { style: 'max-height:300px;overflow:auto' }); const paint = () => { body.innerHTML = ''; const tr = chordTrack(); if (!tr) return; const tb = h('table', { class: 'cpr-tbl' }, [h('tr', {}, [t('cpro.i.chord'), t('cpro.i.start'), t('cpro.i.end'), t('cpro.el.len'), t('cpro.i.voicing'), t('cpro.i.src'), t('cpro.i.conf'), ''].map(x => h('th', { text: x })))]);
    S().of(tr.id).forEach(e => tb.append(h('tr', { class: C.sel.ids.has(e.id) ? 'sel' : '' }, [h('td', { class: 'cu', style: 'font-weight:700', text: (e.lock ? '🔒 ' : '') + e.name }), h('td', { class: 'mono', text: C.fmt(C.ev.s(e)) }), h('td', { class: 'mono', text: C.fmt(C.ev.e(e)) }), h('td', { class: 'mono', text: C.ev.d(e).toFixed(2) + ' s' }), h('td', { class: 'mono dim', text: (e.voicing || (C.voicingsOf(e.name)[0] || {}).frets || ['—']).join('-') }), h('td', {}, [U().srcBadge(e)]), h('td', { class: 'mono dim', text: U().conf(e) }), h('td', {}, [h('button', { text: t('cpro.ch.locate'), onclick: () => { E().seek(C.ev.s(e)); C.sel.set([e.id]); } }), h('button', { text: t('cpro.ch.edit'), onclick: () => C.ed.edit(e) })])]))); body.append(tb); }; const un = [S().on(f => { if (f.ev) paint(); }), C.sel.on(paint)]; paint(); const p = U().panel(t('cpro.ch.events'), [body]); p._un = () => un.forEach(f => f()); return p; }
  function fretPanel() {
    const box = h('div', { class: 'col' }); const paint = () => { box.innerHTML = ''; const e = C.sel.events().find(x => x.type === 'chord') || (chordTrack() && C.chordAt(chordTrack().id, E().position()) || {}).ev; if (!e) { box.append(h('div', { class: 'cpr-empty', text: ka() ? 'აირჩიე აკორდი' : 'Select a chord' })); return; }
      const V = C.voicingsOf(e.name), cur = e.voicing || (V[0] || {}).frets || [0, 0, 0], q = C.parseChord(e.name) || { root: 0, q: '' }, T = PD.theory.CHORD_TYPES.find(x => x.k === q.q) || { iv: [0, 4, 7] };
      box.append(...[h('div', { class: 'row' }, [h('span', { style: 'font-size:30px;font-weight:700;color:#D7A574', text: e.name }), h('span', { class: 'sp' }), h('button', { text: t('cpro.ch.audition'), onclick: () => C.ed.audition(e) })]),
        h('div', { class: 'mono mut', text: (ka() ? 'ნოტები: ' : 'Notes: ') + T.iv.map(i => PD.theory.ROOT_NAMES[(q.root + i) % 12]).join(' · ') + (q.bass != null ? '  ·  ' + (ka() ? 'ბანი ' : 'bass ') + PD.theory.ROOT_NAMES[q.bass] : '') + (P().meta.key ? '  ·  ' + (ka() ? 'ტონალობა ' : 'key ') + P().meta.key : '') }), C.ed.fretboard(cur, {}),
        h('div', { class: 'lbl', text: ka() ? 'ალტერნატიული დაკვრადი პოზიციები' : 'Alternative playable positions' }), h('div', { class: 'row', style: 'flex-wrap:wrap' }, V.slice(0, 8).map(v => h('button', { class: v.frets.join() === cur.join() ? 'on' : '', text: v.frets.join('-') + '  ' + v.fingers.join(''), onclick: () => { S().tx('Voicing', () => S().set(e.id, { voicing: v.frets, edited: true })); C.ed.audition(Object.assign({}, e, { voicing: v.frets })); } }))),
        V.length ? null : h('div', { class: 'cpr-note warn', text: ka() ? 'ამ აკორდს სამ სიმზე სრული ფორმა არ აქვს — გამოიყენე Custom Builder ან გამარტივებული აკორდი.' : 'This chord has no full three-string form — use the custom builder or a simpler chord.' }), h('small', { class: 'mut', text: t('cpro.ch.computed') })].filter(Boolean)); };
    const un = [C.sel.on(paint), S().on(f => { if (f.ev) paint(); })]; paint(); const p = U().panel(t('cpro.ch.fret', { c: '' }), [box]); p._un = () => un.forEach(f => f()); return p;
  }
  function builder() {
    const out = h('div', { class: 'mono' }), fb = C.ed.fretboard(CH.builder.slice(), { onPick: (s, f, alt) => { CH.builder[s - 1] = alt ? null : f; fb.update(CH.builder); info(); C.vi.note(E().ctx, E().dest((P().tracks.find(x => x.kind === 'rhythm') || { id: 'master' }).id), { s, f: CH.builder[s - 1] == null ? 0 : CH.builder[s - 1], vel: .7, dur: .6 }); } });
    const info = () => { const fr = CH.builder.map(f => f == null ? 0 : f), vi = PD.theory.voicingInfo(0, '', fr), nm = vi.exact[0] ? vi.exact[0].name : '?'; out.textContent = t('cpro.ch.detected', { n: nm }) + '  ·  ' + CH.builder.map(f => f == null ? 'x' : f).join('-') + '  ·  ' + vi.ms.map(m => PD.theory.name(m)).join(' '); out.dataset.name = vi.exact[0] ? vi.exact[0].name : ''; };
    info();
    return U().panel(t('cpro.ch.builder'), [fb, out, h('small', { class: 'mut', text: t('cpro.ch.builderHint') }), h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('button', { text: '▶', onclick: () => C.vi.strum(E().ctx, E().dest((P().tracks.find(x => x.kind === 'rhythm') || { id: 'master' }).id), { frets: CH.builder, dir: 'down', vel: .8 }) }), h('button', { text: t('cpro.ch.useSel'), onclick: () => { const e = C.sel.events().find(x => x.type === 'chord'); if (e) S().tx('Custom voicing', () => S().set(e.id, { voicing: CH.builder.map(f => f == null ? null : f), edited: true })); } }), h('button', { class: 'pri', text: t('cpro.ch.addHere'), onclick: () => { const n = out.dataset.name; if (!n) return U().toast(ka() ? 'ამ ბგერებს აკორდის სახელი ვერ მოვუძებნე — ჯერ მონიშნე აკორდი და „მონიშნულ აკორდზე"' : 'No chord name for these notes — select a chord and use “for the selected chord”'); const e = C.placeChord(n.replace(/\/.*/, ''), E().position()); if (e) S().tx('Custom voicing', () => S().set(e.id, { voicing: CH.builder.slice(), edited: true })); } })])]);
  }
  function chordMidi() { const M = C.midi, last = h('div', { class: 'col' }); const paint = () => { last.innerHTML = ''; const L2 = M.lastChord; if (!L2.cands.length) { last.append(h('span', { class: 'mut', text: '—' })); return; } last.append(h('div', { class: 'row' }, [h('b', { style: 'font-size:18px;color:#D7A574', text: L2.cands[0].name }), h('span', { class: 'mono dim', text: L2.notes.map(n => PD.theory.name(n)).join(' ') })]), h('div', { class: 'row', style: 'flex-wrap:wrap' }, L2.cands.slice(1).map(c => h('span', { class: 'cpr-badge', text: c.name }))), L2.form ? h('div', { class: L2.form.exact ? 'mono mut' : 'cpr-note warn', text: (ka() ? 'ფანდურზე: ' : 'On the panduri: ') + L2.form.frets.join('-') + (L2.form.exact ? '' : (ka() ? ' — გამარტივებული (' : ' — simplified (') + L2.form.as + ')') }) : h('div', { class: 'cpr-note warn', text: ka() ? 'ფანდურზე ფორმა არ არის' : 'No panduri form' })); };
    const un = M.on(k => { if (k === 'chord') paint(); }); paint();
    const p = midiPanel('chord'); p.querySelector('.bd').append(U().field(t('cpro.ch.window'), U().num(M.cfg.chordWindow, { min: 20, max: 400, on: v => M.setCfg('chordWindow', C.clamp(v, 20, 400)) })), U().field('Hold / Latch', U().sel([['latch', t('cpro.ch.latch')], ['hold', t('cpro.ch.hold')]], M.cfg.chordHold, v => M.setCfg('chordHold', v))), h('div', { class: 'lbl', text: t('cpro.ch.last') }), last);
    const u0 = p._un; p._un = () => { un(); u0 && u0(); }; return p; }
  /* the chord lane: every chord a block on its time — drag to move, drag its end to lengthen, double-click an empty place to add the chosen chord */
  const CHS = { pick: PD.store.get('cpro.ch.pick', 'Am') };
  function chordLane(host) {
    const tr = () => chordTrack(), lanes = () => [{ key: 'ch', m: 0, label: t('cpro.k.chords') }];
    const main = () => P().assets.find(a => a.main) || P().assets[0];
    const roll = Roll(host, { keysW: 78, laneH: 92, lanes, minW: 10, x0: Math.max(0, E().position() - 1), pps: 70,
      events: () => tr() ? S().of(tr().id).filter(e => e.type === 'chord') : [], laneOf: () => 0,
      color: e => e.lock ? '#8A7A66' : e.src === 'ai' && !e.edited ? '#B3A0DC' : '#D8A573', textColor: () => '#17110C',
      text: (e, w) => e.name + (w > 90 ? '   ' + (e.voicing || (C.voicingsOf(e.name)[0] || {}).frets || ['—']).join('-') : ''),
      decorate: (g, ln, y, lh, W) => { const a = main(), b = a && E().buffers.get(a.id); if (!b || !roll) return; const ev = P().events.find(e => e.type === 'audio' && e.asset === a.id); if (!ev) return; const rs = C.ev.s(ev), ch = b.getChannelData(0), sr = b.sampleRate, mid = y + lh / 2; g.fillStyle = 'rgba(160,166,182,.16)';
        for (let px = 0; px < W; px += 2) { const t0 = (ev.off || 0) + roll.sOf(px) - rs; if (t0 < 0 || t0 > b.duration) continue; const i0 = Math.floor(t0 * sr), n = Math.max(1, Math.floor(sr * 2 / roll.V.pps)); let mx = 0; for (let i = i0; i < Math.min(ch.length, i0 + n); i += 8) mx = Math.max(mx, Math.abs(ch[i])); g.fillRect(px, mid - mx * lh * .45, 2, Math.max(1, mx * lh * .9)); } },
      create: (ln, s) => { const e = C.placeChord(CHS.pick, s); if (e) C.ed.audition(e); return e; },
      move: (e, s) => S().set(e.id, Object.assign(C.ev.at(e, s), { edited: true })),
      resize: (e, end) => S().set(e.id, Object.assign(C.ev.span(e, C.ev.s(e), end), { edited: true })),
      preview: (ln, e) => e && C.ed.audition(e), dblEvent: e => C.ed.edit(e) });
    return roll;
  }
  /** the neck under the lane: the selected chord (or the one at the playhead) in the teacher's fingering, its other positions, a fret clicked = a custom form */
  /** start (time) and length (beats, on the tempo map) of one chord, typed exactly */
  function chordTiming(e) {
    const T = tm(), s0 = C.ev.s(e), tk0 = T.secondsToTicks(s0), beats = (T.secondsToTicks(C.ev.e(e)) - tk0) / C.PPQ;
    const st = C.ed.timeIn(s0, v => { if (e.lock) return; S().tx('Chord start', () => S().set(e.id, C.ev.at(e, Math.max(0, v)))); }); st.style.width = '96px'; st.setAttribute('aria-label', ka() ? 'დასაწყისი' : 'Start');
    const ln = h('input', { type: 'number', min: '0.25', step: '0.25', value: String(Math.round(beats * 1000) / 1000), class: 'mono', style: 'width:70px', 'aria-label': ka() ? 'სიგრძე დარტყმებში' : 'Length in beats' });
    const sec = h('span', { class: 'mono mut', style: 'font-size:11px', text: (C.ev.d(e)).toFixed(3) + ' s' });
    ln.onchange = () => { const b = +ln.value; if (!(b > 0) || e.lock) { ln.value = String(Math.round(beats * 1000) / 1000); return; } const s = C.ev.s(e), a = T.secondsToTicks(s); S().tx('Chord length', () => S().set(e.id, C.ev.span(e, s, T.ticksToSeconds(a + b * C.PPQ)))); };
    return h('span', { class: 'row', style: 'gap:6px' }, [h('span', { class: 'mut', style: 'font-size:11px', text: ka() ? 'დასაწყისი' : 'Start' }), st, h('span', { class: 'mut', style: 'font-size:11px', text: ka() ? 'სიგრძე (♩)' : 'Length (♩)' }), ln, sec]);
  }
  function chordNeck(host, info, alts) {
    const cur = () => C.sel.events().find(x => x.type === 'chord') || (chordTrack() && C.chordAt(chordTrack().id, E().position()) || {}).ev;
    const n = C.neck(host, { height: 150, onPick: (s2, f) => { const e = cur(); C.vi.note(E().ctx, E().dest((chordTrack() || { id: 'master' }).id), { s: s2, f, vel: .8, dur: 1 }); if (!e || e.lock) return; const fr = (e.voicing || (C.voicingsOf(e.name)[0] || {}).frets || [0, 0, 0]).slice(); fr[s2 - 1] = fr[s2 - 1] === f && f ? 0 : f; S().tx('Custom voicing', () => S().set(e.id, { voicing: fr, edited: true })); } });
    let last = '';
    const paint = () => { const e = cur(); const k = e ? e.id + ':' + e.name + ':' + (e.voicing || []).join() : ''; if (k === last) return; last = k; alts.innerHTML = ''; info.innerHTML = '';
      if (!e) { n.clear(); info.append(h('span', { class: 'mut', text: ka() ? 'აირჩიე აკორდი ზოლზე' : 'Select a chord on the lane' })); return; }
      const V = C.voicingsOf(e.name), fr = e.voicing || (V[0] || {}).frets || [0, 0, 0], tf = PD.theory.teacherFingers(fr.map(f => f == null ? 0 : f)), fg = tf ? tf.fingers : [], q = C.parseChord(e.name) || { root: 0, q: '' }, T = PD.theory.CHORD_TYPES.find(x => x.k === q.q) || { iv: [0, 4, 7] };
      n.show({ chosen: fr.map((f, i) => f == null ? null : { s: i + 1, f, fi: fg[i] || null, label: f === 0 ? '0' : fg[i] || f }).filter(Boolean), cand: [] });
      const vi = PD.theory.voicingInfo(q.root, q.q, fr.map(f => f == null ? 0 : f)), match = !vi.missing.length || V.some(v => v.frets.join() === fr.join());
      info.append(...[h('b', { class: 'ch-nm', text: e.name }), h('span', { class: 'mono mut', text: T.iv.map(i => PD.theory.ROOT_NAMES[(q.root + i) % 12]).join(' · ') + '  ·  ' + fr.join('-') + (fg.length ? '  ·  ' + (ka() ? 'თითები ' : 'fingers ') + fg.map(x => x || '○').join(' ') : '') }),
        match ? null : h('span', { class: 'ch-warn', text: (ka() ? 'ეს ბგერები ' : 'These notes are ') + (vi.exact[0] ? vi.exact[0].name : vi.ms.map(m => PD.theory.name(m)).join(' ')) + (ka() ? ' — არა ' : ' — not ') + e.name }),
        h('span', { class: 'sp' }), chordTiming(e), h('button', { type: 'button', text: '▶ ' + t('cpro.ch.audition'), onclick: () => C.ed.audition(e) })].filter(Boolean));
      const inv = v => { const b = PD.theory.voicingInfo(q.root, q.q, v.frets).bass, i = T.iv.findIndex(x => (q.root + x) % 12 === b); return i <= 0 ? (ka() ? 'ძირითადი' : 'root') : i === 1 ? (ka() ? '1 ინვ.' : '1st inv.') : i === 2 ? (ka() ? '2 ინვ.' : '2nd inv.') : (ka() ? 'ბანი ' : 'bass ') + PD.theory.ROOT_NAMES[b]; };   // the bass decides the inversion (string 1, A, is the bass)
      V.slice(0, 10).forEach(v => alts.append(h('button', { type: 'button', class: v.frets.join() === fr.join() ? 'on' : '', 'data-tip': ka() ? 'თითები: ' + v.fingers.join(' ') : 'Fingers: ' + v.fingers.join(' '), text: v.frets.join('-') + ' · ' + inv(v), onclick: () => { S().tx('Voicing', () => S().set(e.id, { voicing: v.frets, edited: true })); C.ed.audition(Object.assign({}, e, { voicing: v.frets })); } })));
      if (!V.length) alts.append(h('span', { class: 'ch-warn', text: ka() ? 'სამ სიმზე სრული ფორმა არ არის — შექმენი საკუთარი გრიფზე' : 'No full three-string form — make one on the neck' })); };
    const un = [C.sel.on(paint), S().on(f => { if (f.ev) { last = ''; paint(); } })]; paint();
    return { frame() { if (!C.sel.events().some(x => x.type === 'chord')) paint(); }, destroy() { un.forEach(f => f()); n.destroy(); } };
  }
  let CLane = null, CNeck = null, CEd = null;
  C.ws.add('chords', {
    mount(el) {
      if (!document.getElementById('cpr-ch-css')) document.head.append(h('style', { id: 'cpr-ch-css', text: `
.ch-pal{display:flex;flex-wrap:wrap;gap:4px;padding:8px 12px}.ch-pal button{min-width:54px;display:inline-flex;flex-direction:column;align-items:center;gap:0;padding:3px 8px!important;line-height:1.15}.ch-pal button b{font-size:13px}.ch-pal button small{font:9.5px var(--mono);color:#7C7D86}.ch-pal button.on{border-color:var(--c);background:rgba(216,165,115,.16)}
.ch-info{display:flex;align-items:center;gap:12px;padding:6px 12px;min-height:34px;border-bottom:1px solid var(--line)}.ch-nm{font-size:22px;color:var(--c2);letter-spacing:-.02em}.ch-warn{font-size:11px;color:#EF8A8A;background:rgba(239,98,98,.08);border-radius:5px;padding:3px 8px}
.ch-alts{display:flex;flex-wrap:wrap;gap:4px;padding:6px 12px 10px}.ch-alts button{font:600 11px var(--mono)}.ch-neck{padding:4px 12px 0 0}` }));
      const laneBox = h('div', { style: 'position:absolute;inset:0' }), neckBox = h('div', { class: 'ch-neck' }), info = h('div', { class: 'ch-info' }), alts = h('div', { class: 'ch-alts' });
      const k = P().meta.key && C.parseChord(P().meta.key), names = []; if (k) { const sc = /^m/.test(k.q) ? [[0, 'm'], [2, 'dim'], [3, ''], [5, 'm'], [7, 'm'], [7, ''], [8, ''], [10, '']] : [[0, ''], [2, 'm'], [4, 'm'], [5, ''], [7, ''], [7, '7'], [9, 'm'], [11, 'dim']]; sc.forEach(([i, q]) => names.push(PD.theory.ROOT_NAMES[(k.root + i) % 12] + q)); }
      ['Am', 'Dm', 'Em', 'E', 'A', 'D', 'G', 'C', 'F', 'Bm', 'F♯m', 'B7', 'E7', 'A7', 'G7', 'Gm'].forEach(n => { if (!names.includes(n)) names.push(n); });
      const pal = h('div', { class: 'ch-pal' }, names.slice(0, 20).map(n => { const v = C.voicingsOf(n)[0], b = h('button', { type: 'button', class: CHS.pick === n ? 'on' : '', draggable: 'true', 'data-tip': ka() ? 'დააჭირე — Playhead-ზე · ორმაგი დაჭერა ზოლზე — იქ · გადაათრიე Timeline-ზე' : 'Click — at the playhead · double-click on the lane — there · drag onto the timeline' }, [h('b', { text: n }), h('small', { text: v ? v.frets.join('-') : '—' })]);
        b.onclick = () => { CHS.pick = n; PD.store.set('cpro.ch.pick', n); pal.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); const e = C.placeChord(n, E().position()); if (e) { C.sel.set([e.id]); C.ed.audition(e); } }; b.ondragstart = e => e.dataTransfer.setData('text/x-cpro', JSON.stringify({ kind: 'chord', name: n })); return b; }));
      const any = h('input', { type: 'text', placeholder: ka() ? 'ნებისმიერი: F♯m7, B♭, C/E…' : 'Any: F♯m7, B♭, C/E…', style: 'width:200px' }); any.onkeydown = e => { if (e.key === 'Enter' && any.value.trim()) { const ev = C.placeChord(any.value.trim(), E().position()); if (ev) { C.sel.set([ev.id]); C.ed.audition(ev); any.value = ''; } } };
      const ev = chordEvents(), cm = chordMidi(), bl = builder(); CPanels = [ev, cm];
      CEd = U().editor(el, { id: 'chords', bar: [h('span', { class: 'cpe-t', text: t('cpro.ch.title') }), any, h('span', { class: 'cpe-sep' }), U().btn({ text: ka() ? 'MIDI აკორდის რეჟიმი' : 'MIDI chord mode', cmd: 'midi.modeChord' }), U().btn({ text: ka() ? 'წაშლა' : 'Delete', cmd: 'edit.delete' })],
        main: U().stack('chords', [{ k: 'lane', title: ka() ? 'აკორდები დროში — გადაათრიე · კიდე = ხანგრძლივობა · ორმაგი დაჭერა = დამატება' : 'Chords in time — drag · edge = length · double-click = add', el: laneBox, h: 96 }, { k: 'pal', title: t('cpro.ch.lib') + (k ? ' · ' + t('cpro.ch.inKey', { k: P().meta.key }) : ''), el: pal, h: 'auto' }, { k: 'neck', title: ka() ? 'ფანდურის გრიფი — ლადზე დაჭერა საკუთარ ფორმას ქმნის' : 'Panduri neck — a fret clicked makes your own form', el: h('div', {}, [info, neckBox, alts]), fill: true, scroll: true }]),
        side: [ev, bl, cm] });
      CLane = chordLane(laneBox); CNeck = chordNeck(neckBox, info, alts);
    },
    frame(pos) { if (CLane) CLane.frame(pos); if (CNeck) CNeck.frame(pos); },
    unmount() { if (CEd) CEd.unmount(); CEd = null; if (CLane) CLane.destroy(); if (CNeck) CNeck.destroy(); CLane = CNeck = null; CPanels.forEach(p => p._un && p._un()); CPanels = []; },
    dock(host) { const wrap = h('div', { style: 'display:grid;grid-template-columns:1fr 340px;gap:8px;padding:8px;height:100%;overflow:auto' }), a = chordLib(), b = fretPanel(); wrap.append(a, b); host.append(wrap); dockApi.set(host, { unmount: () => b._un && b._un() }); }
  });
})();
