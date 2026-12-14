/* =====================================================================
   PANDURI CREATOR PRO — audio in time: stretch, doli, sync, quantize.

   Time Stretch · WSOLA (waveform-similarity overlap-add): the length
                  changes, the pitch does not. The stretched audio is a NEW
                  asset; the region points to it, the original file is
                  never touched (Undo brings the old region back).
   Doli         · the app's own doli recordings (media/doli, 107 BPM, 16
                  and 4 beats — measured, exact) on a Doli track, stretched
                  to the project's tempo and repeated bar by bar.
   Sync         · several recordings of one performance: the onset curves
                  are cross-correlated against a reference, the others move
                  by the lag (one Undo step). Nothing is resampled.
   Quantize     · an audio region is sliced at its transients and each
                  slice moved to the nearest grid line (snap setting); the
                  slices are regions over the same asset (non-destructive).
                  A gap stays silent — the audio is not stretched to fill it.
   Lesson mix   · the whole mix rendered (offline, through the mixer) as a
                  16-bit WAV that becomes the lesson's reference recording.
   ===================================================================== */
PD.i18n.add({
  'cpf.c.stretch': ['Time Stretch (ტემპი, ტონი უცვლელი)', 'Time Stretch (tempo, same pitch)'], 'cpf.c.sync': ['ჩანაწერების სინქრონიზაცია', 'Sync recordings'], 'cpf.c.quant': ['Audio Quantize (ნაჭრებად)', 'Audio Quantize (slices)'], 'cpf.c.render': ['მიქსი → გაკვეთილის ჩანაწერი', 'Mix → lesson recording'],
  'cpf.st.title': ['Time Stretch', 'Time Stretch'], 'cpf.st.from': ['ჩანაწერის ტემპი (BPM)', 'The recording\'s tempo (BPM)'], 'cpf.st.to': ['ახალი ტემპი (BPM)', 'New tempo (BPM)'],
  'cpf.st.note': ['ხანგრძლივობა იცვლება, ტონი — არა (WSOLA). ახალი ფაილი იქმნება; ორიგინალი უცვლელი რჩება. ±25%-ზე მეტი ცვლილება ხმას აუარესებს.', 'The length changes, the pitch does not (WSOLA). A new file is made; the original stays untouched. More than ±25 % degrades the sound.'],
  'cpf.st.need': ['მონიშნე აუდიო რეგიონი.', 'Select an audio region.'], 'cpf.st.busy': ['Stretch… {p}%', 'Stretching… {p}%'], 'cpf.st.done': ['{n} რეგიონი · ×{r}', '{n} regions · ×{r}'], 'cpf.st.bad': ['ტემპი 20–400 BPM, ცვლილება ×0.5–×2.', 'Tempo 20–400 BPM, change ×0.5–×2.'],
  'cpf.d.tab': ['დოლი', 'Doli'], 'cpf.d.hint': ['ნამდვილი დოლის ჩანაწერები (107 BPM). ჩაისმება ამ პროექტის ტემპში, ტაქტის დასაწყისიდან, Doli ტრეკზე.', 'Real doli recordings (107 BPM). They go in at this project\'s tempo, from the start of a bar, on a Doli track.'],
  'cpf.d.a1': ['აჭარული 1 · 4 ტაქტი', 'Acharuli 1 · 4 bars'], 'cpf.d.a2': ['აჭარული 2 · 1 ტაქტი', 'Acharuli 2 · 1 bar'],
  'cpf.d.reps': ['რამდენჯერ გამეორდეს', 'How many times'], 'cpf.d.at': ['დაწყება ტაქტიდან', 'Start at bar'], 'cpf.d.insert': ['ჩასმა', 'Insert'],
  'cpf.d.done': ['დოლი: {n}× · {b} BPM', 'Doli: {n}× · {b} BPM'], 'cpf.d.err': ['დოლის ჩანაწერი ვერ ჩაიტვირთა: {e}', 'Could not load the doli recording: {e}'],
  'cpf.d.meter': ['დოლის ჩანაწერები 4/4-შია; ამ ადგილას ზომა {s}-ია — დარტყმები ტაქტის ხაზებს არ დაემთხვევა.', 'The doli recordings are in 4/4; the metre here is {s} — the beats will not meet the bar lines.'],
  'cpf.sy.need': ['მონიშნე ორი ან მეტი აუდიო რეგიონი (პირველი — ორიენტირი).', 'Select two or more audio regions (the first is the reference).'],
  'cpf.sy.done': ['გადაადგილდა: {l}', 'Moved: {l}'], 'cpf.sy.weak': ['{n}: საერთო რიტმი ვერ ვიპოვე — არ გადაადგილდა', '{n}: no shared rhythm found — not moved'],
  'cpf.q.title': ['Audio Quantize', 'Audio Quantize'], 'cpf.q.grid': ['ბადე', 'Grid'], 'cpf.q.strength': ['სიძლიერე %', 'Strength %'], 'cpf.q.max': ['მაქს. გადაადგილება (მწმ)', 'Max. move (ms)'],
  'cpf.q.note': ['რეგიონი transient-ებზე იჭრება და ყოველი ნაჭერი ბადეს უახლოვდება. ორიგინალი ფაილი უცვლელია; ნაჭრებს შორის სიცარიელე ჩუმი რჩება.', 'The region is cut at its transients and each slice moves towards the grid. The file is not changed; a gap between slices stays silent.'],
  'cpf.q.done': ['{n} ნაჭერი, {m} გადაადგილდა', '{n} slices, {m} moved'], 'cpf.q.none': ['transient-ები ვერ ვიპოვე.', 'No transients found.']
});

(() => {
  const C = PD.cpro, h = PD.h, t = PD.i18n.t, ka = () => PD.i18n.lang === 'ka';
  const U = () => C.ui, S = () => C.store, P = () => C.store.P, E = () => C.eng, tm = () => C.tm;

  /* ================= WSOLA ================= */
  /** channels (Float32Array[]) stretched to ratio × their length, the pitch kept. Frame 2048 at 44.1–48 kHz (≈ 45 ms),
      half overlap, the best-matching frame searched ± 12 ms: coarse on a decimated copy, then sample-exact. */
  function stretch(chs, ratio, sr, onProgress) {
    const n = chs[0].length, L = sr > 30000 ? 2048 : 1024, Hs = L >> 1, Ha = Hs / ratio, D = Math.round(sr * .012), dec = 8, outN = Math.max(1, Math.round(n * ratio));
    if (Math.abs(ratio - 1) < 1e-6) return chs.map(c => c.slice());
    const win = new Float32Array(L); for (let i = 0; i < L; i++) win[i] = .5 - .5 * Math.cos(2 * Math.PI * i / L);
    const mono = new Float32Array(n); chs.forEach(c => { for (let i = 0; i < n; i++) mono[i] += c[i] / chs.length; });
    const md = new Float32Array(Math.ceil(n / dec)); for (let i = 0; i < md.length; i++) { let a = 0; const j0 = i * dec, j1 = Math.min(n, j0 + dec); for (let j = j0; j < j1; j++) a += mono[j]; md[i] = a / dec; }
    const out = chs.map(() => new Float32Array(outN + L)), Ld = L / dec | 0;
    let prev = 0;
    for (let k = 0; ; k++) {
      const oPos = k * Hs; if (oPos >= outN) break;
      const ideal = Math.round(k * Ha); let best = Math.min(Math.max(0, ideal), Math.max(0, n - 1));
      if (k > 0) {
        const nat = prev + Hs, lo = Math.max(0, ideal - D), hi = Math.min(n - L, ideal + D);
        if (hi > lo && nat + L <= n) {
          // coarse: on the decimated signal, normalised correlation with the natural continuation of the last frame
          let bv = -Infinity, bc = lo; const nd = nat / dec | 0;
          for (let c = lo; c <= hi; c += dec) { const cd = c / dec | 0; let xy = 0, yy = 1e-12; for (let i = 0; i < Ld; i++) { const y = md[cd + i] || 0; xy += md[nd + i] * y; yy += y * y; } const v = xy / Math.sqrt(yy); if (v > bv) { bv = v; bc = c; } }
          // fine: sample by sample around it, on half a frame
          let fv = -Infinity, fc = bc; const a0 = Math.max(lo, bc - dec), a1 = Math.min(hi, bc + dec), Lh = L >> 1;
          for (let c = a0; c <= a1; c++) { let xy = 0, yy = 1e-12; for (let i = 0; i < Lh; i++) { const y = mono[c + i]; xy += mono[nat + i] * y; yy += y * y; } const v = xy / Math.sqrt(yy); if (v > fv) { fv = v; fc = c; } }
          best = fc;
        }
      }
      for (let ci = 0; ci < chs.length; ci++) { const src = chs[ci], dst = out[ci]; for (let i = 0; i < L; i++) { const j = best + i; if (j >= n) break; dst[oPos + i] += src[j] * (k === 0 && i < Hs ? 1 : win[i]); } }
      prev = best;
      if (onProgress && (k & 63) === 0) onProgress(Math.min(1, oPos / outN));
    }
    return out.map(c => c.subarray(0, outN));
  }
  const toBuffer = (chs, sr) => { const b = new AudioBuffer({ numberOfChannels: chs.length, length: chs[0].length, sampleRate: sr }); chs.forEach((c, i) => b.copyToChannel(c, i)); return b; };
  const chansOf = (b, from, to) => Array.from({ length: b.numberOfChannels }, (_, i) => b.getChannelData(i).slice(from, to));
  /** a buffer (or a part of it) stretched, kept as a new 16-bit WAV asset on this device; the original stays */
  async function stretchedAsset(buf, a0, a1, ratio, o) {
    const sr = buf.sampleRate, from = Math.max(0, Math.round(a0 * sr)), to = Math.min(buf.length, Math.round(a1 * sr));
    await new Promise(r => setTimeout(r, 0));
    const out = stretch(chansOf(buf, from, to), ratio, sr, o && o.progress), b = toBuffer(out, sr);
    return putWav(b, o.name, Object.assign({ derived: true, stretch: { ratio: +ratio.toFixed(6), from: o.fromAsset || null } }, o.extra || {}));
  }
  /** an AudioBuffer → an asset (16-bit WAV: half the size of float, the bucket's 50 MB holds 4 minutes of stereo 48 kHz) */
  async function putWav(b, name, extra) {
    const p = P(), id = C.uid('a'), blob = new Blob([E().wav(b, { bits: 16 })], { type: 'audio/wav' });
    await PD.blobs.put(E().blobKey(p.id, id), blob); E().buffers.set(id, b); await E().makePeaks(id, b);
    return Object.assign({ id, kind: 'audio', name, mime: 'audio/wav', size: blob.size, ext: 'wav', dur: +b.duration.toFixed(6), sr: b.sampleRate, ch: b.numberOfChannels, bits: 16, added: Date.now(), local: true }, extra || {});
  }
  const addAssets = list => S().setPath('assets', P().assets.concat(list), 'assets');

  /* ================= Time Stretch of selected regions ================= */
  async function timeStretch() {
    const regs = C.sel.events().filter(e => e.type === 'audio' && !e.lock); if (!regs.length) return U().toast(t('cpf.st.need'));
    const bpm0 = Math.round(tm().getTempoAtTime(C.ev.s(regs[0])) * 100) / 100, from = U().num(bpm0, { min: 20, max: 400 }), to = U().num(bpm0, { min: 20, max: 400 });
    const ok = await U().dialog({ title: t('cpf.st.title'), body: h('div', { class: 'col', style: 'gap:8px;max-width:460px' }, [h('div', { class: 'cpr-fr', style: 'grid-template-columns:1fr 1fr' }, [U().field(t('cpf.st.from'), from), U().field(t('cpf.st.to'), to)]), h('p', { class: 'dim', style: 'margin:0', text: t('cpf.st.note') })]), buttons: [{ label: t('cpro.cancel'), value: false }, { label: t('cpf.st.title'), pri: true, value: true }] });
    if (!ok) return; const a = +from.value, b = +to.value, ratio = a / b;
    if (!(a >= 20 && a <= 400 && b >= 20 && b <= 400 && ratio >= .5 && ratio <= 2)) return U().toast(t('cpf.st.bad'));
    return stretchRegions(regs, ratio);
  }
  async function stretchRegions(regs, ratio) {
    const p = P(), made = [], sets = [];
    for (const e of regs) {
      const as = p.assets.find(x => x.id === e.asset); if (!as) continue; const buf = await E().loadAsset(as); if (!buf || P() !== p) continue;
      const off = e.off || 0, d = C.ev.d(e);
      const na = await stretchedAsset(buf, off, off + d, ratio, { name: as.name.replace(/\.[^.]+$/, '') + ' · ×' + ratio.toFixed(3) + '.wav', fromAsset: as.id, extra: { role: as.role }, progress: q => U().toast(t('cpf.st.busy', { p: Math.round(q * 100) }), { ms: 800 }) });
      made.push(na); sets.push([e, Object.assign(C.ev.span(e, C.ev.s(e), C.ev.s(e) + na.dur), { asset: na.id, off: 0, fin: (e.fin || 0) * ratio, fout: (e.fout || 0) * ratio, stretched: { ratio, asset: as.id, off, d }, name: na.name })]);
    }
    if (P() !== p || !made.length) return 0;
    S().tx('Time Stretch ×' + ratio.toFixed(3), () => { addAssets(made); sets.forEach(([e, v]) => S().set(e.id, v)); });
    E().sync(); U().toast(t('cpf.st.done', { n: made.length, r: ratio.toFixed(3) })); return made.length;
  }

  /* ================= the doli recordings ================= */
  const DOLI = [{ id: 'acharuli', file: 'media/doli/acharuli-107.wav', bpm: 107, beats: 16, name: 'cpf.d.a1' }, { id: 'acharuli-2', file: 'media/doli/acharuli-2-107.wav', bpm: 107, beats: 4, name: 'cpf.d.a2' }];
  const doliBuf = new Map();
  async function doliBuffer(L) {
    if (doliBuf.has(L.id)) return doliBuf.get(L.id);
    const r = await fetch(L.file); if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await E().decode(await r.blob(), L.file.split('/').pop()); doliBuf.set(L.id, d.buf); return d.buf;
  }
  /** the doli recording at the project's tempo, repeated `reps` times from bar `bar` (1-based) on a Doli track */
  async function insertDoli(id, o) {
    o = o || {}; const L = DOLI.find(x => x.id === id); if (!L || !P()) return 0; const p = P();
    let buf; try { buf = await doliBuffer(L); } catch (e) { U().toast(t('cpf.d.err', { e: e.message || e }), { ms: 7000 }); return 0; }
    if (P() !== p) return 0;
    const T = tm(), bar = Math.max(1, Math.round(o.bar || 1)), tk0 = T.barStartTk(bar - 1), s0 = T.ticksToSeconds(tk0), bpm = Math.round(T.getTempoAtTime(s0 + .001) * 100) / 100, sg = T.sigAtTk(tk0 + .5);
    if (!(sg.num === 4 && sg.den === 4) && !(sg.num === 2 && sg.den === 4)) U().toast(t('cpf.d.meter', { s: sg.num + '/' + sg.den }), { ms: 7000 });
    const ratio = L.bpm / bpm, name = PD.i18n.pick({ ka: 'დოლი', en: 'Doli' }) + ' · ' + t(L.name) + ' · ' + bpm + ' BPM.wav';
    // one asset per tempo (a second insert at the same tempo reuses it)
    let as = p.assets.find(a => a.doli === L.id && Math.abs((a.doliBpm || 0) - bpm) < .01 && !a.missing), made = null;
    if (!as) { made = Math.abs(ratio - 1) < 1e-4 ? await putWav(buf, name, { role: 'doli', derived: true, doli: L.id, doliBpm: bpm }) : await stretchedAsset(buf, 0, buf.duration, ratio, { name, extra: { role: 'doli', doli: L.id, doliBpm: bpm } }); as = made; }
    if (P() !== p) return 0;
    const reps = Math.max(1, Math.min(64, Math.round(o.reps || 2))), beatTk = T.beatTicks({ num: 4, den: 4 }), loopTk = L.beats * beatTk;
    S().tx('Doli · ' + t(L.name), () => {
      if (made) addAssets([made]);
      const tr = p.tracks.find(x => x.kind === 'audio' && x.role === 'doli') || S().addTrack({ kind: 'audio', role: 'doli', name: PD.i18n.pick({ ka: 'დოლი', en: 'Doli' }), tb: 'abs' });
      for (let k = 0; k < reps; k++) { const a = T.ticksToSeconds(tk0 + k * loopTk), b = T.ticksToSeconds(tk0 + (k + 1) * loopTk); S().add({ type: 'audio', trackId: tr.id, tb: 'abs', s: a, d: Math.min(as.dur, b - a + .002), asset: as.id, off: 0, gain: 0, fin: 0, fout: 0, src: 'library', name: as.name }); }
    });
    E().sync(); U().toast(t('cpf.d.done', { n: reps, b: bpm })); return reps;
  }
  async function doliDialog(id) {
    const L = DOLI.find(x => x.id === id); if (!L) return;
    const bars = L.beats / 4, reps = U().num(Math.max(1, Math.round(8 / bars)), { min: 1, max: 64, step: 1 }), T = tm(), at = U().num(Math.max(1, T.positionToBarsBeatsTicks(E().position()).bar), { min: 1, max: 999, step: 1 });
    const ok = await U().dialog({ title: t(L.name), body: h('div', { class: 'col', style: 'gap:8px;max-width:440px' }, [h('div', { class: 'cpr-fr', style: 'grid-template-columns:1fr 1fr' }, [U().field(t('cpf.d.reps'), reps), U().field(t('cpf.d.at'), at)]), h('p', { class: 'dim', style: 'margin:0', text: t('cpf.d.hint') })]), buttons: [{ label: t('cpro.cancel'), value: false }, { label: t('cpf.d.insert'), pri: true, value: true }] });
    if (ok) return insertDoli(id, { reps: +reps.value, bar: +at.value });
  }

  /* ================= sync several recordings ================= */
  const HOP = 0.005;   // 5 ms
  /** the onset curve of a region on the timeline: log energy rises, half-wave rectified, mean removed */
  async function curve(e) {
    const as = P().assets.find(x => x.id === e.asset), b = as && await E().loadAsset(as); if (!b) return null;
    const mono = await C.mono22(b), sr = 22050, hop = Math.round(HOP * sr), off = e.off || 0, d = C.ev.d(e), i0 = Math.round(off * sr), n = Math.max(0, Math.floor(Math.min(d, mono.length / sr - off) * sr / hop));
    const env = new Float32Array(n); let last = 0;
    for (let k = 0; k < n; k++) { let a = 0; const j0 = i0 + k * hop; for (let j = j0; j < j0 + hop && j < mono.length; j++) a += mono[j] * mono[j]; const l = Math.log(1e-9 + a); env[k] = k ? Math.max(0, l - last) : 0; last = l; }
    let m = 0; for (let k = 0; k < n; k++) m += env[k]; m /= Math.max(1, n); for (let k = 0; k < n; k++) env[k] -= m;
    return { env, start: Math.round(C.ev.s(e) / HOP) };
  }
  /** the lag (seconds) that moves `o` onto `r`, and how sure (normalised correlation) */
  function lagOf(r, o, maxLag) {
    const K = Math.round(maxLag / HOP); let best = 0, bv = -Infinity, second = -Infinity;
    const rN = Math.min(r.env.length, Math.round(90 / HOP));   // 90 s of the reference are plenty
    for (let k = -K; k <= K; k++) {
      let xy = 0, yy = 1e-12, xx = 1e-12;
      for (let i = 0; i < rN; i++) { const j = r.start + i - o.start - k; if (j < 0 || j >= o.env.length) continue; const x = r.env[i], y = o.env[j]; xy += x * y; yy += y * y; xx += x * x; }
      const v = xy / Math.sqrt(xx * yy); if (v > bv) { second = Math.max(second, bv); bv = v; best = k; }
    }
    return { lag: best * HOP, score: bv };
  }
  async function syncRegions() {
    const regs = C.sel.events().filter(e => e.type === 'audio'); if (regs.length < 2) return U().toast(t('cpf.sy.need'), { ms: 6000 });
    const ref = regs.find(e => (P().assets.find(a => a.id === e.asset) || {}).main) || regs[0], rc = await curve(ref); if (!rc) return 0;
    const moves = [], weak = [];
    for (const e of regs) {
      if (e === ref || e.lock) continue; const oc = await curve(e); if (!oc) continue;
      const { lag, score } = lagOf(rc, oc, Math.min(10, Math.max(1, Math.min(C.ev.d(ref), C.ev.d(e)) / 2)));
      if (!(score > .2)) { weak.push(e.name || e.id); continue; }
      if (Math.abs(lag) >= HOP) moves.push([e, lag]);
    }
    if (moves.length) S().tx('Sync recordings', () => moves.forEach(([e, lag]) => S().set(e.id, C.ev.at(e, C.ev.s(e) + lag))));
    E().sync();
    U().toast([moves.length ? t('cpf.sy.done', { l: moves.map(([e, l]) => (e.name || '').replace(/\.[^.]+$/, '') + ' ' + (l > 0 ? '+' : '') + Math.round(l * 1000) + ' ms').join(' · ') }) : t('cpf.sy.done', { l: '0 ms' })].concat(weak.map(n => t('cpf.sy.weak', { n }))).join('\n'), { ms: 9000 });
    return moves.map(([e, l]) => ({ id: e.id, lag: l }));
  }

  /* ================= Audio Quantize (slices) ================= */
  async function quantizeAudio(o) {
    const regs = C.sel.events().filter(e => e.type === 'audio' && !e.lock); if (!regs.length) return U().toast(t('cpf.st.need'));
    if (!o) {
      const grid = U().sel(['1/4', '1/8', '1/16', 'beat'].map(k => [k, k]), ['1/4', '1/8', '1/16'].includes(P().prefs.snap) ? P().prefs.snap : '1/8'), str = U().num(100, { min: 0, max: 100, step: 5 }), max = U().num(80, { min: 5, max: 500, step: 5 });
      const ok = await U().dialog({ title: t('cpf.q.title'), body: h('div', { class: 'col', style: 'gap:8px;max-width:480px' }, [h('div', { class: 'cpr-fr', style: 'grid-template-columns:1fr 1fr 1fr' }, [U().field(t('cpf.q.grid'), grid), U().field(t('cpf.q.strength'), str), U().field(t('cpf.q.max'), max)]), h('p', { class: 'dim', style: 'margin:0', text: t('cpf.q.note') })]), buttons: [{ label: t('cpro.cancel'), value: false }, { label: t('cpf.q.title'), pri: true, value: true }] });
      if (!ok) return; o = { grid: grid.value, strength: +str.value / 100, max: +max.value / 1000 };
    }
    const res = C.GRIDS[o.grid] != null ? C.GRIDS[o.grid] : C.GRIDS['1/8'], pre = .008, plan = [];
    let nS = 0, nM = 0;
    for (const e of regs) {
      const as = P().assets.find(x => x.id === e.asset); if (!as) continue; const tr = await C.detectTransients(as); const rs = C.ev.s(e), re = C.ev.e(e), off = e.off || 0;
      const on = tr.map(x => rs + x - off).filter(s => s > rs + .02 && s < re - .02);
      if (!on.length) continue;
      const cuts = [rs].concat(on.map(s => Math.max(rs, s - pre))), slices = [];
      cuts.forEach((a, i) => { const b = i + 1 < cuts.length ? cuts[i + 1] : re; if (b - a < .01) return; const onset = i === 0 ? null : a + pre;
        let move = 0; if (onset != null) { const g = tm().getNearestGridPosition(onset, res), dd = g - onset; if (Math.abs(dd) <= o.max) move = dd * o.strength; }
        slices.push({ a, b, move }); });
      // a slice ends where the next one now starts (no doubled audio); the first slice keeps its place
      slices.forEach((sl, i) => { const nx = slices[i + 1]; sl.na = sl.a + sl.move; sl.nb = nx ? Math.min(sl.b + sl.move, nx.a + nx.move) : sl.b + sl.move; });
      plan.push({ e, slices }); nS += slices.length; nM += slices.filter(s => Math.abs(s.move) > .0005).length;
    }
    if (!plan.length) return U().toast(t('cpf.q.none'));
    S().tx('Audio Quantize', () => plan.forEach(({ e, slices }) => {
      const base = C.clone(e), first = slices[0]; delete base.id;
      S().set(e.id, Object.assign(C.ev.span(e, first.na, first.nb), { fout: .004, quant: { grid: o.grid } }));
      slices.slice(1).forEach(sl => { if (sl.nb - sl.na < .005) return; S().add(Object.assign(C.clone(base), { tb: 'abs', s: sl.na, d: sl.nb - sl.na, off: (e.off || 0) + (sl.a - C.ev.s(e)), fin: .003, fout: .004, quant: { grid: o.grid, moved: +sl.move.toFixed(4) } })); });
    }));
    E().sync(); U().toast(t('cpf.q.done', { n: nS, m: nM })); return { slices: nS, moved: nM };
  }

  /* ================= the mix as the lesson's recording ================= */
  async function renderLesson() {
    const p = P(); if (!p) return null;
    const regs = p.events.filter(e => e.type === 'audio' && !e.muted); if (!regs.length) { U().toast(t('cph.rendNone')); return null; }
    const end = Math.max(...regs.map(e => C.ev.e(e)), ...p.events.filter(e => ['chord', 'rhythm', 'note'].includes(e.type)).map(e => C.ev.e(e)));
    U().toast(t('cph.rending'), { ms: 60000 });
    const buf = await E().render({ from: 0, to: end, sr: 48000, tail: .5 }); if (P() !== p) return null;
    const stamp = new Date().toISOString().slice(0, 16).replace('T', ' '), a = await putWav(buf, (ka() ? 'გაკვეთილის მიქსი ' : 'Lesson mix ') + stamp + '.wav', { role: 'original', derived: true, rendered: Date.now() });
    S().tx(t('cph.rend'), () => { S().setPath('assets', p.assets.map(x => x.main ? Object.assign({}, x, { main: false }) : x).concat([Object.assign(a, { main: true })]), 'assets'); });
    U().toast(t('cph.rendDone', { f: a.name }), { ms: 6000 }); return a;
  }

  /* ================= commands, menus ================= */
  const has = () => !!P(), selAudio = () => C.sel.events().some(e => e.type === 'audio');
  C.cmd.add({ id: 'audio.stretch', cat: 'audio', label: 'cpf.c.stretch', run: () => timeStretch(), when: selAudio });
  C.cmd.add({ id: 'audio.sync', cat: 'audio', label: 'cpf.c.sync', run: () => syncRegions(), when: () => C.sel.events().filter(e => e.type === 'audio').length > 1 });
  C.cmd.add({ id: 'audio.quantize', cat: 'audio', label: 'cpf.c.quant', run: () => quantizeAudio(), when: selAudio });
  C.cmd.add({ id: 'lesson.renderMix', cat: 'lesson', label: 'cpf.c.render', run: () => renderLesson(), when: has });
  C.cmd.add({ id: 'doli.insert', cat: 'audio', label: 'cpf.d.tab', run: k => doliDialog(k || 'acharuli'), when: has });
  C.flex = { stretch, stretchRegions, timeStretch, insertDoli, doliDialog, DOLI, syncRegions, lagOf, quantizeAudio, renderLesson, putWav };
})();
