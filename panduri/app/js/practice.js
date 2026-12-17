/* =====================================================================
   Practice screen — the real panduri is the controller.
   The microphone decides whether a note was played; touch is used for
   navigation and (only in an explicit demo mode) as a stand-in input.
   Visual priority: 1 the next note/stroke · 2 where on the neck · 3 which
   finger · 4 when · 5 whether the app heard you. Everything else is
   secondary (control bar, settings sheet).
   ===================================================================== */
PD.i18n.add({
  'cy.round': ['წრე {a} / {b}', 'Round {a} / {b}'], 'cy.next': ['შემდეგ: {s}', 'Next: {s}'], 'cy.legend': ['↓ ჩაკვრა · ↑ ამოკვრა · წითელი = აქცენტი', '↓ down · ↑ up · red = accent'],
  'p.recLoad': ['ჩანაწერი იტვირთება…', 'Loading the recording…'], 'p.recStretch': ['ნელი ვერსია მზადდება… {p}%', 'Preparing the slower version… {p}%'],
  'ws.learn': ['სწავლა', 'Learn'], 'ws.practice': ['ვარჯიში', 'Practice'], 'ws.perform': ['შესრულება', 'Perform'],
  'ws.wait': ['ლოდინი', 'WAIT'], 'ws.step': ['ნაბიჯით', 'Step'], 'ws.autoPause': ['ავტოპაუზა', 'Auto-pause'],
  'ws.touch': ['შეხება', 'Touch'], 'ws.mic': ['მიკროფონი', 'Mic'],
  'ws.insp': ['ინფორმაცია', 'Inspector'], 'ws.more': ['მეტი', 'More'], 'ws.full': ['სრული ეკრანი', 'Fullscreen'],
  'ws.showMe': ['მაჩვენე', 'Show me'], 'ws.clearLoop': ['წრის გასუფთავება', 'Clear loop'], 'ws.fsExit': ['გასვლა', 'Exit'], 'ws.down': ['↓ ჩაკვრა', '↓ Down'], 'ws.up': ['↑ ამოკვრა', '↑ Up'],
  'ws.tempo': ['ტემპი', 'Tempo'], 'ws.loop': ['წრე', 'Loop'], 'ws.metro': ['მეტრონომი', 'Metronome'], 'ws.restart': ['თავიდან', 'Restart'],
  'ws.play': ['დაკვრა', 'Play'], 'ws.pause': ['პაუზა', 'Pause'], 'ws.close': ['დახურვა', 'Close'],
  'ws.repMeasure': ['ტაქტის გამეორება', 'Repeat measure'], 'ws.repPhrase': ['ფრაზის გამეორება', 'Repeat phrase'], 'ws.repMistake': ['შეცდომის გამეორება', 'Repeat mistake'],
  'ws.noMistake': ['შეცდომა ჯერ არ ყოფილა', 'No mistake yet'],
  /* as.* (the assistance levels) lives in app.js — the settings screen is its only reader.
     A second copy here only collided with it and lost. */
  'ws.assist': ['დახმარება', 'Assistance'],
  'ws.countIn': ['ათვლა', 'Count-in'], 'ws.autoDemo': ['ავტო-ჩვენება', 'Auto show-me'],
  'ws.muteRef': ['ჩანაწერის დადუმება', 'Mute reference'], 'ws.vol.inst': ['ფანდური', 'Fanduri'], 'ws.vol.metro': ['მეტრონომი', 'Metronome'], 'ws.vol.ref': ['ჩანაწერი', 'Reference'],
  'ws.mirror': ['მარცხენა ხელისთვის', 'Left-handed'], 'ws.keys': ['კლავიშები', 'Keys'], 'ws.latency': ['დაყოვნება', 'Latency'],
  'ws.drill': ['ვარჯიში: {r}', 'Drill: {r}'], 'ws.exitDrill': ['გასვლა', 'Exit'], 'ws.yes': ['დიახ', 'Yes'], 'ws.later': ['მოგვიანებით', 'Later'],
  'ws.passes': ['წრეები', 'Passes'], 'ws.bar': ['ტაქტი {b} · დარტყმა {k}', 'Bar {b} · beat {k}'],
  'ws.now': ['ახლა', 'Now'], 'ws.string': ['სიმი', 'String'], 'ws.fret': ['ლადი', 'Fret'], 'ws.finger': ['თითი', 'Finger'], 'ws.stroke': ['დარტყმა', 'Stroke'], 'ws.chord': ['აკორდი', 'Chord'],
  'ws.section': ['მონაკვეთი', 'Section'], 'ws.input': ['შეყვანა', 'Input'], 'ws.pass': ['ამ წრეში', 'This pass'],
  'ws.autopause': ['აპი ფონზე გადავიდა — პაუზა', 'App went to the background — paused'],
  'ws.noRef': ['ამ გაკვეთილს საცნობარო ჩანაწერი არ აქვს', 'This lesson has no reference recording'],
  'ws.micFirst': ['მიკროფონი რატომ?', 'Why the microphone?'], 'ws.micAllow': ['ჩართვა', 'Turn on'],
  'ws.micWhy2': ['მიკროფონით პროგრამა გისმენს: რომელ ნოტს და აკორდს უკრავ და რა დროს.', 'With the microphone the app hears which note and chord you play, and when.'],
  'ws.micLocal': ['ხმა მხოლოდ ამ მოწყობილობაზე მუშავდება. არაფერი იწერება და არსად იგზავნება. გამორთვისას მიკროფონი სრულად თავისუფლდება.', 'Audio is analysed only on this device. Nothing is recorded or sent anywhere. Turning it off fully releases the microphone.'],
  'ws.micTips': ['მოათავსე ტელეფონი ფანდურიდან 30–60 სმ-ზე. ყურსასმენი აჯობებს — დინამიკის ხმა შეიძლება მიკროფონმა გაიგოს.', 'Place the phone 30–60 cm from the fanduri. Headphones help — speaker sound can leak into the mic.'],
  'ws.hand3': ['3D ხელი', '3D hand'],
  'ws.hand2': ['2D გრიფი', '2D fretboard'],
  'ws.handPose': ['ამ პოზიციისთვის 2D გრიფი ჩანს.', 'This position is shown on the 2D fretboard.'],
  'ws.no3d': ['3D ამ მოწყობილობაზე მიუწვდომელია — 2D ხედი რჩება.', '3D is not available on this device — staying in 2D.'],
  'ws.method': ['მეთოდი', 'Method'], 'ws.video': ['ვიდეო', 'Video'], 'ws.next': ['შემდეგ', 'Next'], 'ws.nowLbl': ['ახლა', 'Now'], 'ws.inBeats': ['{n} დარტყმაში', 'in {n} beats'], 'ws.atLine': ['ახლა', 'now'], 'ws.open': ['ღია', 'open'],
  'ws.cam.player': ['მოთამაშე', 'Player'], 'ws.cam.teacher': ['მასწავლებელი', 'Teacher'], 'ws.cam.left': ['მარცხენა ხელი', 'Left hand'], 'ws.cam.right': ['მარჯვენა ხელი', 'Right hand'], 'ws.cam.fretboard': ['ტარი', 'Fretboard'], 'ws.cam.full': ['მთლიანი', 'Full instrument'],
  'r.unsure': ['ვერ გავიგონე', 'Not heard clearly'], 'r.unsureD': ['{n} ნოტი კარგად ვერ გავიგონე — შეცდომად არ ჩაითვალა.', '{n} notes were not heard clearly — not counted as mistakes.'], 'r.pitchSpread': ['ბგერის სტაბილურობა', 'Pitch stability'],
  'ws.listenDone': ['მოსმენა დასრულდა', 'Listening finished'],
  'rec.title': ['ჩაწერა დაკვრით', 'Record by playing'], 'rec.notes': ['{n} ნოტი', '{n} notes'], 'rec.start': ['● დაწყება', '● Start'], 'rec.save': ['შენახვა', 'Save'], 'rec.undo': ['ბოლოს წაშლა', 'Undo last'],
  'rec.grid': ['ბადე', 'Grid'], 'rec.help': ['დაუკარი მიკროფონთან ან შეეხე ტარს. ნოტები ბადეზე სწორდება; სიმი და ლადი სტუდიოში შეგიძლია შეასწორო.', 'Play into the mic or tap the neck. Notes snap to the grid; you can correct string and fret in the Studio.'],
  'rec.empty': ['ჯერ ნოტი არ ჩაწერილა', 'No notes recorded yet'],
  'r.title': ['შედეგი', 'Result'], 'r.first': ['პირველივე ცდით', 'First try'], 'r.pitch': ['ბგერის სიზუსტე', 'Pitch accuracy'], 'r.timing': ['დრო', 'Timing'], 'r.rhythm': ['რიტმი', 'Rhythm'],
  'r.consist': ['სტაბილურობა', 'Consistency'], 'r.median': ['საშ. გადახრა', 'Median offset'], 'r.earlyLate': ['ადრე / გვიან', 'Early / late'], 'r.missed': ['გამოტოვებული', 'Missed'],
  'r.repeated': ['3+ ცდა', '3+ tries'], 'r.chord': ['აკორდის სისრულე', 'Chord completeness'], 'r.dir': ['დარტყმის მიმართულება', 'Stroke direction'], 'r.tempo': ['ტემპი', 'Tempo'],
  'r.noMic': ['მიკროფონი არ იყო ჩართული', 'Microphone was off'], 'r.waited': ['WAIT რეჟიმში დრო არ ფასდება', 'Timing is not scored in WAIT mode'], 'r.dirMic': ['მიკროფონით ვერ იზომება', 'Not measurable by mic'],
  'r.best': ['საუკეთესო: {s}', 'Best: {s}'], 'r.worst': ['სავარჯიშო: {s}', 'Needs work: {s}'], 'r.drill': ['ამ მონაკვეთის ვარჯიში', 'Drill this section'], 'r.again': ['კიდევ ერთხელ', 'Again'],
  'r.toLesson': ['გაკვეთილზე', 'Back to lesson'], 'r.bars': ['ტაქტები', 'Bars'],
  'r.h2': ['ათვისებული', 'Mastered'], 'r.h1': ['არასტაბილური', 'Inconsistent'], 'r.h0': ['სავარჯიშო', 'Needs practice'], 'r.hn': ['არ დაკრულა', 'Not played'],
  'r.sum': ['პირველივე ცდით {f}% · ტემპი {t}%', 'First try {f}% · tempo {t}%'], 'r.sumT': [' · დრო {p}%', ' · timing {p}%'],
  'kbd.list': ['გაკვეთილში: Space — დაკვრა/პაუზა · R — თავიდან · L — ფრაზის გამეორება · M — მეტრონომი · W — ლოდინი · ← → — ტაქტი · ↑ ↓ — ტემპი · S — მომასმენინე · Esc — დახურვა', 'In a lesson: Space — play/pause · R — restart · L — repeat phrase · M — metronome · W — wait · ← → — bar · ↑ ↓ — tempo · S — let me hear it · Esc — close'],
  'kbd.metro': ['მეტრონომი: {v}', 'Metronome: {v}'], 'kbd.on': ['ჩართული', 'on'], 'kbd.off': ['გამორთული', 'off']
});

PD.i18n.add({
  'pm.wait': ['ლოდინი', 'Wait'], 'pm.cont': ['უწყვეტი', 'Continuous'], 'pm.practice': ['ვარჯიში', 'Practice'], 'pm.perform': ['შესრულება', 'Performance'],
  'pmd.wait': ['გელოდება, სანამ სწორად არ დაუკრავ.', 'Waits until you play it right.'], 'pmd.cont': ['მუსიკა არ ჩერდება — ბოლოს სიზუსტე.', 'Music keeps going — accuracy at the end.'],
  'pmd.practice': ['მონაკვეთი მეორდება; სუფთა დაკვრისას ტემპი იზრდება.', 'The section repeats; tempo rises when it is clean.'], 'pmd.perform': ['თავიდან ბოლომდე, საბოლოო შეფასებით.', 'Start to finish, with a final score.'],
  'ws.mode': ['რეჟიმი', 'Mode'], 'ws.settings': ['პარამეტრები', 'Settings'], 'ws.heard': ['მოისმა', 'Heard'], 'ws.listening': ['გისმენ', 'Listening'], 'ws.micOff': ['მიკროფონი გამორთულია', 'Microphone off'],
  'ws.demo': ['დემო: შეხებით შეფასება', 'Demo: judged by touch'], 'ws.speed': ['სიჩქარე', 'Speed'], 'ws.customBpm': ['საკუთარი BPM', 'Custom BPM'],
  'gate.title': ['აიღე ფანდური და ჩართე მიკროფონი', 'Pick up your fanduri and turn on the microphone'],
  'gate.lead': ['აპი შენს ნამდვილ დაკვრას უსმენს: ნოტს, დროს და რიტმს. ხმა მხოლოდ ამ მოწყობილობაზე მუშავდება.', 'The app listens to your real playing: the note, the timing and the rhythm. Sound is analysed only on this device.'],
  'gate.on': ['მიკროფონის ჩართვა', 'Turn on microphone'], 'gate.watch': ['მხოლოდ ყურება', 'Watch only'], 'gate.demo': ['ფანდურის გარეშე (დემო)', 'Without a fanduri (demo)'],
  'gate.calib': ['კალიბრაცია ჯერ არ ჩატარებულა — 1 წუთი, უფრო ზუსტი ამოცნობისთვის.', 'Not calibrated yet — 1 minute, for more reliable listening.'], 'gate.calibGo': ['კალიბრაცია', 'Calibrate'],
  'gate.denied': ['მიკროფონზე წვდომა უარყოფილია.', 'Microphone access was denied.'],
  'gate.how': ['ჩართვა: Safari — Settings › Safari › Microphone › Allow. Chrome — მისამართის ზოლში 🔒 › Microphone › Allow. შემდეგ განაახლე გვერდი.', 'To allow it: Safari — Settings › Safari › Microphone › Allow. Chrome — 🔒 in the address bar › Microphone › Allow. Then reload the page.'],
  'ci.start': ['დაიწყე', 'Start'],
  'g.early': ['ადრე', 'early'], 'g.late': ['გვიან', 'late'], 'g.perfect': ['ზუსტი', 'perfect'], 'g.good': ['კარგი', 'good'], 'g.miss': ['გამოტოვე', 'missed'],
  'r.accuracy': ['სიზუსტე', 'Accuracy'], 'r.correct': ['სწორი ნოტები', 'Correct notes'], 'r.streak': ['საუკეთესო სერია', 'Best streak'], 'r.areas': ['გასაუმჯობესებელი', 'Areas to improve'],
  'r.errors': ['სად მოხდა შეცდომები', 'Where the mistakes were'], 'gate.lat': ['დაყოვნება მაღალია ({n} მწ) — დრო შეიძლება არაზუსტად შეფასდეს. სცადე ყურსასმენის გარეშე ან გაიმეორე კალიბრაცია (⚙ → მიკროფონი).', 'Latency is high ({n} ms) — timing may be judged inaccurately. Try without Bluetooth headphones or recalibrate (⚙ → Microphone).'], 'r.tgraph': ['დრო ყოველ დარტყმაზე (მწ)', 'Timing on every stroke (ms)'], 'r.retry': ['რთული მონაკვეთის გამეორება', 'Retry difficult section'], 'r.continue': ['გაგრძელება', 'Continue'],
  'r.aSection': ['„{s}“ — ყველაზე სუსტი მონაკვეთი', '“{s}” — the weakest section'], 'r.aLate': ['ხშირად აგვიანებ — ფოკუსი დარტყმის დროზე', 'Often late — focus on the moment of the stroke'], 'r.aEarly': ['ხშირად ასწრებ — დაელოდე ხაზს', 'Often early — wait for the line'],
  'r.aAccent': ['აქცენტები არასტაბილურია', 'Accents are uneven'], 'r.aExtra': ['{n} ზედმეტი დარტყმა', '{n} extra strokes'], 'r.aShift': ['ლადზე გადასვლა {t} — ყველაზე ხშირი შეცდომა', 'The fret change {t} — the most common slip'],
  'r.grades': ['ზუსტი {p} · კარგი {g} · ადრე {e} · გვიან {l}', 'perfect {p} · good {g} · early {e} · late {l}'], 'r.accents': ['აქცენტები', 'Accents'], 'r.extra': ['ზედმეტი', 'Extra'], 'r.none': ['შეცდომა არ ყოფილა', 'No mistakes'],
  'ws.fingerIs': ['თითი {n} · {name}', 'Finger {n} · {name}'], 'ws.openStr': ['ღია სიმი', 'open string'], 'ws.fretN': ['ლადი {f}', 'fret {f}'], 'ws.strN': ['{s} სიმი', '{s} string'],
  'h.watch': ['ყურების რეჟიმი — აპი თავად უკრავს', 'Watch mode — the app plays it for you']
});
PD.i18n.add({
  'p.play': ['დაუკარი', 'Play'], 'p.playOpen': ['დაუკარი {s}', 'Play {s}'], 'p.openStr': ['ღია სიმი', 'open string'], 'p.str': ['{s} სიმი', '{s} string'], 'p.fret': ['ლადი {f}', 'fret {f}'],
  'p.finger': ['{n} · {name}', '{n} · {name}'], 'p.chord': ['აკორდი {n}', 'Chord {n}'], 'p.ready': ['მოემზადე', 'Get ready'], 'p.done': ['დასრულდა', 'Finished'], 'p.paused': ['პაუზა', 'Paused'],
  'p.listening': ['გისმენ…', 'Listening…'], 'p.watching': ['მოუსმინე — აპი თავად უკრავს', 'Listen — the app plays it'], 'p.micOff': ['მიკროფონი გამორთულია', 'Microphone is off'],
  'p.heardOk': ['✓ {p}', '✓ {p}'], 'p.heardWrong': ['მოვისმინე {p} — გვჭირდება {e}', 'I heard {p} — we need {e}'],
  'p.resume': ['გაგრძელება', 'Resume'], 'p.restart': ['თავიდან', 'Start over'], 'p.exit': ['გასვლა', 'Exit'], 'p.yourTurn': ['ახლა შენ დაუკარი', 'Now you play'],
  'p.listenFirst': ['ჯერ მოვუსმენ', 'Listen first'], 'p.more': ['მეტი', 'More'], 'p.speed': ['სიჩქარე', 'Speed'], 'p.mode': ['რეჟიმი', 'Mode'], 'p.loop': ['მონაკვეთის გამეორება', 'Repeat a section'],
  'p.loopPhrase': ['ეს ფრაზა', 'This phrase'], 'p.loopBar': ['ეს ტაქტი', 'This bar'], 'p.loopMistake': ['ბოლო შეცდომა', 'Last mistake'], 'p.loopOff': ['გამეორების გამორთვა', 'Stop repeating'],
  'p.showMe': ['მომასმენინე ეს ნოტი', 'Let me hear this note'], 'p.names': ['ნოტების სახელები', 'Note names'], 'p.mic': ['მიკროფონი და ოთახი', 'Microphone and room'], 'p.video': ['მასწავლებლის ვიდეო', 'Teacher video'],
  'p.lefty': ['მარცხენა ხელისთვის', 'Left-handed'], 'p.sound': ['ხმები', 'Sounds'], 'p.accent': ['აქცენტი', 'accent'], 'p.dev': ['DEV · შეხებით ტესტი', 'DEV · touch test'],
  'rb.title': ['ტაქტები გასამეორებლად', 'Bars to repeat'],
  'rb.bar': ['ტაქტი {n}', 'Bar {n}'],
  'rb.late': ['გვიან: {n}', 'Late: {n}'],
  'rb.early': ['ადრე: {n}', 'Early: {n}'],
  'rb.missed': ['გამოტოვებული: {n}', 'Missed: {n}'],
  'rb.retry': ['ხელახალი ცდა დასჭირდა: {n}', 'Needed another try: {n}'],
  'rb.repeat': ['გაიმეორე ტაქტი {n}', 'Repeat bar {n}'],
  'rb.now': ['ტაქტი {n} · {b} BPM', 'Bar {n} · {b} BPM'],
  'rb.beforeAfter': ['ტაქტი {n}: მანამდე {a}/{at} ზუსტი ({ab} BPM) · ახლა {b}/{bt} ({bb} BPM)', 'Bar {n}: before {a}/{at} clean ({ab} BPM) · now {b}/{bt} ({bb} BPM)'],
  'p.loopOn': ['მეორდება', 'Repeating'], 'p.barre': ['ბარე · თითი {n}', 'barre · finger {n}'], 'p.listenPart': ['მოუსმინე', 'Listen'], 'p.noRec': ['ჩანაწერი ამ ვერსიაში არ არის ჩატვირთული — მეტრონომით დაუკარი.', 'The recording is not included in this build — play with the metronome.'], 'p.drill': ['ვარჯიში', 'Drill']
});
PD.practice = (() => {
  const E = PD.engine, S = E.S, TH = PD.theory, LS = PD.lessons, h = PD.h, ic = PD.ic;
  let W = null;   // current screen
  const pct = v => v == null ? '—' : Math.round(v * 100) + '%';
  function summary(r) {
    if (!r) return '';
    let s = t('r.sum', { f: Math.round((r.firstTry || 0) * 100), t: r.tempoPct || 0 });
    if (r.timing != null) s += t('r.sumT', { p: Math.round(r.timing * 100) });
    return s;
  }
  /** developer-only touch input (Settings › Developer). Never shown to learners. */
  const devTouch = () => PD.store.get('devTouch', false);

  /* ---------- microphone (explained before asking) ---------- */
  function micOn(cb) {
    if (PD.ui.micBlocked()) { cb && cb(false, 'blocked'); return; }
    const go = async () => {
      const r = await PD.detector.start();
      if (!r.ok) { cb && cb(false, r.err); return; }
      const st = PD.detector.status(); if (!st.raw) PD.ui.toast(t('mic.processed'), 4500);
      if (/bluetooth|airpods|hands-?free|headset|buds/i.test(st.label || '') || PD.audio.outLatency > .1) setTimeout(() => PD.ui.toast(t('mic.bt'), 6000), st.raw ? 0 : 4600);
      cb && cb(true);
    };
    if (PD.store.get('micExplained', false)) return go();
    PD.ui.sheet((box, close) => {
      box.append(h('h2', { 'data-t': 'ws.micFirst' }), h('p', { class: 'fg2', 'data-t': 'ws.micWhy2' }), h('p', { class: 'fg2', 'data-t': 'ws.micLocal' }), h('p', { class: 'muted', 'data-t': 'ws.micTips' }),
        h('div', { class: 'row' }, [h('button', { class: 'btn primary', 'data-t': 'ws.micAllow', onclick: () => { PD.store.set('micExplained', true); close(); go(); } }), h('button', { class: 'btn', 'data-t': 'cancel', onclick: () => { close(); cb && cb(false); } })]));
    });
  }

  /* ---------- modes ---------- */
  const MODES = ['wait', 'cont', 'practice', 'perform'];
  function modeOf() { return S.mode === 'perform' ? 'perform' : (S.wait || S.stepMode) ? 'wait' : S.loop.on ? 'practice' : 'cont'; }
  function setMode(m) {
    if (m === 'wait') { if (S.loop.on && !S.drill) E.clearLoop(); E.configure({ mode: 'learn', wait: true }); }
    else if (m === 'cont') { if (S.loop.on && !S.drill) E.clearLoop(); E.configure({ mode: 'practice', wait: false }); }
    else if (m === 'practice') { E.configure({ mode: 'practice', wait: false }); if (!S.loop.on) E.repeatPhrase(); S.smartTempo = true; }
    else { if (S.loop.on && !S.drill) E.clearLoop(); E.configure({ mode: 'perform', wait: false }); }
    PD.store.set('pmode', m);
  }

  /* ---------- the screen ---------- */
  function open(lesson, opts, srcId, stage, rec) {
    if (!rec && !PD.premium.canOpen(srcId || lesson.id)) { PD.premium.paywall(PD.premium.featureOf(srcId || lesson.id)); return null; }
    if (lesson.locked) { if (PD.musicLib && PD.musicLib.unlock) PD.musicLib.unlock(); return null; }   // a premium song whose chart has not arrived from the server yet
    // a unit whose earlier exam is still unpassed stays shut, wherever the lesson is opened from
    if (!rec && PD.exam && PD.exam.blockingLesson) { const bx = PD.exam.blockingLesson(srcId || lesson.id); if (bx) { PD.exam.open(bx); return null; } }
    if (W) close(true);
    opts = Object.assign({}, opts || {});
    const offs = [], prevAutoDemo = S.autoDemo;
    const w = W = { lesson, srcId: srcId || lesson.id, stage, rec: !!rec, prevMetro: S.metro, raf: 0, watch: !!opts.autoplay, sig: '' };
    const steps0 = LS.steps(lesson), RHYTHM = steps0.length > 0 && steps0.every(s => s.kind === 'strum');
    const mirror = PD.store.get('lefty', false);

    const root = h('div', { class: 'pz' + (RHYTHM ? ' rhythm' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': PD.i18n.pick(lesson.title) });
    if (mirror) root.classList.add('lefty');
    /* header: back · title · pause · more ; progress */
    const bBack = h('button', { class: 'pz-ic', 'aria-label': t('ws.close'), html: ic.back, onclick: () => close() });
    const bPause = h('button', { class: 'pz-ic', 'aria-label': t('ws.pause'), html: ic.pause, onclick: () => togglePause() });
    const bMore = h('button', { class: 'pz-ic', 'aria-label': t('p.more'), html: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/></svg>', onclick: () => more() });
    const progI = h('i'), progN = h('span', { class: 'pz-pn' }), chip = h('span', { class: 'pz-chip', hidden: true });
    const narrow = () => window.matchMedia && matchMedia('(max-width: 480px)').matches;   // phones: the mix button is just ♪ and opens the choice
    const SOUND = !!(lesson.stems || lesson.song);   // songs (and their rhythm stage) choose what they hear: the original recording or the synthesizer
    const bMix = SOUND ? h('button', { class: 'pz-mix', onclick: () => w.mixSheet() }) : null;
    const top = h('header', { class: 'pz-top' }, [bBack, h('div', { class: 'pz-title' }, [h('b', { text: PD.i18n.pick(lesson.title) }), chip]), bMix, bPause, bMore].filter(Boolean));
    const prog = h('div', { class: 'pz-prog' }, [h('div', { class: 'pz-bar' }, [progI]), progN]);
    /* lanes */
    const cvL = h('canvas', { class: 'pz-cv', 'aria-hidden': 'true' });
    const recPill = h('div', { class: 'pz-recpill', hidden: true, role: 'status', 'aria-live': 'polite' });
    const bTurn = h('button', { class: 'pz-turn', hidden: true, html: ic.play + '<span data-t="p.yourTurn"></span>', onclick: () => yourTurn() });
    const lanesBox = h('div', { class: 'pz-lanes' }, [cvL, recPill]);
    /* prompt: what to play · where · finger */
    const pBig = h('div', { class: 'pz-big' }), pSub = h('div', { class: 'pz-sub' });
    const prompt = h('div', { class: 'pz-prompt', role: 'status', 'aria-live': 'polite' }, [pBig, pSub]);
    /* neck */
    const cvN = h('canvas', { class: 'pz-cv', 'aria-label': t('ws.now') });
    const handHost = h('div', { class: 'pz-hand3 sh-3d', hidden: true });
    const neckBox = h('div', { class: 'pz-neck' + (RHYTHM ? ' slim' : '') }, [cvN, handHost]);
    let hand = null, handOn = false, handLoading = false;
    const handBtn = h('button', { class: 'pz-ic pz-hand-toggle', type: 'button', hidden: RHYTHM || !!rec, 'aria-pressed': 'false',
      'aria-label': t('ws.hand3'), title: t('ws.hand3'), text: '3D', onclick: toggleHand });
    bMore.before(handBtn);
    function updateHand(st) {
      if (!handOn || !hand) return;
      const available = !!st && hand.setChord(st.frets.map(f => f ?? 0), st.fingers);
      cvN.style.visibility = available ? 'hidden' : '';
      handHost.hidden = !available;
      handBtn.title = t(available ? 'ws.hand2' : 'ws.handPose');
    }
    async function toggleHand() {
      if (handLoading) return;
      if (handOn) {
        handOn = false; hand.unmount(handHost); hand = null;
        cvN.style.visibility = ''; handHost.hidden = true;
      } else {
        handLoading = true; handBtn.disabled = true;
        try {
          await PD.R3Dready;
          const mod = await (PD._h3p ||= import(new URL('hand3d.js', document.baseURI).href));
          if (W !== w) return;
          handHost.hidden = false;
          if (!mod.mount(handHost, { fit: true, lefty: mirror })) throw new Error('WebGL');
          hand = mod; handOn = true; hand.setView('front');
          updateHand(S.steps[S.cur]);
        } catch (_) {
          if (W === w) { handHost.hidden = true; PD.ui.toast(t('ws.no3d')); }
        } finally { handLoading = false; handBtn.disabled = false; }
      }
      const label = t(handOn ? 'ws.hand2' : 'ws.hand3');
      handBtn.setAttribute('aria-pressed', String(handOn)); handBtn.setAttribute('aria-label', label);
      handBtn.textContent = handOn ? '2D' : '3D'; if (!handOn) handBtn.title = label;
    }
    /* stroke guide */
    const stroke = h('div', { class: 'pz-stroke', 'aria-hidden': 'true' });
    /* listening */
    const micBars = h('span', { class: 'pz-bars' }, [h('i'), h('i'), h('i'), h('i')]);
    const micTxt = h('span', { class: 'pz-mt' });
    const micRow = h('button', { class: 'pz-mic', onclick: () => micSheet() }, [h('span', { class: 'pz-mi', html: ic.mic }), micBars, micTxt]);
    const bottom = h('div', { class: 'pz-bot' }, [stroke, micRow, bTurn]);   // while the app plays (listen), "Now you play" takes the microphone row's place
    /* overlays */
    const gateEl = h('div', { class: 'pz-over', hidden: true });
    const stage0 = h('div', { class: 'pz-stage' }, [lanesBox, prompt, neckBox, gateEl]);
    const vidEl = h('div', { class: 'pz-vid', hidden: true });
    const recBar = h('div', { class: 'pz-rec', hidden: !w.rec });
    root.append(top, prog, stage0, bottom, recBar, vidEl);
    /* camera: the learner's own mirror picture behind the lesson (never recorded or sent) */
    const CAM = !!opts.camera || PD.camera.take();
    let camV = null, frameEl = null;
    if (CAM && !w.rec) {
      root.classList.add('cam');
      camV = h('video', { class: 'pz-camv' + (PD.camera.facing === 'user' ? ' mirror' : ''), playsinline: '', muted: '', autoplay: '' });
      frameEl = h('div', { class: 'pz-frame', 'aria-hidden': 'true', html: PD.camera.frameSVG(mirror) + '<span>' + PD.esc(t('cam.frame')) + '</span>' });
      root.prepend(camV); stage0.appendChild(frameEl);
      w.camT0 = performance.now();
      PD.camera.attach(camV).then(ok => { if (!ok) { root.classList.remove('cam'); camV.remove(); frameEl.remove(); camV = frameEl = null; } });
      w.cam = true;
    }
    w.prevFocus = document.activeElement;
    w.inerted = [...document.body.children].filter(el => !el.inert && el.tagName !== 'SCRIPT' && el.id !== 'toast' && !el.classList.contains('sheet-back')); w.inerted.forEach(el => { el.inert = true; });   // the page behind cannot be reached (Enter on a hidden button, Tab, screen readers)
    document.body.appendChild(root); document.body.style.overflow = 'hidden';
    w.lid = PD.layers.push(() => { if (W === w) close(); });   // Back (browser, Android, TV) closes the lesson screen, not the page behind it
    PD.i18n.apply(root); w.root = root;

    /* renderers */
    const lanes = PD.Lanes(cvL, { rhythm: RHYTHM, song: !!lesson.song }); lanes.mirror = mirror;
    const neck = PD.Neck(cvN, { sticky: !!lesson.song, onTap: (s, f) => { if (!devTouch()) return; PD.audio.ensure(); PD.audio.note(s, f, { vel: .6 }); E.input({ kind: 'note', src: 'touch', midi: TH.midi(s, f), s, f, conf: 1, t: PD.audio.now() }); } }); neck.mirror = mirror;
    w.neck = neck; w.lanes = lanes;
    // portrait phone + a song's chord cycle: the neck stands upright along the right side, the cycle runs down beside it
    const upMQ = window.matchMedia ? matchMedia('(orientation: portrait) and (max-width: 760px)') : null;
    const relayout = () => {
      const up = !!(lesson.cycle && lesson.cycle.length && !RHYTHM && !root.classList.contains('cam') && upMQ && upMQ.matches);
      root.classList.toggle('upright', up);
      if (up) { const nw = Math.min(neck.natH(stage0.clientHeight, 0, true), Math.round(stage0.clientWidth * .42)); if (nw !== w.nkW) { w.nkW = nw; stage0.style.setProperty('--nkw', nw + 'px'); } }
      else { const nh = neck.natH(neckBox.clientWidth || stage0.clientWidth, stage0.clientHeight - (prompt.offsetHeight || 92) - (lesson.cycle ? 300 : 280)); if (nh !== w.nkH) { w.nkH = nh; stage0.style.setProperty('--nk', nh + 'px'); } }
      lanes.layout(); neck.layout(); w.sig = '';
    };   // the neck row is as tall as the whole neck needs; the rest goes to the lanes

    if (!w.rec) {
      E.load(lesson, Object.assign({ mode: 'learn', wait: true, tempo: .7, stepMode: false, autoPause: false, autoplay: false }, opts));
      if (opts.autoDemo != null) S.autoDemo = !!opts.autoDemo;
      if (opts.metro) S.metro = true;
      if (opts.loop) setTimeout(() => { S.loop = Object.assign({}, opts.loop); S.smartTempo = true; E.seek(opts.loop.a || 0); }, 20);
      if (opts.drill) setTimeout(() => { if (W === w) E.drill(opts.drill.a, opts.drill.b, Object.assign(opts.drill.ladder ? { ladder: opts.drill.ladder, wait: !!opts.wait } : { tempo: Math.max(.4, (opts.tempo || .7) - .1), wait: true }, { noPlay: needGate() })); }, 60);
      else if (!opts.autoplay && opts.resumeBeat > 0) setTimeout(() => E.seek(Math.floor(opts.resumeBeat / E.bpb()) * E.bpb()), 30);
    } else { E.load(lesson, { mode: 'learn', wait: false, tempo: .7 }); S.steps = []; S.res = []; }
    S.input = 'mic';
    w.guideKey = opts.guideKey || 'guide'; S.guide = !!PD.store.get(w.guideKey, opts.guide != null ? !!opts.guide : false); S.gi = null;
    // „Listen" to a song whose recording is not here: only the app's own playing can be heard, never the metronome alone
    if (opts.autoplay && SOUND && !lesson.stems && !lesson.visualMelody) S.guide = true;
    S.mayPlay = () => W !== w || (!w.takesClose && !needGate());

    /* ---------- microphone gate: the real panduri is the input ---------- */
    function needGate() { return !w.rec && !w.watch && !PD.detector.active && !devTouch(); }
    function gate(err) {
      const need = !w.watch && !PD.detector.active && !devTouch();
      gateEl.hidden = !need; gateEl.innerHTML = '';
      if (!need) return;
      if (S.playing) E.stop();
      const card = h('div', { class: 'pz-card' }, [h('span', { class: 'pz-cic', html: ic.mic }), h('h2', { 'data-t': 'gate.title' }), h('p', { 'data-t': 'gate.lead' })]);
      if (err === 'blocked' || (err === 'denied' && window.top !== window)) card.append(h('p', { class: 'pz-warn', text: PD.ui.micError('blocked') }));
      else if (err === 'denied') card.append(h('p', { class: 'pz-warn', html: '<b>' + PD.esc(t('gate.denied')) + '</b> ' + PD.esc(t('gate.how')) }));
      else if (err) card.append(h('p', { class: 'pz-warn', text: PD.ui.micError(err) }));
      card.append(h('button', { class: 'btn primary big', html: ic.mic + '<span data-t="gate.on"></span>', onclick: () => micOn((ok, e) => { if (ok) { gate(); afterMic(); } else gate(e || 'failed'); }) }),
        h('button', { class: 'btn quiet', 'data-t': 'p.listenFirst', onclick: () => startWatch() }));
      if (lesson.stems) card.append(h('small', { class: 'pz-tip', 'data-t': 'sg.headphones' }));
      gateEl.appendChild(card); PD.i18n.apply(gateEl);
      if (!document.querySelector('.sheet-back:not(.out)')) try { card.querySelector('.btn.primary').focus({ preventScroll: true }); } catch (_) {}
    }
    function afterMic() {
      if (!PD.detector.calib.date) PD.ui.toast(t('gate.calib'), 5000);
      else { const L = Math.round((PD.detector.calib.latencyMs || 0) + (PD.detector.procLatencyMs || 0)); if (L > 120) PD.ui.toast(t('gate.lat', { n: L }), 6000); }
      if (lesson.stems && !PD.store.get('tip.headphones', false)) { PD.store.set('tip.headphones', true); setTimeout(() => PD.ui.toast(t('sg.headphones'), 6000), 5200); }
      if (!w.rec && !S.playing) setTimeout(() => { if (W === w) E.play(); }, 350);
    }
    /* sound: the original recording (with vocals · no vocals · vocals only), the synthesizer (the app plays the chords and the rhythm
       itself, clean at any tempo) or the metronome only. Whatever plays through the speaker, echo cancellation keeps it out of the microphone. */
    const originals = ['full', 'music', 'vocals'].filter(k => lesson.stems?.[k]);
    const MIXES = originals.concat(lesson.visualMelody ? ['off'] : ['synth', 'off']);
    if (lesson.visualMelody && lesson.stems && (opts.reference || !MIXES.includes(PD.audio.ref.mix))) PD.audio.ref.use(originals[0] || 'off', true);
    if (lesson.visualMelody && !lesson.stems) S.guide = false;
    const curMix = () => lesson.stems ? PD.audio.ref.mix || 'full' : S.guide ? 'synth' : 'off';
    const mixName = m => t(m === 'off' && lesson.visualMelody ? 'mlst.muteGuide' : m === 'synth' ? 'mix.synth' : 'snd.' + m);
    function mixLabel() { return mixName(curMix()); }
    function mixBtn() { if (!bMix) return; bMix.innerHTML = '♪<span class="pz-mixl"> ' + PD.esc(mixLabel()) + '</span>'; bMix.setAttribute('aria-label', t('sg.mix') + ': ' + mixLabel()); }
    function setMix(m) {
      if (lesson.stems) PD.audio.ref.use(m); else E.setGuide(m === 'synth', w.guideKey);
      S.gi = null; mixBtn(); PD.detector.setAEC(m !== 'off');
    }
    if (SOUND) {
      if (lesson.stems && !PD.audio.ref.available) PD.ui.toast(t('p.noRec'), 5000);
      mixBtn(); PD.detector.setAEC(curMix() !== 'off');
    }
    w.mixSheet = () => (hold(), PD.ui.sheet((box, close) => {
      box.append(h('h2', { 'data-t': 'sg.mix' }), ...MIXES.map(m => h('button', { class: 'opt', 'aria-pressed': String(curMix() === m), onclick: () => { setMix(m); close(); },
        html: '<span><b>' + PD.esc(mixName(m)) + '</b>' + (m === 'synth' ? '<small>' + PD.esc(t('snd.synthD')) + '</small>' : m === 'full' ? '<small>' + PD.esc(t('snd.origD')) + '</small>' : '') + '</span><span class="mono">' + (curMix() === m ? '✓' : '') + '</span>' })));
      if (lesson.stems) box.append(h('small', { class: 'muted', 'data-t': 'sg.headphones' }));
    }));
    const startBeat = () => S.loop.on ? S.loop.a : lesson.song ? ((lesson.sections || []).find(x => x.kind !== 'listen') || { from: 0 }).from : 0;
    function startWatch() { if (!w.watch) w.pre = { wait: S.wait, mode: S.mode, tempo: S.tempo, bpm: S.bpmOverride, step: S.stepMode }; w.watch = true; gateEl.hidden = true; closePause(); E.configure({ autoplay: true, wait: false, stepMode: false }); S.autoplay = true; E.seek(S.loop.on ? S.loop.a : (opts.resumeBeat || 0)); E.play(); sync(true); }
    /** "Now you play": after a listen stage the learner starts gently (WAIT, 70 %; a song: play-along at 70 %);
        after "Listen first" the stage's own settings come back */
    function yourTurn() {
      w.watch = false; S.autoplay = false; closePause();
      const pre = w.pre; w.pre = null;
      const base = opts.autoplay ? (lesson.song ? { wait: false, mode: 'practice', tempo: .7, stepMode: false } : { wait: true, mode: 'learn', tempo: .7, stepMode: false })
        : pre ? { wait: pre.wait, mode: pre.mode, tempo: pre.tempo, stepMode: pre.step } : { wait: opts.wait != null ? !!opts.wait : true, mode: opts.mode || 'learn', tempo: opts.tempo || .7 };
      E.stop(); E.configure(Object.assign({ autoplay: false }, base)); if (pre && pre.bpm) E.setBpm(pre.bpm); E.seek(startBeat()); lanes.reset();
      if (PD.detector.active || devTouch()) E.play(); else gate();
      sync(true);
    }

    /* ---------- pause ---------- */
    function togglePause() {
      if (!gateEl.hidden) return;
      if (S.playing) { E.stop(); pauseCard(); } else { closePause(); E.play(); }
    }
    let pauseEl = null;
    function pauseCard(why) {
      closePause();
      pauseEl = h('div', { class: 'pz-over' }, [h('div', { class: 'pz-card' }, [h('h2', { 'data-t': 'p.paused' }), why ? h('p', { class: 'muted', 'data-t': why }) : null,
        h('button', { class: 'btn primary big', 'data-t': 'p.resume', onclick: () => { closePause(); E.play(); } }),
        h('button', { class: 'btn', 'data-t': 'p.restart', onclick: () => { closePause(); lanes.reset(); E.restart(); } }),
        !w.rec && !w.watch && !S.drill?.focus && (S.lastLoopBars?.length || S.res.some(r => r.attempts || r.ok || r.missed))
          ? h('button', { class: 'btn', 'data-t': 'r.title', onclick: () => results(E.results(), true) }) : null,
        h('button', { class: 'btn quiet', 'data-t': 'p.exit', onclick: () => close() })].filter(Boolean))]);
      stage0.appendChild(pauseEl); PD.i18n.apply(pauseEl);
    }
    function closePause() { if (pauseEl) { pauseEl.remove(); pauseEl = null; } }
    /** a settings sheet opened during playback pauses it first (nothing is judged behind the sheet) */
    function hold() { if (S.playing && gateEl.hidden) { E.stop(); pauseCard(); } }

    /* ---------- live feedback (no popups) ---------- */
    let hintT = 0, hintOn = false;
    const QUIET = new Set(['h.waitNote', 'h.waitChord', 'h.waitStroke', 'h.pressPlay']);
    function say(text, cls, ms) {
      micTxt.textContent = text; micRow.className = 'pz-mic ' + (cls || ''); hintOn = true;
      clearTimeout(hintT); hintT = setTimeout(() => { hintOn = false; micState(true); }, ms || 2200);
    }
    function micState(force) {
      if (hintOn && !force) return;
      const on = PD.detector.active;
      micRow.className = 'pz-mic' + (on ? ' on' : '') + (w.watch ? ' watch' : '');
      micTxt.textContent = w.watch ? t('p.watching') : on ? t('p.listening') : devTouch() ? t('p.dev') : t('p.micOff');
    }
    offs.push(E.on('hint', m => { if (QUIET.has(m.key)) return; say(t(m.key, m.vars), m.cls, m.ms || 2400); }));
    offs.push(E.on('count', k => { lanes.count(k); }));
    offs.push(E.on('state', () => sync()));
    offs.push(E.on('seek', b => { w.sig = ''; lanes.resetFrom(b); }));
    offs.push(E.on('hit', e => {
      const r = S.res[e.st.i] || {};
      lanes.hit(e.st.i, !E.waitEff() || e.st.wait === false ? r.grade : null);
      neck.confirm();
      if (e.st.kind === 'note') neck.pluck(e.st.notes[0].s, e.st.notes[0].f); else [1, 2, 3].forEach(s => neck.pluck(s, (e.st.frets || [])[s - 1] || 0, .7));
      if (!e.r.auto) {
        const hd = e.r.heard; if (hd && hd.midi != null) say(t('p.heardOk', { p: TH.name(Math.round(hd.midi)) }), 'ok', 900);
        if (PD.store.get('haptics', true) && navigator.vibrate) try { navigator.vibrate(12); } catch (_) {}
      }
    }));
    offs.push(E.on('wrong', e => {
      lanes.wrong(e.st.i); neck.wrong();
      const hd = e.r && e.r.heard;
      if (hd && hd.midi != null && e.st.kind === 'note' && (e.r.key === 'h.wrong' || e.r.key === 'h.octUp' || e.r.key === 'h.octDown')) {
        const n = e.st.notes[0]; say(t('p.heardWrong', { p: TH.name(Math.round(hd.midi)), e: TH.name(TH.midi(n.s, n.f)) }), 'fix', 2600);
      }
    }));
    offs.push(E.on('miss', st => lanes.miss(st.i)));
    offs.push(E.on('unsure', () => {}));
    offs.push(E.on('suggest', s => {
      const b = h('div', { class: 'pz-sug' }, [h('span', { text: t('h.suggest', { r: s.label, p: Math.round(s.tempo * 100) }) }),
        h('button', { class: 'btn small primary', text: t('ws.yes'), onclick: () => { b.remove(); E.drill(s.a, s.b, { tempo: s.tempo, wait: true }); } }),
        h('button', { class: 'btn small quiet', text: t('ws.later'), onclick: () => b.remove() })]);
      stage0.appendChild(b); setTimeout(() => b.remove(), 12000);
    }));
    offs.push(E.on('demo', st => { if (st.kind === 'note') neck.pluck(st.notes[0].s, st.notes[0].f); }));
    offs.push(E.on('end', r => onEnd(r)));
    offs.push(E.on('barPass', ({ baseline: a, attempt: b, bpm }) => {
      say(t('rb.beforeAfter', { n: a.bar, a: a.clean, at: a.total, ab: a.bpm, b: b.clean, bt: b.total, bb: bpm }), 'info', 2700);
    }));
    offs.push(E.on('autopause', () => { if (gateEl.hidden) pauseCard('ws.autopause'); }));
    // the song recording is being decoded (or stretched for this tempo): say so instead of an unexplained pause
    const recMsg = () => { const R = PD.audio.ref, on = S.loadingRef && R.state !== 'ready' && R.state !== 'error'; recPill.hidden = !on; if (on) recPill.textContent = '♪ ' + (R.state === 'stretching' ? t('p.recStretch', { p: Math.round(R.progress * 100) }) : t('p.recLoad')); };
    offs.push(E.on('loadingRef', recMsg)); offs.push(PD.bus.on('refstate', () => recMsg()));
    let lastIn = 0;
    offs.push(PD.detector.on('input', m => { if (performance.now() - lastIn < 6000 || !S.playing) return; lastIn = performance.now(); say(t(m.kind === 'clip' ? 'h.clip' : 'h.quiet'), 'almost', 2600); }));
    let lvl = 0;
    offs.push(PD.detector.on('level', m => { lvl = Math.max(lvl * .6, Math.min(1, Math.sqrt(m.rms) * 3.2)); }));
    offs.push(PD.detector.on('state', () => { gate(); micState(true); }));

    /* ---------- the current step → prompt, neck targets, stroke guide ---------- */
    /** what the prompt and the neck show; in a song this is the chord (it changes only when the chord changes),
        so the screen stays still while the strokes run — strokes and accents live in the stroke guide */
    function runStart(i) { const st = S.steps[i]; while (i > 0 && S.steps[i - 1].name === st.name && S.steps[i - 1].kind === st.kind && S.steps[i - 1].t + S.steps[i - 1].d >= S.steps[i].t - 1e-6) i--; return i; }
    function stepSig() { const st = S.steps[S.cur]; const k = !st ? 'end' : lesson.song && st.kind === 'chord' ? 'r' + runStart(S.cur) : S.cur; return k + ':' + PD.i18n.lang + ':' + E.assist() + ':' + PD.fingers.on + PD.fingers.symbols + ':' + (S.playing ? 1 : 0) + (S.ci ? 'c' : ''); }
    const guides = lesson.strokeGuides;
    function guideIndex() {
      if (S.ci) return -1;
      const seconds = LS.timeOf(lesson, E.visualNow());
      const i = PD.musicLib.strokeIndex(guides, seconds);
      return i >= 0 && seconds - guides[i].t <= .25 ? i : -1;
    }
    function strokeSig() {
      if (guides && guides.length) return guideIndex() + ':' + PD.i18n.lang;
      return S.steps[S.cur] ? S.cur + ':' + PD.i18n.lang : 'end';
    }
    function drawStroke() {
      let st = S.steps[S.cur];
      if (guides && guides.length) {
        const guide = guides[guideIndex()];
        st = guide && { st: /[uU]/.test(guide.k) ? 'up' : 'down', acc: /[DU]/.test(guide.k) };
      }
      if (!st) { stroke.innerHTML = ''; return; }
      const up = st.st === 'up', acc = !!st.acc;
      stroke.className = 'pz-stroke' + (up ? ' up' : ' down') + (acc ? ' acc' : '');
      stroke.innerHTML = PD.practice.strokeSVG(up) + '<span class="pz-sa">' + (up ? '↑' : '↓') + '</span><span class="pz-sl">' + PD.esc(t(up ? 'w.up' : 'w.down')) + (acc ? ' · ' + PD.esc(t('p.accent')) : '') + '</span>';
    }
    function step() {
      const st = S.steps[S.cur], nx = S.steps[S.cur + 1], A = E.flags();
      updateHand(st);
      if (!st) { pBig.textContent = S.steps.length ? t('p.done') : ''; pSub.innerHTML = ''; neck.setTarget([], []); stroke.innerHTML = ''; return; }
      pSub.innerHTML = '';
      const chipEl = (cls, html) => h('span', { class: 'pz-c ' + (cls || ''), html });
      if (st.kind === 'note') {
        const n = st.notes[0], m = TH.midi(n.s, n.f);
        pBig.textContent = n.f === 0 ? t('p.playOpen', { s: TH.stringName(n.s) }) : t('p.play') + ' ' + TH.name(m);
        pSub.append(chipEl('', PD.esc(t('p.str', { s: TH.stringName(n.s) }))));
        pSub.append(chipEl('', PD.esc(n.f === 0 ? t('p.openStr') : t('p.fret', { f: n.f }))));
        if (n.f > 0 && n.fi && A.fingers) pSub.append(chipEl('fing', '<i style="background:' + PD.fingers.color(n.fi) + '"></i>' + PD.esc(t('p.finger', { n: PD.fingers.label(n.fi), name: PD.fingers.name(n.fi) }))));
        if (n.f === 0) pSub.append(chipEl('dim', PD.esc(TH.name(m))));
      } else if (st.kind === 'chord' && lesson.song) {
        pBig.textContent = st.name || '';
        pSub.append(chipEl('', PD.esc(st.notes.map(n => TH.stringName(n.s) + ' ' + n.f).join(' · '))));
        const fl = st.notes.filter(n => n.f > 0 && n.fi), bar = fl.length > 1 && fl.every(n => n.fi === fl[0].fi && n.f === fl[0].f);
        if (bar) pSub.append(chipEl('fing', '<i style="background:' + PD.fingers.color(fl[0].fi) + '"></i>' + PD.esc(t('p.barre', { n: fl[0].fi }))));
        const nxc = S.steps.slice(S.cur + 1).find(x => x.name !== st.name);
        if (nxc && nxc.t - st.t <= E.bpb() * 1.01) pSub.append(chipEl('dim', '→ ' + PD.esc(nxc.name)));
      } else if (st.kind === 'chord') {
        pBig.textContent = t('p.chord', { n: st.name || '' });
        st.notes.forEach(n => pSub.append(chipEl(n.f > 0 && n.fi ? 'fing' : '', (n.f > 0 && n.fi ? '<i style="background:' + PD.fingers.color(n.fi) + '"></i>' : '') + PD.esc(TH.stringName(n.s) + ' · ' + (n.f > 0 ? n.f : 0)))));
      } else {
        pBig.textContent = PD.rhythmsUI.strokeMark({ direction: st.st, accent: st.acc, rightFinger: st.rightFinger }) + ' ' + t(st.st === 'up' ? 'w.up' : 'w.down');
        const ac = chipEl('acc', PD.esc(t('p.accent'))); if (!st.acc) ac.style.visibility = 'hidden'; pSub.append(ac);   // keeps its place, so nothing moves
        if (st.rightFinger) pSub.append(chipEl('', PD.esc(t('rh.finger.' + st.rightFinger))));
        if (st.notes.some(n => n.f > 0)) st.notes.forEach(n => pSub.append(chipEl('', PD.esc(TH.stringName(n.s) + ' · ' + n.f))));
      }
      prompt.classList.toggle('acc', !!st.acc && !(lesson.song && st.kind === 'chord'));
      // neck: where to press now; the next place is ghosted
      const tgt = A.frets === false ? [] : st.notes.map(n => ({ s: n.s, f: n.f, fi: A.fingers ? n.fi : 0 }));
      const nxt = !nx || !A.ghost ? [] : nx.notes.map(n => ({ s: n.s, f: n.f, fi: A.fingers ? n.fi : 0 }));
      neck.setTarget(st.kind === 'strum' && !st.notes.some(n => n.f > 0) ? [] : tgt, nxt);
      drawStroke(); w.ssig = strokeSig();
      // a new chord or note: the prompt changes with a short lift, so the change is noticed out of the corner of the eye
      if (pBig.textContent !== w.lastBig) { if (w.lastBig != null && PD.ui.motion()) { pBig.classList.remove('swap'); void pBig.offsetWidth; pBig.classList.add('swap'); } w.lastBig = pBig.textContent; }
    }
    /** the frame guide: shown while the learner sits down (first seconds), when stopped or counting in, or always if chosen */
    function frameOn() { if (frameEl) { const v = !S.playing || !!S.ci || PD.store.get('cam.frame', false) || performance.now() - (w.camT0 || 0) < 8000; if (v !== w.frameV) { w.frameV = v; frameEl.classList.toggle('on', v); } } }
    function sync(force) {
      if (!W) return;
      if (S.playing && needGate()) { E.stop(); gate(); return; }
      if (S.playing && pauseEl) closePause();
      bTurn.hidden = !w.watch || !!w.rec; micRow.hidden = !bTurn.hidden;
      bPause.innerHTML = S.playing ? ic.pause : ic.play; bPause.setAttribute('aria-label', t(S.playing ? 'ws.pause' : 'ws.play'));
      frameOn();
      const md = modeOf(); chip.hidden = !w.watch && md === 'wait' && !S.loop.on && !S.drill; chip.textContent = w.watch ? t('p.listenPart') : S.drill?.focus ? t('rb.now', { n: S.drill.focus.bar, b: E.bpm() }) : S.drill ? t('p.drill') : S.loop.on ? t('p.loopOn') : t('pm.' + md);
      micState();
      if (force) w.sig = '';
    }

    /* ---------- recording (author tool) ---------- */
    if (w.rec) {
      let grid = .5;
      const n = h('span', { class: 'mono' });
      const gridSeg = h('div', { class: 'seg', role: 'group', 'aria-label': t('rec.grid') }, [[1, '♩'], [.5, '♪'], [.25, '♬']].map(([g, l]) => h('button', { 'aria-pressed': String(g === grid), text: l, onclick: e => { grid = g; gridSeg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } })));
      const bStart = h('button', { class: 'btn primary', 'data-t': 'rec.start', onclick: () => { if (!w.recording) { w.recording = true; bStart.disabled = true; gridSeg.hidden = true; E.record(lesson, { tempo: S.tempo || .7, grid }); } } });
      const upd = () => { n.textContent = t('rec.notes', { n: S.rec ? S.rec.notes.length : 0 }); };
      offs.push(E.on('recNote', e => { upd(); if (e && e.s) neck.pluck(e.s, e.f || 0); })); upd();
      recBar.append(h('span', { class: 'chip', style: 'color:var(--fix)', html: '<span class="dot"></span>REC' }), gridSeg, bStart, n,
        h('button', { class: 'btn small', 'data-t': 'rec.undo', onclick: () => E.undoRecord() }),
        h('button', { class: 'btn small', 'data-t': 'cancel', onclick: () => { E.stopRecord(false); close(); } }),
        h('button', { class: 'btn small primary', 'data-t': 'rec.save', onclick: () => { if (!S.rec || !S.rec.notes.length) { PD.ui.toast(t('rec.empty')); return; } const L = E.stopRecord(true); PD.ui.toast(t('toast.saved')); close(); if (L) PD.app.go('lesson', L.id, true); } }));
      PD.i18n.apply(recBar); prompt.hidden = true; stroke.hidden = true;
    }

    /* ---------- sheets ---------- */
    function micSheet() {
      hold(); PD.ui.sheet((box, close) => {
        const on = PD.detector.active, c = PD.detector.calib;
        box.append(h('h2', { 'data-t': 'p.mic' }));
        const meter = h('div', { class: 'bar', style: 'height:4px' }, [h('i', { style: 'width:0;transition:width .06s' })]);
        const off = PD.detector.on('level', m => { meter.firstChild.style.width = Math.min(100, Math.sqrt(m.rms) * 260) + '%'; });
        box.append(meter, h('p', { class: 'muted', style: 'font-size:13px', text: c.date ? t('set.calibLast', { d: PD.ui.daysAgo(c.date), l: Math.round(c.latencyMs) }) : t('set.calibNever') }));
        const room = h('div', { class: 'seg', role: 'group', 'aria-label': t('cb.room') }, ['quiet', 'normal', 'noisy'].map(k => h('button', { 'aria-pressed': String((c.room || 'normal') === k), 'data-t': 'room.' + k, onclick: e => { PD.detector.setCalib({ room: k }); room.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } })));
        box.append(h('span', { class: 'kicker', 'data-t': 'cb.room' }), room,
          h('div', { class: 'row' }, [on ? h('button', { class: 'btn', 'data-t': 'set.micStop', onclick: () => { PD.detector.stop(); close(); } }) : h('button', { class: 'btn primary', html: ic.mic + '<span data-t="gate.on"></span>', onclick: () => { close(); micOn(ok => { gate(ok ? null : 'failed'); if (ok) afterMic(); }); } }),
            h('button', { class: 'btn', 'data-t': 'gate.calibGo', onclick: () => { close(); E.stop(); PD.calib.open(() => gate()); } }), h('button', { class: 'btn quiet', 'data-t': 'done', onclick: close })]));
        return () => off();
      });
    }
    function tempoSheet() {
      hold(); PD.ui.sheet((box, close) => {
        const val = h('b', { class: 'mono', style: 'font-size:28px;font-weight:500' });
        const upd = () => { val.textContent = E.bpm() + ' BPM · ' + Math.round(E.bpm() / lesson.bpm * 100) + '%'; rng.value = String(E.bpm()); seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(!S.bpmOverride && Math.abs(S.tempo * 100 - +b.dataset.p) < 1))); };
        const rng = h('input', { type: 'range', min: '20', max: String(Math.max(200, lesson.bpm * 1.3 | 0)), step: '1', 'aria-label': t('ws.customBpm'), oninput: e => { E.setBpm(+e.target.value); upd(); } });
        const seg = h('div', { class: 'seg', role: 'group', 'aria-label': t('ws.speed') }, (lesson.beatMap ? [60, 70, 80, 90, 100] : [50, 60, 70, 80, 90, 100]).map(p => h('button', { 'data-p': String(p), text: p + '%', onclick: () => { E.setTempo(p / 100); upd(); } })));
        box.append(h('h2', { 'data-t': 'p.speed' }), val, seg, h('div', { class: 'row', style: 'flex-wrap:nowrap' }, [h('button', { class: 'btn small', text: '−5', onclick: () => { E.setBpm(E.bpm() - 5); upd(); } }), rng, h('button', { class: 'btn small', text: '+5', onclick: () => { E.setBpm(E.bpm() + 5); upd(); } })]),
          h('button', { class: 'btn', 'data-t': 'done', onclick: close }));
        rng.style.flex = '1'; upd();
      });
    }
    function modeSheet() {
      hold(); PD.ui.sheet((box, close) => {
        box.append(h('h2', { 'data-t': 'p.mode' }));
        MODES.forEach(m => box.append(h('button', { class: 'opt', 'aria-pressed': String(modeOf() === m), onclick: () => { const wasWatch = w.watch; if (wasWatch) { w.watch = false; S.autoplay = false; E.stop(); } setMode(m); close(); lanes.reset(); if (wasWatch) { E.seek(startBeat()); gate(); } sync(true); }, html: '<span><b data-t="pm.' + m + '"></b><small data-t="pmd.' + m + '"></small></span><span class="mono">' + (modeOf() === m ? '✓' : '') + '</span>' })));
      });
    }
    function loopSheet() {
      hold(); PD.ui.sheet((box, close) => {
        const b = (k, fn) => h('button', { class: 'opt', onclick: () => { close(); fn(); sync(true); }, html: '<span><b data-t="' + k + '"></b></span>' });
        box.append(h('h2', { 'data-t': 'p.loop' }), b('p.loopPhrase', () => E.repeatPhrase()), b('p.loopBar', () => E.repeatMeasure()), b('p.loopMistake', () => { if (!E.repeatMistake()) PD.ui.toast(t('ws.noMistake')); }));
        if (S.loop.on || S.loop.a != null || S.drill) box.append(b('p.loopOff', () => S.drill ? E.endDrill() : E.clearLoop()));   // a drill ends completely (its tempo, WAIT and mode come back)
      });
    }
    const canCompareTakes = !w.rec && !!w.srcId && !!PD.practiceTakes;
    function takesSheet() {
      if (!canCompareTakes || W !== w || w.takesClose) return;
      hold();
      w.takesClose = PD.ui.sheet((box, close) => {
        const takes = PD.practiceTakes.mount(w.srcId);
        box.append(h('h2', { 'data-t': 'ptk.title' }), takes.element,
          h('button', { class: 'btn quiet', 'data-t': 'done', onclick: close }));
        return () => { w.takesClose = null; takes.destroy(); };
      });
    }
    function more() {
      hold(); PD.ui.sheet((box, close) => {
        const row = (k, val, fn) => h('button', { class: 'li pz-li', onclick: () => { close(); fn(); } }, [h('span', { class: 'grow', 'data-t': k }), val ? h('span', { class: 'muted', text: val }) : null, h('span', { class: 'chev', html: ic.chevron })]);
        const tg = (k, get, set) => { const c = h('input', { type: 'checkbox', 'aria-label': t(k) }); c.checked = !!get(); c.onchange = () => { set(c.checked); w.sig = ''; }; return h('label', { class: 'li pz-li' }, [h('span', { class: 'grow', 'data-t': k }), c]); };
        box.append(h('h2', { text: PD.i18n.pick(lesson.title) }), h('div', { class: 'list' }, [
          row('p.speed', E.bpm() + ' BPM', tempoSheet),
          row('p.mode', t('pm.' + modeOf()), modeSheet),
          row('p.loop', S.loop.on ? t('p.loopOn') : '', loopSheet),
          SOUND ? row('sg.mix', mixLabel(), () => w.mixSheet()) : tg('snd.guideOn', () => S.guide, v => { E.setGuide(v, w.guideKey); PD.detector.setAEC(v); }),
          row('p.showMe', null, () => { PD.audio.ensure(); E.showMe(); }),
          row('p.mic', PD.detector.active ? t('mic.on') : t('mic.off'), micSheet),
          canCompareTakes ? row('ptk.title', null, takesSheet) : null,
          lesson.media && lesson.media.length ? row('p.video', null, () => toggleVideo()) : null,
          camV ? tg('cam.toggleFrame', () => PD.store.get('cam.frame', false), v => { PD.store.set('cam.frame', v); sync(); }) : null,
          camV ? row('cam.flip', null, () => PD.camera.flip(camV).then(() => camV.classList.toggle('mirror', PD.camera.facing === 'user'))) : null,
          tg('ws.metro', () => S.metro, v => E.setMetro(v)),
          tg('ws.countIn', () => S.countIn, v => E.setCountIn(v)),
          tg('p.names', () => !!E.flags().names, v => PD.store.set('showNames', v)),   // shows what the screen really does (the assistance level may hide names)
          tg('set.fingerColors', () => PD.fingers.on, v => PD.store.set('fingerColors', v)),
          tg('set.fingerSymbols', () => PD.fingers.symbols, v => PD.store.set('fingerSymbols', v)),
          tg('p.lefty', () => neck.mirror, v => { neck.mirror = lanes.mirror = v; PD.store.set('lefty', v); root.classList.toggle('lefty', v); if (frameEl) frameEl.innerHTML = PD.camera.frameSVG(v) + '<span>' + PD.esc(t('cam.frame')) + '</span>'; })].filter(Boolean)),
          h('button', { class: 'btn', 'data-t': 'done', onclick: close }));
      });
    }
    function toggleVideo() {
      vidEl.hidden = !vidEl.hidden;
      if (!vidEl.hidden && !vidEl.dataset.mounted) { vidEl.dataset.mounted = '1'; PD.media.mount(vidEl); }
    }

    /* ---------- results: real data only ---------- */
    function onEnd(r) {
      const id = w.srcId, p = LS.progress.lesson(id);
      if (!r) {
        if (stage === 'demo' || stage === 'listen' || stage === 'watch') { p.stages = p.stages || {}; p.stages[stage] = 100; LS.progress.saveLesson(id, p); }
        if (w.watch) { const b = h('div', { class: 'pz-over' }, [h('div', { class: 'pz-card' }, [h('h2', { 'data-t': 'ws.listenDone' }), h('button', { class: 'btn primary big', 'data-t': 'p.yourTurn', onclick: () => { b.remove(); yourTurn(); } }), h('button', { class: 'btn quiet', 'data-t': 'p.exit', onclick: () => close() })])]); stage0.appendChild(b); PD.i18n.apply(b); }
        return;
      }
      if (stage) { p.stages = p.stages || {}; const was = p.stages[stage] || 0; p.stages[stage] = Math.max(was, Math.round(r.firstTry * 100)); if (was < 80 && p.stages[stage] >= 80 && r.input === 'mic') PD.bus.emit('stageDone', { stage, id }); }
      p.lastResult = { firstTry: r.firstTry, pitchAcc: r.input === 'mic' ? r.pitchAcc : null, timing: r.timing, tempoPct: r.tempoPct, waited: r.waited, date: Date.now() };
      LS.progress.saveLesson(id, p);
      results(r);
      if (PD.fx) setTimeout(() => { if (r.input === 'mic' && r.firstTry >= .8) PD.fx.celebrate({ y: innerHeight * .3 }); else PD.fx.sound('success'); }, 380);   // a real pass earns the confetti
    }
    function results(r, review = false) {
      PD.ui.sheet((box, close) => {
        const tile = (k, v, note) => h('div', { class: 'stat' }, [h('b', { text: v }), h('span', { text: t(k) + (note ? ' · ' + note : '') })]);
        const tiles = [tile('r.accuracy', pct(r.firstTry)), tile('r.timing', r.waited ? '—' : pct(r.timing), r.waited ? t('r.waited') : ''), tile('r.correct', r.correct + ' / ' + r.notes), tile('r.missed', String(r.missed)),
          tile('r.streak', String(r.bestStreak)), tile('r.tempo', r.tempo + ' BPM · ' + r.tempoPct + '%')];
        if (r.input === 'mic' && r.pitchAcc != null) tiles.push(tile('r.pitch', pct(r.pitchAcc)));
        if (r.accAcc != null) tiles.push(tile('r.accents', pct(r.accAcc)));
        if (r.extra) tiles.push(tile('r.extra', String(r.extra)));
        if (r.unsure) tiles.push(tile('r.unsure', String(r.unsure)));
        const grades = !r.waited && r.timing != null ? h('p', { class: 'muted', style: 'font-size:12.5px', text: t('r.grades', { p: r.grades.perfect, g: r.grades.good, e: r.grades.early, l: r.grades.late }) }) : null;
        // where the mistakes were: positions on the lesson timeline
        const eb = Math.max(1, E.endBeat()), line = h('div', { class: 'errline', role: 'img', 'aria-label': t('r.errors') }, [h('i', { class: 'track' })]);
        // section names only where there is room for them (a song has many short sections); the others are plain ticks
        (S.lesson.sections || []).forEach(sc => line.appendChild(h('span', { class: 'sec', style: 'left:' + (sc.from / eb * 100) + '%', title: PD.i18n.pick(sc.name), text: PD.i18n.pick(sc.name) })));
        requestAnimationFrame(() => { let lastR = -9; const Wd = line.clientWidth; line.querySelectorAll('.sec').forEach(sp => { const l = sp.offsetLeft, r = l + sp.offsetWidth; if (l < lastR + 6 || r > Wd + 1) sp.textContent = ''; else lastR = r; }); });
        // one mark per small slice of the timeline (a long song can have hundreds of mistakes)
        const bins = new Map(); r.errors.forEach(e => { const k = Math.min(119, Math.floor(e.t / eb * 120)); bins.set(k, (bins.get(k) || false) || !!e.missed); });
        bins.forEach((miss, k) => line.appendChild(h('b', { class: miss ? 'miss' : '', style: 'left:' + ((k + .5) / 120 * 100) + '%' })));
        // timing graph: every note's offset from the beat (ms); bands = PERFECT / GOOD windows
        let tgraph = null;
        if (!r.waited && r.offsets && r.offsets.filter(o => o.off != null).length >= 3) {
          // a long piece: every point is the median of a group of strokes (at most 140 points across the graph)
          let offs = r.offsets;
          if (offs.length > 140) { const g = Math.ceil(offs.length / 140), out = []; for (let i = 0; i < offs.length; i += g) { const grp = offs.slice(i, i + g), v = grp.filter(o => !o.missed && o.off != null).map(o => o.off).sort((a, b) => a - b); out.push(v.length ? { off: v[Math.floor(v.length / 2)] } : { missed: true }); } offs = out; }
          const W = 440, H = 110, M = 200, n = offs.length, x = i => 8 + i * (W - 16) / Math.max(1, n - 1), y = v => H / 2 - Math.max(-M, Math.min(M, v)) / M * (H / 2 - 6);
          let s = '<rect x="0" y="' + y(90) + '" width="' + W + '" height="' + (y(-90) - y(90)) + '" fill="rgba(147,207,166,.07)"/><rect x="0" y="' + y(40) + '" width="' + W + '" height="' + (y(-40) - y(40)) + '" fill="rgba(147,207,166,.10)"/><line x1="0" x2="' + W + '" y1="' + y(0) + '" y2="' + y(0) + '" stroke="rgba(232,232,236,.25)"/>';
          s += '<text x="4" y="11" fill="#93939c" font-size="9" font-family="Noto Sans Georgian">' + PD.esc(t('g.late')) + '</text><text x="4" y="' + (H - 3) + '" fill="#93939c" font-size="9" font-family="Noto Sans Georgian">' + PD.esc(t('g.early')) + '</text>';
          offs.forEach((o, i) => { if (o.missed || o.off == null) { s += '<text x="' + x(i) + '" y="' + (H / 2 + 3) + '" fill="#e39d88" font-size="10" text-anchor="middle">×</text>'; return; } const ms = o.off * 1000, a = Math.abs(ms); s += '<circle cx="' + x(i) + '" cy="' + y(ms) + '" r="3.5" fill="' + (a <= 40 ? '#93cfa6' : a <= 90 ? '#be8356' : '#e39d88') + '" stroke="#151516" stroke-width="1.5"><title>' + (i + 1) + ': ' + (ms >= 0 ? '+' : '') + Math.round(ms) + ' ms</title></circle>'; });
          tgraph = h('div', { class: 'tgraph', role: 'img', 'aria-label': t('r.tgraph'), html: '<svg viewBox="0 0 ' + W + ' ' + H + '">' + s + '</svg>' });
        }
        const areas = h('div', { class: 'list' }, r.areas.length ? r.areas.map(a => h('div', { class: 'li' }, [h('span', { text: t(a.key, a.vars) })])) : [h('div', { class: 'li muted', 'data-t': 'r.none' })]);
        const btns = h('div', { class: 'row' });
        const worstSc = r.areas.find(a => a.sc);
        const issues = (r.barIssues || []).slice(0, 3);
        const barList = issues.length ? h('div', { class: 'list' }, issues.map(bar =>
          h('div', { class: 'li' }, [
            h('div', { class: 'grow' }, [
              h('b', { text: t('rb.bar', { n: bar.bar }) }),
              h('small', { class: 'muted', style: 'display:block', text: ['missed', 'late', 'early', 'retry'].filter(key => bar[key]).map(key => t('rb.' + key, { n: bar[key] })).join(' · ') })
            ]),
            h('button', { class: 'btn small primary', text: t('rb.repeat', { n: bar.bar }), onclick: () => { close(); closePause(); if (E.retryBar(bar.bar) && needGate()) gate(); } })
          ])
        )) : null;
        if (worstSc && !barList) btns.append(h('button', { class: 'btn primary', text: t('r.retry'), onclick: () => { close(); E.drill(worstSc.sc.from, worstSc.sc.to, { tempo: Math.max(.4, S.tempo - .1), wait: true }); } }));
        btns.append(h('button', { class: 'btn' + (worstSc ? '' : ' primary'), text: t('r.continue'), onclick: () => { close(); if (review) { closePause(); E.play(); } else WClose(); } }), h('button', { class: 'btn quiet', text: t('r.again'), onclick: () => { close(); closePause(); E.restart(); } }));
        if (canCompareTakes) btns.append(h('button', { class: 'btn', 'data-t': 'ptk.title', onclick: takesSheet }));
        requestAnimationFrame(() => box.querySelectorAll('.res-grid .stat b').forEach((b, i) => setTimeout(() => PD.ui.countUp(b, 650), i * 60)));   // the numbers count up as the sheet arrives
        box.append(...[h('h2', { 'data-t': 'r.title' }), h('div', { class: 'res-grid' }, tiles), grades, tgraph ? h('span', { class: 'kicker', 'data-t': 'r.tgraph' }) : null, tgraph, h('span', { class: 'kicker', 'data-t': 'r.errors' }), line, barList ? h('span', { class: 'kicker', 'data-t': 'rb.title' }) : null, barList, h('span', { class: 'kicker', 'data-t': 'r.areas' }), areas, btns].filter(Boolean));
      });
    }
    const WClose = () => close();



    /* ---------- keyboard: transport only (never note input, except the developer test mode) ---------- */
    function onKey(e) {
      if (W !== w || e.target.closest('input, textarea, select') || document.querySelector('.sheet-back:not(.out)')) return;
      const k = e.key;
      if (k === ' ') { if (e.target.closest && e.target.closest('button, a, [role=button]')) return; e.preventDefault(); togglePause(); }   // a focused button keeps its own Space
      else if (k === 'Escape') close();
      else if (k === 'ArrowUp' || k === 'ArrowDown') { e.preventDefault(); const d = k === 'ArrowUp' ? 1 : -1; if (S.bpmOverride) E.setBpm(E.bpm() + d * 5); else E.setTempo(Math.max(.3, Math.min(1.5, Math.round((S.tempo + d * .05) * 100) / 100))); }
      else if (e.ctrlKey || e.metaKey || e.altKey) return;
      else if (k === 'r' || k === 'R') { closePause(); lanes.reset(); if (needGate()) { E.seek(startBeat()); gate(); } else E.restart(); }
      else if (k === 'l' || k === 'L') { if (S.drill) E.endDrill(); else if (S.loop.on) E.clearLoop(); else E.repeatPhrase(); sync(true); }
      else if (k === 'm' || k === 'M') { E.setMetro(!S.metro); PD.ui.toast(t('kbd.metro', { v: t(S.metro ? 'kbd.on' : 'kbd.off') }), 1400); }
      else if (k === 'w' || k === 'W') { setMode(modeOf() === 'wait' ? 'cont' : 'wait'); lanes.reset(); sync(true); }
      else if (k === 'ArrowLeft' || k === 'ArrowRight') { e.preventDefault(); const B = E.bpb(), bar = Math.floor(S.now / B + 1e-6) + (k === 'ArrowRight' ? 1 : -1); E.seek(Math.max(0, bar) * B); }
      else if (k === 's' || k === 'S') { PD.audio.ensure(); E.showMe(); }
      else if (devTouch() && (k === 'd' || k === 'u')) { PD.audio.ensure(); E.input({ kind: 'strum', src: 'touch', dir: k === 'u' ? 'up' : 'down', t: PD.audio.now() }); }
    }
    document.addEventListener('keydown', onKey);
    const ro = new ResizeObserver(() => relayout()); ro.observe(lanesBox); ro.observe(neckBox);

    /* ---------- frame loop: canvases every frame, DOM only when something changed ---------- */
    let fN = 0;
    const fps30 = PD.store.get('fps', 'auto') === '30';
    function frame(tm) {
      if (W !== w) return;
      w.raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      if (fps30 && tm - (w.lastDraw || 0) < 30) return; w.lastDraw = tm;
      const sg = stepSig(); if (sg !== w.sig) { w.sig = sg; step(); } else { const ss = strokeSig(); if (ss !== w.ssig) { w.ssig = ss; drawStroke(); } }
      lanes.draw(); neck.draw();
      if ((fN++ & 1) === 0) {
        const e = Math.max(1, E.endBeat()), x = Math.round(Math.min(1, E.visualNow() / e) * 100);
        if (x !== w.px) { w.px = x; progI.style.width = x + '%'; progN.textContent = x + '%'; }
        if ((fN & 31) === 0) frameOn();
        if (PD.detector.active) { lvl *= .9; micBars.childNodes.forEach((b, k) => { b.style.transform = 'scaleY(' + (.25 + Math.min(1, lvl * (1.3 - k * .18) + Math.sin(tm / (140 + k * 40)) * .04) * .75).toFixed(2) + ')'; }); }
      }
    }
    w.cleanup = () => {
      if (w.takesClose) w.takesClose();
      if (w.cam) PD.camera.stop();
      cancelAnimationFrame(w.raf); document.removeEventListener('keydown', onKey); ro.disconnect();
      offs.forEach(f => { try { f && f(); } catch (_) {} }); if (hand) hand.unmount(handHost); neck.destroy();
      S.autoDemo = prevAutoDemo; S.metro = PD.store.get('metro', true);   // the learner's own metronome choice (a lesson may have switched it on just for itself)
    };
    requestAnimationFrame(() => { if (W !== w) return; relayout(); gate(); sync(true); w.raf = requestAnimationFrame(frame);
      try { ((!gateEl.hidden && gateEl.querySelector('button')) || bPause).focus({ preventScroll: true }); } catch (_) {}
      if (!w.rec && opts.autoplay) startWatch();
      else if (!w.rec && (PD.detector.active || devTouch())) setTimeout(() => { if (W === w && !S.playing) E.play(); }, 450);
    });
    return w;
  }

  function close(silent) {
    const w = W; if (!w) return;
    if (S.rec) E.stopRecord(false);
    if (!w.rec && S.lesson && w.stage) { const p = LS.progress.lesson(w.srcId); if (S.finished || S.now < .01) delete p.resume; else p.resume = { stage: w.stage, beat: S.lesson.id === w.srcId ? S.now : 0, at: Date.now() }; p.lastStage = w.stage; LS.progress.saveLesson(w.srcId, p); }
    E.stop(); E.saveRun(); if (S.drill) S.drill = null;
    PD.media.unload();
    PD.detector.setAEC(false, true);
    if (!PD.store.get('micStay', false)) PD.detector.stop();   // leaving practice releases the microphone (also a pending request)
    w.cleanup && w.cleanup(); document.body.style.overflow = '';
    { const r = w.root; r.inert = true; if (PD.ui.motion() && !silent) { r.classList.add('out'); setTimeout(() => r.remove(), 240); } else r.remove(); }   // the lesson screen sinks away, the page shows through
    (w.inerted || []).forEach(el => { el.inert = false; });
    W = null; S.mayPlay = null; E.unload(); PD.layers.done(w.lid);
    if (!silent && PD.app && PD.app.route === 'lesson') PD.app.render();
    // focus goes back where it was; when the page was rebuilt, to its main action
    try { const f = w.prevFocus && w.prevFocus.isConnected ? w.prevFocus : document.querySelector('#page .btn.primary') || document.querySelector('#main'); if (f && f.focus) f.focus({ preventScroll: true }); } catch (_) {}
  }
  function record(l) { return open(l, { wait: false }, l.id, null, true); }
  /** the right-hand motion: a curved sweep across the three strings (no drawn hand) */
  function strokeSVG(up) {
    const d = up ? 'M30 54 C66 44 66 16 30 6' : 'M30 6 C66 16 66 44 30 54';
    return '<svg viewBox="0 0 80 60" aria-hidden="true"><g class="str"><line x1="4" x2="76" y1="16" y2="16"/><line x1="4" x2="76" y1="30" y2="30"/><line x1="4" x2="76" y1="44" y2="44"/></g><path class="trk" d="' + d + '"/><path class="flow" d="' + d + '"/></svg>';
  }
  return { open, close, record, summary, micOn, strokeSVG, get active() { return !!W; }, get screen() { return W && { neck: W.neck, lanes: W.lanes }; } };
})();
