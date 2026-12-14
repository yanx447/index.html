/* =====================================================================
   PANDURI Creator Pro — Beat Mapping, Mixer, Virtual Panduri, Settings.

   Beat Mapping · the grid is fitted to the recording, never the other way:
                  drag a beat (or bar) line onto the waveform — it snaps to a
                  transient when one is near — and the tempo between anchors
                  is computed (instant, or a ramp that still meets the next
                  anchor exactly). The audio's samples, length and pitch are
                  never touched; the absolute events stay where they are.
   Mixer        · strips for every track, the buses and the master; inserts,
                  sends, routing, meters from the real signal, LUFS.
   Sampler      · PANDURI VI: the neck plays the real recordings; the Sample
                  Library Manager imports, labels, previews and lists exactly
                  which string · fret · articulation is still missing.
   Settings     · MIDI (devices, learn, presets, monitor), audio (devices,
                  input channel, sample rate, latency, calibration), shortcuts.
   ===================================================================== */
PD.i18n.add({
  'cpro.bm.title': ['Beat Mapping', 'Beat Mapping'], 'cpro.bm.sub': ['აუდიოს აბსოლუტური დრო უცვლელია · ბადე ერგება შესრულებას', 'The audio\'s absolute time never changes · the grid fits the performance'], 'cpro.bm.audio': ['ORIGINAL AUDIO / აბსოლუტური დრო', 'ORIGINAL AUDIO / absolute time'],
  'cpro.bm.hint': ['გადაათრიე ბადის ხაზი (დარტყმა ან ტაქტი) waveform-ის სასურველ ადგილზე — ახლოს მყოფ transient-ზე თავად მიება. Alt — თავისუფლად. ორმაგი დაჭერა — anchor აქ. Alt+დაჭერა anchor-ზე — წაშლა.', 'Drag a grid line (beat or bar) to the right place on the waveform — it snaps to a nearby transient. Alt — free. Double-click — an anchor here. Alt+click an anchor — delete it.'],
  'cpro.bm.curve': ['TEMPO MAP / რედაქტირებადი', 'TEMPO MAP / editable'], 'cpro.bm.anchors': ['Beat Anchors', 'Beat anchors'], 'cpro.bm.addPH': ['Anchor Playhead-ზე', 'Add anchor at playhead'], 'cpro.bm.addBar': ['Bar Anchor', 'Add bar anchor'], 'cpro.bm.reset': ['Tempo Map-ის განულება', 'Reset tempo map'], 'cpro.bm.delAll': ['ყველა anchor-ის წაშლა', 'Delete all anchors'],
  'cpro.bm.delSel': ['მონიშნულის წაშლა', 'Delete selected anchors'], 'cpro.bm.detect': ['დარტყმების დადგენა (DSP)', 'Detect beats (DSP)'], 'cpro.bm.downbeats': ['Downbeat-ების დადგენა', 'Detect downbeats'], 'cpro.bm.first': ['პირველი დარტყმის შესწორება', 'Correct first beat'], 'cpro.bm.tap': ['Tap Tempo', 'Tap tempo'],
  'cpro.bm.free': ['თავისუფალი ტემპი: ყველა დარტყმა transient-ზე (მონაკვეთში)', 'Free tempo: every beat to its transient (in the range)'], 'cpro.bm.ramp': ['Ramp (შემდეგ anchor-მდე თანდათან)', 'Ramp (gradual to the next anchor)'], 'cpro.bm.inspector': ['ANCHOR INSPECTOR', 'ANCHOR INSPECTOR'], 'cpro.bm.none': ['აირჩიე anchor ან დარტყმა', 'Select an anchor or a beat'],
  'cpro.bm.sig': ['მუსიკალური ზომა', 'Time signature'], 'cpro.bm.groups': ['დაჯგუფება (მაგ. 2+2+3)', 'Grouping (e.g. 2+2+3)'], 'cpro.bm.pulse': ['მეტრონომი: პულსი (6/8 → 2)', 'Metronome: the pulse (6/8 → 2)'], 'cpro.bm.all': ['მეტრონომი: ყველა მერვედი', 'Metronome: every eighth'], 'cpro.bm.tb': ['TIME BASE', 'TIME BASE'],
  'cpro.bm.tbD': ['აუდიო რეგიონები: აბსოლუტური · დაბლოკილი. Tempo Map-ის ცვლილებისას მუსიკალური მოვლენები (ticks) ბადეს მიჰყვება, აბსოლუტური (AI, ჩაწერილი) — აუდიოს.', 'Audio regions: absolute · locked. When the tempo map changes, musical events (ticks) follow the grid, absolute ones (AI, recorded) stay with the audio.'],
  'cpro.vi.say1': ['54 ნამდვილი ჩანაწერი: თითო სიმი × თითო ლადი (A · C♯ · E). ხმა ჩანაწერიდანაა, არა სინთეზიდან.', '54 real recordings: each string × each fret (A · C♯ · E). The sound comes from the recordings, not a synthesizer.'],
  'cpro.vi.sayVel': ['Velocity: ჩაწერილია ერთი ძალით; velocity ცვლის ხმამაღლობას და ფერს (filter), არა ჩანაწერს.', 'Velocity: recorded at one strength; velocity changes level and tone (a filter), not the recording.'], 'cpro.vi.sayVelOwn': ['Velocity: შენი სემპლების ფენებიდან ირჩევა ჩანაწერი.', 'Velocity: a recording is chosen from your own samples’ layers.'],
  'cpro.vi.sayRR': ['Round robin: თითო ნოტზე ერთი ჩანაწერია — გამეორება ერთნაირად ჟღერს.', 'Round robin: one recording per note — a repeated note sounds the same.'], 'cpro.vi.sayRROwn': ['Round robin: შენი სემპლების რამდენიმე take მორიგეობით იკვრება.', 'Round robin: several takes of your own samples play in turn.'],
  'cpro.vi.sayRel': ['Release: ბოლო ADSR-ით ქრება; ცალკე release-ჩანაწერები ჯერ არ იკვრება.', 'Release: the end fades with the ADSR; separate release recordings are not played yet.'], 'cpro.vi.sayDiag': ['ტექნიკური სტატუსი: Settings → დიაგნოსტიკა.', 'Technical status: Settings → Diagnostics.'],
  'cpro.bm.isLocked': ['ეს anchor დაბლოკილია — ჯერ განბლოკე.', 'This anchor is locked — unlock it first.'], 'cpro.bm.lock': ['დაბლოკვა', 'Lock'], 'cpro.bm.unlock': ['განბლოკვა', 'Unlock'], 'cpro.bm.delOne': ['ამ anchor-ის წაშლა', 'Delete this anchor'], 'cpro.bm.manualS': ['ხელით', 'manual'], 'cpro.bm.lockS': ['დაბლოკილი', 'locked'],
  'cpro.bm.filter': ['ფილტრი', 'Filter'], 'cpro.bm.f.all': ['ყველა', 'All'], 'cpro.bm.f.manual': ['ხელით', 'Manual'], 'cpro.bm.f.ai': ['AI', 'AI'], 'cpro.bm.f.lock': ['🔒', '🔒'], 'cpro.bm.f.sel': ['მონიშნ.', 'Selected'], 'cpro.bm.f.bad': ['⚠ რიგი', '⚠ order'], 'cpro.bm.f.none': ['ამ ფილტრით anchor არ არის.', 'No anchors with this filter.'], 'cpro.bm.none0': ['ჯერ anchor არ არის: გადაათრიე ბადის ხაზი, ორმაგად დააჭირე waveform-ზე ან „ამოცნობა".', 'No anchors yet: drag a grid line, double-click the waveform or use Detect.'],
  'cpro.bm.c.time': ['დრო', 'Time'], 'cpro.bm.c.kind': ['ტიპი', 'Kind'], 'cpro.bm.editHint': ['ორმაგი დაჭერა ან Enter — რედაქტირება', 'Double-click or Enter — edit'], 'cpro.bm.tblHint': ['დაჭერა — მონიშვნა და Playhead · Shift — დიაპაზონი · ⌘ — დამატება · ↑↓ · Delete · ⌘A', 'Click — select and move the playhead · Shift — range · ⌘ — add · ↑↓ · Delete · ⌘A'],
  'cpro.bm.e.time': ['„{v}" — დრო ვერ წავიკითხე (მაგ. 00:06.125 ან 6.125).', '“{v}” — not a time (e.g. 00:06.125 or 6.125).'], 'cpro.bm.e.order': ['დრო მეზობელ anchor-ებს შორის უნდა იყოს: {a} – {b}.', 'The time must lie between the neighbouring anchors: {a} – {b}.'], 'cpro.bm.e.bbt': ['„{v}" — ტაქტი.დარტყმა[.tick] (მაგ. 3.2 ან 3.2.240).', '“{v}” — bar.beat[.tick] (e.g. 3.2 or 3.2.240).'],
  'cpro.bm.e.range': ['„{v}": ამ ტაქტში {n}/{d}-ია — დარტყმა 1–{n}, tick 0–{b}.', '“{v}”: this bar is {n}/{d} — beat 1–{n}, tick 0–{b}.'], 'cpro.bm.e.dup': ['{v}-ზე უკვე არის anchor.', 'There is already an anchor at {v}.'], 'cpro.bm.e.orderT': ['ამ პოზიციაზე anchor-ები დროის მიხედვით აირეოდა.', 'At this position the anchors would be out of time order.'],
  'cpro.bm.nSel': ['მონიშნული: {n}', 'Selected: {n}'], 'cpro.bm.delSelN': ['მონიშნულის წაშლა ({n})', 'Delete selected ({n})'], 'cpro.bm.clearAI': ['AI anchor-ების წაშლა ({n})', 'Clear AI anchors ({n})'], 'cpro.bm.clearAll': ['ყველა anchor-ის წაშლა ({n})', 'Clear all anchors ({n})'],
  'cpro.bm.q.ai': ['წავშალო {n} AI anchor? ხელით დასმული და დაბლოკილი რჩება. Undo მუშაობს.', 'Delete {n} AI anchors? Manual and locked ones stay. Undo works.'], 'cpro.bm.q.all': ['წავშალო {n} anchor? დაბლოკილი ({l}) რჩება. Undo მუშაობს.', 'Delete {n} anchors? Locked ones ({l}) stay. Undo works.'],
  'cpro.bm.r.del': ['წაიშალა {n} anchor', 'Deleted {n} anchors'], 'cpro.bm.r.ai': ['წაიშალა {n} AI anchor', 'Cleared {n} AI anchors'], 'cpro.bm.r.all': ['წაიშალა {n} anchor', 'Cleared {n} anchors'], 'cpro.bm.r.keptLock': ['დაბლოკილი დარჩა: {n}', 'locked kept: {n}'],
  'cpro.bm.noRegion': ['ამ ფაილს ტაიმლაინზე რეგიონი არ აქვს.', 'This file has no region on the timeline.'], 'cpro.bm.fewBeats': ['რეგიონში დარტყმები ვერ ვიპოვე.', 'No beats found in the region.'],
  'cpro.bm.pv.title': ['ამოცნობის შედეგი', 'Detection result'], 'cpro.bm.pv.found': ['{n} დარტყმა · {a}–{b} BPM', '{n} beats · {a}–{b} BPM'], 'cpro.bm.pv.note': ['წყვეტილი ხაზებით ჩანს · ჯერ არაფერი შეცვლილა', 'shown dashed · nothing changed yet'], 'cpro.bm.pv.all': ['მთელი ჩანაწერი', 'Whole recording'], 'cpro.bm.pv.view': ['მხოლოდ ხილული', 'Visible range only'],
  'cpro.bm.pv.mine': ['ჩემი anchor-ებიც ჩანაცვლდეს ({n})', 'Replace my anchors too ({n})'], 'cpro.bm.pv.locked': ['{n} დაბლოკილი არ შეიცვლება', '{n} locked stay'], 'cpro.bm.pv.apply': ['გამოყენება', 'Apply'], 'cpro.bm.pv.short': ['ამოცნობა', 'detected'],
  'cpro.bm.pv.done': ['დაემატა {n} · ხელით დარჩა {m} · დაბლოკილი {l} · AI ჩანაცვლდა {x}', 'Added {n} · manual kept {m} · locked {l} · AI replaced {x}'], 'cpro.bm.pv.repl': ['ჩემი ჩანაცვლდა {n}', 'mine replaced {n}'], 'cpro.bm.pv.skip': ['{n} დარტყმა შენს anchor-ებს არ დაემთხვა და გამოტოვდა', '{n} beats did not fit your anchors and were skipped'],
  'cpro.bm.noAudio': ['პროექტში აუდიო არ არის — შემოიტანე ფაილი.', 'No audio in the project — import a file.'], 'cpro.bm.bad': ['{n} anchor დროის მიხედვით არასწორ რიგშია და არ გამოიყენება.', '{n} anchors are out of time order and are not used.'], 'cpro.bm.detected': ['{n} დარტყმა · {a}–{b} BPM — მიიღებ?', '{n} beats · {a}–{b} BPM — accept?'],
  'cpro.bm.accept': ['მიღება (Anchors)', 'Accept (anchors)'], 'cpro.bm.manual': ['Tempo Map ხელით შეცვალე — AI შედეგი მხოლოდ შენი თანხმობით ჩაანაცვლებს.', 'You edited the tempo map by hand — the AI result replaces it only if you accept.'], 'cpro.bm.tapN': ['Tap: {b} BPM ({n} დარტყმა) — Enter გამოიყენებს', 'Tap: {b} BPM ({n} taps) — Enter applies'],
  'cpro.mx.title': ['Mixer / FX', 'Mixer / FX'], 'cpro.mx.sub': ['არხები · inserts · sends · buses · master', 'Channel strips · inserts · sends · buses · master'], 'cpro.mx.inserts': ['Inserts', 'Inserts'], 'cpro.mx.sends': ['Sends', 'Sends'], 'cpro.mx.addFx': ['+ FX', '+ FX'], 'cpro.mx.addSend': ['+ Send', '+ Send'], 'cpro.mx.reset': ['მიქსის აღდგენა', 'Reset mix'],
  'cpro.mx.buses': ['Bus შაბლონები', 'Bus templates'], 'cpro.mx.geo': ['ქართული ინსტრუმენტების Bus', 'Georgian Instruments Bus'], 'cpro.mx.voc': ['ვოკალის Bus', 'Vocals Bus'], 'cpro.mx.perc': ['დასარტყამების Bus', 'Percussion Bus'], 'cpro.mx.vi': ['ვირტუალური ფანდურის Bus', 'Virtual Panduri Bus'], 'cpro.mx.rev': ['Reverb Aux', 'Reverb Aux'],
  'cpro.mx.fx': ['FX: {n}', 'FX: {n}'], 'cpro.mx.bypass': ['Bypass', 'Bypass'], 'cpro.mx.presets': ['Presets', 'Presets'], 'cpro.mx.savePreset': ['Preset-ის შენახვა', 'Save preset'], 'cpro.mx.pickFx': ['აირჩიე insert მიქსერში', 'Pick an insert in the mixer'], 'cpro.mx.gr': ['Gain reduction', 'Gain reduction'], 'cpro.mx.limNote': ['სწრაფი 20:1 კომპრესორი ceiling-ზე — არა true-peak limiter.', 'A fast 20:1 compressor at the ceiling — not a true-peak limiter.'],
  'cpro.mx.lufs': ['LUFS (BS.1770, K-weighted): M {m} · I {i}', 'LUFS (BS.1770, K-weighted): M {m} · I {i}'], 'cpro.mx.in': ['შესავალი', 'Input'], 'cpro.mx.file': ['ფაილი / რეგიონები', 'File / regions'],
  'cpro.sm.title': ['ვირტუალური ფანდური — PANDURI VI', 'Virtual Panduri — PANDURI VI'], 'cpro.sm.sub': ['სამი სიმი · 17 ლადი · A · C♯ · E · რეალური ჩანაწერები', 'Three strings · 17 frets · A · C♯ · E · real recordings'], 'cpro.sm.neck': ['INSTRUMENT / A · C♯ · E — დააჭირე ლადს: რეალური ჩანაწერი', 'INSTRUMENT / A · C♯ · E — click a fret: the real recording'],
  'cpro.sm.engine': ['SAMPLER ENGINE', 'SAMPLER ENGINE'], 'cpro.sm.lib': ['Sample Library Manager', 'Sample Library Manager'], 'cpro.sm.import': ['WAV / FLAC იმპორტი', 'Import WAV / FLAC'], 'cpro.sm.missing': ['რა აკლია ჩასაწერად', 'What is still to record'], 'cpro.sm.manifest': ['Manifest (JSON)', 'Manifest (JSON)'],
  'cpro.sm.naming': ['ფაილის სახელით ავტომატურად: A_05_pluck_mf_2.wav · 2_7_down_f_1.flac · chord_0-0-0_up_mf_1.wav', 'Labelled from the file name: A_05_pluck_mf_2.wav · 2_7_down_f_1.flac · chord_0-0-0_up_mf_1.wav'], 'cpro.sm.status': ['სტატუსი', 'Status'],
  'cpro.sm.bank': ['ჩაშენებული: 54 ნოტი (ყოველი სიმის ყოველი ლადი) + ღია აკორდის ჩაკვრა × 3 — ჩაწერილია რეალურ ფანდურზე და ლადის ზუსტ სიმაღლეზე ეწყობა.', 'Built in: 54 notes (every fret of every string) + the open chord down-stroke × 3 — recorded on a real panduri, re-tuned to each fret\'s exact pitch.'],
  'cpro.sm.approx': ['ამოკვრის, ჩახშობილის და Ghost დარტყმის საკუთარი ჩანაწერები ჯერ არ არის: მათ იგივე რეალური ნოტები უკრავს სხვა რიგით, მოკლე envelope-ით და ფერით. ეს მიახლოებაა — სია ქვემოთაა.', 'There are no recordings of their own for the up stroke, the muted and the ghost stroke yet: the same real notes play them in another order, with a short envelope and colour. That is an approximation — the list is below.'],
  'cpro.set.title': ['პარამეტრები', 'Settings'], 'cpro.set.midi': ['MIDI INPUT', 'MIDI INPUT'], 'cpro.set.learn': ['MIDI LEARN / mapping', 'MIDI LEARN / mapping'], 'cpro.set.audio': ['AUDIO', 'AUDIO'], 'cpro.set.keys': ['კლავიატურის SHORTCUTS', 'KEYBOARD SHORTCUTS'], 'cpro.set.vi': ['PANDURI VI და აკორდები', 'PANDURI VI and chords'], 'cpro.set.monitor': ['MIDI Event Monitor', 'MIDI event monitor'],
  'cpro.set.device': ['მოწყობილობა', 'Device'], 'cpro.set.all': ['ყველა შემავალი', 'All inputs'], 'cpro.set.out': ['MIDI გამოსავალი', 'MIDI output'], 'cpro.set.ch': ['არხი', 'Channel'], 'cpro.set.omni': ['ყველა (Omni)', 'All (omni)'], 'cpro.set.enable': ['MIDI ჩართული', 'MIDI enabled'], 'cpro.set.thru': ['Input Monitoring (ხმა დაკვრისას)', 'Input monitoring (sound while playing)'],
  'cpro.set.curve': ['Velocity Curve', 'Velocity curve'], 'cpro.set.lat': ['Latency Compensation (ms)', 'Latency compensation (ms)'], 'cpro.set.oct': ['Octave Shift', 'Octave shift'], 'cpro.set.trans': ['Transpose', 'Transpose'], 'cpro.set.reconnect': ['ხელახლა დაკავშირება', 'Reconnect'], 'cpro.set.learnBtn': ['Learn', 'Learn'], 'cpro.set.learning': ['დააჭირე კლავიშს / ღილაკს…', 'Press a key / control…'],
  'cpro.set.preset': ['Mapping Preset', 'Mapping preset'], 'cpro.set.savePreset': ['შენახვა', 'Save'], 'cpro.set.resetMap': ['ნაგულისხმევი mapping', 'Default mapping'], 'cpro.set.inDev': ['აუდიო შესავალი (მიკროფონი / ინტერფეისი)', 'Audio input (microphone / interface)'], 'cpro.set.outDev': ['აუდიო გამოსავალი', 'Audio output'], 'cpro.set.inCh': ['შესავალი არხი', 'Input channel'],
  'cpro.set.sr': ['Sample Rate (ახალი კონტექსტი)', 'Sample rate (new context)'], 'cpro.set.buf': ['Buffer / Latency', 'Buffer / latency'], 'cpro.set.inLat': ['შესავლის latency (ms)', 'Input latency (ms)'], 'cpro.set.calib': ['Latency Calibration (loopback)', 'Latency calibration (loopback)'], 'cpro.set.calibD': ['დინამიკის ხმა მიკროფონს უნდა მიწვდეს (ან კაბელით Output → Input). 4 click იზომება.', 'The speakers must reach the microphone (or a cable Output → Input). Four clicks are measured.'],
  'cpro.set.noLoop': ['ვერ გავიგონე click-ები — loopback არ არის. ჩაწერე latency ხელით.', 'The clicks were not heard — no loopback. Enter the latency by hand.'], 'cpro.set.calibOk': ['გაზომილი round-trip: {ms} ms ({n}/4)', 'Measured round trip: {ms} ms ({n}/4)'], 'cpro.set.open': ['შესავლის გახსნა', 'Open the input'], 'cpro.set.monSafe': ['მონიტორინგი ნაგულისხმევად გამორთულია (feedback-ის საფრთხე) — ჩართე ტრეკის I ღილაკით, ყურსასმენით.', 'Monitoring is off by default (feedback) — turn it on with the track\'s I button, with headphones.'],
  'cpro.set.noChord': ['დარტყმა აკორდის გარეშე', 'A stroke with no chord'], 'cpro.set.nc.silence': ['სიჩუმე', 'Silence'], 'cpro.set.nc.last': ['ბოლო აკორდის გაგრძელება', 'Keep the last chord'], 'cpro.set.nc.default': ['ნაგულისხმევი პოზიცია', 'A default voicing'], 'cpro.set.defV': ['ნაგულისხმევი პოზიცია (A-C♯-E ლადები)', 'Default voicing (A-C♯-E frets)'],
  'cpro.set.countIn': ['Count-in (ტაქტი)', 'Count-in (bars)'], 'cpro.set.lang': ['ენა: Creator Pro აპის ენას იყენებს (ქართული / English / თარგმანები).', 'Language: Creator Pro uses the app\'s language (Georgian / English / translations).']
});
PD.cpro = PD.cpro || {};
(() => {
  const C = PD.cpro, h = PD.h, t = (k, v) => PD.i18n.t(k, v), S = () => C.store, E = () => C.eng, U = () => C.ui, ka = () => PD.i18n.lang === 'ka', tm = () => C.tm, P = () => S().P;

  /* ================= transients (onsets) of the audio ================= */
  const TR = new Map();   // asset id → seconds in the file
  /** onset times of an asset: a peak picker on crdsp's onset envelope (22.05 kHz mono) */
  /* the measuring runs in a Worker (crdsp.js has no DOM): the interface keeps drawing while a long recording is read.
     If a Worker cannot start here, the same function runs on the main thread, as before. */
  const pickTransients = (X, mono) => { const env = X.envelope(mono, 22050), on = env.on, dt = env.dt, t0 = env.t0, out = [], W2 = Math.round(.4 / dt);
    for (let i = 1; i < on.length - 1; i++) { if (!(on[i] > on[i - 1] && on[i] >= on[i + 1])) continue; let m = 0, c = 0; for (let j = Math.max(0, i - W2); j < Math.min(on.length, i + W2); j++) { m += on[j]; c++; } const thr = m / c * 1.6 + 1e-4; if (on[i] < thr) continue; const s = t0 + i * dt; if (out.length && s - out[out.length - 1] < .05) { if (on[i] > on[Math.round((out[out.length - 1] - t0) / dt)]) out[out.length - 1] = s; continue; } out.push(+s.toFixed(4)); }
    return out; };
  const DW = { w: null, failed: false, n: 0, wait: new Map(), runs: 0 };
  C.dspWorker = DW;
  function dspWorker() {
    if (DW.w || DW.failed) return DW.w;
    try { const src = (document.querySelector('script[src*="crdsp.js"]') || {}).src; if (!src || typeof Worker === 'undefined') throw new Error('no worker');
      const body = 'self.PD={};importScripts(' + JSON.stringify(src) + ');const pick=' + pickTransients.toString() + ';onmessage=e=>{const d=e.data;try{const out=d.op==="tempo"?PD.crdsp.tempo(d.mono,22050):pick(PD.crdsp,d.mono);postMessage({id:d.id,out})}catch(err){postMessage({id:d.id,err:String(err&&err.message||err)})}};';
      DW.w = new Worker(URL.createObjectURL(new Blob([body], { type: 'text/javascript' })));
      DW.w.onmessage = e => { const w = DW.wait.get(e.data.id); DW.wait.delete(e.data.id); if (!w) return; DW.runs++; e.data.err ? w.rej(new Error(e.data.err)) : w.res(e.data.out); };
      DW.w.onerror = ev => { ev.preventDefault && ev.preventDefault(); DW.failed = true; try { DW.w.terminate(); } catch (_) {} DW.w = null; const L = [...DW.wait.values()]; DW.wait.clear(); L.forEach(w => w.fallback()); };
    } catch (_) { DW.failed = true; DW.w = null; }
    return DW.w;
  }
  /** run crdsp on a mono 22.05 kHz signal off the main thread: op 'transients' (onset times) or 'tempo' (crdsp.tempo) */
  C.dsp = (op, mono) => new Promise((res, rej) => { const local = () => { try { res(op === 'tempo' ? PD.crdsp.tempo(mono, 22050) : pickTransients(PD.crdsp, mono)); } catch (e) { rej(e); } }, w = dspWorker(); if (!w) return local();
    const id = ++DW.n, copy = mono.slice(); DW.wait.set(id, { res, rej, fallback: local }); w.postMessage({ id, op, mono: copy }, [copy.buffer]); });
  const mono22 = async b => { const n = Math.ceil(b.duration * 22050), oc = new OfflineAudioContext(1, Math.max(1, n), 22050), src = oc.createBufferSource(); src.buffer = b; src.connect(oc.destination); src.start(); return (await oc.startRendering()).getChannelData(0); };
  C.mono22 = mono22;
  const TRP = new Map();   // asset id → the detection in flight (asked again while it runs: the same promise)
  C.detectTransients = async a => {
    if (TR.has(a.id)) return TR.get(a.id); if (TRP.has(a.id)) return TRP.get(a.id);
    const job = (async () => { const b = await E().loadAsset(a); if (!b) return []; const out = await C.dsp('transients', await mono22(b)); TR.set(a.id, out); E().emit('peaks'); return out; })();
    TRP.set(a.id, job); try { return await job; } finally { TRP.delete(a.id); }
  };
  /** transients on the timeline between two seconds (from the audio regions) */
  C.transients = (a0, b0) => { const P_ = P(); if (!P_) return []; const out = []; P_.events.forEach(e => { if (e.type !== 'audio') return; const L = TR.get(e.asset); if (!L) { const as = P_.assets.find(x => x.id === e.asset); if (as && !as.missing) C.detectTransients(as); return; } const rs = C.ev.s(e), off = e.off || 0, re = C.ev.e(e); L.forEach(x => { const s = rs + x - off; if (s >= rs && s <= re && s >= a0 && s <= b0) out.push(s); }); }); return out.sort((x, y) => x - y); };

  /* ================= Beat Mapping ================= */
  const BM = { asset: null, x0: 0, pps: 120, sel: null, tap: [], many: new Set() };
  /** delete the selected beat anchors (or the one selected), one Undo step */
  C.beatSel = BM;
  /** the next / previous beat line in ticks: beats restart with every bar, so 5/8 → 4/4 and pickups keep their grid */
  const nextBeatTk = (T, tk) => { const B = T.barAt(tk + .5), bt = T.beatTicks(B.sig), n = tk + bt; return n > B.tk + B.len - .5 ? B.tk + B.len : n; };
  const prevBeatTk = (T, tk) => { const B = T.barAt(tk - .5); if (B.tk >= tk - .5) return tk - T.beatTicks(B.sig); const bt = T.beatTicks(B.sig), w = tk - B.tk; return B.tk + Math.max(0, Math.ceil(w / bt - 1e-9) - 1) * bt; };
  C.beat = {
    nextBeatTk, prevBeatTk,
    /** the beat or bar line drawn nearest to second s (the same lines the canvas shows: bar-relative, every metre) */
    near(s) { const T = tm(); let best = null; T.getGridPositions(s - 4, s + 4, 'beat', 600).forEach(q => { if (!best || Math.abs(q.s - s) < Math.abs(best.s - s)) best = q; }); return best; },
    /** drag the grid line nearest to the pointer to a new audio time. Nothing changes until the pointer really moves
        (a click is a click); it snaps to a transient unless Alt is held; Esc or a cancelled pointer puts everything back;
        the whole drag is one Undo step. A locked anchor does not move. */
    dragGrid(e0, s0, V) {
      const q = C.beat.near(s0); if (!q || Math.abs(V.xOf(q.s) - V.xOf(s0)) > 10) { E().seek(s0); return; }
      const tk = q.tk, own = tm().anchors.find(a => Math.abs(a.tk - tk) < .5), x0 = e0.clientX; let begun = false, done = false;
      if (own && own.lock) { U().toast(t('cpro.bm.isLocked'), { ms: 1800 }); BM.sel = tk; E().emit('beatsel'); return; }
      const cv = V.cv, off = () => { done = true; cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); cv.removeEventListener('pointercancel', cancel); cv.removeEventListener('lostpointercapture', lost); document.removeEventListener('keydown', key, true); V.hide(); };
      const mv = m => {
        if (done) return; const r = cv.getBoundingClientRect();
        if (!begun) { if (Math.abs(m.clientX - x0) < 3) return; begun = true; S().begin('Beat mapping'); if (!tm().anchors.length && tk > 0) S().tempo(M => M.addAnchor(0, M.ticksToSeconds(0))); }
        let s = V.sOf(m.clientX - r.left);
        if (!m.altKey) { const tr = C.transients(s - .08, s + .08); if (tr.length) { const nr = tr.reduce((b, x) => Math.abs(x - s) < Math.abs(b - s) ? x : b, tr[0]); if (Math.abs(V.xOf(nr) - V.xOf(s)) < 12) s = nr; } }
        S().tempo(M => M.addAnchor(tk, s, { kind: tk === M.barAt(tk + .5).tk ? 'bar' : 'beat', ramp: own ? own.ramp : false })); V.mark();
        const b = tm().ticksToBBT(tk); V.info(m.clientX - r.left, m.clientY - r.top, b.bar + '.' + b.beat + ' → ' + C.fmt(s) + ' · ' + Math.round(tm().getTempoAtTime(s - .01) * 10) / 10 + ' BPM' + (m.altKey ? ' · Alt' : ''));
      };
      const up = () => { if (done) return; off(); if (begun) S().commit(); BM.sel = tk; BM.many = new Set(tm().anchors.some(a => Math.abs(a.tk - tk) < .5) ? [tk] : []); E().emit('beatsel'); V.mark(); };
      const cancel = () => { if (done) return; off(); if (begun) S().cancel(); V.mark(); };
      const lost = () => { if (!done) up(); };   // the capture went away without a pointerup: keep what was dragged
      const key = k => { if (k.key === 'Escape') { k.preventDefault(); k.stopPropagation(); cancel(); } };
      cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', cancel); cv.addEventListener('lostpointercapture', lost); document.addEventListener('keydown', key, true);
    }
  };
  let BMv = null;
  function beatView(host) {
    const P_ = P(), audioEvs = () => P_.events.filter(e => e.type === 'audio'), main = P_.assets.find(a => a.main) || P_.assets[0];
    if (!main) { host.append(h('div', { class: 'cpr-empty' }, [h('p', { text: t('cpro.bm.noAudio') }), U().btn({ text: ka() ? 'აუდიოს იმპორტი' : 'Import audio', cmd: 'audio.import', cls: 'pri' })])); return null; }
    BM.asset = BM.asset && P_.assets.find(a => a.id === BM.asset) ? BM.asset : main.id; C.detectTransients(P_.assets.find(a => a.id === BM.asset));
    const cv = h('canvas', { tabindex: '0', 'aria-label': 'Beat mapping', style: 'display:block;width:100%;height:100%;cursor:ew-resize;outline:none' }), info = h('div', { class: 'ar-info', hidden: true }), wrap = h('div', { style: 'position:relative;height:100%;min-height:160px' }, [cv, info]); host.append(wrap);
    const g = cv.getContext('2d'); let W = 0, H = 230, dpr = 1, dirty = true; if (!BMv) { BM.x0 = Math.max(0, E().position() - 2); BM.pps = 140; }
    const xOf = s => (s - BM.x0) * BM.pps, sOf = x => BM.x0 + x / BM.pps;
    function draw() {
      dpr = devicePixelRatio || 1; const R0 = cv.getBoundingClientRect(); W = R0.width; H = Math.max(120, R0.height || 230); cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#0B0B0D'; g.fillRect(0, 0, W, H);
      const s0 = BM.x0, s1 = sOf(W), mid = H / 2 + 8, amp = H * .36, a = P_.assets.find(x => x.id === BM.asset), b = a && E().buffers.get(a.id), pk = a && E().peaks.get(a.id);
      // the waveform of the chosen audio, where its regions are
      audioEvs().filter(e => e.asset === BM.asset).forEach(e => { if (!b) return; const rs = C.ev.s(e), sr = b.sampleRate, spp = sr / BM.pps, ch = b.getChannelData(0); g.fillStyle = '#8F96A8';
        for (let px = Math.max(0, Math.floor(xOf(rs))); px < Math.min(W, xOf(C.ev.e(e))); px++) { const t0 = (e.off || 0) + sOf(px) - rs; let mn = 1, mx = -1;
          if (pk && spp >= 64) { const lv = [4096, 1024, 256, 64].find(l => l <= spp) || 64, d = pk.levels[lv], i0 = Math.floor(t0 * sr / lv), i1 = Math.max(i0 + 1, Math.floor((t0 + 1 / BM.pps) * sr / lv)); for (let i = i0; i < Math.min(d.length / 2, i1); i++) { if (d[2 * i] < mn) mn = d[2 * i]; if (d[2 * i + 1] > mx) mx = d[2 * i + 1]; } }
          else { const i0 = Math.floor(t0 * sr), i1 = Math.min(ch.length, i0 + Math.ceil(spp)); for (let i = Math.max(0, i0); i < i1; i++) { if (ch[i] < mn) mn = ch[i]; if (ch[i] > mx) mx = ch[i]; } }
          if (mx >= mn) g.fillRect(px, mid - mx * amp, 1, Math.max(1, (mx - mn) * amp)); } });
      // transients
      C.transients(s0, s1).forEach(s => { const x = xOf(s); g.strokeStyle = 'rgba(255,214,120,.35)'; g.beginPath(); g.moveTo(x, mid - amp - 6); g.lineTo(x, mid + amp + 6); g.stroke(); });
      // the grid: bars and beats
      const T = tm(); T.getGridPositions(Math.max(-5, s0), s1, 'beat', 2000).forEach(q => { const x = Math.round(xOf(q.s)) + .5; g.strokeStyle = q.lvl === 0 ? '#D7A574' : 'rgba(215,165,116,.38)'; g.lineWidth = q.lvl === 0 ? 2 : 1; g.beginPath(); g.moveTo(x, 18); g.lineTo(x, H); g.stroke(); g.lineWidth = 1; if (q.lvl === 0) { const bb = T.ticksToBBT(q.tk); g.fillStyle = '#F3C89E'; g.font = '600 11px ui-monospace,monospace'; g.fillText(String(bb.bar), x + 3, 13); } if (BM.sel != null && Math.abs(q.tk - BM.sel) < 1) { g.fillStyle = 'rgba(215,165,116,.2)'; g.fillRect(x - 3, 18, 6, H - 18); } });
      // anchors: green = set by hand, blue = from the analysis (AI), a white bar on top = locked; thinned when they crowd
      { let lastX = -99; T.anchors.forEach(an => { const x = xOf(an.s); if (x < -6 || x > W + 6) return; const sl = BM.many.has(an.tk) || BM.sel === an.tk; if (sl) { g.fillStyle = 'rgba(216,165,115,.22)'; g.fillRect(x - 4, 18, 8, H - 18); }
        g.fillStyle = sl ? '#F3C89E' : an.ai ? '#9FB7E6' : '#45CB8A'; if (x - lastX < 5 && !sl) { g.fillRect(x - .5, H - 10, 1.5, 10); return; } lastX = x;
        if (an.ai) { g.beginPath(); g.moveTo(x - 6, H - 2); g.lineTo(x + 6, H - 2); g.lineTo(x, H - 13); g.closePath(); g.strokeStyle = g.fillStyle; g.lineWidth = 1.5; g.stroke(); g.lineWidth = 1; } else { g.beginPath(); g.moveTo(x - 7, H - 2); g.lineTo(x + 7, H - 2); g.lineTo(x, H - 14); g.fill(); }
        if (an.lock) { g.fillStyle = '#F5F5F7'; g.fillRect(x - 4, H - 19, 8, 3); } }); }
      // the analysis waiting for a decision: dashed lines, and the range it would replace
      if (BM.preview) { const pv = BM.preview; if (pv.range === 'view') { g.fillStyle = 'rgba(100,210,255,.06)'; g.fillRect(0, 18, W, H - 18); } g.strokeStyle = 'rgba(100,210,255,.85)'; g.setLineDash([3, 3]); pv.beats.forEach(b2 => { const x = xOf(b2); if (x < 0 || x > W) return; g.beginPath(); g.moveTo(x + .5, 30); g.lineTo(x + .5, H - 18); g.stroke(); }); g.setLineDash([]); }
      // time ruler: seconds, spaced by the zoom
      { const steps = [.01, .02, .05, .1, .2, .5, 1, 2, 5, 10, 15, 30, 60, 120, 300], st = steps.find(x => x * BM.pps >= 70) || 600; g.fillStyle = 'rgba(11,11,13,.85)'; g.fillRect(0, H - 30, W, 12); g.font = '9.5px ui-monospace,monospace';
        for (let v = Math.ceil(s0 / st) * st; v <= s1; v += st) { const x = Math.round(xOf(v)) + .5; g.fillStyle = '#6B6B74'; g.fillRect(x, H - 30, 1, 4); g.fillStyle = '#9A9AA3'; g.fillText(C.fmt(v).replace(/^00:/, '').replace(/0+$/, '').replace(/\.$/, ''), x + 3, H - 21); } }
      if (BM.marq) { const m = BM.marq; g.strokeStyle = '#D8A573'; g.setLineDash([4, 3]); g.strokeRect(Math.min(m.x0, m.x1), 18, Math.abs(m.x1 - m.x0), H - 20); g.setLineDash([]); }
      const ph = xOf(E().position()); g.fillStyle = '#fff'; g.fillRect(ph, 0, 1.5, H);
    }
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); const r = cv.getBoundingClientRect(), x = e.clientX - r.left, s = sOf(x), T = tm(), an = T.anchors.find(q => Math.abs(xOf(q.s) - x) < 7);
      cv.focus({ preventScroll: true });
      if (an && e.altKey) { if (an.lock) return U().toast(t('cpro.bm.isLocked'), { ms: 1800 }); S().tx('Delete anchor', () => S().tempo(M => M.removeAnchor(an.tk))); return; }
      if (e.shiftKey && an) { if (BM.many.has(an.tk)) BM.many.delete(an.tk); else BM.many.add(an.tk); BM.sel = an.tk; dirty = true; E().emit('beatsel'); return; }
      if (e.shiftKey) { BM.marq = { x0: x, x1: x }; const before = new Set(BM.many); const mv = m => { BM.marq.x1 = m.clientX - r.left; const a0 = sOf(Math.min(BM.marq.x0, BM.marq.x1)), b0 = sOf(Math.max(BM.marq.x0, BM.marq.x1)); BM.many = new Set([...before, ...tm().anchors.filter(q => q.s >= a0 && q.s <= b0).map(q => q.tk)]); dirty = true; }; const up = () => { cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); BM.marq = null; dirty = true; E().emit('beatsel'); }; cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up); return; }
      if (an) { BM.many = new Set([an.tk]); BM.sel = an.tk; E().emit('beatsel'); } else if (BM.many.size) { BM.many.clear(); E().emit('beatsel'); }
      C.beat.dragGrid(e, s, { xOf, sOf, cv, mark: () => { dirty = true; }, info: (x2, y2, txt) => { info.hidden = false; info.textContent = txt; info.style.left = Math.min(W - 240, x2 + 12) + 'px'; info.style.top = y2 + 'px'; }, hide: () => { info.hidden = true; } }); });
    cv.addEventListener('keydown', e => { if ((e.key === 'Delete' || e.key === 'Backspace') && (BM.many.size || BM.sel != null)) { e.preventDefault(); e.stopPropagation(); const r = C.beat.deleteSel(); U().toast(t('cpro.bm.r.del', { n: r.n }) + (r.locked ? ' · ' + t('cpro.bm.r.keptLock', { n: r.locked }) : ''), { ms: 1800 }); dirty = true; } else if (e.key === 'Escape') { BM.many.clear(); dirty = true; } });
    cv.addEventListener('dblclick', e => { if (e.shiftKey || e.altKey || e.metaKey || e.ctrlKey) return; const r = cv.getBoundingClientRect(), s = sOf(e.clientX - r.left), tr = C.transients(s - .06, s + .06), at = tr.length ? tr.reduce((b, x) => Math.abs(x - s) < Math.abs(b - s) ? x : b) : s, q = C.beat.near(at); if (!q) return; const own = tm().anchors.find(a => Math.abs(a.tk - q.tk) < .5); if (own && own.lock) return U().toast(t('cpro.bm.isLocked'), { ms: 1800 }); S().tx('Add anchor', () => S().tempo(M => { if (!M.anchors.length && q.tk > 0) M.addAnchor(0, M.ticksToSeconds(0)); M.addAnchor(q.tk, at, { kind: q.lvl === 0 ? 'bar' : 'beat' }); })); BM.sel = q.tk; BM.many = new Set([q.tk]); E().emit('beatsel'); });
    cv.addEventListener('wheel', e => { e.preventDefault(); if (e.ctrlKey || e.metaKey) { const r = cv.getBoundingClientRect(), s = sOf(e.clientX - r.left); BM.pps = C.clamp(BM.pps * Math.exp(-e.deltaY * .0025), 8, 8000); BM.x0 = s - (e.clientX - r.left) / BM.pps; } else BM.x0 += (e.deltaX || e.deltaY) / BM.pps; dirty = true; }, { passive: false });
    const un = [S().on(() => { dirty = true; }), E().on(k => { if (k === 'peaks' || k === 'assets' || k === 'beatsel' || k === 'beatpv') dirty = true; })];
    return { frame(pos) { if (E().T.playing && (xOf(pos) > W * .9 || xOf(pos) < 0)) { BM.x0 = pos - W / BM.pps * .1; dirty = true; } if (dirty || E().T.playing) { dirty = false; draw(); } }, destroy() { un.forEach(f => f()); }, mark() { dirty = true; }, width: () => W || cv.getBoundingClientRect().width, reveal(s) { const w = W || cv.getBoundingClientRect().width || 800; if (xOf(s) < 20 || xOf(s) > w - 20) { BM.x0 = s - w / BM.pps * .25; dirty = true; } } };
  }
  /** the tempo curve under the waveform: the same time range and zoom, so a beat above is the point below.
      Labels and points are thinned by the space they have (hundreds of anchors stay readable). */
  function tempoCurve(host) {
    const cv = h('canvas', { style: 'display:block;width:100%;height:100%;min-height:120px;cursor:pointer' }); host.append(cv); const g = cv.getContext('2d'); let dirty = true, key = ''; new ResizeObserver(() => { dirty = true; }).observe(cv);
    cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(); E().seek(BM.x0 + (e.clientX - r.left) / BM.pps); });
    cv.addEventListener('wheel', e => { e.preventDefault(); if (e.ctrlKey || e.metaKey) { const r = cv.getBoundingClientRect(), s = BM.x0 + (e.clientX - r.left) / BM.pps; BM.pps = C.clamp(BM.pps * Math.exp(-e.deltaY * .0025), 8, 8000); BM.x0 = s - (e.clientX - r.left) / BM.pps; } else BM.x0 += (e.deltaX || e.deltaY) / BM.pps; BMv && BMv.mark(); }, { passive: false });
    function draw() {
      const dpr = devicePixelRatio || 1, W = cv.getBoundingClientRect().width, H = Math.max(120, cv.getBoundingClientRect().height || 170); cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#0E0E10'; g.fillRect(0, 0, W, H);
      const T = tm(), xOf = s => (s - BM.x0) * BM.pps, s0 = BM.x0, s1 = BM.x0 + W / BM.pps, all = T.tempos.map(x => x.bpm), bp = [];
      for (let x = 0; x <= W; x += 2) bp.push(T.getTempoAtTime(s0 + x / BM.pps));
      const lo = Math.max(10, Math.floor(Math.min(...all, ...bp) / 10) * 10 - 10), hi = Math.ceil(Math.max(...all, ...bp) / 10) * 10 + 10, Y = b => H - 14 - (b - lo) / (hi - lo) * (H - 34);
      g.font = '10px ui-monospace,monospace'; for (let b = lo; b <= hi; b += Math.max(10, Math.round((hi - lo) / 5 / 10) * 10)) { g.strokeStyle = '#1E1E22'; g.beginPath(); g.moveTo(30, Y(b)); g.lineTo(W, Y(b)); g.stroke(); g.fillStyle = '#55555D'; g.fillText(String(b), 4, Y(b) + 3); }
      g.strokeStyle = '#D7A574'; g.lineWidth = 2; g.beginPath(); bp.forEach((b, i) => i ? g.lineTo(i * 2, Y(b)) : g.moveTo(0, Y(b))); g.stroke(); g.lineWidth = 1;
      const anc = new Map(T.anchors.map(a => [Math.round(a.tk), a])); let lastP = -99, lastL = -99;
      T.tempos.forEach(tp => { const s = T.ticksToSeconds(tp.tk), x = xOf(s); if (x < -40 || x > W + 4) return; const a = anc.get(Math.round(tp.tk)), col = a ? (a.ai ? '#9FB7E6' : '#30D158') : '#D7A574';
        if (x - lastP >= 6) { g.fillStyle = col; g.beginPath(); g.arc(x, Y(tp.bpm), a && a.lock ? 4.5 : 3.5, 0, 7); g.fill(); if (a && a.lock) { g.strokeStyle = '#F5F5F7'; g.stroke(); } lastP = x; }
        if (x - lastL >= 46) { g.fillStyle = '#E8E8EC'; g.fillText(String(Math.round(tp.bpm * 10) / 10) + (tp.ramp ? '↗' : ''), x + 5, Y(tp.bpm) - 6); lastL = x; } });
      g.fillStyle = '#141518'; g.fillRect(0, 0, W, 16); let lastS = -99; T.sigs.forEach(sg => { const x = xOf(T.ticksToSeconds(T.barStartTk(sg.bar))); if (x < -60 || x > W) return; g.fillStyle = '#D8A573'; g.fillRect(x, 0, 1.5, 16); if (x - lastS < 54) return; lastS = x; g.fillStyle = '#F3C89E'; g.font = '600 10px ui-monospace,monospace'; g.fillText(sg.num + '/' + sg.den + (sg.groups ? ' (' + sg.groups.join('+') + ')' : '') + (sg.manual ? ' ✎' : ''), x + 4, 11); });
      const px = xOf(E().position()); g.fillStyle = '#fff'; g.fillRect(px, 0, 1, H);
    }
    const un = S().on(f => { if (f.tempo || f.all) dirty = true; });
    return { frame(pos) { const k = BM.x0.toFixed(4) + ':' + BM.pps.toFixed(3) + ':' + (E().T.playing ? pos.toFixed(2) : ''); if (dirty || k !== key) { key = k; dirty = false; draw(); } }, destroy: un, mark() { dirty = true; } };
  }
  /** Beat anchors: a list that draws only the rows in view (hundreds of anchors, one small DOM), a filter, several
      selected, exact counts for every action, the time / BBT typed in a field and checked before it is applied. */
  function anchorsTable(host) {
    const RH = 26, st = { f: 'all', ed: null, pend: false, anchor: null };
    const chips = h('div', { class: 'row bm-f', role: 'radiogroup', 'aria-label': t('cpro.bm.filter') }), list = h('div', { class: 'bm-list', tabindex: '0', role: 'listbox', 'aria-multiselectable': 'true', 'aria-label': t('cpro.bm.anchors') }), spacer = h('div', { style: 'position:relative' }), win = h('div', { style: 'position:absolute;left:0;right:0;top:0' }), msg = h('div', { class: 'cpr-note', role: 'status', 'aria-live': 'polite', hidden: true });
    const head = h('div', { class: 'bm-row bm-head', 'aria-hidden': 'true' }, [t('cpro.bm.c.time'), 'BBT', 'BPM', t('cpro.bm.c.kind'), ''].map(x => h('span', { text: x })));
    spacer.append(win); list.append(spacer); host.append(chips, head, list, msg);
    const say = (txt, bad) => { msg.hidden = !txt; msg.textContent = txt || ''; msg.classList.toggle('warn', !!bad); };
    const sorted = () => tm().anchors.slice().sort((a, b) => a.tk - b.tk);
    const rowsOf = () => { const A = sorted(), bad = new Set(tm().bad.map(a => Math.round(a.tk))); return A.filter(a => st.f === 'all' || (st.f === 'manual' && !a.ai) || (st.f === 'ai' && a.ai) || (st.f === 'lock' && a.lock) || (st.f === 'sel' && BM.many.has(a.tk)) || (st.f === 'bad' && bad.has(Math.round(a.tk)))).map(a => Object.assign({ bad: bad.has(Math.round(a.tk)) }, a)); };
    function paintChips() { const A = tm().anchors, n = { all: A.length, manual: A.filter(a => !a.ai).length, ai: A.filter(a => a.ai).length, lock: A.filter(a => a.lock).length, sel: BM.many.size, bad: tm().bad.length };
      chips.replaceChildren(...['all', 'manual', 'ai', 'lock', 'sel'].concat(n.bad ? ['bad'] : []).map(k => h('button', { type: 'button', role: 'radio', 'aria-checked': String(st.f === k), class: st.f === k ? 'on' : '', text: t('cpro.bm.f.' + k) + ' ' + n[k], onclick: () => { st.f = k; list.scrollTop = 0; paint(); } }))); }
    function edit(a, field, cell) {
      const T = tm(), inp = h('input', { type: 'text', class: 'mono', value: field === 'time' ? C.fmt(a.s) : T.fmtBBT(a.s), 'aria-label': field === 'time' ? t('cpro.bm.c.time') : 'BBT', spellcheck: 'false', 'data-own-esc': '' });   // Esc here cancels the edit (the global keys leave it alone)
      st.ed = { tk: a.tk, field, inp }; cell.replaceChildren(inp); inp.focus(); inp.select();
      const finish = apply => { if (!st.ed || st.ed.inp !== inp) return; if (apply) { const err = commit(a, field, inp.value); if (err) { inp.setAttribute('aria-invalid', 'true'); say(err, true); inp.focus({ preventScroll: true }); return; } } st.ed = null; say(''); if (st.pend) { st.pend = false; } paint(); list.focus({ preventScroll: true }); };
      inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); finish(true); } else if (e.key === 'Escape') { e.preventDefault(); st.ed = null; say(''); paint(); list.focus({ preventScroll: true }); } };
      inp.onblur = () => setTimeout(() => { if (st.ed && st.ed.inp === inp) finish(true); }, 0);
    }
    /** → an error text, or null when the change was applied (one Undo step) */
    function commit(a, field, v) {
      const T = tm(), A = sorted(), i = A.findIndex(x => Math.abs(x.tk - a.tk) < .5), prev = A[i - 1], next = A[i + 1];
      if (a.lock) return t('cpro.bm.isLocked');
      if (field === 'time') {
        const s = C.parseTime(v); if (s == null || !isFinite(s) || s < 0) return t('cpro.bm.e.time', { v });
        if ((prev && s <= prev.s + .001) || (next && s >= next.s - .001)) return t('cpro.bm.e.order', { a: prev ? C.fmt(prev.s) : '—', b: next ? C.fmt(next.s) : '—' });
        S().tx('Move anchor', () => S().tempo(M => M.addAnchor(a.tk, s, Object.assign({}, a, { ai: false })))); return null;
      }
      const m = /^\s*(\d+)\s*[.:]\s*(\d+)(?:\s*[.:]\s*(\d+))?\s*$/.exec(v); if (!m) return t('cpro.bm.e.bbt', { v });
      const bar = +m[1], beat = +m[2], tick = +(m[3] || 0), tk0 = T.barStartTk(Math.max(0, bar - 1)), sg = T.sigAtTk(tk0 + .5), bt = T.beatTicks(sg);
      if (bar < 1 || beat < 1 || beat > sg.num || tick >= bt) return t('cpro.bm.e.range', { v, n: sg.num, d: sg.den, b: Math.round(bt) - 1 });
      const tk2 = T.BBTToTicks({ bar, beat, tick }); if (A.some(x => x !== A[i] && Math.abs(x.tk - tk2) < .5)) return t('cpro.bm.e.dup', { v: T.ticksToBBT ? T.fmtBBT(T.ticksToSeconds(tk2)) : v });
      const B = A.filter(x => x !== A[i]).concat([Object.assign({}, a, { tk: tk2 })]).sort((x, y) => x.tk - y.tk); for (let k = 1; k < B.length; k++) if (B[k].s <= B[k - 1].s) return t('cpro.bm.e.orderT');
      S().tx('Anchor position', () => S().tempo(M => { M.removeAnchor(a.tk); M.addAnchor(tk2, a.s, Object.assign({}, a, { ai: false, kind: tk2 === M.barAt(tk2 + .5).tk ? 'bar' : 'beat' })); })); BM.many.delete(a.tk); BM.many.add(tk2); BM.sel = tk2; return null;
    }
    function rowEl(a, idx, R) {
      const T = tm(), sel = BM.many.has(a.tk), bpm = T.tempoAtTicks(a.tk + 1);
      const tc = h('span', { class: 'mono bm-c', text: C.fmt(a.s), title: t('cpro.bm.editHint') }), bc = h('span', { class: 'mono bm-c', text: T.fmtBBT(a.s), title: t('cpro.bm.editHint') });
      const ed = (cell, f) => e => { if (e.type === 'click' && !(BM.many.size === 1 && BM.many.has(a.tk))) return; e.stopPropagation(); edit(a, f, cell); };   // a click on the selected row's cell, or a double-click, edits it
      tc.ondblclick = ed(tc, 'time'); bc.ondblclick = ed(bc, 'bbt'); tc.addEventListener('click', ed(tc, 'time')); bc.addEventListener('click', ed(bc, 'bbt'));
      const lk = h('button', { type: 'button', class: 'bm-ic' + (a.lock ? ' on' : ''), title: t(a.lock ? 'cpro.bm.unlock' : 'cpro.bm.lock'), 'aria-label': t(a.lock ? 'cpro.bm.unlock' : 'cpro.bm.lock'), 'aria-pressed': String(!!a.lock), text: a.lock ? '🔒' : '🔓', onclick: e => { e.stopPropagation(); S().tx(a.lock ? 'Unlock anchor' : 'Lock anchor', () => S().tempo(M => { const q = M.anchors.find(z => Math.abs(z.tk - a.tk) < .5); if (q) q.lock = !q.lock; M.rebuild(); })); } });
      const del = h('button', { type: 'button', class: 'bm-ic', title: t('cpro.bm.delOne'), 'aria-label': t('cpro.bm.delOne'), text: '✕', disabled: !!a.lock, onclick: e => { e.stopPropagation(); S().tx('Delete anchor', () => S().tempo(M => M.removeAnchor(a.tk))); BM.many.delete(a.tk); say(t('cpro.bm.r.del', { n: 1 })); } });
      const el = h('div', { class: 'bm-row' + (sel ? ' sel' : '') + (a.bad ? ' bad' : ''), role: 'option', 'aria-selected': String(sel), 'data-tk': String(a.tk), style: 'top:' + (idx * RH) + 'px' }, [tc, bc, h('span', { class: 'mono cu', text: isFinite(bpm) ? (Math.round(bpm * 100) / 100).toFixed(2) : '—' }),
        h('span', { class: 'bm-k ' + (a.ai ? 'ai' : 'mn'), text: (a.kind === 'bar' ? 'Bar' : 'Beat') + ' · ' + (a.ai ? 'AI' : t('cpro.bm.manualS')) + (a.bad ? ' ⚠' : '') }), h('span', { class: 'row', style: 'gap:2px;justify-content:flex-end' }, [lk, del])]);
      el.onclick = ev => {
        if (ev.shiftKey && st.anchor != null) { const ks = R.map(x => x.tk), i0 = ks.indexOf(st.anchor), i1 = ks.indexOf(a.tk); if (i0 >= 0 && i1 >= 0) { const [p0, p1] = i0 < i1 ? [i0, i1] : [i1, i0]; BM.many = new Set(ks.slice(p0, p1 + 1)); } }
        else if (ev.metaKey || ev.ctrlKey) { if (BM.many.has(a.tk)) BM.many.delete(a.tk); else BM.many.add(a.tk); st.anchor = a.tk; }
        else { BM.many = new Set([a.tk]); st.anchor = a.tk; E().seek(a.s); if (BMv && BMv.reveal) BMv.reveal(a.s); }
        BM.sel = a.tk; E().emit('beatsel');
      };
      return el;
    }
    function paint() {
      if (st.ed) { st.pend = true; return; }   // a field being typed in is not rebuilt under the caret
      paintChips(); const R = rowsOf(); spacer.style.height = Math.max(RH, R.length * RH) + 'px';
      const top = list.scrollTop, n0 = Math.max(0, Math.floor(top / RH) - 6), n1 = Math.min(R.length, Math.ceil((top + (list.clientHeight || 260)) / RH) + 6);
      win.replaceChildren(...R.slice(n0, n1).map((a, k) => rowEl(a, n0 + k, R)));
      if (!R.length) win.replaceChildren(h('div', { class: 'mut', style: 'padding:8px;font-size:11.5px', text: tm().anchors.length ? t('cpro.bm.f.none') : t('cpro.bm.none0') }));
    }
    let raf = 0; list.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; paint(); }); });
    list.addEventListener('keydown', e => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && BM.many.size) { e.preventDefault(); e.stopPropagation(); const n = C.beat.deleteSel(); say(t('cpro.bm.r.del', { n: n.n }) + (n.locked ? ' · ' + t('cpro.bm.r.keptLock', { n: n.locked }) : '')); }
      else if ((e.metaKey || e.ctrlKey) && e.code === 'KeyA') { e.preventDefault(); e.stopPropagation(); BM.many = new Set(rowsOf().map(a => a.tk)); E().emit('beatsel'); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); const R = rowsOf(), i = R.findIndex(a => a.tk === BM.sel), j = C.clamp((i < 0 ? -1 : i) + (e.key === 'ArrowDown' ? 1 : -1), 0, R.length - 1), a = R[j]; if (!a) return; BM.many = e.shiftKey ? new Set([...BM.many, a.tk]) : new Set([a.tk]); BM.sel = a.tk; st.anchor = st.anchor == null || !e.shiftKey ? a.tk : st.anchor; E().seek(a.s); if (j * RH < list.scrollTop) list.scrollTop = j * RH; else if ((j + 1) * RH > list.scrollTop + list.clientHeight) list.scrollTop = (j + 1) * RH - list.clientHeight; E().emit('beatsel'); }
      else if (e.key === 'Enter' && BM.sel != null) { e.preventDefault(); e.stopPropagation(); const R = rowsOf(), a = R.find(x => x.tk === BM.sel), i = R.indexOf(a); if (!a) return; paint(); const el = win.children[i - Math.max(0, Math.floor(list.scrollTop / RH) - 6)]; if (el) edit(a, 'time', el.firstChild); }
    });
    /** the selection changed: classes on the rows already there (a rebuild under the pointer would eat a double-click) */
    function paintSel() { if (st.f === 'sel') return paint(); paintChips(); [...win.querySelectorAll('.bm-row')].forEach(el => { const on = BM.many.has(+el.dataset.tk); el.classList.toggle('sel', on); el.setAttribute('aria-selected', String(on)); }); }
    const un = [S().on(f => { if ((f.tempo || f.all) && !f.live) paint(); }), E().on(k => { if (k === 'beatsel') paintSel(); })]; new ResizeObserver(() => paint()).observe(list); paint();
    return { destroy: () => un.forEach(f => f()), say };
  }
  /** beats from the audio (crdsp: tempogram + Viterbi tempo path + beat DP). Nothing changes until the owner applies
      them: they are drawn dashed on the waveform first. Applying keeps locked anchors always and hand-set anchors and
      the time signature unless "replace mine" is chosen; the range is the whole recording or only what is in view.
      Only the region under the playhead (or the first) is measured, in its own place: a trimmed or moved region and the
      same file used twice keep their timing. One Undo step. */
  async function detectBeats(withDownbeats) {
    const a = P().assets.find(x => x.id === BM.asset) || P().assets.find(x => x.main); if (!a) return;
    const regs = P().events.filter(e => e.type === 'audio' && e.asset === a.id).sort((x, y) => C.ev.s(x) - C.ev.s(y)); if (!regs.length) return U().toast(t('cpro.bm.noRegion'));
    const ph = E().position(), reg = regs.find(e => C.ev.s(e) <= ph && C.ev.e(e) > ph) || regs[0];
    U().toast(ka() ? 'ვზომავ…' : 'Measuring…', { ms: 1500 }); const b = await E().loadAsset(a); if (!b) return;
    const R = await C.dsp('tempo', await mono22(b)), off = reg.off || 0, rs = C.ev.s(reg), rd = C.ev.d(reg);
    const beats = R.beats.filter(x => x >= off - 1e-3 && x <= off + rd + 1e-3).map(x => rs + (x - off));
    if (beats.length < 2) return U().toast(t('cpro.bm.fewBeats'));
    let bpb = tm().sigs[0].num, phase = 0, conf = null; if (withDownbeats && PD.aimus && PD.aimus.metre) { try { const m = PD.aimus.metre(R.beats, R.env.on, R.env.dt, R.env.t0, []); bpb = m.beatsPerBar || bpb; phase = m.phase || 0; conf = m.conf; } catch (_) {} }
    const bp = R.curve.map(c => c.bpm);
    BM.preview = { beats, bpb, phase, conf, withDownbeats, lo: Math.round(Math.min(...bp)), hi: Math.round(Math.max(...bp)), range: 'all', replaceMine: false, reg: reg.id };
    if (BMv) { BMv.reveal(beats[0]); BMv.mark(); } E().emit('beatpv');
  }
  /** apply BM.preview → { added, keptManual, keptLocked, removedAI, skipped } */
  C.beat.applyPreview = (o) => {
    const pv = BM.preview; if (!pv) return null; o = Object.assign({ range: pv.range, replaceMine: pv.replaceMine }, o || {});
    const T0 = tm(), W = BMv ? BMv.width() : 800, ra = o.range === 'view' ? BM.x0 : -Infinity, rb = o.range === 'view' ? BM.x0 + W / BM.pps : Infinity, inR = s => s >= ra && s <= rb;
    const A = T0.anchors.slice(), locked = A.filter(x => x.lock), manual = A.filter(x => !x.lock && !x.ai);
    const keep = A.filter(x => x.lock || !inR(x.s) || (!x.ai && !o.replaceMine)).sort((x, y) => x.s - y.s);
    const det = pv.beats.filter(inR).sort((x, y) => x - y), out = [], used = new Set(); let skipped = 0;
    const kindOf = (M, tk) => tk === M.barAt(tk + .5).tk ? 'bar' : 'beat';
    S().tx('Beat map from audio', () => S().tempo(M => {
      if (pv.withDownbeats && !keep.length && !M.sigs.some(x => x.manual) && M.sigs.length === 1 && pv.bpb !== M.sigs[0].num && M.sigs[0].den === 4) { M.sigs = [{ bar: 0, num: pv.bpb, den: 4 }]; M.rebuild(); }
      const beatLen = i => det[i + 1] != null ? det[i + 1] - det[i] : det[i] - det[i - 1] || .5;
      if (!keep.length) {   // a new map: numbered from the first detected beat (its place in the bar from the downbeats)
        let tk = 0; if (o.range === 'view' && det.length) tk = M.snapTicks(M.secondsToTicks(det[0]), M.beatTicks(M.sigAtTime(det[0]))); else { const first = pv.withDownbeats ? (pv.bpb - pv.phase) % pv.bpb : 0; for (let i = 0; i < first; i++) tk = nextBeatTk(M, tk); }
        det.forEach(s => { out.push({ tk, s, ai: true }); tk = nextBeatTk(M, tk); });
      } else {
        // between two kept anchors: their beats in order, each to the nearest detected beat (±35 % of a beat), never out of order
        for (let k = 0; k <= keep.length; k++) {
          const L = keep[k - 1], Rr = keep[k];
          if (L && Rr) { const ticks = []; for (let tk = nextBeatTk(M, L.tk); tk < Rr.tk - .5; tk = nextBeatTk(M, tk)) ticks.push(tk); let last = L.s;
            ticks.forEach(tk => { const want = L.s + (Rr.s - L.s) * (tk - L.tk) / (Rr.tk - L.tk), win = .35 * (Rr.s - L.s) / Math.max(1, ticks.length + 1); let best = -1; det.forEach((s, i) => { if (used.has(i) || s <= last + 1e-3 || s >= Rr.s - 1e-3) return; if (Math.abs(s - want) <= win && (best < 0 || Math.abs(s - want) < Math.abs(det[best] - want))) best = i; }); if (best >= 0) { used.add(best); out.push({ tk, s: det[best], ai: true }); last = det[best]; } else skipped++; });
          } else if (Rr && !L) {   // before the first kept anchor: backwards from it (never before tick 0)
            if (Rr.tk > .5) { let tk = prevBeatTk(M, Rr.tk); for (let i = det.length - 1; i >= 0 && tk > -.5; i--) { const s = det[i]; if (s >= Rr.s - .3 * beatLen(i) || used.has(i)) continue; used.add(i); out.push({ tk, s, ai: true }); if (tk < .5) break; tk = prevBeatTk(M, tk); } }
          } else if (L && !Rr) {   // after the last kept anchor: forwards from it
            let tk = nextBeatTk(M, L.tk); for (let i = 0; i < det.length; i++) { const s = det[i]; if (s <= L.s + .3 * beatLen(i) || used.has(i)) continue; used.add(i); out.push({ tk, s, ai: true }); tk = nextBeatTk(M, tk); }
          }
        }
      }
      const byTk = new Map(keep.map(x => [Math.round(x.tk), x])); out.forEach(x => { if (!byTk.has(Math.round(x.tk))) byTk.set(Math.round(x.tk), Object.assign(x, { kind: kindOf(M, x.tk), ramp: false, lock: false })); });
      M.anchors = [...byTk.values()].sort((x, y) => x.tk - y.tk); M.rebuild();
    }));
    const res = { added: out.length, keptManual: keep.filter(x => !x.ai && !x.lock).length, keptLocked: locked.length, removedAI: A.filter(x => x.ai && !x.lock && inR(x.s)).length, replacedManual: o.replaceMine ? manual.filter(x => inR(x.s)).length : 0, skipped, bad: tm().bad.length };
    P().ai.runs.push({ at: Date.now(), kind: 'beats', n: res.added, method: 'crdsp.tempo', range: o.range });
    BM.preview = null; E().emit('beatpv'); if (BMv) BMv.mark(); return res;
  };
  /** delete the selected anchors (locked ones stay) → { n, locked } */
  C.beat.deleteSel = () => { const L = BM.many.size ? [...BM.many] : BM.sel != null ? [BM.sel] : []; const A = tm().anchors, lk = L.filter(tk => (A.find(a => Math.abs(a.tk - tk) < .5) || {}).lock), del = L.filter(tk => !lk.includes(tk)); if (del.length) S().tx(del.length > 1 ? 'Delete ' + del.length + ' anchors' : 'Delete anchor', () => S().tempo(M => del.forEach(tk => M.removeAnchor(tk)))); BM.many = new Set(lk); if (!lk.includes(BM.sel)) BM.sel = null; E().emit('beatsel'); return { n: del.length, locked: lk.length }; };
  BM.delSel = () => C.beat.deleteSel().n;
  /** clear: 'ai' — the analysis' anchors; 'all' — every anchor that is not locked → { n, locked } */
  C.beat.clear = (what) => { const A = tm().anchors, del = A.filter(a => !a.lock && (what === 'all' || a.ai)), lk = A.filter(a => a.lock).length; if (del.length) S().tx(what === 'ai' ? 'Clear AI anchors' : 'Clear anchors', () => S().tempo(M => { const ks = new Set(del.map(a => Math.round(a.tk))); M.anchors = M.anchors.filter(a => !ks.has(Math.round(a.tk))); if (!M.anchors.length) { const own = M.tempos.filter(x => !x.anc); M.tempos = own.length ? own : [{ tk: 0, bpm: Math.round(M.tempoAtTicks(0) * 100) / 100 }]; } M.rebuild(); })); BM.many.clear(); E().emit('beatsel'); return { n: del.length, locked: lk }; };
  function tapTempo() { const now = performance.now(); BM.tap = BM.tap.filter(x => now - x < 3000).concat([now]); if (BM.tap.length < 2) { U().toast('Tap…', { ms: 900 }); return null; } const iv = []; for (let i = 1; i < BM.tap.length; i++) iv.push(BM.tap[i] - BM.tap[i - 1]); const bpm = Math.round(60000 / (iv.slice(-6).reduce((a, b) => a + b, 0) / Math.min(6, iv.length)) * 10) / 10; BM.lastTap = bpm; U().toast(t('cpro.bm.tapN', { b: bpm, n: BM.tap.length }), { action: { label: 'Enter', run: () => C.cmd.run('tempo.setAtPlayhead', bpm) }, ms: 2500 }); return bpm; }
  C.tapTempo = tapTempo; C.beatDetect = detectBeats;
  function sigPanel() {
    const body = h('div', { class: 'col' }); const paint = () => { body.innerHTML = ''; const T = tm(), pos = E().position(), sg = T.sigAtTime(pos), B = T.barAt(T.secondsToTicks(pos));
      const sel = U().sel(['2/4', '3/4', '4/4', '5/4', '6/8', '7/8', '9/8', '12/8', '5/8', 'custom'].map(x => [x, x]), sg.num + '/' + sg.den, v => { if (v === 'custom') return C.cmd.run('tempo.setSig', { s: pos }); const [n, d] = v.split('/').map(Number); S().tx('Time signature', () => S().tempo(M => { const bar = B.bar; M.sigs = M.sigs.filter(x => x.bar !== bar).concat([{ bar, num: n, den: d, groups: v === '7/8' ? [2, 2, 3] : v === '5/8' ? [3, 2] : null, manual: true }]).sort((a, b) => a.bar - b.bar); M.rebuild(); })); });
      const gr = h('input', { type: 'text', value: (T.groups(sg) || []).join('+'), class: 'mono' }); gr.onchange = () => { const G = gr.value.split('+').map(Number).filter(x => x > 0); if (G.reduce((a, b) => a + b, 0) !== sg.num) return U().toast(sg.num + ' = ' + gr.value + ' ?'); S().tx('Beat grouping', () => S().tempo(M => { const q = M.sigs.find(x => x === M.sigAtTk(B.tk) || (x.bar === sg.bar)); if (q) { q.groups = G; q.manual = true; } M.rebuild(); })); };
      body.append(U().field((ka() ? 'ტაქტი ' : 'Bar ') + (B.bar + 1) + ' · ' + t('cpro.bm.sig'), sel), U().field(t('cpro.bm.groups'), gr), h('div', { class: 'row' }, [h('button', { class: E().T.clickMode === 'pulse' ? 'on' : '', text: t('cpro.bm.pulse'), onclick: () => { E().T.clickMode = 'pulse'; paint(); } }), h('button', { class: E().T.clickMode === 'all' ? 'on' : '', text: t('cpro.bm.all'), onclick: () => { E().T.clickMode = 'all'; paint(); } })]),
        h('div', { class: 'row' }, [U().btn({ text: ka() ? 'მეტრონომი' : 'Metronome', cmd: 'transport.click' }), U().field(ka() ? 'ხმა' : 'Level', (() => { const r = h('input', { type: 'range', min: 0, max: 1, step: .05, value: E().T.clickLevel }); r.oninput = () => { E().T.clickLevel = +r.value; }; return r; })())]),
        h('div', { class: 'cpr-note', text: ka() ? 'BPM ყოველთვის მეოთხედის ტემპია; 6/8-ში პულსი (♩.) ცალკე ჩანს — ზომის მნიშვნელი და BPM-ის ერთეული არ ერევა ერთმანეთს.' : 'BPM is always quarter-note tempo; in 6/8 the pulse (♩.) is shown on its own — the time signature\'s denominator and the BPM unit are never mixed.' }),
        h('div', { class: 'mono mut', text: (sg.den === 8 ? '♩. = ' + (Math.round(T.getTempoAtTime(pos) / 1.5 * 10) / 10) + ' · ♪ = ' + Math.round(T.getTempoAtTime(pos) * 2) : '♩ = ' + Math.round(T.getTempoAtTime(pos) * 10) / 10) })); };
    const un = S().on(f => { if (f.tempo) paint(); }); paint(); const p = U().panel(t('cpro.bm.sig'), [body]); p._un = un; return p;
  }
  let BMparts = [];
  let BMed = null;
  C.ws.add('beat', {
    mount(el) {
      bmCss(); const P_ = P();
      const aSel = U().sel(P_.assets.map(a => [a.id, a.name]), BM.asset || (P_.assets.find(a => a.main) || {}).id, v => { BM.asset = v; BM.preview = null; C.detectTransients(P_.assets.find(a => a.id === v)); BMv && BMv.mark(); });
      const wv = h('div', { style: 'position:absolute;inset:0' }), tc = h('div', { style: 'position:absolute;inset:0' }), at = h('div', { class: 'col', style: 'gap:6px' }), sp = sigPanel();
      // the analysis waiting for a decision: over the waveform, so the dashed beats stay visible
      const pvBar = h('div', { class: 'bm-pv', hidden: true, role: 'region', 'aria-label': t('cpro.bm.pv.title') });
      const paintPv = () => { const pv = BM.preview; pvBar.hidden = !pv; if (!pv) return; const A = tm().anchors, man = A.filter(a => !a.ai && !a.lock).length, lk = A.filter(a => a.lock).length;
        const rng = U().seg([['all', t('cpro.bm.pv.all')], ['view', t('cpro.bm.pv.view')]], pv.range, v => { pv.range = v; BMv && BMv.mark(); });
        const mine = h('input', { type: 'checkbox' }); mine.checked = pv.replaceMine; mine.onchange = () => { pv.replaceMine = mine.checked; };
        pvBar.replaceChildren(...[h('b', { text: t('cpro.bm.pv.found', { n: pv.beats.length, a: pv.lo, b: pv.hi }) + (pv.withDownbeats ? ' · ' + pv.bpb + '/' + (tm().sigs[0].den) + (pv.conf != null ? ' ' + Math.round(pv.conf * 100) + '%' : '') : '') }), h('span', { class: 'mut', text: t('cpro.bm.pv.note') }), rng,
          man ? h('label', { class: 'row' }, [mine, h('span', { text: t('cpro.bm.pv.mine', { n: man }) })]) : null, lk ? h('span', { class: 'mut', text: '🔒 ' + t('cpro.bm.pv.locked', { n: lk }) }) : null,
          h('span', { style: 'flex:1' }), h('button', { type: 'button', text: t('cpro.cancel'), onclick: () => { BM.preview = null; E().emit('beatpv'); BMv && BMv.mark(); } }),
          h('button', { type: 'button', class: 'pri', text: t('cpro.bm.pv.apply'), onclick: () => { const r = C.beat.applyPreview(); if (!r) return; U().toast(t('cpro.bm.pv.done', { n: r.added, m: r.keptManual, l: r.keptLocked, x: r.removedAI }) + (r.replacedManual ? ' · ' + t('cpro.bm.pv.repl', { n: r.replacedManual }) : '') + (r.skipped ? ' · ' + t('cpro.bm.pv.skip', { n: r.skipped }) : '') + ' · Undo ⌘Z', { ms: 7000 }); } })].filter(Boolean)); };
      wv.append(pvBar);
      const nSel = h('span', { class: 'cpe-i' }), cnt = () => { const A = tm().anchors; return { sel: BM.many.size, ai: A.filter(a => a.ai && !a.lock).length, all: A.filter(a => !a.lock).length, lock: A.filter(a => a.lock).length }; };
      const delB = h('button', { type: 'button', class: 'danger' }), clrAI = h('button', { type: 'button' }), clrAll = h('button', { type: 'button', class: 'danger' }), rst = h('button', { type: 'button' }, [t('cpro.bm.reset')]);
      let tbl = null;
      const result = (key, r) => { const txt = t(key, { n: r.n }) + (r.locked ? ' · ' + t('cpro.bm.r.keptLock', { n: r.locked }) : ''); tbl && tbl.say(txt); U().toast(txt, { ms: 3000 }); };
      delB.onclick = () => result('cpro.bm.r.del', C.beat.deleteSel());
      clrAI.onclick = async () => { const n = cnt().ai; if (n && await U().confirm(t('cpro.bm.q.ai', { n }))) result('cpro.bm.r.ai', C.beat.clear('ai')); };
      clrAll.onclick = async () => { const n = cnt().all; if (n && await U().confirm(t('cpro.bm.q.all', { n, l: cnt().lock }))) result('cpro.bm.r.all', C.beat.clear('all')); };
      rst.onclick = () => C.cmd.run('beat.reset');
      const paintN = () => { const c = cnt(); nSel.textContent = t('cpro.bm.nSel', { n: c.sel }); delB.textContent = t('cpro.bm.delSelN', { n: c.sel }); delB.disabled = !c.sel; clrAI.textContent = t('cpro.bm.clearAI', { n: c.ai }); clrAI.disabled = !c.ai; clrAll.textContent = t('cpro.bm.clearAll', { n: c.all }); clrAll.disabled = !c.all; };
      const anc = U().panel(t('cpro.bm.anchors'), [h('small', { class: 'mut', text: t('cpro.bm.tblHint') }), at, h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('button', { type: 'button', text: t('cpro.bm.addBar'), onclick: () => C.cmd.run('beat.anchorPlayhead', 'bar') }), delB, clrAI, clrAll, rst])]); anc._open = true; sp._open = true;
      const legend = h('span', { class: 'bm-leg', 'aria-hidden': 'true' }, [h('i', { class: 'mn' }), t('cpro.bm.manualS'), h('i', { class: 'ai' }), 'AI', h('i', { class: 'lk' }), t('cpro.bm.lockS'), h('i', { class: 'pv' }), t('cpro.bm.pv.short')]);
      BMed = U().editor(el, { id: 'beat', w: 400, bar: [h('span', { class: 'cpe-t', text: t('cpro.bm.title') }), aSel, U().menuButton({ text: (ka() ? 'ამოცნობა' : 'Detect') + ' ▾', icon: 'beat' }, () => [{ label: t('cpro.bm.detect'), run: () => detectBeats(false) }, { label: t('cpro.bm.downbeats'), run: () => detectBeats(true) }, { label: t('cpro.bm.first'), run: () => C.cmd.run('beat.firstBeat') }, { label: t('cpro.bm.free'), run: () => C.cmd.run('beat.freeRange') }]), h('span', { class: 'cpe-sep' }), U().btn({ text: t('cpro.bm.addPH'), cmd: 'beat.anchorPlayhead' }), h('button', { type: 'button', text: t('cpro.bm.tap'), onclick: tapTempo }), h('span', { class: 'cpe-sep' }), nSel, legend],
        barEnd: [],
        main: U().stack('beat', [{ k: 'wave', title: t('cpro.bm.audio') + ' — ' + (ka() ? 'გადაათრიე ბადის ხაზი · Alt — transient-ის გარეშე · Esc — გაუქმება · Shift — მონიშვნა · ორმაგი დაჭერა — anchor' : 'drag a grid line · Alt — no transient snap · Esc — cancel · Shift — select · double-click — anchor'), el: wv, fill: true }, { k: 'curve', title: t('cpro.bm.curve') + (ka() ? ' · იგივე ხედი და zoom' : ' · same view and zoom'), el: tc, h: 170 }]),
        side: [anc, sp, U().panel(t('cpro.bm.tb'), [h('div', { class: 'cpr-note', text: t('cpro.bm.tbD') })])] });
      BMv = beatView(wv); const T2 = tempoCurve(tc); tbl = anchorsTable(at);
      const u4 = E().on(k => { if (k === 'beatsel') paintN(); if (k === 'beatpv') paintPv(); }), u5 = S().on(f => { if ((f.tempo || f.all) && !f.live) paintN(); }); paintN(); paintPv();
      BMparts = [BMv, T2, tbl, { destroy: sp._un }, { destroy: u4 }, { destroy: u5 }];
    },
    unmount() { if (BMed) BMed.unmount(); BMed = null; BMparts.forEach(p => p && p.destroy && p.destroy()); BMparts = []; BMv = null; },
    frame(pos) { BMparts.forEach(p => p && p.frame && p.frame(pos)); },
    dock(host) { const v = beatView(host); C.dockApi.set(host, { frame: p => v && v.frame(p), unmount: () => v && v.destroy() }); }
  });

  /* ================= Mixer ================= */
  const MX = { fx: null };   // { track, i } the insert in the editor
  const FX_PRESETS = {
    eq: { 'Flat': {}, 'Panduri clarity': { hp: { on: true, f: 90 }, b2: { f: 2500, g: 2, q: 1 }, b3: { f: 6500, g: 1.5, q: .8 } }, 'Vocal presence': { hp: { on: true, f: 100 }, b1: { f: 300, g: -2, q: 1.2 }, b3: { f: 4000, g: 2.5, q: 1 } }, 'Low cut 120': { hp: { on: true, f: 120 } } },
    comp: { 'Gentle 2:1': { threshold: -18, ratio: 2, attack: 15, release: 200, knee: 8 }, 'Strum glue 3:1': { threshold: -20, ratio: 3, attack: 10, release: 150, knee: 6, makeup: 2 }, 'Vocal 4:1': { threshold: -22, ratio: 4, attack: 5, release: 120, knee: 4, makeup: 3 } },
    reverb: { 'Small room': { decay: .8, size: .3, predelay: 8, mix: .18 }, 'Hall': { decay: 2.6, size: .7, predelay: 25, mix: .25 }, 'Church': { decay: 5, size: 1, predelay: 40, mix: .3, damping: .4 } },
    delay: { 'Slap 120 ms': { time: 120, sync: null, feedback: .15, mix: .2 }, '1/8 sync': { sync: '1/8', feedback: .3, mix: .2 }, 'Ping-pong 1/4': { sync: '1/4', feedback: .35, mix: .22, mode: 'pingpong' } },
    gate: { 'Default': {} }, limiter: { '−1 dBFS': { ceiling: -1 }, '−0.3 dBFS': { ceiling: -.3 } }, sat: { 'Warm': { drive: 3, mix: .4 }, 'Crunch': { drive: 10, mix: .6 } }, width: { 'Mono': { width: 0 }, 'Wide 1.4': { width: 1.4 } }, gain: { '0 dB': { db: 0 }, '−6 dB': { db: -6 } }
  };
  C.fxPresets = FX_PRESETS;
  const allStrips = () => P().tracks.filter(x => x.kind !== 'lyrics');
  /* fader law: +6 at the top, 0 dB at a quarter down (where a mix lives), −60 and −∞ at the bottom — the console taper */
  const TAPER = [[6, 0], [0, .16], [-6, .3], [-12, .44], [-24, .64], [-36, .78], [-48, .9], [-60, 1]];
  const dbToY = d => { if (!isFinite(d) || d <= -60) return 1; if (d >= 6) return 0; for (let i = 1; i < TAPER.length; i++) { const [d1, y1] = TAPER[i - 1], [d2, y2] = TAPER[i]; if (d <= d1 && d >= d2) return y1 + (d1 - d) / (d1 - d2) * (y2 - y1); } return 1; };
  const yToDb = y => { y = C.clamp(y, 0, 1); for (let i = 1; i < TAPER.length; i++) { const [d1, y1] = TAPER[i - 1], [d2, y2] = TAPER[i]; if (y >= y1 && y <= y2) return d1 - (y - y1) / (y2 - y1) * (d1 - d2); } return -60; };
  C.faderY = d => dbToY(d); C.faderDb = y => yToDb(y);   // the same law for the track headers
  /** a rotary knob: drag up/down (Shift = fine), double-click = default, wheel; draws its arc from the centre or from the minimum */
  function knobCtl(label, v, o) {
    const cv = h('canvas', { class: 'mx-knob', style: o.size ? 'width:' + o.size + 'px;height:' + o.size + 'px' : '', tabindex: '0', role: 'slider', 'aria-label': label, 'aria-valuemin': o.min, 'aria-valuemax': o.max }), out = h('span', { class: 'mx-kv' }), el = h('div', { class: 'mx-kb', 'data-tip': label + ' · ' + (ka() ? 'გადაათრიე · ორჯერ — ნაგულისხმევი' : 'drag · double-click resets') }, [cv, h('span', { class: 'mx-kl', text: label }), out]);
    let val = v; const D = o.size || 30, dpr = () => devicePixelRatio || 1, toQ = x => o.log ? Math.log(Math.max(o.min, x) / o.min) / Math.log(o.max / o.min) : (x - o.min) / (o.max - o.min), fromQ = q => o.log ? o.min * Math.pow(o.max / o.min, C.clamp(q, 0, 1)) : o.min + C.clamp(q, 0, 1) * (o.max - o.min);
    const draw = () => { const r = dpr(); cv.width = D * r; cv.height = D * r; const g = cv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); const c = D / 2, R = D / 2 - 3, a0 = Math.PI * .75, a1 = Math.PI * 2.25, q = toQ(val), a = a0 + q * (a1 - a0), from = o.center ? a0 + .5 * (a1 - a0) : a0;
      g.lineCap = 'round'; g.lineWidth = 3; g.strokeStyle = '#2A2B30'; g.beginPath(); g.arc(c, c, R, a0, a1); g.stroke(); g.strokeStyle = o.color || '#D8A573'; g.beginPath(); g.arc(c, c, R, Math.min(from, a), Math.max(from, a)); g.stroke();
      const kr = R - 3.5, gr = g.createRadialGradient(c - kr * .35, c - kr * .45, 1, c, c, kr + 1.5); gr.addColorStop(0, '#4A4B52'); gr.addColorStop(1, '#1D1E22'); g.fillStyle = gr; g.beginPath(); g.arc(c, c, kr, 0, 7); g.fill(); g.strokeStyle = '#F4F4F5'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(c + Math.cos(a) * kr * .35, c + Math.sin(a) * kr * .35); g.lineTo(c + Math.cos(a) * kr * .95, c + Math.sin(a) * kr * .95); g.stroke();
      out.textContent = o.fmt(val); cv.setAttribute('aria-valuenow', val); };
    const set = (nv, live) => { val = C.clamp(Math.round(nv / o.step) * o.step, o.min, o.max); draw(); o.on(val, live); }; el.setVal = x => { val = x; draw(); };
    cv.onpointerdown = e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); const y0 = e.clientY, q0 = toQ(val); cv.onpointermove = m => set(fromQ(q0 + (y0 - m.clientY) / (m.shiftKey ? 600 : 150)), true); cv.onpointerup = () => { cv.onpointermove = null; o.on(val, false); }; };
    cv.ondblclick = () => set(o.def != null ? o.def : 0, false);
    cv.onwheel = e => { e.preventDefault(); set(o.log ? fromQ(toQ(val) - Math.sign(e.deltaY) * (e.shiftKey ? .005 : .02)) : val - Math.sign(e.deltaY) * o.step * (e.shiftKey ? 1 : 4), false); };
    cv.onkeydown = e => { const up = e.key === 'ArrowUp' || e.key === 'ArrowRight', dn = e.key === 'ArrowDown' || e.key === 'ArrowLeft'; if (!up && !dn) return; e.preventDefault(); set(o.log ? fromQ(toQ(val) + (up ? .01 : -.01)) : val + (up ? o.step : -o.step), false); };
    draw(); return el;
  }
  C.knob = (label, v, o) => knobCtl(label, v, o);
  function strip(tr, isMaster) {
    const T = isMaster ? Object.assign({ id: 'master', name: 'MASTER', kind: 'master', color: '#D8A573' }, P().master) : tr, setT = (p, l, live) => live ? S().setTrack(T.id, p, { noUndo: true, live: true }) : S().tx(l || 'Mixer', () => S().setTrack(T.id, p));
    const el = h('div', { class: 'mx-strip' + (isMaster ? ' master' : ''), style: '--tc:' + C.trackColor(T) });
    const sec = (label, kids, cls) => h('div', { class: 'mx-sec ' + (cls || '') }, [h('div', { class: 'mx-sl', text: label })].concat(kids));   // every strip has the same rows at the same heights: faders, meters and scales line up
    /* inserts: five slots, the empty ones add */
    const fxList = h('div', { class: 'mx-slots' }); (T.fx || []).forEach((f, i) => { fxList.append(h('div', { class: 'mx-slot' + (f.on === false ? ' byp' : '') + (C.pluginOpen && C.pluginOpen(T.id, i) ? ' sel' : '') }, [h('button', { class: 'pw', text: '⏻', 'data-tip': t('cpro.mx.bypass'), onclick: () => { const fx = C.clone(T.fx); fx[i].on = fx[i].on === false; setT({ fx }, 'Bypass'); } }), h('button', { class: 'nm', text: E().FX_NAMES[f.type], 'data-tip': ka() ? 'Plugin-ის ფანჯარა' : 'Open the plugin window', onclick: () => C.openPlugin(T.id, i) }), h('button', { class: 'x', text: '×', 'aria-label': 'Remove', onclick: () => { C.closePlugin(T.id, i); const fx = C.clone(T.fx); fx.splice(i, 1); setT({ fx }, 'Remove FX'); } })])); });
    for (let k = (T.fx || []).length; k < 5; k++) fxList.append(h('button', { class: 'mx-slot empty', text: k === (T.fx || []).length ? '+' : '', disabled: k !== (T.fx || []).length, onclick: e => { const r = e.currentTarget.getBoundingClientRect(); U().menu(r.left, r.bottom, Object.keys(E().FX_NAMES).map(q => ({ label: E().FX_NAMES[q], run: () => { const fx = C.clone(T.fx || []); fx.push({ id: C.uid('f'), type: q, on: true, p: C.clone(E().FX_DEF[q]) }); setT({ fx }, 'Add ' + E().FX_NAMES[q]); C.openPlugin(T.id, fx.length - 1); } }))); } }));
    const sends = h('div', { class: 'mx-slots' }); if (!isMaster) { (T.sends || []).forEach((sd, i) => { const bus = S().track(sd.bus); sends.append(h('div', { class: 'mx-slot send' }, [h('button', { class: 'nm', text: (bus ? bus.name || bus.kind : '?'), onclick: () => { const ss = C.clone(T.sends); ss[i].pre = !ss[i].pre; setT({ sends: ss }, 'Send'); }, 'data-tip': sd.pre ? 'pre-fader' : 'post-fader' }), (() => { const r = h('input', { type: 'range', min: -60, max: 6, step: .5, value: sd.db != null ? sd.db : -12, 'aria-label': 'Send level' }); r.oninput = () => { const ss = C.clone(T.sends); ss[i].db = +r.value; setT({ sends: ss }, 'Send', true); }; r.onchange = () => { const ss = C.clone(T.sends); ss[i].db = +r.value; setT({ sends: ss }, 'Send'); }; return r; })(), h('button', { class: 'x', text: '×', onclick: () => { const ss = C.clone(T.sends); ss.splice(i, 1); setT({ sends: ss }, 'Remove send'); } })])); });
      const buses = P().tracks.filter(b => (b.kind === 'aux' || b.kind === 'bus') && b.id !== T.id); sends.append(h('button', { class: 'mx-slot empty', text: buses.length ? '+' : '—', disabled: !buses.length, 'data-tip': buses.length ? t('cpro.mx.addSend') : (ka() ? 'ჯერ Bus ან Aux დაამატე' : 'Add a bus or an aux first'), onclick: e => { const r = e.currentTarget.getBoundingClientRect(); U().menu(r.left, r.bottom, buses.map(b => ({ label: b.name || b.kind, run: () => setT({ sends: (T.sends || []).concat([{ bus: b.id, db: -12, pre: false }]) }, 'Add send') }))); } })); }
    /* the fader and the meter share one scale */
    const fv = { db: T.vol || 0 }, track = h('div', { class: 'mx-ftrack' }), cap = h('div', { class: 'mx-cap', tabindex: '0', role: 'slider', 'aria-label': 'Volume', 'aria-valuemin': -60, 'aria-valuemax': 6 }), scale = h('div', { class: 'mx-scale' }, [6, 0, -6, -12, -24, -36, -60].map(d => h('span', { style: 'top:' + (dbToY(d) * 100) + '%', text: d > 0 ? '+' + d : String(d) })));
    const mcv = h('canvas', { class: 'mx-meter', 'data-tip': ka() ? 'Peak · RMS · Peak hold — დააჭირე Clip-ის გასასუფთავებლად' : 'Peak · RMS · peak hold — click to clear the clip' }), dbo = h('div', { class: 'mx-db mono' }), pko = h('div', { class: 'mx-pk mono' });
    track.append(h('div', { class: 'mx-slit' }), cap); const putCap = () => { cap.style.top = (dbToY(fv.db) * 100) + '%'; dbo.textContent = (fv.db <= -60 ? '−∞' : (fv.db > 0 ? '+' : '') + fv.db.toFixed(1)); cap.setAttribute('aria-valuenow', fv.db.toFixed(1)); };
    const setDb = (d, live) => { fv.db = Math.round(C.clamp(d, -60, 6) * 10) / 10; putCap(); setT({ vol: fv.db }, 'Volume', live); E().autoTouch(T.id, 'vol', fv.db, live ? 'move' : 'end'); };
    cap.onpointerdown = e => { e.preventDefault(); cap.setPointerCapture(e.pointerId); const r = track.getBoundingClientRect(), y0 = e.clientY, p0 = dbToY(fv.db); cap.onpointermove = m => setDb(yToDb(p0 + (m.clientY - y0) / r.height * (m.shiftKey ? .25 : 1)), true); cap.onpointerup = () => { cap.onpointermove = null; setDb(fv.db, false); }; };
    track.onpointerdown = e => { if (e.target === cap) return; const r = track.getBoundingClientRect(); setDb(yToDb((e.clientY - r.top) / r.height), false); };
    cap.ondblclick = () => setDb(0, false); track.onwheel = e => { e.preventDefault(); setDb(fv.db - Math.sign(e.deltaY) * (e.shiftKey ? .1 : 1), false); };
    cap.onkeydown = e => { if (e.key === 'ArrowUp') { e.preventDefault(); setDb(fv.db + (e.shiftKey ? .1 : 1), false); } else if (e.key === 'ArrowDown') { e.preventDefault(); setDb(fv.db - (e.shiftKey ? .1 : 1), false); } };
    putCap();
    const hold = [{ v: -Infinity, t: 0 }, { v: -Infinity, t: 0 }]; let clipOn = false;
    mcv.onclick = () => { E().clearClip(T.id); hold.forEach(x => { x.v = -Infinity; }); }; pko.onclick = () => mcv.onclick(); pko.style.cursor = 'pointer'; pko.setAttribute('data-tip', ka() ? 'Peak hold (dBFS) — დააჭირე გასასუფთავებლად' : 'Peak hold (dBFS) — click to reset');
    const drawMeter = m => { const r = devicePixelRatio || 1, W = mcv.clientWidth || 14, H = mcv.clientHeight || 100; if (mcv.width !== Math.round(W * r) || mcv.height !== Math.round(H * r)) { mcv.width = Math.round(W * r); mcv.height = Math.round(H * r); } const g = mcv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.fillStyle = '#08080A'; g.fillRect(0, 0, W, H);
      const top = 6, hh = H - top, bw = (W - 3) / 2, now = performance.now();
      g.fillStyle = clipOn ? '#EF6262' : '#2A1416'; g.fillRect(1, 0, W - 2, 4);
      [0, 1].forEach(i => { const x = 1 + i * (bw + 1), pk = m ? m.peak[i] : -Infinity, rm = m ? m.rms[i] : -Infinity, yP = top + dbToY(pk) * hh, yR = top + dbToY(rm) * hh;
        const gr = g.createLinearGradient(0, top + hh, 0, top); gr.addColorStop(0, '#2F9E63'); gr.addColorStop(1 - dbToY(-12), '#45CB8A'); gr.addColorStop(1 - dbToY(-6), '#D8C25A'); gr.addColorStop(1 - dbToY(0), '#EF6262'); gr.addColorStop(1, '#EF6262');
        g.globalAlpha = .45; g.fillStyle = gr; g.fillRect(x, yP, bw, top + hh - yP); g.globalAlpha = 1; g.fillRect(x, yR, bw, top + hh - yR);
        if (pk > hold[i].v || now - hold[i].t > 1600) { hold[i].v = pk; hold[i].t = now; } if (isFinite(hold[i].v)) { g.fillStyle = hold[i].v > -.1 ? '#EF6262' : '#F4F4F5'; g.fillRect(x, top + dbToY(hold[i].v) * hh - 1, bw, 1.5); } });
      g.fillStyle = 'rgba(0,0,0,.35)'; for (let y = top; y < H; y += 3) g.fillRect(0, y, W, 1); };
    const btn = (l, k, cls, tip) => h('button', { class: 'mx-b ' + cls + (T[k] ? ' on' : ''), text: l, 'data-tip': tip || '', 'aria-pressed': String(!!T[k]), onclick: () => setT({ [k]: !T[k] }, l, k !== 'lock') });
    const io = isMaster ? null : U().sel([['master', 'Master']].concat(P().tracks.filter(b => (b.kind === 'bus' || b.kind === 'aux') && b.id !== T.id).map(b => [b.id, b.name || b.kind])), T.out || 'master', v => setT({ out: v }, 'Route'));
    const inp = isMaster ? null : h('div', { class: 'mx-in', text: T.kind === 'audio' ? (T.arm ? (ka() ? 'მიკროფონი' : 'Mic / interface') : t('cpro.mx.file')) : (['rhythm', 'melody', 'solo', 'midi', 'chords'].includes(T.kind) ? 'PANDURI VI' : '—') });
    const auto = U().sel(['off', 'read', 'touch', 'latch', 'write'].map(m => [m, m[0].toUpperCase() + m.slice(1)]), T.autoMode || 'read', v => S().setTrack(T.id, { autoMode: v }, { noUndo: true })); auto.className = 'mx-auto' + ((T.autoMode || 'read') !== 'off' && (T.autoMode || 'read') !== 'read' ? ' hot' : '');
    el.append(...[
      isMaster ? sec('Output', [h('div', { class: 'mx-in', text: 'Stereo Out' })], 'io') : sec('I/O', [inp, io], 'io'),
      sec(t('cpro.mx.inserts'), [fxList], 'ins'), isMaster ? sec(ka() ? 'ხმამაღლობა' : 'Loudness', [h('div', { class: 'mx-lufs mono' })], 'snd') : sec(t('cpro.mx.sends'), [sends], 'snd'),
      h('div', { class: 'mx-knobs' }, [knobCtl('Trim', T.trim || 0, { min: -24, max: 24, step: .5, center: true, fmt: v => (v > 0 ? '+' : '') + v.toFixed(1), on: (v, live) => setT({ trim: v }, 'Trim', live) }),
        isMaster ? null : knobCtl('Pan', T.pan || 0, { min: -1, max: 1, step: .01, center: true, fmt: v => Math.abs(v) < .005 ? 'C' : (v < 0 ? 'L' : 'R') + Math.round(Math.abs(v) * 100), on: (v, live) => { setT({ pan: v }, 'Pan', live); E().autoTouch(T.id, 'pan', v, live ? 'move' : 'end'); } })].filter(Boolean)),
      h('div', { class: 'mx-btns' }, isMaster ? [btn(T.mono ? 'MONO' : 'ST', 'mono', 'i', 'Mono / Stereo')] : [btn('M', 'mute', 'm', 'Mute'), btn('S', 'solo', 's', 'Solo'), ['audio', 'rhythm', 'melody', 'solo', 'midi', 'chords'].includes(T.kind) ? btn('R', 'arm', 'r', 'Record arm') : null, T.kind === 'audio' ? btn('I', 'mon', 'i', 'Input monitoring') : null, btn('Ø', 'phase', 'm', ka() ? 'ფაზის შებრუნება' : 'Phase invert')].filter(Boolean)),
      auto,
      h('div', { class: 'mx-fader' }, [scale, track, h('div', { class: 'mx-mw' }, [mcv])]),
      h('div', { class: 'mx-read' }, [dbo, pko]),
      h('div', { class: 'mx-plate', 'data-tip': T.name || '' }, [h('span', { text: T.name || t('cpro.k.' + T.kind) + (T.role ? ' · ' + t('cpro.r.' + T.role) : '') })])].filter(Boolean));
    el._mtr = () => { const m = E().meter(T.id); clipOn = !!(m && m.clip); drawMeter(m); if (!m) return; pko.textContent = isFinite(m.peak[0]) ? Math.max(m.peak[0], m.peak[1]).toFixed(1) : '−∞'; pko.classList.toggle('clip', clipOn);
      if (isMaster) { const L = E().loudness(); el.querySelector('.mx-lufs').innerHTML = ''; el.querySelector('.mx-lufs').append(h('div', {}, [h('span', { text: 'Peak' }), h('b', { text: isFinite(m.peak[0]) ? Math.max(m.peak[0], m.peak[1]).toFixed(1) : '−∞' })]), h('div', {}, [h('span', { text: 'RMS' }), h('b', { text: isFinite(m.rms[0]) ? Math.max(m.rms[0], m.rms[1]).toFixed(1) : '−∞' })]), h('div', { 'data-tip': 'ITU-R BS.1770, K-weighted' }, [h('span', { text: 'LUFS M' }), h('b', { text: isFinite(L.m) ? L.m.toFixed(1) : '−∞' })]), h('div', {}, [h('span', { text: 'LUFS I' }), h('b', { text: isFinite(L.i) ? L.i.toFixed(1) : '−∞' })])); } };
    return el;
  }
  /* ================= the plugin windows =================
     The app's own effects, built with Web Audio (cproaudio.js) — not VST3 or Audio Unit plug-ins. Each opens in a window of its
     own that can be moved and stays open while you work elsewhere; every control changes the sound while it moves. */
  const PLW = new Map();   // 'track:i' → window
  C.pluginOpen = (id, i) => PLW.has(id + ':' + i);
  C.closePlugin = (id, i) => { const w = PLW.get(id + ':' + i); if (w) w.close(); };
  C.openPlugin = (id, i) => {
    const key = id + ':' + i; if (PLW.has(key)) { PLW.get(key).front(); return PLW.get(key); }
    const T = id === 'master' ? P().master : S().track(id), f = T && T.fx && T.fx[i]; if (!f) return null;
    const w = U().float({ id: 'plug:' + key, key: 'plug:' + f.type, icon: 'mixer', title: E().FX_NAMES[f.type] + ' — ' + (T.name || (id === 'master' ? 'Master' : t('cpro.k.' + T.kind))) + '  ·  ' + (ka() ? 'ჩაშენებული ეფექტი' : 'built-in effect'), w: f.type === 'eq' ? 680 : f.type === 'comp' ? 560 : 460, onClose: () => { PLW.delete(key); un(); repaint(); } });
    PLW.set(key, w); const paint = () => { const T2 = id === 'master' ? P().master : S().track(id); if (!T2 || !T2.fx || !T2.fx[i]) { w.close(); return; } w.frame = fxEditor(w.body, { track: id, i }); };
    const un = S().on(fl => { if ((fl.trk || fl.all) && !fl.live) paint(); }); paint(); repaint(); return w;
  };
  const fmtV = (v, step, unit) => unit === 'Hz' ? (v >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 1 : 2) + 'k' : Math.round(v) + '') : unit === 'dB' ? (v > 0 ? '+' : '') + v.toFixed(1) : unit === 'ms' ? (v < 10 ? v.toFixed(1) : Math.round(v)) + '' : unit === '%' ? Math.round(v * 100) + '%' : unit === ':1' ? v.toFixed(1) + ':1' : (+v).toFixed(step < 1 ? (step < .1 ? 2 : 1) : 0);
  const BAND = { ls: ['LS', '#E5B85C'], b1: ['1', '#E8735F'], b2: ['2', '#5FA8E8'], b3: ['3', '#B48CF0'], hs: ['HS', '#62C98A'] };
  /** the editor of one insert, drawn into host; returns the function the frame loop calls (meters, spectrum) */
  function fxEditor(host, sel) {
    host.innerHTML = ''; const T = sel.track === 'master' ? P().master : S().track(sel.track); const f = T && T.fx && T.fx[sel.i]; if (!f) return null;
    const id = sel.track, i = sel.i, p = Object.assign(C.clone(E().FX_DEF[f.type]), f.p), set = (patch, live) => { const fx = C.clone(T.fx); fx[i].p = Object.assign({}, fx[i].p, patch); if (live) S().setTrack(id, { fx }, { noUndo: true, live: true }); else S().tx(E().FX_NAMES[f.type], () => S().setTrack(id, { fx })); };
    const strip = () => id === 'master' ? E().graph.master : E().graph.strips.get(id), live = () => { const st = strip(); return st && st.fx && st.fx[i]; };
    let draw = null; const knobs = new Map();
    const kn = (label, key, min, max, step, sub, unit, o2) => { const k = knobCtl(label, sub ? p[sub][key] : p[key], Object.assign({ min, max, step, size: 46, fmt: v => fmtV(v, step, unit), on: (v, lv) => { if (sub) { const q = C.clone(p[sub]); q[key] = v; p[sub] = q; set({ [sub]: q }, lv); } else { p[key] = v; set({ [key]: v }, lv); } if (draw) draw(); } }, o2 || {})); knobs.set((sub ? sub + '.' : '') + key, k); return k; };
    const row = kids => h('div', { class: 'pl-knobs' }, kids.filter(Boolean));
    const user = PD.store.get('cpro.fxp', {}), pres = Object.assign({}, FX_PRESETS[f.type] || {}, user[f.type] || {});
    const byp = h('button', { type: 'button', class: 'pl-pw' + (f.on === false ? '' : ' on'), 'aria-pressed': String(f.on !== false), 'data-tip': t('cpro.mx.bypass'), onclick: () => { const fx = C.clone(T.fx); fx[i].on = fx[i].on === false; S().tx('Bypass', () => S().setTrack(id, { fx })); } }, [U().icon('play'), h('span', { text: f.on === false ? 'Bypass' : 'On' })]);
    const ps = U().sel([['', t('cpro.mx.presets')]].concat(Object.keys(pres).map(k => [k, k])), '', v => { if (!v) return; const fx = C.clone(T.fx); fx[i].p = Object.assign(C.clone(E().FX_DEF[f.type]), pres[v]); S().tx('Preset ' + v, () => S().setTrack(id, { fx })); });
    const sv = h('button', { type: 'button', text: t('cpro.mx.savePreset'), onclick: async () => { const n = await U().prompt(t('cpro.mx.savePreset'), ''); if (!n) return; const u = PD.store.get('cpro.fxp', {}); u[f.type] = Object.assign(u[f.type] || {}, { [n]: C.clone(f.p) }); PD.store.set('cpro.fxp', u); fxEditor(host, sel); } });
    host.append(h('div', { class: 'pl-bar' }, [byp, ps, sv, h('span', { class: 'sp' }), h('button', { type: 'button', text: 'Reset', onclick: () => { const fx = C.clone(T.fx); fx[i].p = C.clone(E().FX_DEF[f.type]); S().tx('Reset FX', () => S().setTrack(id, { fx })); } })]));
    const body = h('div', { class: 'pl-body' + (f.on === false ? ' off' : '') }); host.append(body);
    if (f.type === 'eq') {
      /* the curve the filters really make (live.info().response), the spectrum at the channel's output behind it, the bands as handles */
      const cv = h('canvas', { class: 'pl-eq' }), g = cv.getContext('2d'), N = 220, fr = new Float32Array(N); for (let k = 0; k < N; k++) fr[k] = 20 * Math.pow(1000, k / (N - 1));
      let band = PD.store.get('cpro.eq.band', 'b1'), spec = null; const xF = (fq, W) => Math.log(fq / 20) / Math.log(1000) * W, yG = (d, H) => H / 2 - C.clamp(d, -24, 24) / 24 * (H / 2 - 10);
      draw = () => { const r = devicePixelRatio || 1, W = cv.clientWidth || 640, H = cv.clientHeight || 230; if (cv.width !== Math.round(W * r)) { cv.width = Math.round(W * r); cv.height = Math.round(H * r); } g.setTransform(r, 0, 0, r, 0, 0);
        g.fillStyle = '#0C0D10'; g.fillRect(0, 0, W, H); g.font = '9.5px ui-monospace,monospace';
        [50, 100, 200, 500, 1000, 2000, 5000, 10000].forEach(fq => { const x = Math.round(xF(fq, W)) + .5; g.strokeStyle = '#1B1C21'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); g.fillStyle = '#55565C'; g.fillText(fq >= 1000 ? fq / 1000 + 'k' : String(fq), x + 3, H - 5); });
        [12, 6, 0, -6, -12].forEach(d => { const y = Math.round(yG(d, H)) + .5; g.strokeStyle = d === 0 ? '#2E3036' : '#1B1C21'; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); g.fillStyle = '#55565C'; g.fillText((d > 0 ? '+' : '') + d, W - 24, y - 3); });
        if (spec) { const sr = E().ctx.sampleRate, n = spec.length; g.beginPath(); g.moveTo(0, H); for (let px = 0; px <= W; px += 2) { const fq = 20 * Math.pow(1000, px / W), k = Math.min(n - 1, Math.round(fq / (sr / 2) * n)); const d = C.clamp((spec[k] + 100) / 90, 0, 1); g.lineTo(px, H - d * (H - 16)); } g.lineTo(W, H); g.closePath(); g.fillStyle = 'rgba(160,166,182,.13)'; g.fill(); }
        const L = live(), db = L && L.info && L.info().response ? L.info().response(fr) : null;
        if (db) { g.beginPath(); g.moveTo(0, yG(0, H)); for (let k = 0; k < N; k++) g.lineTo(k / (N - 1) * W, yG(db[k], H)); g.lineTo(W, yG(0, H)); g.closePath(); g.fillStyle = 'rgba(216,165,115,.14)'; g.fill(); g.strokeStyle = '#F3C89E'; g.lineWidth = 2; g.beginPath(); for (let k = 0; k < N; k++) { const x = k / (N - 1) * W, y = yG(db[k], H); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.lineWidth = 1; }
        else { g.fillStyle = '#77787F'; g.font = '11px system-ui'; g.fillText(ka() ? 'მრუდი გამოჩნდება, როცა არხი აუდიო გრაფშია (დაკვრა ერთხელ)' : 'The curve appears once the channel is in the audio graph (play once)', 12, 18); }
        Object.keys(BAND).forEach(k => { const x = xF(p[k].f, W), y = yG(p[k].g, H), [lb, col] = BAND[k]; g.fillStyle = col; g.globalAlpha = k === band ? 1 : .8; g.beginPath(); g.arc(x, y, k === band ? 8 : 6.5, 0, 7); g.fill(); g.globalAlpha = 1; if (k === band) { g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); g.lineWidth = 1; } g.fillStyle = '#111'; g.font = '700 8.5px system-ui'; g.textAlign = 'center'; g.fillText(lb, x, y + 3); g.textAlign = 'left'; });
        if (p.hp.on) { g.fillStyle = '#9FB7E6'; g.fillText('HP ' + fmtV(p.hp.f, 1, 'Hz'), xF(p.hp.f, W) + 4, 14); } if (p.lp.on) { g.fillStyle = '#9FB7E6'; g.fillText('LP ' + fmtV(p.lp.f, 1, 'Hz'), xF(p.lp.f, W) - 52, 14); } };
      cv.onpointerdown = e => { const r = cv.getBoundingClientRect(), W = r.width, H = r.height, x = e.clientX - r.left, y = e.clientY - r.top, k = Object.keys(BAND).reduce((b, q) => Math.hypot(xF(p[q].f, W) - x, yG(p[q].g, H) - y) < Math.hypot(xF(p[b].f, W) - x, yG(p[b].g, H) - y) ? q : b, 'b1'); band = k; PD.store.set('cpro.eq.band', k); paintBand(); cv.setPointerCapture(e.pointerId);
        cv.onpointermove = m => { const nx = C.clamp(m.clientX - r.left, 0, W), ny = C.clamp(m.clientY - r.top, 0, H); p[k] = Object.assign({}, p[k], { f: Math.round(20 * Math.pow(1000, nx / W)), g: Math.round((H / 2 - ny) / (H / 2 - 10) * 24 * 10) / 10 }); set({ [k]: p[k] }, true); draw(); syncBand(); }; cv.onpointerup = () => { cv.onpointermove = null; set({ [k]: p[k] }, false); }; };
      cv.onwheel = e => { if (!p[band].q) return; e.preventDefault(); p[band] = Object.assign({}, p[band], { q: C.clamp(+(p[band].q * Math.exp(-Math.sign(e.deltaY) * .08)).toFixed(2), .2, 12) }); set({ [band]: p[band] }, false); draw(); syncBand(); };
      const chips = h('div', { class: 'pl-bands' }), bandBox = h('div', { class: 'pl-knobs' });
      const syncBand = () => { ['f', 'g', 'q'].forEach(q => { const k = knobs.get(band + '.' + q); if (k && p[band][q] != null) k.setVal(p[band][q]); }); };
      const paintBand = () => { chips.innerHTML = ''; Object.keys(BAND).forEach(k => chips.append(h('button', { type: 'button', class: k === band ? 'on' : '', style: '--bc:' + BAND[k][1], text: BAND[k][0], onclick: () => { band = k; PD.store.set('cpro.eq.band', k); paintBand(); draw(); } })));
        bandBox.innerHTML = ''; bandBox.append(kn('Freq', 'f', /^b/.test(band) ? 40 : band === 'ls' ? 30 : 2000, /^b/.test(band) ? 16000 : band === 'ls' ? 600 : 16000, 1, band, 'Hz', { log: true }), kn('Gain', 'g', -18, 18, .1, band, 'dB', { center: true }), p[band].q != null ? kn('Q', 'q', .2, 12, .05, band, '', { log: true }) : null); };
      const tog = (k, label) => { const c = h('button', { type: 'button', class: 'pl-tog' + (p[k].on ? ' on' : ''), text: label, onclick: () => { p[k] = Object.assign({}, p[k], { on: !p[k].on }); set({ [k]: p[k] }); } }); return c; };
      body.append(cv, h('div', { class: 'pl-eqc' }, [chips, bandBox, h('div', { class: 'pl-knobs' }, [h('div', { class: 'col', style: 'gap:4px' }, [tog('hp', 'High-pass'), kn('HP', 'f', 20, 1000, 1, 'hp', 'Hz', { log: true })]), h('div', { class: 'col', style: 'gap:4px' }, [tog('lp', 'Low-pass'), kn('LP', 'f', 1000, 20000, 10, 'lp', 'Hz', { log: true })])])]), h('small', { class: 'mut', text: ka() ? 'გადაათრიე წერტილი · ბორბალი — Q · ფონზე: სპექტრი არხის გამოსავალზე' : 'Drag a point · wheel — Q · behind: the spectrum at the channel output' }));
      paintBand(); setTimeout(draw, 30);
      let t0 = 0; return (pos, now) => { if (!cv.isConnected) return; if (now - t0 < 33) return; t0 = now; const st = strip(), an = st && st.an && st.an[0]; if (an && E().T.playing) { if (!spec || spec.length !== an.frequencyBinCount) spec = new Float32Array(an.frequencyBinCount); an.getFloatFrequencyData(spec); } else spec = null; draw(); };
    }
    if (f.type === 'comp') {
      const cv = h('canvas', { class: 'pl-tf' }), g = cv.getContext('2d'), grBar = h('i'), grTxt = h('b', { class: 'mono', text: '0.0 dB' });
      draw = () => { const r = devicePixelRatio || 1, S2 = cv.clientWidth || 180; if (cv.width !== Math.round(S2 * r)) { cv.width = cv.height = Math.round(S2 * r); } g.setTransform(r, 0, 0, r, 0, 0); g.fillStyle = '#0C0D10'; g.fillRect(0, 0, S2, S2); const m = d => S2 - (d + 60) / 60 * S2;
        g.strokeStyle = '#1B1C21'; for (let d = -48; d < 0; d += 12) { g.beginPath(); g.moveTo(0, m(d)); g.lineTo(S2, m(d)); g.moveTo(S2 - m(d), 0); g.lineTo(S2 - m(d), S2); g.stroke(); } g.strokeStyle = '#2E3036'; g.beginPath(); g.moveTo(0, S2); g.lineTo(S2, 0); g.stroke();
        const th = p.threshold, ra = p.ratio, kn2 = p.knee, out = x => { const d = x - th; if (2 * d < -kn2) return x; if (2 * Math.abs(d) <= kn2) return x + (1 / ra - 1) * Math.pow(d + kn2 / 2, 2) / (2 * Math.max(.001, kn2)); return th + d / ra; };
        g.strokeStyle = '#F3C89E'; g.lineWidth = 2; g.beginPath(); for (let x = -60; x <= 0; x += .5) { const y = out(x) + p.makeup, px = S2 - m(x); x === -60 ? g.moveTo(px, m(Math.min(0, y))) : g.lineTo(px, m(Math.min(6, y))); } g.stroke(); g.lineWidth = 1;
        g.fillStyle = '#D8A573'; g.fillRect(S2 - m(th) - .5, 0, 1, S2); g.font = '9.5px ui-monospace,monospace'; g.fillStyle = '#77787F'; g.fillText(ka() ? 'შესავალი →' : 'input →', 6, S2 - 6); g.save(); g.translate(12, 60); g.rotate(-Math.PI / 2); g.fillText(ka() ? 'გამოსავალი' : 'output', 0, 0); g.restore(); };
      body.append(h('div', { class: 'pl-comp' }, [cv, h('div', { class: 'col', style: 'gap:10px;flex:1' }, [row([kn('Threshold', 'threshold', -60, 0, .5, null, 'dB'), kn('Ratio', 'ratio', 1, 20, .1, null, ':1', { log: true }), kn('Knee', 'knee', 0, 40, .5, null, 'dB')]), row([kn('Attack', 'attack', 0, 200, 1, null, 'ms'), kn('Release', 'release', 10, 1000, 5, null, 'ms', { log: true }), kn('Makeup', 'makeup', 0, 24, .5, null, 'dB')]),
        h('div', { class: 'pl-gr' }, [h('span', { class: 'lbl', text: 'Gain reduction' }), h('div', { class: 'pl-grm' }, [grBar]), grTxt])])]));
      setTimeout(draw, 30);
      return () => { const L = live(); const red = L && L.info && L.info().reduction ? L.info().reduction() : 0, v = Math.min(0, red > 0 ? -red : red); grBar.style.width = C.clamp(-v / 24, 0, 1) * 100 + '%'; grTxt.textContent = v.toFixed(1) + ' dB'; };
    }
    if (f.type === 'reverb') body.append(row([kn('Mix', 'mix', 0, 1, .01, null, '%'), kn('Decay', 'decay', .1, 10, .1, null, 's', { log: true }), kn('Pre-delay', 'predelay', 0, 200, 1, null, 'ms'), kn('Size', 'size', 0, 1, .01, null, '%')]), row([kn('Damping', 'damping', 0, 1, .01, null, '%'), kn('High cut', 'hicut', 1000, 20000, 50, null, 'Hz', { log: true }), kn('Low cut', 'locut', 20, 1000, 5, null, 'Hz', { log: true })]));
    else if (f.type === 'delay') body.append(h('div', { class: 'row', style: 'gap:10px;padding:2px 4px 8px' }, [U().field('Tempo sync', U().sel([['', 'Off (ms)'], ['1/4', '1/4'], ['1/8', '1/8'], ['1/8.', '1/8 dotted'], ['1/8T', '1/8 triplet'], ['1/16', '1/16']], p.sync || '', v => set({ sync: v || null }))), U().field('Stereo', U().sel([['mono', 'Mono'], ['pingpong', 'Ping-pong']], p.mode, v => set({ mode: v })))]), row([p.sync ? null : kn('Time', 'time', 1, 2000, 1, null, 'ms', { log: true }), kn('Feedback', 'feedback', 0, .95, .01, null, '%'), kn('Mix', 'mix', 0, 1, .01, null, '%')]));
    else if (f.type === 'gate') body.append(row([kn('Threshold', 'threshold', -90, 0, .5, null, 'dB'), kn('Range', 'range', -90, 0, 1, null, 'dB'), kn('Attack', 'attack', .05, 50, .05, null, 'ms', { log: true }), kn('Hold', 'hold', 0, 500, 1, null, 'ms'), kn('Release', 'release', 5, 1000, 5, null, 'ms', { log: true })]));
    else if (f.type === 'limiter') body.append(row([kn('Ceiling', 'ceiling', -12, 0, .1, null, 'dB'), kn('Drive', 'drive', 0, 18, .1, null, 'dB'), kn('Release', 'release', 10, 1000, 5, null, 'ms', { log: true })]), h('div', { class: 'cpr-note', text: t('cpro.mx.limNote') }));
    else if (f.type === 'sat') body.append(row([kn('Drive', 'drive', 1, 30, .1, null, '', { log: true }), kn('Mix', 'mix', 0, 1, .01, null, '%'), kn('Output', 'out', -18, 6, .1, null, 'dB')]));
    else if (f.type === 'width') body.append(row([kn('Width', 'width', 0, 2, .01, null, '%', { center: true })]), h('small', { class: 'mut', text: ka() ? '0 % — მონო · 100 % — უცვლელი · 200 % — უფრო ფართო' : '0 % — mono · 100 % — unchanged · 200 % — wider' }));
    else if (f.type === 'gain') body.append(row([kn('Gain', 'db', -48, 24, .1, null, 'dB', { center: true })]));
    return null;
  }
  function bmCss() { if (document.getElementById('cpr-bm-css')) return; document.head.append(h('style', { id: 'cpr-bm-css', text: `
.bm-f{flex-wrap:wrap;gap:4px}.bm-f button{height:22px;padding:0 8px;font-size:11px;border-radius:11px}.bm-f button.on{background:rgba(215,165,116,.18);border-color:#D7A574;color:#F3C89E}
.bm-row{display:grid;grid-template-columns:86px 70px 52px minmax(0,1fr) 52px;align-items:center;gap:4px;height:26px;padding:0 6px;box-sizing:border-box;font-size:11.5px;border-bottom:1px solid #1F1F23}
.bm-list .bm-row{position:absolute;left:0;right:0;cursor:default}.bm-list .bm-row:hover{background:#18191D}.bm-list .bm-row.sel{background:rgba(215,165,116,.16);box-shadow:inset 2px 0 0 #D7A574}.bm-list .bm-row.bad{color:#FF8A80}
.bm-head{color:var(--mut);font-size:10px;letter-spacing:.04em;text-transform:uppercase;height:22px;border-bottom:1px solid var(--line)}
.bm-list{position:relative;height:clamp(150px,34vh,320px);overflow:auto;outline:none;border:1px solid var(--line);border-radius:6px;background:#0F1013}.bm-list:focus-visible{border-color:#D7A574}
.bm-c{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:text}.bm-c input{width:100%;height:20px;font-size:11.5px;padding:0 4px;box-sizing:border-box}.bm-c input[aria-invalid=true]{border-color:#FF6B5E;box-shadow:0 0 0 1px #FF6B5E}
.bm-k{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px}.bm-k.ai{color:#9FB7E6}.bm-k.mn{color:#6FD69A}
.bm-ic{width:22px;height:20px;padding:0;font-size:11px;line-height:1;border-radius:4px;display:inline-grid;place-items:center}.bm-ic.on{border-color:#F5F5F7}
.bm-pv{position:absolute;left:8px;right:8px;top:24px;z-index:3;display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:8px 10px;background:rgba(17,26,33,.94);border:1px solid rgba(100,210,255,.55);border-radius:8px;font-size:12px;box-shadow:0 10px 30px rgba(0,0,0,.45)}
.bm-pv b{color:#9FE3FF;font-weight:600}.bm-pv .mut{font-size:11px}
.bm-leg{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;color:var(--mut);white-space:nowrap}.bm-leg i{display:inline-block;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;margin-left:6px}
.bm-leg i.mn{border-bottom:9px solid #45CB8A}.bm-leg i.ai{border-bottom:9px solid #9FB7E6}.bm-leg i.lk{width:9px;height:3px;border:0;background:#F5F5F7}.bm-leg i.pv{width:0;height:10px;border:0;border-left:1px dashed #64D2FF}
` })); }
  function plCss() { if (document.getElementById('cpr-pl-css')) return; document.head.append(h('style', { id: 'cpr-pl-css', text: `
.pl-bar{display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid #26282D;background:#1A1B20}.pl-bar .sp{flex:1}
.pl-pw{display:inline-flex!important;align-items:center;gap:6px}.pl-pw svg.i{width:12px;height:12px}.pl-pw.on{color:#45CB8A!important;border-color:#2F7D57!important;background:rgba(69,203,138,.10)!important}.pl-pw:not(.on){color:#EF8A8A!important}
.pl-body{padding:10px 12px 14px;display:flex;flex-direction:column;gap:10px}.pl-body.off{opacity:.55}
.pl-knobs{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:flex-start}.pl-knobs .mx-kb{min-width:56px}.pl-knobs .mx-kl{font-size:9.5px}.pl-knobs .mx-kv{font-size:11px}
.pl-eq{display:block;width:100%;height:230px;border-radius:8px;cursor:crosshair;border:1px solid #23252A}.pl-eqc{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start}
.pl-bands{display:flex;gap:4px}.pl-bands button{min-width:34px;font:700 11px system-ui;border-color:color-mix(in srgb,var(--bc) 45%,#2E3036)!important;color:var(--bc)!important}.pl-bands button.on{background:color-mix(in srgb,var(--bc) 22%,transparent)!important;border-color:var(--bc)!important}
.pl-tog.on{color:#9FB7E6!important;border-color:#4A6A9A!important;background:rgba(95,168,232,.10)!important}
.pl-comp{display:flex;gap:14px;align-items:flex-start}.pl-tf{width:180px;height:180px;border-radius:8px;border:1px solid #23252A;flex:none}
.pl-gr{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center}.pl-grm{height:8px;border-radius:4px;background:#0B0B0D;overflow:hidden;direction:rtl}.pl-grm i{display:block;height:100%;width:0;background:linear-gradient(90deg,#EF6262,#E0B072);transition:width .05s}
` })); }
  let MXv = null;
  function mixerView(host, compact) {
    const row = h('div', { class: 'mx-row' + (compact ? ' compact' : '') }), fxBox = h('div', { class: 'mx-plug' }); host.append(compact ? row : h('div', { class: 'mx-ws' }, [row, h('aside', { class: 'mx-side' }, [U().panel(t('cpro.mx.buses'), [h('div', { class: 'col' }, [['geo', ['panduri', 'chonguri', 'doli', 'garmoni', 'duduki', 'salamuri']], ['voc', ['vocals']], ['perc', ['doli', 'drums']], ['vi', ['rhythm', 'melody', 'solo']]].map(([k, roles]) => h('button', { text: '+ ' + t('cpro.mx.' + k), onclick: () => S().tx(t('cpro.mx.' + k), () => { const b = S().addTrack({ kind: 'bus', name: t('cpro.mx.' + k) }); P().tracks.forEach(x => { if (x.id !== b.id && (roles.includes(x.role) || roles.includes(x.kind)) && (x.out || 'master') === 'master') S().setTrack(x.id, { out: b.id }); }); }) })).concat([h('button', { text: '+ ' + t('cpro.mx.rev'), onclick: () => S().tx(t('cpro.mx.rev'), () => { const b = S().addTrack({ kind: 'aux', name: 'Reverb Aux', fx: [{ id: C.uid('f'), type: 'reverb', on: true, p: Object.assign(C.clone(E().FX_DEF.reverb), { mix: 1 }) }] }); const sel = S().track(C.sel.track); if (sel && sel.id !== b.id) S().setTrack(sel.id, { sends: (sel.sends || []).concat([{ bus: b.id, db: -10 }]) }); }) }), h('button', { class: 'danger', text: t('cpro.mx.reset'), onclick: async () => { if (await U().confirm(t('cpro.mx.reset') + '?')) S().tx('Reset mix', () => P().tracks.forEach(x => S().setTrack(x.id, { vol: 0, pan: 0, mute: false, solo: false, trim: 0, fx: [], sends: [] }))); } })]))])])]));
    let strips = [];
    const paint = () => { row.innerHTML = ''; strips = allStrips().map(x => strip(x)).concat([strip(null, true)]); strips.forEach(s => row.append(s)); };
    const un = S().on(f => { if ((f.trk && !f.live) || f.all) paint(); }); paint(); repaint = () => { paint(); };
    return { frame() { strips.forEach(s => s._mtr && s._mtr()); }, destroy: un };
  }
  let repaint = () => {};
  C.ws.add('mixer', {
    mount(el) { mxCss(); const body = h('div', { class: 'mx-body' }); el.append(h('div', { class: 'mx-page' }, [h('div', { class: 'mx-head' }, [h('h1', { text: t('cpro.mx.title') }), h('span', { class: 'mut', text: t('cpro.mx.sub') })]), body])); MXv = mixerView(body, false); },
    unmount() { if (MXv) MXv.destroy(); MXv = null; }, frame() { if (MXv) MXv.frame(); },
    dock(host) { mxCss(); const b = h('div', { style: 'height:100%;overflow:auto;padding:6px' }); host.append(b); const v = mixerView(b, true); C.dockApi.set(host, { frame: () => v.frame(), unmount: () => v.destroy() }); }
  });
  function mxCss() { plCss(); if (document.getElementById('cpro-mx-css')) return; document.head.appendChild(h('style', { id: 'cpro-mx-css', text: `
.mx-page{position:absolute;inset:0;display:flex;flex-direction:column;background:#0C0D10}
.mx-head{display:flex;align-items:baseline;gap:12px;padding:10px 14px 8px;border-bottom:1px solid var(--line);background:#121317}.mx-head h1{margin:0;font-size:15px;font-weight:650;letter-spacing:-.01em}.mx-head .mut{font-size:11px}
.mx-body{flex:1;min-height:0;position:relative}
.mx-ws{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr) 330px}
.mx-row{display:flex;gap:2px;overflow-x:auto;overflow-y:hidden;padding:8px;align-items:stretch;min-height:0;height:100%;box-sizing:border-box;background:#0C0D10}
.mx-row.compact{height:auto;min-height:100%}
.mx-strip{width:96px;flex:none;background:linear-gradient(#18191D,#141518);border:1px solid #23252A;border-radius:6px;display:flex;flex-direction:column;gap:6px;padding:6px 5px 0;font-size:10.5px;min-height:0;overflow:hidden}
.mx-strip.master{width:150px;background:linear-gradient(#1E1A15,#16130F);border-color:#4A3A2A;margin-left:10px;position:sticky;right:0;box-shadow:-12px 0 18px rgba(0,0,0,.45)}
.mx-strip>*{flex:none}.mx-strip>.mx-fader{flex:1 1 0;min-height:90px;overflow:hidden}.mx-sec{display:flex;flex-direction:column;gap:2px;flex:none;box-sizing:border-box;min-height:0;overflow:hidden}.mx-sec.io{height:58px}.mx-sec.ins{height:112px}.mx-sec.snd{height:76px;overflow-y:auto;border-top:1px solid #2A2C32;padding-top:4px}.mx-sec .mx-sl{flex:none}.mx-strip>.mx-knobs{flex:none;height:50px}.mx-strip>.mx-btns{flex:none;height:20px;flex-wrap:nowrap}.mx-strip>.mx-btns button{flex:1 1 0;min-width:0;padding:0!important;font-size:9.5px}.mx-strip>.mx-auto{flex:none;height:22px}.mx-strip>.mx-read{flex:none;height:16px}.mx-strip>.mx-plate{flex:none;height:26px;box-sizing:border-box}.mx-in{height:18px;box-sizing:border-box;line-height:13px}.mx-sec.snd .mx-lufs{gap:2px}.mx-sec.snd .mx-lufs div{padding:1px 4px}.mx-sl{font-size:8.5px;letter-spacing:.09em;text-transform:uppercase;color:#7C7D86;padding:0 2px}
.mx-strip select{width:100%;min-height:19px!important;padding:0 3px!important;font-size:10px!important;background:#0F1013!important;border-color:#2A2C31!important;border-radius:3px!important}
.mx-in{font-size:10px;color:#A1A1AA;background:#0F1013;border:1px solid #23252A;border-radius:3px;padding:2px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mx-slots{display:flex;flex-direction:column;gap:2px}
.mx-slot{display:flex;align-items:stretch;height:18px;border-radius:3px;background:#22242A;border:1px solid #2D2F35;overflow:hidden;min-width:0}
.mx-slot button{border:0!important;border-radius:0!important;background:transparent!important;min-height:0!important;padding:0 3px!important;font-size:9.5px;color:#D4D4D8}
.mx-slot .nm{flex:1;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#9FD3B6}.mx-slot.byp .nm{color:#6E6F76;text-decoration:line-through}.mx-slot .pw{color:#45CB8A;width:15px}.mx-slot.byp .pw{color:#55565C}
.mx-slot .x{width:14px;color:#77787F}.mx-slot .x:hover{color:#EF6262}.mx-slot.sel{border-color:var(--c);box-shadow:inset 0 0 0 1px rgba(216,165,115,.4)}
.mx-slot.send .nm{color:#9CB8E8;flex:0 1 auto;max-width:36px}.mx-slot.send input{flex:1;min-width:0;height:16px;margin:0 2px}
.mx-slot.empty{justify-content:center;align-items:center;background:#15161A;border-style:dashed;border-color:#26282D;color:#6E6F76;font-size:11px;padding:0;min-height:0!important;cursor:pointer}.mx-slot.empty:disabled{cursor:default;opacity:.5}.mx-slot.empty:not(:disabled):hover{color:var(--c2);border-color:var(--c)}
.mx-knobs{display:flex;justify-content:space-around;gap:2px}
.mx-kb{display:flex;flex-direction:column;align-items:center;gap:0}.mx-knob{width:30px;height:30px;cursor:ns-resize;outline:none;border-radius:50%}.mx-knob:focus-visible{box-shadow:0 0 0 2px var(--c)}.mx-kl{font-size:8.5px;color:#7C7D86;text-transform:uppercase;letter-spacing:.06em}.mx-kv{font:500 9.5px var(--mono);color:#D4D4D8}
.mx-btns{display:flex;justify-content:center;gap:2px;flex-wrap:wrap}
.mx-b{min-height:18px!important;height:18px;min-width:19px;padding:0 3px!important;font:700 9.5px var(--mono)!important;border-radius:3px!important;background:#24262C!important;border:1px solid #33353B!important;color:#A1A1AA!important}
.mx-b.m.on{background:#C9A13B!important;color:#1A1405!important;border-color:#C9A13B!important}.mx-b.s.on{background:#45CB8A!important;color:#06140D!important;border-color:#45CB8A!important}.mx-b.r.on{background:#EF6262!important;color:#1A0606!important;border-color:#EF6262!important}.mx-b.i.on{background:#5FA8E8!important;color:#06101A!important;border-color:#5FA8E8!important}
.mx-auto{font-size:9.5px!important}.mx-auto.hot{color:#EF8A8A!important;border-color:#6B2E2E!important}
.mx-fader{flex:1;min-height:120px;display:grid;grid-template-columns:22px 22px 1fr;gap:3px;padding:8px 2px 4px;position:relative}
.mx-strip.master .mx-fader{grid-template-columns:24px 26px 1fr}
.mx-scale{position:relative;margin:6px 0 0}.mx-scale span{position:absolute;right:0;transform:translateY(-50%);font:9px var(--mono);color:#6E6F76}
.mx-ftrack{position:relative;margin-top:6px;cursor:pointer;touch-action:none}.mx-slit{position:absolute;left:50%;top:0;bottom:0;width:4px;margin-left:-2px;border-radius:2px;background:#050506;box-shadow:inset 0 1px 2px #000,0 1px 0 rgba(255,255,255,.04)}
.mx-cap{position:absolute;left:50%;width:22px;height:34px;margin:-17px 0 0 -11px;border-radius:3px;background:linear-gradient(#5C5E66,#3A3C42 45%,#2A2B30 50%,#3A3C42 55%,#24252A);border:1px solid #111;box-shadow:0 3px 6px rgba(0,0,0,.6);cursor:grab;outline:none}
.mx-cap::after{content:'';position:absolute;left:3px;right:3px;top:50%;height:2px;margin-top:-1px;background:var(--tc,#D8A573);border-radius:1px}.mx-cap:focus-visible{box-shadow:0 0 0 2px var(--c)}.mx-cap:active{cursor:grabbing}
.mx-mw{position:relative;min-height:0}.mx-meter{position:absolute;inset:0;width:100%;height:100%;display:block;border-radius:2px;cursor:pointer}
.mx-read{display:flex;justify-content:space-between;gap:2px;padding:0 2px}.mx-db{font-size:10px;color:#F4F4F5;background:#0B0B0D;border-radius:3px;padding:1px 4px;min-width:30px;text-align:center}.mx-pk{font-size:10px;color:#8A8A93;background:#0B0B0D;border-radius:3px;padding:1px 4px;min-width:30px;text-align:center}.mx-pk.clip{color:#fff;background:#B23B3B}
.mx-lufs{display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:0 2px}.mx-lufs div{display:flex;flex-direction:column;background:#0B0B0D;border-radius:3px;padding:3px 5px}.mx-lufs span{font-size:8px;color:#7C7D86;letter-spacing:.05em}.mx-lufs b{font-size:12px;color:#F4F4F5;font-weight:600}
.mx-plate{margin:0 -5px;padding:6px 4px;background:color-mix(in srgb,var(--tc) 72%,#000);color:#0B0B0D;font-weight:700;font-size:10.5px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mx-plate span{display:block;overflow:hidden;text-overflow:ellipsis}
.mx-side{border-left:1px solid var(--line);background:#111215;overflow:auto;padding:10px;display:flex;flex-direction:column;gap:10px}.mx-side>*{flex:none}
.mx-plugwin{border:1px solid #33353B;border-radius:9px;background:#17181C;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.35)}.mx-plughd{display:flex;align-items:center;gap:8px;padding:7px 10px;background:linear-gradient(#24262C,#1C1D22);border-bottom:1px solid #2D2F35}
.mx-plug{padding:10px;display:flex;flex-direction:column;gap:8px}
` })); }

  /* ================= Virtual Panduri / Sampler ================= */
  let SMparts = [];
  function neck(host) {
    const melody = () => (P().tracks.find(x => x.kind === 'melody') || { id: 'master' }).id;
    const n = C.neck(host, { height: 170, coverage: true, onPick: (s, f) => { n.show({ chosen: [{ s, f }], cand: PD.theory.positions(PD.theory.midi(s, f)).filter(p => p.s !== s || p.f !== f) }); C.vi.note(E().ctx, E().dest(melody()), { s, f, vel: .8, dur: 2 }); U().toast(PD.instrument.profile.strings[s - 1].label + ' · ' + f + ' · ' + PD.theory.name(PD.theory.midi(s, f)), { ms: 900 }); } });
    return { frame() {}, mark() { n.mark(); }, destroy() { n.destroy(); } };
  }
  function engineParams() {
    const V = C.vi, p = V.params, sl = (label, k, min, max, step, unit) => { const r = h('input', { type: 'range', min, max, step, value: p[k] }), o = h('span', { class: 'mono', text: p[k] + (unit || '') }); r.oninput = () => { V.set(k, +r.value); o.textContent = r.value + (unit || ''); }; return h('label', { class: 'cpr-f' }, [h('span', { text: label }), h('div', { class: 'row' }, [r, o])]); };
    const st = (label, s, note) => h('div', { class: 'row', style: 'padding:4px 0;border-bottom:1px solid #222226' }, [h('span', { style: 'flex:1', text: label }), h('span', { class: 'cpr-badge ' + (s === 'IMPLEMENTED' ? 'man' : s === 'PARTIAL' ? 'demo' : 'mic'), text: s, 'data-tip': note || '' })]);
    const own = PD.samples ? PD.samples.list : [];
    const said = h('div', { class: 'cpr-note', style: 'line-height:1.55' }, [h('div', { text: t('cpro.vi.say1') }), h('div', { text: own.some(x => x.vlo != null || x.dyn !== 'mf') ? t('cpro.vi.sayVelOwn') : t('cpro.vi.sayVel') }), h('div', { text: own.length ? t('cpro.vi.sayRROwn') : t('cpro.vi.sayRR') }), h('div', { text: t('cpro.vi.sayRel') }), h('div', { class: 'mut', text: t('cpro.vi.sayDiag') })]);
    C.viStatus = () => [['Multi-sampling (string · fret)', 'IMPLEMENTED', '54 + own'], ['Velocity layers', own.some(x => x.vlo != null || x.dyn !== 'mf') ? 'IMPLEMENTED' : 'PARTIAL'], ['Round robin', own.length ? 'IMPLEMENTED' : 'PARTIAL'], ['ADSR envelope', 'IMPLEMENTED'], ['Voice management · polyphony · string choke', 'IMPLEMENTED'], ['Articulation switching', 'IMPLEMENTED'], ['String selection', 'IMPLEMENTED'], ['Humanization', 'IMPLEMENTED'], ['Release samples', 'PARTIAL'], ['Sample preloading', 'IMPLEMENTED']];
    return U().panel(t('cpro.sm.engine'), [said,
      sl('Attack ms', 'attack', 0, 80, 1), sl('Decay ms', 'decay', 0, 2000, 10), sl('Sustain', 'sustain', 0, 1, .01), sl('Release ms', 'release', 10, 2000, 10), sl('Polyphony', 'poly', 4, 64, 1), sl(ka() ? '↓ სიმებს შორის ms' : '↓ spread ms', 'spreadDown', 0, 40, 1), sl(ka() ? '↑ სიმებს შორის ms' : '↑ spread ms', 'spreadUp', 0, 40, 1), sl('Humanize ± ms', 'humanize', 0, 25, 1), sl('Velocity curve', 'velCurve', .5, 3, .05), sl('Gain dB', 'gain', -24, 12, .5), sl(ka() ? 'სიკაშკაშე' : 'Brightness', 'bright', .3, 2, .05), h('button', { text: 'Reset', onclick: () => { V.reset(); U().go('arrange'); U().go('sampler'); } })]);
  }
  function sampleManager() {
    const body = h('div', { style: 'max-height:380px;overflow:auto' }), drop = h('div', { class: 'cpr-note', style: 'text-align:center;border-style:dashed;padding:18px', text: (ka() ? 'ჩააგდე WAV / FLAC აქ (რამდენიმეც)' : 'Drop WAV / FLAC here (several at once)') });
    const imp = async fs => { let n = 0; for (const f of fs) { if (!/\.(wav|wave|flac|aif|aiff)$/i.test(f.name)) continue; const it = await PD.samples.add(f); if (it) n++; else await PD.samples.add(f, { art: 'pluck', s: 1, f: 0, dyn: 'mf' }); } U().toast((ka() ? 'იმპორტირდა: ' : 'Imported: ') + fs.length); paint(); };
    drop.ondragover = e => { e.preventDefault(); drop.style.borderColor = '#D7A574'; }; drop.ondragleave = () => { drop.style.borderColor = ''; }; drop.ondrop = e => { e.preventDefault(); drop.style.borderColor = ''; imp([...e.dataTransfer.files]); };
    const paint = () => { body.innerHTML = ''; const L2 = PD.samples ? PD.samples.list : [], up = (it, patch) => { PD.samples.update(it.id, patch); paint(); };
      if (!L2.length) { body.append(h('p', { class: 'mut', text: ka() ? 'საკუთარი სემპლები ჯერ არ არის — ჩაშენებული ჩანაწერები უკრავს.' : 'No own samples yet — the built-in recordings play.' })); return; }
      const tb = h('table', { class: 'cpr-tbl' }, [h('tr', {}, [ka() ? 'ფაილი' : 'File', ka() ? 'სიმი' : 'String', ka() ? 'ლადი' : 'Fret', ka() ? 'ნოტი' : 'Note', 'Root', 'Art.', 'Vel lo', 'Vel hi', 'RR', 'Gain', 'Start', 'End', 'Loop', 'Rel', ''].map(x => h('th', { text: x })))]);
      L2.forEach(it => { const n = (v, k, w, mn, mx) => { const i = U().num(v == null ? '' : v, { min: mn, max: mx }); i.style.width = (w || 50) + 'px'; i.onchange = () => up(it, { [k]: i.value === '' ? null : +i.value }); return i; };
        tb.append(h('tr', {}, [h('td', { style: 'max-width:160px;overflow:hidden;text-overflow:ellipsis', text: it.name }), h('td', {}, [U().sel([[1, 'A'], [2, 'C♯'], [3, 'E']], it.s, v => up(it, { s: +v }))]), h('td', {}, [n(it.f, 'f', 44, 0, 17)]), h('td', { class: 'mono', text: it.s ? PD.theory.name(PD.theory.midi(it.s, it.f || 0)) : '—' }), h('td', {}, [n(it.root != null ? it.root : (it.s ? Math.round(PD.theory.midi(it.s, it.f || 0)) : null), 'root', 46, 0, 127)]),
          h('td', {}, [U().sel(['pluck', 'down', 'up', 'mute', 'ghost', 'trem', 'chord'].map(a => [a, a]), it.art, v => up(it, { art: v }))]), h('td', {}, [n(it.vlo, 'vlo', 44, 0, 127)]), h('td', {}, [n(it.vhi, 'vhi', 44, 0, 127)]), h('td', {}, [n(it.take, 'take', 40, 1, 32)]), h('td', {}, [n(it.gainDb || 0, 'gainDb', 46, -24, 24)]), h('td', {}, [n(it.trim || 0, 'trim', 54, 0, 30)]), h('td', {}, [n(it.end, 'end', 54, 0, 60)]),
          h('td', {}, [n(it.loopS, 'loopS', 46, 0, 60), n(it.loopE, 'loopE', 46, 0, 60)]), h('td', {}, [(() => { const c = h('input', { type: 'checkbox' }); c.checked = !!it.release; c.onchange = () => up(it, { release: c.checked }); return c; })()]), h('td', {}, [h('button', { text: '▶', onclick: () => PD.samples.play(it.id) }), h('button', { text: '✕', onclick: () => { PD.samples.remove(it.id); paint(); } })])])); });
      body.append(tb); };
    paint();
    return U().panel(t('cpro.sm.lib'), [h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('button', { class: 'pri', text: t('cpro.sm.import'), onclick: async () => imp(await U().pickFile('.wav,.wave,.flac,.aif,.aiff,audio/wav,audio/flac', true)) }), h('button', { text: t('cpro.sm.manifest'), onclick: () => U().download(JSON.stringify(C.vi.manifest(), null, 2), 'panduri-samples.manifest.json', 'application/json') })]), drop, h('small', { class: 'mut', text: t('cpro.sm.naming') }), body]);
  }
  function missingPanel() {
    const M = C.vi.missing(), by = {}; M.forEach(x => { (by[x.art] = by[x.art] || []).push(x); });
    const rows = Object.keys(by).map(a => h('div', { class: 'row', style: 'padding:3px 0;border-bottom:1px solid #222226;align-items:flex-start' }, [h('b', { style: 'width:70px', text: a }), h('span', { class: 'mut', style: 'flex:1;font-size:11px', text: by[a].length + ' · ' + [1, 2, 3].map(s => PD.instrument.profile.strings[s - 1].label + ': ' + by[a].filter(x => x.s === s).map(x => x.f).join(',')).join(' · ') })]));
    const csv = 'string,fret,note,articulation\n' + M.map(x => PD.instrument.profile.strings[x.s - 1].label + ',' + x.f + ',' + x.note + ',' + x.art).join('\n');
    const ch = C.vi.chordCoverage();
    return U().panel(t('cpro.sm.missing'), [h('div', { class: 'cpr-note', text: t('cpro.sm.bank') }), h('div', { class: 'cpr-note warn', text: t('cpro.sm.approx') }), ...rows, h('div', { class: 'mut', text: (ka() ? 'აკორდის ჩანაწერები: ' : 'Chord recordings: ') + ch.shapes.join(' · ') }), h('button', { text: 'CSV', onclick: () => U().download(csv, 'panduri-missing-samples.csv', 'text/csv') })]);
  }
  /* the instruments: PANDURI VI plays real recordings; the others are listed with their state and never play a stand-in sound */
  const INSTR = [['panduri', 'PANDURI VI', 'PANDURI VI'], ['chonguri', 'ჩონგური VI', 'Chonguri VI'], ['doli', 'დოლი VI', 'Doli VI'], ['garmoni', 'გარმონი VI', 'Garmoni VI'], ['salamuri', 'სალამური VI', 'Salamuri VI'], ['duduki', 'დუდუკი VI', 'Duduki VI']];
  C.instruments = () => INSTR.map(([k, ka2, en]) => { const own = k === 'panduri' && PD.samples ? PD.samples.list.length : 0, bank = k === 'panduri' ? C.vi.bankReady() : null; return { k, name: ka() ? ka2 : en, ready: k === 'panduri', bank, own, state: k === 'panduri' ? 'ready' : 'none' }; });
  let SMed = null;
  C.ws.add('sampler', {
    mount(el) {
      if (!document.getElementById('cpr-vi-css')) document.head.append(h('style', { id: 'cpr-vi-css', text: `.vi-list{display:flex;gap:4px}.vi-list button{display:inline-flex;align-items:center;gap:7px}.vi-list button i{width:7px;height:7px;border-radius:50%;background:#55565C}.vi-list button.ready i{background:#45CB8A}
.vi-none{max-width:620px;margin:48px auto;padding:0 20px;display:flex;flex-direction:column;gap:12px}.vi-none h2{margin:0;font-size:22px;letter-spacing:-.02em}.vi-none .st{display:inline-flex;align-self:flex-start;gap:8px;align-items:center;padding:5px 12px;border-radius:999px;border:1px dashed #55565C;color:#A1A1AA;font-size:12px}.vi-none p{margin:0;color:#A1A1AA;line-height:1.6}
.vi-arts{display:flex;flex-wrap:wrap;gap:4px;padding:10px 12px 6px}.vi-kb{padding:4px 12px 12px}.vi-neck{padding:10px 12px 4px 0}` }));
      const cur = PD.store.get('cpro.vi.sel', 'panduri'), list = C.instruments(), me = list.find(x => x.k === cur) || list[0];
      const pick = h('div', { class: 'vi-list', role: 'tablist' }, list.map(x => h('button', { type: 'button', role: 'tab', class: (x.ready ? 'ready' : '') + (x.k === me.k ? ' on' : ''), 'aria-selected': String(x.k === me.k), 'data-tip': x.ready ? (ka() ? 'რეალური ჩანაწერები: ' : 'Real recordings: ') + x.bank.ok + '/' + x.bank.n + (x.own ? ' + ' + x.own + (ka() ? ' შენი' : ' own') : '') : (ka() ? 'ჩანაწერები ჯერ არ არის — ხმა არ ჟღერს' : 'No recordings yet — it does not sound'), onclick: () => { PD.store.set('cpro.vi.sel', x.k); U().go('sampler', true); } }, [h('i'), h('span', { text: x.name })])));
      const bar = [h('span', { class: 'cpe-t', text: ka() ? 'ინსტრუმენტები' : 'Instruments' }), pick];
      if (!me.ready) {
        SMed = U().editor(el, { id: 'vi-none', bar, main: h('div', { style: 'position:absolute;inset:0;overflow:auto' }, [h('div', { class: 'vi-none' }, [h('h2', { text: me.name }), h('span', { class: 'st', text: ka() ? '○ ჩანაწერები ჯერ არ არის' : '○ No recordings yet' }),
          h('p', { text: ka() ? 'ეს ინსტრუმენტი ჯერ არ ჟღერს და ტრეკზე მისი არჩევა ჯერ შეუძლებელია. ხელოვნური ან სხვა ინსტრუმენტის ხმა მის ნაცვლად არ ჩაირთვება.' : 'This instrument does not sound yet and cannot be chosen for a track yet. No synthetic or other instrument\'s sound plays in its place.' }),
          h('p', { text: ka() ? 'მის ჩასართავად საჭიროა შენი სტუდიური ჩანაწერები. ამ ინსტრუმენტისთვის ჩანაწერების მიღება და დანიშვნა (ნოტები, დარტყმები, Velocity, არტიკულაციები) ჯერ არ არის აწყობილი — დღეს ეს მხოლოდ PANDURI VI-ს აქვს.' : 'It needs your studio recordings. Taking in and mapping recordings for this instrument (notes, strokes, velocity, articulations) is not built yet — today only PANDURI VI has it.' })])]) });
        return;
      }
      const nb = h('div', { class: 'vi-neck' });
      const arts = h('div', { class: 'vi-arts' }, ['d', 'u', 'D', 'U', 't', 'f', 'x', 'g', 'tr', 'r'].map(k => h('button', { type: 'button', text: C.STROKES[k].sym + ' ' + (ka() ? C.STROKES[k].ka : C.STROKES[k].en), style: C.STROKES[k].acc ? 'color:#FF8A82' : '', onclick: () => C.ed.audition({ type: 'rhythm', k, tb: 'abs', s: 0, d: k === 'tr' ? 1 : .45, vel: 100, trackId: (P().tracks.find(x => x.kind === 'rhythm') || { id: 'master' }).id }) })));
      const kb = h('div', { class: 'vi-kb' }, [U().keyboard(48, 84, null, (n, on, v) => { if (on) C.vi.note(E().ctx, E().dest((P().tracks.find(x => x.kind === 'melody') || { id: 'master' }).id), { m: n, vel: (v || 100) / 127, dur: 2 }); })]);
      const ep = engineParams(); ep._open = true;
      SMed = U().editor(el, { id: 'vi', w: 340, bar: bar.concat([h('span', { class: 'cpe-sep' }), h('span', { class: 'cpe-i', text: 'PANDURI VI ' + me.bank.ok + '/' + me.bank.n + (me.own ? ' · ' + me.own + (ka() ? ' შენი' : ' own') : '') })]),
        main: U().stack('vi', [{ k: 'neck', title: t('cpro.sm.neck') + ' — ' + (ka() ? 'მწვანე: შენი ჩანაწერი · სპილენძისფერი: ჩაშენებული · წითელი: არ არის' : 'green: yours · copper: built in · red: none'), el: nb, h: 'auto' }, { k: 'art', title: ka() ? 'არტიკულაცია და დაკვრა (აკორდი: Playhead-ზე მყოფი)' : 'Articulation and playing (chord: the one at the playhead)', el: h('div', {}, [arts, kb]), h: 'auto' }, { k: 'lib', title: t('cpro.sm.lib'), el: h('div', { style: 'padding:10px 12px;display:flex;flex-direction:column;gap:8px' }, [...sampleManager().querySelector(':scope > .bd').childNodes]), fill: true, scroll: true }]),
        side: [ep, missingPanel()] });
      SMparts = [neck(nb)];
    },
    unmount() { if (SMed) SMed.unmount(); SMed = null; SMparts.forEach(p => p.destroy && p.destroy()); SMparts = []; }, frame() { SMparts.forEach(p => p.frame()); }
  });

  /* ================= Settings ================= */
  const LEGACY_SET = {
    mount(el) {
      const page = h('div', { class: 'cpr-page' }); el.append(page); const M = C.midi, A = PD.store.get('cpro.audio', {}), saveA = (k, v) => { const o = PD.store.get('cpro.audio', {}); o[k] = v; PD.store.set('cpro.audio', o); };
      // MIDI input
      const devSel = h('div'), monBox = h('div', { class: 'mono', style: 'font-size:10.5px;max-height:200px;overflow:auto;white-space:pre;color:#9A9AA3' });
      const paintDev = () => { devSel.innerHTML = ''; const d = M.devices(); devSel.append(h('div', { class: 'row' }, [h('span', { class: 'cpr-led' + (d.on ? ' on' : '') }), h('b', { text: d.on ? (d.inputs.length ? d.inputs.map(x => x.name + (x.state === 'connected' ? '' : ' (' + x.state + ')')).join(', ') : (ka() ? 'მოწყობილობა ვერ მოიძებნა' : 'No device found')) : (ka() ? 'არ არის დაკავშირებული' : 'Not connected') }), h('span', { class: 'sp' }), h('button', { text: d.on ? t('cpro.set.reconnect') : t('cpro.rh.connect'), onclick: async () => { try { await M.connect(); } catch (e) { U().toast(ka() ? 'Web MIDI მიუწვდომელია' : 'Web MIDI is not available'); } paintDev(); } })]),
        h('div', { class: 'cpr-fr' }, [U().field(t('cpro.set.device'), U().sel([['all', t('cpro.set.all')]].concat(d.inputs.map(x => [x.id, x.name])), M.cfg.input, v => M.setCfg('input', v))), U().field(t('cpro.set.out'), U().sel([['', '—']].concat(d.outputs.map(x => [x.id, x.name])), M.cfg.output || '', v => M.setCfg('output', v || null))), U().field(t('cpro.set.ch'), U().sel([[0, t('cpro.set.omni')]].concat(Array.from({ length: 16 }, (_, i) => [i + 1, String(i + 1)])), M.cfg.channel, v => M.setCfg('channel', +v))),
          U().field('Mode', U().sel([['rhythm', ka() ? 'რითმი' : 'Rhythm'], ['chord', ka() ? 'აკორდი' : 'Chord'], ['melody', ka() ? 'მელოდია' : 'Melody'], ['play', ka() ? 'მხოლოდ დაკვრა' : 'Play only']], M.cfg.mode, v => M.setCfg('mode', v))), U().field(t('cpro.set.curve'), U().sel([['linear', 'Linear'], ['soft', 'Soft'], ['hard', 'Hard'], ['fixed', 'Fixed']], M.cfg.curve, v => M.setCfg('curve', v))), U().field(t('cpro.set.lat'), U().num(M.cfg.latency, { on: v => M.setCfg('latency', v || 0) })), U().field(t('cpro.set.oct'), U().num(M.cfg.octave, { min: -3, max: 3, on: v => M.setCfg('octave', C.clamp(Math.round(v), -3, 3)) })), U().field(t('cpro.set.trans'), U().num(M.cfg.transpose, { min: -24, max: 24, on: v => M.setCfg('transpose', C.clamp(Math.round(v), -24, 24)) }))]),
        h('div', { class: 'row', style: 'gap:14px' }, [(() => { const c = h('input', { type: 'checkbox' }); c.checked = M.cfg.enabled; c.onchange = () => M.setCfg('enabled', c.checked); return h('label', { class: 'row' }, [c, h('span', { text: t('cpro.set.enable') })]); })(), (() => { const c = h('input', { type: 'checkbox' }); c.checked = M.cfg.thru; c.onchange = () => M.setCfg('thru', c.checked); return h('label', { class: 'row' }, [c, h('span', { text: t('cpro.set.thru') })]); })()])); };
      paintDev(); const unM = M.on(k => { if (k === 'devices') paintDev(); if (k === 'activity') monBox.textContent = M.monitor.slice(-40).reverse().map(x => (x.ts / 1000).toFixed(3) + '  ' + x.type.padEnd(9) + ' ' + String(x.d1).padStart(3) + ' ' + String(x.d2).padStart(3) + '  ch' + x.ch + '  ' + x.dev).join('\n'); if (k === 'learned' || k === 'map' || k === 'learn') paintLearn(); });
      // MIDI learn
      const learnBox = h('div'); const paintLearn = () => { learnBox.innerHTML = ''; const tb = h('table', { class: 'cpr-tbl' }, [h('tr', {}, [ka() ? 'მოქმედება' : 'Action', 'MIDI', ''].map(x => h('th', { text: x })))]);
        M.ACTIONS.forEach(a => { const K = C.STROKES[a] || {}, lab = a[0] === 's' && a.length === 2 ? (ka() ? 'სიმი ' : 'String ') + a[1] + ' (' + PD.instrument.profile.strings[+a[1] - 1].label + ')' : (K.sym || a) + '  ' + (ka() ? K.ka : K.en); tb.append(h('tr', {}, [h('td', { text: lab }), h('td', { class: 'mono', text: M.map[a] != null ? PD.theory.name(M.map[a]) + ' · ' + M.map[a] : '—' }), h('td', {}, [h('button', { class: M.learning === a ? 'on' : '', text: M.learning === a ? t('cpro.set.learning') : t('cpro.set.learnBtn'), onclick: () => M.learning === a ? M.cancelLearn() : M.learn(a) })])])); });
        M.TRANSPORT.forEach(a => tb.append(h('tr', {}, [h('td', { text: 'Transport · ' + a }), h('td', { class: 'mono', text: M.learnMap[a] ? M.learnMap[a].t + ' ' + M.learnMap[a].n + (M.learnMap[a].ch ? ' ch' + M.learnMap[a].ch : '') : '—' }), h('td', {}, [h('button', { class: M.learning === a ? 'on' : '', text: M.learning === a ? t('cpro.set.learning') : t('cpro.set.learnBtn'), onclick: () => M.learning === a ? M.cancelLearn() : M.learn(a) })])])));
        const pres = M.presets(), psel = U().sel([['', t('cpro.set.preset')]].concat(Object.keys(pres).map(k => [k, k])), '', v => v && M.loadPreset(v));
        learnBox.append(tb, h('div', { class: 'row', style: 'flex-wrap:wrap' }, [psel, h('button', { text: t('cpro.set.savePreset'), onclick: async () => { const n = await U().prompt(t('cpro.set.preset'), ''); if (n) M.savePreset(n); } }), h('button', { text: t('cpro.set.resetMap'), onclick: () => M.resetMap() }), h('button', { text: ka() ? 'ექსპორტი' : 'Export', onclick: () => U().download(JSON.stringify({ map: M.map, learn: M.learnMap }, null, 2), 'panduri-midi-map.json', 'application/json') }), h('button', { text: ka() ? 'იმპორტი' : 'Import', onclick: async () => { const [f] = await U().pickFile('.json'); if (!f) return; try { const j = JSON.parse(await f.text()); Object.keys(j.map || {}).forEach(k => M.setMap(k, j.map[k])); } catch (_) { U().toast(t('cpro.pkg.bad')); } } })])); };
      paintLearn();
      // audio
      const audBox = h('div', { class: 'col' }), inMeter = h('div', { style: 'height:8px;background:#222;border-radius:4px;overflow:hidden' }, [h('i', { style: 'display:block;height:100%;background:#30D158;width:0' })]);
      const paintA = async () => { audBox.innerHTML = ''; const d = await E().inputs(), c = E().ctx;
        audBox.append(h('div', { class: 'cpr-fr' }, [U().field(t('cpro.set.inDev'), U().sel([['', ka() ? 'სისტემის ნაგულისხმევი' : 'System default']].concat(d.in.map(x => [x.deviceId, x.label || x.deviceId.slice(0, 8)])), A.input || '', v => { saveA('input', v || null); E().closeInput(); })), U().field(t('cpro.set.inCh'), U().sel([[0, '1 (L)'], [1, '2 (R)'], ['st', 'Stereo 1+2']], A.inStereo ? 'st' : (A.inChannel || 0), v => { saveA('inStereo', v === 'st'); saveA('inChannel', v === 'st' ? 0 : +v); E().closeInput(); })),
          U().field(t('cpro.set.outDev'), U().sel([['', ka() ? 'სისტემის ნაგულისხმევი' : 'System default']].concat(d.out.map(x => [x.deviceId, x.label || x.deviceId.slice(0, 8)])), A.sink || '', async v => { try { await E().setSink(v); U().toast('✓'); } catch (e) { U().toast(ka() ? 'გამოსავლის არჩევა აქ მიუწვდომელია' : 'Output selection is not available here'); } })),
          U().field(t('cpro.set.sr'), U().sel([['', (ka() ? 'ნაგულისხმევი · ' : 'Default · ') + c.sampleRate + ' Hz'], [44100, '44.1 kHz'], [48000, '48 kHz'], [96000, '96 kHz']], A.sr || '', v => { saveA('sr', v ? +v : null); E().reopen(); paintA(); })), U().field(t('cpro.set.buf'), U().sel([['interactive', 'Interactive (low)'], ['balanced', 'Balanced'], ['playback', 'Playback (safe)']], A.latency || 'interactive', v => { saveA('latency', v); E().reopen(); paintA(); })), U().field(t('cpro.set.inLat'), U().num(A.inLatency || 0, { on: v => saveA('inLatency', v || 0) }))]),
          h('div', { class: 'mono mut', text: c.sampleRate + ' Hz · base ' + Math.round((c.baseLatency || 0) * 1000) + ' ms · out ' + Math.round((c.outputLatency || 0) * 1000) + ' ms · ' + c.state }),
          h('div', { class: 'row' }, [h('button', { text: t('cpro.set.open'), onclick: async () => { try { await E().openInput(); U().toast('✓'); } catch (e) { U().toast(ka() ? 'მიკროფონზე წვდომა არ არის' : 'No access to the microphone'); } } }), inMeter, h('button', { text: t('cpro.set.calib'), onclick: async () => { try { const r = await E().calibrate(); saveA('inLatency', r.ms); U().toast(t('cpro.set.calibOk', r)); paintA(); } catch (e) { U().toast(t('cpro.set.noLoop'), { ms: 5000 }); } } })]), h('small', { class: 'mut', text: t('cpro.set.calibD') }), h('div', { class: 'cpr-note', text: t('cpro.set.monSafe') })); };
      paintA(); const it = setInterval(() => { const v = E().inputLevel(); inMeter.firstChild.style.width = (C.clamp((v + 60) / 60, 0, 1) * 100) + '%'; }, 80);
      // shortcuts
      const keyBox = h('div'), q = h('input', { type: 'search', placeholder: t('cpro.k.search') }); const paintK = () => { keyBox.innerHTML = ''; const b = C.keys.bindings(), qq = q.value.toLowerCase(), tb = h('table', { class: 'cpr-tbl' }, [h('tr', {}, [ka() ? 'ბრძანება' : 'Command', ka() ? 'კატეგორია' : 'Category', 'Shortcut', ''].map(x => h('th', { text: x })))]);
        C.cmd.all().filter(d => !d.hidden && (!qq || (C.cmd.label(d) + ' ' + d.id + ' ' + U().keysOf(d.id)).toLowerCase().includes(qq))).forEach(d => tb.append(h('tr', {}, [h('td', { text: C.cmd.label(d) }), h('td', { class: 'dim', text: t('cpro.cat.' + d.cat) }), h('td', { class: 'mono cu', text: U().keysOf(d.id) || '—' }), h('td', {}, [h('button', { text: ka() ? 'შეცვლა' : 'Reassign', onclick: async () => { U().toast(t('cpro.k.press'), { ms: 4000 }); const k = await U().captureKey(); if (!k) return; const other = C.keys.conflict(k, d.id); if (other && !await U().confirm(t('cpro.k.conflict', { k: U().keyText(k), c: C.cmd.label(C.cmd.get(other)) }))) return; if (other) C.keys.set(other, (b[other] || []).filter(x => x !== k)); C.keys.set(d.id, [k]); paintK(); } }), h('button', { text: t('cpro.k.clear'), onclick: () => { C.keys.set(d.id, []); paintK(); } })])]))); keyBox.append(tb); };
      q.oninput = paintK; paintK();
      const keysPanel = U().panel(t('cpro.set.keys'), [h('div', { class: 'row', style: 'flex-wrap:wrap' }, [q, U().field(t('cpro.k.preset'), U().sel([['default', t('cpro.p.default')], ['logic', t('cpro.p.logic')], ['fl', t('cpro.p.fl')], ['pt', t('cpro.p.pt')]], C.keys.preset, v => { C.keys.setPreset(v); paintK(); })), h('button', { text: t('cpro.k.reset'), onclick: () => { C.keys.reset(); paintK(); } }), h('button', { text: t('cpro.k.export'), onclick: () => U().download(JSON.stringify(C.keys.export(), null, 2), 'panduri-shortcuts.json', 'application/json') }), h('button', { text: t('cpro.k.import'), onclick: async () => { const [f] = await U().pickFile('.json'); if (!f) return; try { C.keys.import(JSON.parse(await f.text())); paintK(); } catch (e) { U().toast(t('cpro.pkg.bad')); } } })]), h('div', { style: 'max-height:420px;overflow:auto' }, [keyBox])]); keysPanel.id = 'cpr-keys';
      // VI and chords
      const P_ = P(), dv = h('input', { type: 'text', class: 'mono', value: (P_.prefs.defaultVoicing || [0, 0, 0]).join('-') }); dv.onchange = () => { const f = dv.value.split(/[-,\s]+/).map(Number); if (f.length === 3 && f.every(x => x >= 0 && x <= 17)) P_.prefs.defaultVoicing = f; };
      const viPanel = U().panel(t('cpro.set.vi'), [U().field(t('cpro.set.noChord'), U().sel(['silence', 'last', 'default'].map(k => [k, t('cpro.set.nc.' + k)]), P_.prefs.noChord || 'last', v => { P_.prefs.noChord = v; })), U().field(t('cpro.set.defV'), dv), U().field(t('cpro.set.countIn'), U().sel([[0, '0'], [1, '1'], [2, '2']], P_.prefs.countIn || 0, v => { P_.prefs.countIn = +v; })), U().field('Humanize (VI) ± ms', U().num(C.vi.params.humanize, { min: 0, max: 25, on: v => C.vi.set('humanize', C.clamp(v || 0, 0, 25)) })), h('small', { class: 'mut', text: t('cpro.set.lang') })]);
      page.append(h('h1', { text: t('cpro.set.title') }), h('div', { class: 'cpr-grid2e' }, [h('div', { class: 'col', style: 'gap:12px' }, [U().panel(t('cpro.set.midi'), [devSel]), U().panel(t('cpro.set.learn'), [learnBox]), U().panel(t('cpro.set.monitor'), [monBox])]), h('div', { class: 'col', style: 'gap:12px' }, [U().panel(t('cpro.set.audio'), [audBox]), keysPanel, viPanel])]));
      this._un = () => { unM(); clearInterval(it); };
      if (C._focusKeys) { setTimeout(() => keysPanel.scrollIntoView({ block: 'start' }), 60); C._focusKeys = false; }
    },
    unmount() { if (this._un) this._un(); }
  };
  /* ================= Settings: a window of its own, ten categories =================
     Only settings that change something: the existing audio, MIDI, shortcut and PANDURI VI panels, and the switches the engine
     already reads (count-in, take, auto-quantize, snap, follow, AI protection, rulers, global tracks). Measurements are shown as
     measurements, not as settings. */
  C.settingsUI = (host, cat) => {
    const tmp = h('div'), ctx = {}; LEGACY_SET.mount.call(ctx, tmp); const byT = {}; tmp.querySelectorAll('.cpr-panel').forEach(p => { byT[(p.querySelector(':scope > .hd .tag') || {}).textContent] = p; }); const pick = k => byT[t(k)] || null;
    const M = C.midi, L = U().layout, sel = (opts, v, on) => U().sel(opts, v, on), K = (ka2, en) => ka() ? ka2 : en;
    const items = [
      { k: 'general', icon: 'settings', label: 'General', desc: K('Creator Pro-ს საერთო ქცევა.', 'How Creator Pro behaves.'), build: el => { el.append(
        U().setRow(K('ენა', 'Language'), h('span', { class: 'mono', text: PD.i18n.lang.toUpperCase() }), K('Creator Pro აპის ენით საუბრობს; ენა აპის პარამეტრებში იცვლება.', 'Creator Pro speaks the app\'s language; change it in the app\'s settings.')),
        U().setRow(K('სამუშაო სივრცის განლაგება', 'Workspace layout'), h('button', { type: 'button', text: K('ნაგულისხმევზე დაბრუნება', 'Restore the default'), onclick: () => { U().layoutPreset('default'); U().toast('✓'); } }), K('პანელები, მათი ზომები და Timeline-ის ზოლები.', 'Panels, their sizes and the timeline rows.')),
        U().setRow(K('გაკვეთილის ეტაპები', 'Lesson steps'), h('span', { class: 'mut', text: K('ზედა ზოლში', 'In the title bar') })), h('div', { class: 'cpc-info' }, [h('span', { text: 'Build' }), h('b', { text: PD.BUILD || '—' }), h('span', { text: K('პროექტი', 'Project') }), h('b', { text: (P() && (P().meta.title.ka || P().meta.title.en)) || '—' })])); } },
      { k: 'audio', icon: 'wave', label: 'Audio', desc: K('მოწყობილობები, Sample Rate, Latency, შესავლის არხები — ის, რასაც ბრაუზერი და აპი რეალურად უჭერენ მხარს.', 'Devices, sample rate, latency, input channels — what the browser and the app really support.'), build: el => { const p = pick('cpro.set.audio'); if (p) el.append(p); } },
      { k: 'midi', icon: 'key', label: 'MIDI', desc: K('MIDI მოწყობილობები, MIDI Learn და მონიტორი.', 'MIDI devices, MIDI Learn and the monitor.'), build: el => { [pick('cpro.set.midi'), pick('cpro.set.learn'), pick('cpro.set.monitor')].forEach(p => p && el.append(p)); } },
      { k: 'rec', icon: 'rec', label: K('ჩაწერა', 'Recording'), desc: K('MIDI და ეკრანის კლავიშებით ჩაწერა.', 'Recording from MIDI and the keys on screen.'), build: el => { el.append(
        U().setRow('Count-in', sel([[0, K('არა', 'Off')], [1, K('1 ტაქტი', '1 bar')], [2, K('2 ტაქტი', '2 bars')]], M.cfg.countIn, v => M.setCfg('countIn', +v)), K('ჩაწერამდე მეტრონომი ითვლის.', 'The metronome counts before recording.')),
        U().setRow(K('Take რეჟიმი', 'Take mode'), sel([['overdub', K('დამატება (Overdub)', 'Overdub')], ['replace', K('ჩანაცვლება (Loop-ში)', 'Replace (in a loop)')]], M.cfg.take, v => M.setCfg('take', v))),
        U().setRow('Auto Quantize', sel([['', 'Off'], ['1/8', '1/8 · 50%'], ['1/16', '1/16 · 50%'], ['1/16f', '1/16 · 100%']], M.cfg.autoQ ? M.cfg.autoQ.grid + (M.cfg.autoQ.strength === 1 ? 'f' : '') : '', v => M.setCfg('autoQ', v ? { grid: v.replace('f', ''), strength: /f$/.test(v) ? 1 : .5 } : null)), K('ჩაწერილი ნოტები და დარტყმები ბადეს მიუახლოვდება; ორიგინალი დრო ინახება.', 'Recorded notes and strokes move toward the grid; the original timing is kept.')),
        U().setRow('MIDI Thru', U().toggle(M.cfg.thru, v => M.setCfg('thru', v)), K('ჩაწერისას PANDURI VI ჟღერს.', 'PANDURI VI sounds while you play.'))); } },
      { k: 'edit', icon: 'pen', label: K('რედაქტირება', 'Editing'), desc: K('ბადე, Playhead და AI-ის დაცვა.', 'Grid, playhead and AI protection.'), build: el => { const P_ = P(); el.append(
        U().setRow('Snap', sel(C.SNAPS.map(x => [x, x === 'off' ? 'Off' : x]), (P_ && P_.prefs.snap) || '1/16', v => { if (P_) { P_.prefs.snap = v; U().emit('snap'); } }), K('ამ პროექტის ბადე (იგივე, რაც Transport-ში).', 'This project\'s grid (the same as in the transport).')),
        U().setRow(K('Playhead-ის მიყოლა', 'Follow playhead'), U().toggle(L.follow, v => { L.follow = v; }), K('დაკვრისას Timeline თავად გადაიწევს.', 'The timeline scrolls itself while playing.')),
        U().setRow(K('ხელით შესწორებულის დაცვა', 'Protect hand edits'), U().toggle(!P_ || P_.prefs.protect !== false, v => { if (P_) P_.prefs.protect = v; }), K('AI ვერ ცვლის შენ მიერ შეცვლილ, ჩაწერილ ან დაბლოკილ მოვლენებს.', 'The AI never changes events you edited, recorded or locked.'))); } },
      { k: 'look', icon: 'eye', label: K('განლაგება და იერი', 'Layout & appearance'), desc: K('რა ჩანს Timeline-ზე.', 'What the timeline shows.'), build: el => { el.append(
        U().setRow(K('Ruler: დრო', 'Ruler: time'), U().toggle(L.rulerTime, v => { L.rulerTime = v; })), U().setRow(K('Ruler: ტაქტები', 'Ruler: bars'), U().toggle(L.rulerBars, v => { L.rulerBars = v; })),
        U().setRow(K('საერთო ტრეკები', 'Global tracks'), U().toggle(L.globals, v => { L.globals = v; }), K('ტემპი, ზომა, ტონალობა, მარკერები, ნაწილები.', 'Tempo, time signature, key, markers, sections.'))); } },
      { k: 'keys', icon: 'key', label: 'Keyboard Shortcuts', desc: K('ყველა ბრძანება, მისი კლავიში და შეცვლა. ტექსტის აკრეფისას shortcut-ები არ მუშაობს.', 'Every command, its key, and changing it. Shortcuts never fire while typing.'), build: el => { const p = pick('cpro.set.keys'); if (p) el.append(p); } },
      { k: 'samples', icon: 'sampler', label: 'Sample Libraries', desc: K('PANDURI VI-ს ჩანაწერები და შენი სემპლები.', 'PANDURI VI\'s recordings and your own samples.'), build: el => { const own = PD.samples ? PD.samples.list : [], bk = C.vi.bankReady(); el.append(h('div', { class: 'cpc-info' }, [h('span', { text: K('ჩაშენებული', 'Built in') }), h('b', { text: bk.ok + ' / ' + bk.n }), h('span', { text: K('შენი სემპლები', 'Your samples') }), h('b', { text: String(own.length) }), h('span', { text: K('სხვა ინსტრუმენტები', 'Other instruments') }), h('b', { text: K('ჩანაწერები ჯერ არ არის', 'no recordings yet') })]),
        h('div', { class: 'row' }, [h('button', { type: 'button', class: 'pri', text: K('ინსტრუმენტების გახსნა', 'Open Instruments'), onclick: () => { U().go('sampler'); } }), h('button', { type: 'button', text: 'Manifest (JSON)', onclick: () => U().download(JSON.stringify(C.vi.manifest(), null, 2), 'panduri-samples.manifest.json', 'application/json') })])); const p = pick('cpro.set.vi'); if (p) el.append(p); } },
      { k: 'perf', icon: 'beat', label: K('დიაგნოსტიკა', 'Diagnostics'), desc: K('გაზომვები ამ კომპიუტერზე, ახლა · latency · PANDURI VI-ს შესაძლებლობები.', 'Measured on this computer, now · latency · what PANDURI VI does.'), build: el => { const info = h('div', { class: 'cpc-info' }); const paint = () => { const c = E().raw, bufs = [...E().buffers.values()], mb = bufs.reduce((a, b) => a + b.length * b.numberOfChannels * 4, 0) / 1048576, heap = performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) + ' MB' : K('ბრაუზერი არ ზომავს', 'not measured by this browser');
          info.innerHTML = ''; [[K('აუდიო ძრავა', 'Audio engine'), c ? c.sampleRate + ' Hz · ' + c.state : '—'], [K('Latency — პარამეტრი', 'Latency — configured'), (PD.store.get('cpro.audio', {}).latency || 'interactive') + (PD.store.get('cpro.audio', {}).sr ? ' · ' + PD.store.get('cpro.audio', {}).sr + ' Hz' : '')], [K('Latency — მოწყობილობა ამბობს', 'Latency — reported by the device'), c ? 'base ' + Math.round((c.baseLatency || 0) * 1000) + ' ms · out ' + Math.round((c.outputLatency || 0) * 1000) + ' ms' : '—'], [K('Latency — გაზომილი (კალიბრაცია)', 'Latency — measured (calibration)'), PD.store.get('cpro.audio', {}).inLatency != null ? PD.store.get('cpro.audio', {}).inLatency + ' ms round trip' : K('არ გაზომილა — Audio → კალიბრაცია', 'not measured — Audio → calibration')], ['Transport', E().T.stall ? K('საათი გაჩერებულია', 'clock stalled') : E().T.err ? K('ვერ ჩაირთო', 'did not start') : K('ნორმალურად', 'normal')], [K('ანალიზი (transients · ტემპი)', 'Analysis (transients · tempo)'), C.dspWorker && C.dspWorker.w ? 'Web Worker · ' + C.dspWorker.runs : C.dspWorker && C.dspWorker.failed ? K('მთავარ thread-ზე', 'main thread') : K('ჯერ არ გაშვებულა', 'not started yet')], [K('გახსნილი აუდიო მეხსიერებაში', 'Decoded audio in memory'), bufs.length + ' · ' + mb.toFixed(1) + ' MB'], ['Waveform cache', E().peaks.size + ''], ['JS heap', heap]].forEach(([a, b]) => info.append(h('span', { text: a }), h('b', { text: b }))); };
          paint(); const it = setInterval(paint, 1000); const vst = (C.viStatus ? C.viStatus() : []).map(([a, b]) => h('div', { class: 'row', style: 'padding:3px 0;border-bottom:1px solid #222226' }, [h('span', { style: 'flex:1', text: a }), h('span', { class: 'cpr-badge ' + (b === 'IMPLEMENTED' ? 'man' : 'demo'), text: b })])); el.append(info, h('div', { class: 'lbl', style: 'margin-top:10px', text: 'PANDURI VI · engine status' }), ...vst, U().setRow(K('გამოუყენებელი აუდიოს გათავისუფლება', 'Free audio that is not used'), h('button', { type: 'button', text: K('გათავისუფლება', 'Free'), onclick: () => { const keep = new Set((P() ? P().assets : []).map(a => a.id)); let n = 0; [...E().buffers.keys()].forEach(k => { if (!keep.has(k)) { E().buffers.delete(k); E().peaks.delete(k); n++; } }); U().toast((ka() ? 'გათავისუფლდა: ' : 'Freed: ') + n); paint(); } }), K('აუდიო, რომელიც ამ პროექტში აღარ არის (წაშლილი ან სხვა პროექტისაა).', 'Audio no longer in this project (deleted, or from another project).'))); return () => clearInterval(it); } },
      { k: 'store', icon: 'folder', label: 'Storage & Backup', desc: K('სად ინახება პროექტი და როგორ აღდგება.', 'Where the project is kept and how it comes back.'), build: el => { const info = h('div', { class: 'cpc-info' }), V = P() ? PD.store.get('cpro.ver.' + P().id, []) : [];
          const put = (a, b) => info.append(h('span', { text: a }), h('b', { text: b })); put(K('ვერსიები ამ კომპიუტერზე', 'Versions on this computer'), V.length + (V.length ? ' · ' + new Date(V[V.length - 1].at || Date.now()).toLocaleString() : '')); put('Autosave', K('ცვლილებიდან რამდენიმე წამში + Recovery ასლი', 'a few seconds after a change + a recovery copy'));
          if (navigator.storage && navigator.storage.estimate) navigator.storage.estimate().then(e => { put(K('დაკავებული ადგილი', 'Space used'), (e.usage / 1048576).toFixed(1) + ' MB / ' + (e.quota / 1073741824).toFixed(1) + ' GB'); if (navigator.storage.persisted) navigator.storage.persisted().then(p => put(K('დაცული საცავი', 'Persistent storage'), p ? K('დიახ', 'yes') : K('არა', 'no'))); });
          el.append(info, h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('button', { type: 'button', text: t('cpro.ver.title'), onclick: () => C.project.versions() }), U().btn({ text: K('სარეზერვო ასლი (.panduri)', 'Backup (.panduri)'), cmd: 'file.exportPackage' }), navigator.storage && navigator.storage.persist ? h('button', { type: 'button', text: K('საცავის დაცვის მოთხოვნა', 'Ask for persistent storage'), onclick: async () => { const ok = await navigator.storage.persist(); U().toast(ok ? '✓' : (ka() ? 'ბრაუზერმა უარი თქვა' : 'The browser declined')); } }) : null].filter(Boolean)),
            h('p', { class: 'cpc-d', text: K('პროექტი ამ კომპიუტერის საცავში ინახება; მფლობელის ანგარიშით შესვლისას — სერვერზეც (პირად, მხოლოდ შენთვის). ბოლო 30 ვერსია აქ რჩება.', 'The project is kept in this computer\'s storage; signed in as the owner, on the server too (private, yours only). The last 30 versions stay here.') })); } }
    ];
    const c = U().center(host, items, 'cpro.set.cat', cat, { search: true }); host._show = c.show; return () => { c.destroy(); if (ctx._un) ctx._un(); };
  };
  C.openSettings = cat => { const w = U().float({ id: 'settings', icon: 'settings', title: t('cpro.set.title'), w: 940, h: 640 }); if (w.body.firstChild) { if (cat && w.body._show) w.body._show(cat); return w; } const un = C.settingsUI(w.body, cat); const close0 = w.close; w.close = () => { un(); close0(); }; return w; };
  C.ws.add('settings', { mount(el) { const box = h('div', { style: 'position:absolute;inset:0' }); el.append(box); this._un = C.settingsUI(box, C._focusKeys ? 'keys' : null); C._focusKeys = false; }, unmount() { if (this._un) this._un(); } });
})();
