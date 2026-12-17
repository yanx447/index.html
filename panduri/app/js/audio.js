/* =====================================================================
   Audio engine: one AudioContext, buses (instrument, metronome, ui,
   reference), sample map with a physically modelled fallback, a
   look-ahead metronome scheduler and reference-audio playback.
   Nothing here depends on the render loop.
   ===================================================================== */
PD.audio = (() => {
  let ctx = null, master, bus = {}, body = null;
  const vol = PD.store.get('vol', { inst: .8, metro: .6, ui: .4, ref: .8, master: .9 });
  const ksCache = new Map();
  /* Real panduri recordings live in PD.samples (multi-articulation, dynamics, round-robin).
     The Karplus–Strong model below is only the fallback when no recording covers a note. */
  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return ctx; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC({ latencyHint: 'interactive' });
    master = ctx.createGain(); master.gain.value = vol.master; master.connect(ctx.destination);
    ['inst', 'metro', 'ui', 'ref'].forEach(k => { const g = ctx.createGain(); g.gain.value = vol[k]; g.connect(master); bus[k] = g; });
    // Body resonance: two broad peaks + gentle high cut, approximating a small carved resonating body.
    const p1 = ctx.createBiquadFilter(); p1.type = 'peaking'; p1.frequency.value = 230; p1.Q.value = 1.4; p1.gain.value = 4;
    const p2 = ctx.createBiquadFilter(); p2.type = 'peaking'; p2.frequency.value = 520; p2.Q.value = 1.1; p2.gain.value = 3;
    const hc = ctx.createBiquadFilter(); hc.type = 'highshelf'; hc.frequency.value = 4200; hc.gain.value = -6;
    p1.connect(p2); p2.connect(hc); hc.connect(bus.inst); body = p1;
    document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx.state === 'suspended') ctx.resume().catch(() => {}); });
    if (PD.samples && PD.samples.warm) setTimeout(PD.samples.warm, 0);   // the recorded notes: fetched and decoded once, the first time sound is wanted
    if (PD.store.get('theory.voice', 'panduri') === 'piano') setTimeout(() => pianoWarm(), 0);   // the piano keys a learner who chose it will hear first
    return ctx;
  }
  const now = () => ctx ? ctx.currentTime : performance.now() / 1000;

  /* Karplus–Strong with pick-position comb and frequency-dependent loss.
     vel 0..1 controls brightness (initial noise filtering) and level. */
  function ks(midi, vel) {
    const key = midi + ':' + Math.round(vel * 4);
    if (ksCache.has(key)) return ksCache.get(key);
    const sr = ctx.sampleRate, f = PD.theory.freq(midi), len = Math.floor(sr * 2.2), n = Math.max(2, Math.round(sr / f));
    const buf = ctx.createBuffer(1, len, sr), d = buf.getChannelData(0), ring = new Float32Array(n);
    let lp = 0; const bright = .35 + .5 * vel;
    for (let i = 0; i < n; i++) { lp = lp * (1 - bright) + (Math.random() * 2 - 1) * bright; ring[i] = lp; }
    const pick = Math.max(1, Math.round(n * .14)); // pluck near the bridge: comb notch
    for (let i = n - 1; i >= pick; i--) ring[i] -= .6 * ring[i - pick];
    const decay = .9968 - Math.max(0, midi - 57) * .00011;
    let idx = 0, prev = 0;
    for (let i = 0; i < len; i++) { const v = ring[idx], nx = ring[(idx + 1) % n]; d[i] = v; const y = decay * .5 * (v + nx); ring[idx] = y * .98 + prev * .02; prev = y; idx = (idx + 1) % n; }
    for (let i = 0; i < 48; i++) d[i] *= i / 48;
    let peak = 0; for (let i = 0; i < 4000; i++) peak = Math.max(peak, Math.abs(d[i]));
    if (peak > 0) for (let i = 0; i < len; i++) d[i] /= peak;
    ksCache.set(key, buf); return buf;
  }
  /** play one string at fret; when: audio time (0 = now) */
  function note(s, f, opt) {
    if (!ensure()) return;
    opt = opt || {}; const vel = opt.vel == null ? .7 : opt.vel, when = Math.max(ctx.currentTime, opt.when || 0);
    const midi = PD.theory.midi(s, f);
    const smp = PD.samples && PD.samples.pick(s, f, opt.art || 'pluck', vel);
    if (!smp && !opt.noWait && PD.samples && opt.art !== 'mute') {
      // the recording of this note is still on its way (only the first notes after the app opens): wait for it rather
      // than play a different sound. A tap sounds as soon as it arrives; a note of a sequence that would now come
      // more than 120 ms late is left out instead of landing off the beat.
      const w = PD.samples.waitFor(s, f);
      if (w) { const asked = ctx.currentTime, at = when, tap = at - asked < .03; w.then(() => { const late = ctx.currentTime - at; if (!tap && late > .12) return; note(s, f, Object.assign({}, opt, { noWait: true, when: Math.max(at, ctx.currentTime) })); }); return null; }
    }
    const src = ctx.createBufferSource(), g = ctx.createGain();
    if (opt.teacher) choke([s], when, g, src);
    if (smp) { src.buffer = smp.buf; src.playbackRate.value = smp.rate; g.gain.value = smp.gain; src.connect(g); g.connect(opt.out || bus.inst); }   // recordings bypass the synthetic body EQ
    else { src.buffer = ks(midi, vel); g.gain.value = .32 + .22 * vel; src.connect(g); g.connect(opt.out || body); }   // opt.out: a studio track's own channel
    src.start(when, smp ? smp.offset || 0 : 0);
    if (PD.detector && PD.detector.active && !opt.guide) PD.detector.selfPlay([midi], when, (opt.dur || 1.2) + .1);   // never judge our own sound (a play-along guide is kept out by echo cancellation instead)
    if (opt.dur) { g.gain.setValueAtTime(g.gain.value, when + opt.dur); g.gain.exponentialRampToValueAtTime(.0005, when + opt.dur + .25); src.stop(when + opt.dur + .3); }
    return src;
  }
  /** strum frets[3] (null = not played); dir 'down' plays A→C♯→E, 'up' the reverse */
  function strum(frets, dir, opt) {
    if (!ensure()) return;
    opt = opt || {}; const gap = opt.gap == null ? .018 : opt.gap, when = Math.max(ctx.currentTime, opt.when || 0), vel = opt.vel == null ? .75 : opt.vel;
    // a recorded whole-chord stroke wins when the teacher supplied one for exactly this shape and direction
    // in a lesson: a whole stroke of the teacher's own, cut from his rhythm recordings, when the chord is the open strings raised as one
    const tk = opt.teacher && !opt.mute && PD.samples && PD.samples.pickStroke && PD.samples.pickStroke(frets, dir, vel >= .95);
    const ch = tk || (!opt.mute && PD.samples && PD.samples.pickChord(frets, dir, vel));   // a muted stroke is never the ringing chord
    if (ch) { const src = ctx.createBufferSource(), g = ctx.createGain(); if (opt.teacher) choke([1, 2, 3].filter(s => frets[s - 1] != null), when, g, src); src.buffer = ch.buf; src.playbackRate.value = ch.rate || 1; g.gain.value = ch.gain; src.connect(g); g.connect(opt.out || bus.inst); src.start(when, ch.offset || 0); if (PD.detector && PD.detector.active && !opt.guide) PD.detector.selfPlay(frets.map((f, i) => f == null ? null : PD.theory.midi(i + 1, f)).filter(x => x != null), when, 1.3); return; }
    const order = dir === 'up' ? [3, 2, 1] : [1, 2, 3];
    order.filter(s => frets[s - 1] != null).forEach((s, k) => note(s, frets[s - 1], { vel, when: when + k * gap, art: opt.mute ? 'mute' : dir === 'up' ? 'up' : 'down', guide: opt.guide, out: opt.out, dur: opt.dur, teacher: opt.teacher }));
  }
  /* A string struck again stops its last sound, as on the instrument (the lesson's own playing, opt.teacher): before, every
     stroke of a fast rhythm kept ringing for seconds on top of the next ones, and the rhythm drowned in its own echo. */
  const ringing = {};   // string → { g, src, at }
  function choke(strs, when, g, src) {
    strs.forEach(s => {
      const p = ringing[s];
      if (p && p.g !== g && p.at < when - .005) { try { p.g.gain.cancelScheduledValues(when); p.g.gain.setTargetAtTime(0, when, .012); p.src.stop(when + .12); } catch (_) {} }
      if (!p || p.at <= when) ringing[s] = { g, src, at: when };
    });
  }
  function blip(freq, dur, gain, type, when, dest) {
    if (!ensure()) return 0;
    const o = ctx.createOscillator(), g = ctx.createGain(), t0 = Math.max(ctx.currentTime, when || 0);
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(gain, t0 + .004); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    o.connect(g); g.connect(dest || bus.ui); o.start(t0); o.stop(t0 + dur + .02); return t0;
  }
  /** metronome click; the sound is the learner's choice (shared by the metronome page and every lesson) */
  const CLICKS = { click: [2000, 1400, 'square', .04], wood: [1250, 900, 'triangle', .05], beep: [1760, 880, 'sine', .07], soft: [880, 660, 'sine', .09] };
  const click = (when, accent, sub) => { const c = CLICKS[PD.store.get('metroSound', 'click')] || CLICKS.click; return blip(sub ? c[1] * .8 : accent ? c[0] : c[1], c[3] * (sub ? .7 : 1), sub ? .14 : accent ? .5 : .32, c[2], when, bus.metro); };
  const ok = () => blip(1320, .12, .12, 'sine');
  /** sustained reference tone for the tuner */
  function tone(midi, dur) {
    if (!ensure()) return null;
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime;
    o.frequency.value = PD.theory.freq(midi); o2.frequency.value = PD.theory.freq(midi) * 2; o2.type = 'sine';
    const g2 = ctx.createGain(); g2.gain.value = .25; o2.connect(g2); g2.connect(g);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(.18, t0 + .05); g.gain.setValueAtTime(.18, t0 + dur - .2); g.gain.linearRampToValueAtTime(0, t0 + dur);
    o.connect(g); g.connect(bus.ui); o.start(t0); o2.start(t0); o.stop(t0 + dur); o2.stop(t0 + dur);
    return { stop() { try { g.gain.cancelScheduledValues(0); g.gain.setTargetAtTime(0, ctx.currentTime, .03); o.stop(ctx.currentTime + .15); o2.stop(ctx.currentTime + .15); } catch (_) {} } };
  }
  /* ---------- piano: computed, not recorded ----------
     A struck string: partials slightly stretched upward (inharmonicity grows with pitch), each pair of
     unison strings a hair apart so the tone breathes, a strike point near 1/8 of the string that thins
     the 8th partial, higher partials dying first, a fast "prompt" decay over a long aftersound, and a
     short felt-hammer thump. Rendered once per note into a buffer and kept, like the Karplus–Strong fallback. */
  const pianoCache = new Map();
  function pianoBuf(midi) {
    const key = midi + ':' + ctx.sampleRate; if (pianoCache.has(key)) return pianoCache.get(key);
    const sr = ctx.sampleRate, f0 = PD.theory.freq(midi);
    const T = Math.max(1.2, Math.min(3.6, 3.2 - (midi - 48) * .045)), len = Math.floor(sr * T), out = new Float32Array(len);
    const B = .00012 * Math.pow(2, (midi - 60) / 20), tau1 = T * .42;
    for (let n = 1; n <= 18; n++) {
      const fn = f0 * n * Math.sqrt(1 + B * n * n); if (fn > Math.min(11000, sr * .45)) break;
      const amp = Math.pow(n, -1.05) * (.25 + .75 * Math.abs(Math.sin(Math.PI * n / 8.3))) * Math.exp(-fn / 7000);
      const tau = tau1 / (1 + .32 * (n - 1)), r1 = Math.exp(-1 / (sr * tau * .18)), r2 = Math.exp(-1 / (sr * tau));
      for (const det of [1.00028, .99972]) {
        const w = 2 * Math.PI * fn * det / sr, cw = Math.cos(w), sw = Math.sin(w);
        let x = 0, y = 1, a1 = amp * .62 / 2, a2 = amp * .38 / 2;
        for (let i = 0; i < len; i++) {
          out[i] += (a1 + a2) * x;
          const nx = x * cw + y * sw; y = y * cw - x * sw; x = nx; a1 *= r1; a2 *= r2;
          if (a2 < 1e-5) break;
        }
      }
    }
    let lp = 0, seed = midi * 7919 + 1;   // the hammer: a few milliseconds of soft, low-passed noise
    const thump = Math.floor(sr * .03), cut = Math.min(.5, 2 * Math.PI * Math.min(3500, f0 * 6) / sr);
    for (let i = 0; i < thump; i++) { seed = (seed * 16807) % 2147483647; lp += cut * ((seed / 2147483647) * 2 - 1 - lp); out[i] += lp * .5 * Math.exp(-i / (sr * .006)); }
    const att = Math.floor(sr * .0025); for (let i = 0; i < att; i++) out[i] *= i / att;
    const fade = Math.floor(sr * .08); for (let i = 0; i < fade; i++) out[len - 1 - i] *= i / fade;
    let peak = 0; for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(out[i]));
    const k = .9 / (peak || 1); for (let i = 0; i < len; i++) out[i] *= k;
    const buf = ctx.createBuffer(1, len, sr); buf.copyToChannel ? buf.copyToChannel(out, 0) : buf.getChannelData(0).set(out);
    pianoCache.set(key, buf); return buf;
  }
  /* ---------- the recorded piano (PD.PIANO, made by sounds/piano.cjs: all 88 keys of a real piano) ----------
     Installable app only — the single-file build has no room for it and keeps the computed piano above. Each key is
     fetched the first time it is wanted (the middle of the keyboard as soon as the piano is chosen) and re-tuned to
     the exact pitch, A4 setting included, by its playback rate. */
  const pianoRec = new Map();   // midi → { buf, p, failed }
  const pianoUrl = m => { const n = PD.PIANO && PD.PIANO.notes[m]; return n && PD.assets && PD.assets.media && PD.assets.media[n.file] || null; };
  const pianoRecorded = () => !!pianoUrl(60);
  function pianoKey(midi) {   // the recorded key nearest to this pitch
    const P = PD.PIANO; if (!P) return null;
    return Math.max(P.first, Math.min(P.last, Math.round(midi)));
  }
  function pianoLoad(k) {
    if (pianoRec.has(k)) return pianoRec.get(k);
    const u = pianoUrl(k); if (!u || !ensure()) return null;
    const rec = { buf: null, failed: false };
    rec.p = fetch(u).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error('http ' + r.status)))
      .then(ab => new Promise((res, rej) => { const q = ctx.decodeAudioData(ab, res, rej); if (q && q.then) q.then(res, rej); }))
      .then(b => { rec.buf = b; }, () => { rec.failed = true; });
    pianoRec.set(k, rec); return rec;
  }
  /** fetch the keys a learner is likely to hear first (C3 … C6), so the first notes are not late */
  function pianoWarm(lo, hi) { if (!pianoRecorded()) return; for (let k = lo || 48; k <= (hi || 84); k++) pianoLoad(k); }
  /** one piano note (any midi); opt: when, vel, dur (the key is let go after dur seconds) */
  function piano(midi, opt) {
    if (!ensure()) return null;
    opt = opt || {}; const vel = opt.vel == null ? .7 : opt.vel, when = Math.max(ctx.currentTime, opt.when || 0), m = Math.round(midi);
    const k = pianoKey(midi); let rec = k != null ? pianoLoad(k) : null;
    const loading = rec && !rec.buf && !rec.failed;
    if (loading && !opt.noWait && when - ctx.currentTime < .03) {
      // a tap while its recording is still on its way: it sounds as soon as the recording arrives
      rec.p.then(() => piano(midi, Object.assign({}, opt, { noWait: true, when: 0 })));
      return null;
    }
    // a note of a sequence whose key has not arrived yet keeps its time with the computed piano (only the first notes
    // after the piano is chosen); a missing note would be worse for the ear than a different piano
    if (loading) rec = null;
    const src = ctx.createBufferSource(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.Q.value = .5;
    let off = 0;
    if (rec && rec.buf) {
      const n = PD.PIANO.notes[k]; src.buffer = rec.buf; src.playbackRate.value = PD.theory.freq(midi) / n.hz; off = n.start || 0;
      lp.frequency.value = 2500 + 15000 * vel; g.gain.value = (.35 + .5 * vel) * (n.gain || 1);   // a softer touch is a darker tone
    } else {
      src.buffer = pianoBuf(m); lp.frequency.value = 1800 + 7000 * vel; g.gain.value = .3 + .45 * vel;
    }
    src.connect(lp); lp.connect(g); g.connect(bus.inst); src.start(when, off);
    if (opt.dur && opt.dur < src.buffer.duration - off) { g.gain.setValueAtTime(g.gain.value, when + opt.dur); g.gain.setTargetAtTime(0, when + opt.dur, .07); src.stop(when + opt.dur + .5); }
    if (PD.detector && PD.detector.active) PD.detector.selfPlay([m], when, (opt.dur || 1.2) + .1);   // never judge our own sound
    return src;
  }
  /* ---------- the theory pages' instrument: the panduri or the piano (the learner's choice, Theory › Sound) ----------
     Only music theory and ear training follow it; lessons, technique tips, the trainers and the tuner stay on the panduri,
     because there the microphone listens to the panduri. */
  const theory = {
    get voice() { return PD.store.get('theory.voice', 'panduri') === 'piano' ? 'piano' : 'panduri'; },
    set voice(v) { PD.store.set('theory.voice', v === 'piano' ? 'piano' : 'panduri'); if (v === 'piano') pianoWarm(); PD.bus.emit('theoryVoice', theory.voice); },
    /** a pitch: on the piano, or on the panduri at its lowest fret (a pitch the panduri does not have: a plain tone) */
    midi(m, opt) {
      opt = opt || {};
      if (theory.voice === 'piano') return piano(m, opt);
      const pos = PD.theory.positions(m).sort((a, b) => a.f - b.f)[0];
      return pos ? note(pos.s, pos.f, opt) : tone(m, .9);
    },
    /** a string and fret: that note, or the same pitch on the piano */
    note(s, f, opt) { return theory.voice === 'piano' ? piano(PD.theory.midi(s, f), opt) : note(s, f, opt); },
    /** a chord shape: strummed on the panduri, or its notes struck together on the piano (rolled a little, upward for a down stroke) */
    strum(frets, dir, opt) {
      if (theory.voice !== 'piano') return strum(frets, dir, opt);
      if (!ensure()) return; opt = opt || {};
      const when = Math.max(ctx.currentTime, opt.when || 0), vel = opt.vel == null ? .7 : opt.vel;
      const ms = frets.map((f, i) => f == null ? null : PD.theory.midi(i + 1, f)).filter(m => m != null).sort((a, b) => a - b);
      if (dir === 'up') ms.reverse();
      ms.forEach((m, i) => piano(m, { when: when + i * .012, vel: vel * .9, dur: opt.dur || 1.8 }));
    }
  };
  /* ---------- a recording played round and round (the rhythm recordings, Bani-Acharuli) ----------
     The loop points are sample-exact (AudioBufferSourceNode.loopStart/loopEnd), so a recording cut to whole
     cycles never stumbles at the seam. At most three recordings stay decoded. */
  const recCache = new Map();
  function recording(url) {
    if (recCache.has(url)) { const p = recCache.get(url); recCache.delete(url); recCache.set(url, p); return p; }
    const p = fetch(url).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error('http ' + r.status)))
      .then(ab => new Promise((res, rej) => { const q = ctx.decodeAudioData(ab, res, rej); if (q && q.then) q.then(res, rej); }))
      .catch(e => { recCache.delete(url); throw e; });
    recCache.set(url, p); while (recCache.size > 3) recCache.delete(recCache.keys().next().value);
    return p;
  }
  /** WSOLA in a background worker (the same algorithm as the song recordings); resolves to the stretched samples */
  function wsolaAsync(left, right, sr, rate) {
    return new Promise((resolve, reject) => {
      const input = { left, right, sr, rate };
      const fallback = () => setTimeout(() => {
        try { resolve(stretchChannels(input, wsolaFn)); } catch (error) { reject(error); }
      }, 0);
      const source = WSOLA + '\n' + stretchChannels.toString() + '\nonmessage=function(e){var y=stretchChannels(e.data,wsola);postMessage(y,y.map(c=>c.buffer));};';
      const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
      let worker;
      try { worker = new Worker(url); } catch (_) { return fallback(); } finally { URL.revokeObjectURL(url); }
      worker.onmessage = e => { worker.terminate(); resolve(e.data); };
      worker.onerror = () => { worker.terminate(); fallback(); };
      // Keep the input available if the worker cannot run in the app's web view.
      worker.postMessage(input);
    });
  }
  function stretchChannels({ left, right, sr, rate }, stretch) {
    if (!right) return [stretch(left, sr, rate)];
    const mid = left.map((sample, i) => (sample + right[i]) * .5);
    // Use the same overlap positions for both channels to preserve their phase relationship.
    return stretch(mid, sr, rate, null, [left, right]);
  }
  /* The loop at another tempo: the loop is stretched three times over (before · loop · after) and the middle copy kept,
     so the stretch has real music on both sides of the seam; its last 3 ms blend into what leads into its first sample. */
  const loopCache = new Map();
  function stretchedLoop(url, a, b, rate) {
    const key = url + '|' + a + '|' + b + '|' + rate.toFixed(3);
    if (loopCache.has(key)) return loopCache.get(key);
    const p = recording(url).then(buf => {
      const sr = buf.sampleRate, s0 = Math.round(a * sr), n = Math.round(b * sr) - s0;
      const repeat = channel => {
        const part = buf.getChannelData(channel).subarray(s0, s0 + n), input = new Float32Array(n * 3);
        for (let k = 0; k < 3; k++) input.set(part, k * n);
        return input;
      };
      const right = buf.numberOfChannels > 1 ? repeat(1) : null;
      return wsolaAsync(repeat(0), right, sr, rate).then(channels => {
        const i0 = Math.round(n / rate), len = i0, fade = Math.min(144, len);
        const out = ctx.createBuffer(channels.length, len, sr);
        channels.forEach((y, channel) => {
          const o = out.getChannelData(channel);
          o.set(y.subarray(i0, i0 + len));
          for (let i = 0; i < fade; i++) {
            const g = (i + 1) / fade, at = len - fade + i;
            o[at] = o[at] * (1 - g) + y[i0 - fade + i] * g;
          }
        });
        return out;
      });
    }).catch(e => { loopCache.delete(key); throw e; });
    loopCache.set(key, p); while (loopCache.size > 2) loopCache.delete(loopCache.keys().next().value);
    return p;
  }
  /** loop [a, b) seconds of the recording at url, at `rate` × its own speed (pitch kept), starting at second `from` of it.
      Resolves to { t0, stop(), pos(t) }: pos = the second of the recording heard at audio time t (output latency included). */
  async function loopRec(url, a, b, rate, from, { duration = 0 } = {}) {
    if (!ensure() || !url) return null;
    rate = rate && Math.abs(rate - 1) > .004 ? rate : 1;
    const buf = rate === 1 ? await recording(url) : await stretchedLoop(url, a, b, rate);
    const L = b - a, la = rate === 1 ? a : 0, lb = rate === 1 ? Math.min(b, buf.duration) : buf.duration, Ls = lb - la;
    const src = ctx.createBufferSource(), g = ctx.createGain(), t0 = ctx.currentTime + .06;
    const ph = from != null && from >= a && from < b ? (from - a) / L : 0;
    src.buffer = buf; src.loop = true; src.loopStart = la; src.loopEnd = lb; src.connect(g); g.connect(bus.ref);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(1, t0 + .01); src.start(t0, la + ph * Ls);
    let on = true;
    if (duration > 0) {
      const end = t0 + duration;
      g.gain.setValueAtTime(1, end - .025);
      g.gain.linearRampToValueAtTime(0, end);
      src.stop(end);
    }
    src.onended = () => { on = false; src.disconnect(); g.disconnect(); };
    return { t0, len: L, rate, get on() { return on; },
      stop() { if (!on) return; on = false; try { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .015); src.stop(t + .08); } catch (_) {} },
      pos(t) { const d = t - t0 - (ctx.outputLatency || 0) - (ctx.baseLatency || 0); return d < 0 ? null : a + (((d / Ls + ph) % 1) * L); } };
  }
  function setVol(k, v) { vol[k] = v; PD.store.set('vol', vol); if (!ctx) return; if (k === 'master') master.gain.value = v; else if (bus[k]) bus[k].gain.value = v; }

  /* ---------- the song recording ----------
     Played by Web Audio from a decoded buffer — on the same clock and through the same output as the
     metronome, so music and clicks can never drift apart on any phone, tablet, computer or TV
     (an <audio> element adds its own device-dependent delay that the app cannot measure).
     The engine says where the song must be (song seconds at 100 %) and how fast; positions are exact.
     Other tempos use a pitch-keeping time-stretch (WSOLA), prepared once per tempo in a background worker.
     Stems are kept mono at 32 kHz, which keeps a 4–5 minute song light on phones. */
  const SR = 32000;
  const WSOLA = `/** WSOLA time-stretch (pitch kept). x: mono Float32Array, rate < 1 = slower. Returns Float32Array of length x.length / rate. */
function wsola(x, sr, rate, onProgress, channels) {
  const N = Math.max(512, Math.round(sr * 0.05) & ~1), Hs = N >> 1, Ha = Hs * rate, tol = Math.round(sr * 0.012), D = 8;
  const w = new Float32Array(N); for (let i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N);
  const outLen = Math.ceil(x.length / rate), outputs = (channels || [x]).map(() => new Float32Array(outLen + N));
  const nd = Math.floor(x.length / D), xd = new Float32Array(nd);
  for (let i = 0; i < nd; i++) { let s = 0; const o = i * D; for (let j = 0; j < D; j++) s += x[o + j]; xd[i] = s; }
  const L = Hs, Ld = Math.floor(L / D), tolD = Math.ceil(tol / D);
  const frames = Math.floor((x.length - N - tol - Hs) / Ha);
  let prev = 0;
  for (let k = 0; k < frames; k++) {
    const ideal = Math.round(k * Ha); let pos = ideal;
    if (k > 0) {
      const nat = prev + Hs, natD = Math.floor(nat / D), idD = Math.floor(ideal / D);
      let best = -Infinity, bd = 0;
      for (let d = -tolD; d <= tolD; d++) {
        const c0 = idD + d; if (c0 < 0 || c0 + Ld >= nd || natD + Ld >= nd) continue;
        let s = 0; for (let i = 0; i < Ld; i++) s += xd[c0 + i] * xd[natD + i];
        if (s > best) { best = s; bd = d; }
      }
      const c = (idD + bd) * D; let bestF = -Infinity, bp = c;
      for (let d = -D; d <= D; d++) { const p = c + d; if (p < 0 || p + N >= x.length) continue; let s = 0; for (let i = 0; i < L; i += 2) s += x[p + i] * x[nat + i]; if (s > bestF) { bestF = s; bp = p; } }
      pos = bp;
    }
    const o = k * Hs;
    outputs.forEach((y, c) => { const input = channels ? channels[c] : x; for (let i = 0; i < N; i++) y[o + i] += input[pos + i] * w[i]; });
    prev = pos;
    if (onProgress && (k & 511) === 0) onProgress(k / frames);
  }
  const result = outputs.map(y => y.subarray(0, outLen));
  return channels ? result : result[0];
}
`;
  const ref = {
    stems: null, blobId: null, mix: PD.store.get('songMix', 'full'), muted: false,
    buf: {}, str: {}, job: {}, cur: null, used: [], state: 'idle', progress: 0, error: null,
    get hasStems() { return !!ref.stems; },
    get available() { const k = ref.stems && (ref.stems.full || ref.stems.music); return !!(ref.blobId || (k && (k.indexOf('blob:') === 0 || (PD.assets && PD.assets.media && PD.assets.media[k.split('#')[0]])))); },
    get playing() { return !!ref.cur; },
    /** cache key of what should sound now: the stem's file, or a teacher recording */
    get key() { return ref.blobId ? 'blob:' + ref.blobId : ref.stems && /^(full|music|vocals)$/.test(ref.mix) ? ref.stems[ref.mix] || ref.stems.full || null : null; },   // a song without that version plays the original
    loadStems(stems) { ref.unload(); ref.stems = stems; prepare(ref.key); return ref.available; },
    load(blobId) { ref.unload(); ref.blobId = blobId || null; prepare(ref.key); return !!blobId; },
    /** start decoding a song's recording early (e.g. when its page opens), so the first play starts at once */
    preload(stems, mix) { if (!stems) return; const k = stems[mix || ref.mix] || stems.full; if (k && !ref.buf[k] && !ref.job[k]) { const keep = ref.stems; ref.stems = stems; prepare(k); ref.stems = keep; } },
    /** switch the sound ('full' | 'music' | 'vocals' — the recording; 'synth' — the app plays; 'off' — metronome only);
        playback continues at the same place once the new recording is ready */
    use(mix, quiet) { ref.mix = mix; if (!quiet) { PD.store.set('songMix', mix); if (/^(full|music|vocals)$/.test(mix)) PD.store.set('songMix.orig', mix); } if (!ref.key) stopCur(); else prepare(ref.key); },
    /** leave the song: playback stops; decoded recordings stay cached (two at most) so the next stage starts at once */
    unload() { stopCur(true); Object.keys(ref.job).forEach(x => { if (x.indexOf('@') > 0) { ref.job[x].cancel(); delete ref.job[x]; } }); ref.stems = null; ref.blobId = null; setState('idle'); },
    /** is the recording ready to play at this speed? (true also when there is nothing to play) */
    ready(rate) { const k = ref.key; if (!k) return true; if (ref.error) return true; if (!near1(rate)) return !!ref.str[k + '@' + rkey(rate)]; return !!ref.buf[k]; },
    /** resolves when ready(rate), starting whatever loading or stretching is needed */
    whenReady(rate) {
      return new Promise(res => { const k = ref.key; if (ref.ready(rate)) return res(true);
        const tick = () => { if (ref.key !== k) return res(false); if (ref.ready(rate)) return res(!ref.error); if (!near1(rate)) { const pk = preKey(k, rate); if (pk) stretched(k, rate); else { prepare(k); if (ref.buf[k]) stretched(k, rate); } } setTimeout(tick, 120); };
        if (near1(rate) || !preKey(k, rate)) prepare(k); tick(); });
    },
    /** keep the recording at song time songT (valid at audio time `at`), moving at `rate` × the recording's speed */
    sync(songT, at, rate, live) {
      if (!live || !ref.key) { stopCur(); return; }
      const c = ensure(); if (!c) return;
      const k = ref.key, r = near1(rate) ? 1 : rate, b = r === 1 ? ref.buf[k] : stretched(k, r);
      const now = c.currentTime;
      if (!b) {
        if (r === 1 || !preKey(k, r)) prepare(k);
        // the new mix (or tempo) is still being prepared: the music that is playing keeps going meanwhile
        if (ref.cur && near1(ref.cur.r / (r || 1)) && now >= ref.cur.when) { const pos = (ref.cur.off + (now - ref.cur.when)) * ref.cur.r, want = songT + (now - at) * rate; if (Math.abs(pos - want) < .012) return; }
        stopCur(); return;
      }
      if (ref.cur && ref.cur.buf === b && !ref.cur.ending) {
        if (now < ref.cur.when) return;                              // scheduled, not started yet
        const pos = (ref.cur.off + (now - ref.cur.when)) * r, want = songT + (now - at) * rate;
        if (Math.abs(pos - want) < .012) return;                     // in step
      }
      const when = Math.max(now + .03, at);
      startCur(b, r, when, songT + (when - at) * rate);
    }
  };
  const near1 = r => Math.abs(r - 1) < .004;
  const rkey = r => (Math.round(r * 1000) / 1000).toFixed(3);
  function setState(st, p) { ref.state = st; ref.progress = p || 0; PD.bus.emit('refstate', { state: st, progress: ref.progress }); }
  function stopCur(now) {
    const cu = ref.cur; if (!cu) return; ref.cur = null;
    try { const t = ctx.currentTime; cu.g.gain.cancelScheduledValues(t); cu.g.gain.setValueAtTime(cu.g.gain.value, t); cu.g.gain.linearRampToValueAtTime(0, t + (now ? .005 : .025)); cu.src.stop(t + (now ? .01 : .03)); } catch (_) {}
  }
  function startCur(b, r, when, songAt) {
    stopCur();
    let off = songAt / r, w = when;
    if (off < 0) { w = when - off; off = 0; }                       // the song starts a moment later
    if (off >= b.duration - .01) return;
    const src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = b; src.connect(g); g.connect(bus.ref);
    g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(ref.muted ? 0 : 1, w + .015);
    src.start(w, off);
    const cu = { src, g, when: w, off, buf: b, r }; ref.starts = (ref.starts || 0) + 1;
    src.onended = () => { if (ref.cur === cu) ref.cur = null; };
    ref.cur = cu;
  }
  /** load + decode one stem (mono, 32 kHz); one job per stem; at most two stems are kept in memory */
  function prepare(k) {
    if (!k || ref.buf[k] || ref.job[k]) return;
    ref.error = null; setState('loading');
    const job = { cancelled: false, cancel() { job.cancelled = true; } }; ref.job[k] = job;
    let src;
    if (k.indexOf('blob:') === 0) src = PD.blobs.get(k.slice(5)).then(b => b ? b.arrayBuffer() : Promise.reject(new Error('missing')));
    else { const u = PD.assets && PD.assets.media && PD.assets.media[k.split('#')[0]]; src = u ? fetch(u).then(r => r.arrayBuffer()) : Promise.reject(new Error('missing')); }
    src.then(decodeMono).then(b => tile(b, k)).then(b => {
      if (job.cancelled) return;
      delete ref.job[k]; ref.buf[k] = b; ref.used = ref.used.filter(x => x !== k).concat(k);
      while (ref.used.length > 2) { const old = ref.used.shift(); if (old !== ref.key) { delete ref.buf[old]; Object.keys(ref.str).forEach(x => { if (x.indexOf(old + '@') === 0) delete ref.str[x]; }); } else ref.used.push(old); if (ref.used.length > 2 && ref.used.every(x => x === ref.key)) break; }
      setState('ready');
    }).catch(e => { if (job.cancelled) return; delete ref.job[k]; ref.error = e; setState('error'); });
  }
  /** 'rhythms/x.mp3#loop=a,b,n': the loop [a, b) s of a rhythm recording laid end to end n times — one stem, so the
      engine can stretch it to any tempo and follow its beat map like a song's */
  function tile(b, k) {
    const m = /#loop=([\d.]+),([\d.]+),(\d+)$/.exec(k); if (!m) return b;
    const sr = b.sampleRate, s0 = Math.round(+m[1] * sr), n = Math.round(+m[2] * sr) - s0, reps = +m[3], d = b.getChannelData(0);
    const out = (ctx || ensure()).createBuffer(1, n * reps, sr), o = out.getChannelData(0);
    for (let r = 0; r < reps; r++) o.set(d.subarray(s0, s0 + n), r * n);
    return out;
  }
  function decodeMono(ab) {
    return new Promise((res, rej) => {
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      let c = null; try { c = OAC ? new OAC(1, 1, SR) : ensure(); } catch (_) { c = ensure(); }
      if (!c) return rej(new Error('no audio'));
      let done = false;
      const ok = b => { if (done) return; done = true; try { res(toMono(b)); } catch (e) { rej(e); } }, bad = e => { if (done) return; done = true; rej(e || new Error('decode')); };
      try { const p = c.decodeAudioData(ab, ok, bad); if (p && p.then) p.then(ok, bad); } catch (e) { bad(e); }
    });
  }
  function toMono(b) {
    if (b.numberOfChannels === 1) return b;
    const c = ensure(), n = b.length, out = c.createBuffer(1, n, b.sampleRate), d = out.getChannelData(0), L = b.getChannelData(0), R = b.getChannelData(1);
    for (let i = 0; i < n; i++) d[i] = (L[i] + R[i]) * .5;
    return out;
  }
  /** a slower version made with a studio-quality time-stretch when the app was built (bani/full.mp3 → bani/full-70.mp3), if there is one */
  function preKey(k, rate) {
    const pct = Math.round(rate * 100); if (Math.abs(rate * 100 - pct) > .4 || k.indexOf('blob:') === 0) return null;
    const pk = k.replace(/\.mp3$/, '-' + pct + '.mp3'); return PD.assets && PD.assets.media && PD.assets.media[pk] && !(ref.noPre && ref.noPre[pk]) ? pk : null;
  }
  /** the stretched version of a stem for one tempo (null while it is being prepared) */
  function stretched(k, rate) {
    const sk = k + '@' + rkey(rate); if (ref.str[sk]) return ref.str[sk];
    if (ref.job[sk]) return null;
    const pk = preKey(k, rate);
    if (pk) {   // load the ready-made slow version (no need to decode the 100 % stem first)
      Object.keys(ref.job).forEach(x => { if (x.indexOf('@') > 0 && x !== sk) { ref.job[x].cancel(); delete ref.job[x]; } });
      const job = { cancelled: false, cancel() { job.cancelled = true; } }; ref.job[sk] = job; setState('loading');
      fetch(PD.assets.media[pk]).then(r => { if (!r.ok) throw new Error('http ' + r.status); return r.arrayBuffer(); }).then(decodeMono).then(out => {
        if (job.cancelled) return; delete ref.job[sk];
        Object.keys(ref.str).forEach(x => { if (x.indexOf(k + '@') === 0) delete ref.str[x]; });   // one tempo per stem
        ref.str[sk] = out; setState('ready');
      }).catch(() => { if (job.cancelled) return; delete ref.job[sk]; ref.noPre = Object.assign(ref.noPre || {}, { [pk]: true }); setState(ref.buf[k] ? 'ready' : 'loading'); });
      return null;
    }
    const b = ref.buf[k]; if (!b) return null;
    // a new tempo replaces the previous preparation (the learner may be moving the tempo slider)
    Object.keys(ref.job).forEach(x => { if (x.indexOf('@') > 0 && x !== sk) { ref.job[x].cancel(); delete ref.job[x]; } });
    const job = { cancelled: false, w: null, cancel() { job.cancelled = true; if (job.w) try { job.w.terminate(); } catch (_) {} } }; ref.job[sk] = job;
    setState('stretching', 0);
    const finish = y => {
      if (job.cancelled) return; delete ref.job[sk];
      const c = ensure(), out = c.createBuffer(1, y.length, b.sampleRate); out.getChannelData(0).set(y);
      Object.keys(ref.str).forEach(x => { if (x.indexOf(k + '@') === 0) delete ref.str[x]; });   // keep one tempo per stem
      ref.str[sk] = out; setState('ready');
    };
    const x = b.getChannelData(0).slice(0);
    let worker = null;
    try { worker = new Worker(URL.createObjectURL(new Blob([WSOLA + '\nonmessage=function(e){var d=e.data;var y=wsola(d.x,d.sr,d.rate,function(p){postMessage({p:p});});postMessage({y:y},[y.buffer]);};'], { type: 'text/javascript' }))); } catch (_) { worker = null; }
    if (worker) {
      job.w = worker;
      worker.onmessage = e => { if (e.data.p != null) { if (!job.cancelled) setState('stretching', e.data.p); return; } worker.terminate(); finish(e.data.y.slice ? new Float32Array(e.data.y) : e.data.y); };
      worker.onerror = () => { worker.terminate(); if (!job.cancelled) setTimeout(() => finish(wsolaFn(x, b.sampleRate, rate)), 30); };
      worker.postMessage({ x, sr: b.sampleRate, rate }, [x.buffer]);
    } else setTimeout(() => { if (!job.cancelled) finish(wsolaFn(x, b.sampleRate, rate)); }, 30);
    return null;
  }
  const wsolaFn = (() => { /* same algorithm, for browsers without workers */ return new Function(WSOLA + '\nreturn wsola;')(); })();

  return {
    ensure, now, note, piano, pianoWarm, theory, get pianoRecorded() { return pianoRecorded(); }, strum, click, ok, blip, tone, setVol, vol, ref, loopRec,
    get ctx() { return ctx; },
    get inst() { return bus.inst; },   // where a studio track's channel joins the instrument bus
    get outLatency() { return ctx ? (ctx.outputLatency || 0) + (ctx.baseLatency || 0) : 0; },
  };
})();
