/* =====================================================================
   PANDURI VI — the virtual panduri of Creator Pro, played from recordings.

   Sources, in this order, for every string and fret:
   1. the owner's own studio samples (PD.samples: string · fret ·
      articulation · velocity range · round robin · gain · trim · release),
   2. the built-in bank: every fret of every string recorded on a real
      panduri (media/strings, 54 notes) and the open chord stroke
      (media/strings/chord-0-0-0-down-*), re-tuned to the fret's exact pitch.
   Nothing synthetic is passed off as the panduri: an articulation that has
   no recording of its own (muted, ghost, the up stroke) is played from the
   real note recordings with a different envelope, order and colour, and
   the Sample Manager lists it as missing so the owner knows what to record.
   A note whose recording has not loaded yet is skipped and counted.

   Strumming: ↓ plays A → C♯ → E (the app's convention, audio.js), ↑ the
   reverse; strings are spread a few ms apart, an accent is louder and
   tighter, a new note on a string chokes the one ringing there, a pause
   damps the strings. Humanize is off by default (lessons must be exact).
   ===================================================================== */
PD.cpro = PD.cpro || {};
PD.cpro.vi = (() => {
  const C = PD.cpro;
  const DEF = { attack: 2, decay: 0, sustain: 1, release: 140, poly: 36, spreadDown: 14, spreadUp: 10, humanize: 0, velCurve: 1.4, gain: 0, bright: 1 };
  let prm = Object.assign({}, DEF, PD.store.get('cpro.vi', {}));
  const voices = [];   // { src, g, ctx, dest, str, end }
  let missed = 0, played = 0, approx = 0;
  const save = () => PD.store.set('cpro.vi', prm);
  const humanMs = () => prm.humanize ? (Math.random() * 2 - 1) * prm.humanize : 0;

  /** the owner's sample for this note and velocity (velocity ranges and round robin), or null */
  const rr = new Map();
  function own(s, f, art, vel127) {
    const L = (PD.samples && PD.samples.list || []).filter(x => x.s === s && x.f === f && x.art === art && (x.vlo != null || x.vhi != null) && vel127 >= (x.vlo != null ? x.vlo : 0) && vel127 <= (x.vhi != null ? x.vhi : 127) && !x.release);
    return L.length ? L : null;
  }
  function pick(s, f, art, vel) {
    const ranged = own(s, f, art, Math.round(vel * 127));
    if (ranged) { const k = s + ':' + f + ':' + art, i = ((rr.get(k) || 0) + 1) % ranged.length; rr.set(k, i); const it = ranged[i]; const b = PD.cpro.vi._buf.get(it.id); if (b) return { buf: b, rate: 1, gain: C.dbToGain(it.gainDb || 0), offset: it.trim || 0, end: it.end || null, own: true, loop: it.loopS != null && it.loopE != null ? [it.loopS, it.loopE] : null }; PD.cpro.vi._load(it); }
    return PD.samples ? PD.samples.pick(s, f, art, vel) : null;
  }
  /** decode the owner's ranged samples once (the plain ones PD.samples decodes itself) */
  const _buf = new Map(), _loading = new Set();
  async function _load(it) { if (_buf.has(it.id) || _loading.has(it.id)) return; _loading.add(it.id); try { const b = await PD.blobs.get(it.blobId); if (b) { const ab = await C.eng.ctx.decodeAudioData(await b.arrayBuffer()); _buf.set(it.id, ab); } } catch (_) {} _loading.delete(it.id); }

  /** stop voices on one string of one destination (a new note there chokes the old one) */
  function choke(dest, str, when, fast) {
    for (const v of voices) if (v.dest === dest && (str == null || v.str === str) && v.end > when) { try { v.g.gain.cancelScheduledValues(when); v.g.gain.setTargetAtTime(0, when, fast ? .008 : .03); v.src.stop(when + (fast ? .06 : .2)); } catch (_) {} v.end = when; }
  }
  function reap(ctx) { const now = ctx.currentTime; for (let i = voices.length - 1; i >= 0; i--) { const v = voices[i]; if ((v.ctx === ctx && v.end < now - .5) || v.ctx.state === 'closed') voices.splice(i, 1); } }

  /** one note: { s, f } or { m } (the lowest-fret position), vel 0..1, when (ctx time), dur (s), art: pluck|down|up|mute|ghost|trem */
  function note(ctx, dest, o) {
    let s = o.s, f = o.f;
    if (s == null || f == null) { const p = PD.theory.positions(o.m).filter(x => o.str ? x.s === o.str : true).sort((a, b) => a.f - b.f)[0]; if (!p) { missed++; return null; } s = p.s; f = p.f; }
    const art = o.art || 'pluck', vel = C.clamp(o.vel == null ? .75 : o.vel, .01, 1), when = Math.max(ctx.currentTime, o.when || 0);
    const srcArt = art === 'mute' || art === 'ghost' || art === 'trem' ? 'pluck' : art;
    let smp = art === 'mute' ? (PD.samples && PD.samples.pick(s, f, 'mute', vel)) : null;   // a real muted recording, when the owner made one
    const realMute = !!smp; if (!smp) smp = pick(s, f, srcArt, vel);
    if (!smp) { missed++; return null; }
    played++; if ((art === 'mute' && !realMute) || art === 'ghost') approx++;
    reap(ctx);
    if (!(ctx instanceof (window.OfflineAudioContext || Object))) {   // polyphony is a live limit; an export schedules every note ahead
      const mine = voices.filter(v => v.ctx === ctx && v.end > when); if (mine.length >= prm.poly) { const old = mine[0]; try { old.g.gain.setTargetAtTime(0, when, .01); old.src.stop(when + .08); } catch (_) {} old.end = when; }
    }
    choke(dest, s, when, true);
    const src = ctx.createBufferSource(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    src.buffer = smp.buf; src.playbackRate.value = smp.rate || 1;
    if (smp.loop) { src.loop = true; src.loopStart = smp.loop[0]; src.loopEnd = smp.loop[1]; }
    // one velocity layer in the built-in bank: softer = quieter and darker (the owner's ranged samples are real layers)
    const curve = Math.pow(vel, prm.velCurve), peak = (smp.own ? smp.gain : (smp.gain || .6) / (.3 + .35 * vel)) * (.18 + .82 * curve) * C.dbToGain(prm.gain);
    lp.type = 'lowpass'; lp.Q.value = .5;
    lp.frequency.value = art === 'mute' && !realMute ? 1300 : art === 'ghost' ? 1600 : smp.own ? 20000 : C.clamp((2200 + 16000 * Math.pow(vel, 1.3)) * prm.bright, 800, 20000);
    src.connect(lp); lp.connect(g); g.connect(dest);
    const a = Math.max(.0005, prm.attack / 1000), rel = Math.max(.005, prm.release / 1000);
    g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(peak, when + a);
    if (prm.decay > 0 && prm.sustain < 1) g.gain.setTargetAtTime(peak * prm.sustain, when + a, prm.decay / 3000);
    let dur = o.dur == null ? 2.5 : o.dur;
    if (art === 'mute' && !realMute) dur = Math.min(dur, .055); else if (art === 'ghost') dur = Math.min(dur, .12);
    if (smp.end) dur = Math.min(dur, smp.end - (smp.offset || 0));
    const off = when + dur, stopAt = off + rel * 4;
    g.gain.setTargetAtTime(0, off, art === 'mute' ? .012 : rel / 3);
    src.start(when, smp.offset || 0); src.stop(stopAt);
    const v = { src, g, ctx, dest, str: s, end: stopAt }; voices.push(v);
    return v;
  }
  /** a stroke on a chord shape: frets[3] (null = not played) */
  function strum(ctx, dest, o) {
    const frets = o.frets, dir = o.dir === 'up' ? 'up' : 'down', acc = !!o.acc, art = o.art || null, vel = C.clamp((o.vel == null ? .75 : o.vel) * (acc ? 1.18 : 1), .01, 1);
    const when = Math.max(ctx.currentTime, o.when || 0), dur = o.dur == null ? 1.6 : o.dur;
    if (o.str) { const f = frets[o.str - 1]; if (f == null) return 0; note(ctx, dest, { s: o.str, f, vel, when, dur, art: art || dir }); return 1; }
    // the recorded whole-chord stroke, when there is one for exactly this shape and direction (built in: the open strings ↓)
    if (!art && PD.samples && PD.samples.pickChord) {
      const ch = PD.samples.pickChord(frets, dir, vel);
      if (ch) { reap(ctx); choke(dest, null, when, true); const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = ch.buf; src.playbackRate.value = ch.rate || 1; src.connect(g); g.connect(dest);
        const pk = (.25 + .75 * Math.pow(vel, prm.velCurve)) * C.dbToGain(prm.gain) * (ch.bank ? 1.1 : 1); g.gain.setValueAtTime(pk, when); g.gain.setTargetAtTime(0, when + dur, prm.release / 3000); src.start(when, ch.offset || 0); src.stop(when + dur + prm.release / 250);
        voices.push({ src, g, ctx, dest, str: 0, end: when + dur + 1 }); played++; return 3; }
    }
    const order = dir === 'up' ? [3, 2, 1] : [1, 2, 3], spread = (dir === 'up' ? prm.spreadUp : prm.spreadDown) * (acc ? .7 : 1) / 1000;
    const shape = dir === 'up' ? { 1: .78, 2: .9, 3: 1 } : { 1: 1, 2: .92, 3: .86 };   // a down stroke leans on the bass, an up stroke on the thin string
    let n = 0;
    order.filter(s => frets[s - 1] != null).forEach((s, k) => { note(ctx, dest, { s, f: frets[s - 1], vel: vel * shape[s], when: when + k * spread + humanMs() / 1000, dur, art: art || dir }); n++; });
    return n;
  }
  /** a pause: the hand damps the strings */
  function damp(ctx, dest, when) { choke(dest, null, Math.max(ctx.currentTime, when), false); }
  function stopAll(ctx, when) { voices.forEach(v => { if (!ctx || v.ctx === ctx) { try { v.g.gain.cancelScheduledValues(0); v.g.gain.setTargetAtTime(0, when || v.ctx.currentTime, .01); v.src.stop((when || v.ctx.currentTime) + .06); } catch (_) {} v.end = 0; } }); }

  /* ---------------- the sample library: what exists, what is missing ---------------- */
  const ARTS = ['pluck', 'down', 'up', 'mute', 'ghost', 'trem', 'release'];
  /** per (string, fret, articulation): how many recordings, where they come from */
  function coverage() {
    const own = PD.samples ? PD.samples.list : [], bank = PD.SOUNDS && PD.SOUNDS.strings || {}, out = [];
    for (let s = 1; s <= 3; s++) for (let f = 0; f <= PD.instrument.fretCount; f++) ARTS.forEach(a => {
      const mine = own.filter(x => x.s === s && x.f === f && (x.art === a || (a === 'release' && x.release))).length;
      const built = a === 'pluck' && (bank[s] || []).some(x => x.f === f) ? 1 : 0;
      out.push({ s, f, art: a, own: mine, bank: built, note: PD.theory.name(PD.theory.midi(s, f)) });
    });
    return out;
  }
  /** what to record next: every string × fret × articulation with no recording of its own */
  function missing() { return coverage().filter(c => !c.own && !c.bank); }
  function chordCoverage() { const own = PD.samples ? PD.samples.list.filter(x => x.art === 'chord') : [], bank = (PD.SOUNDS && PD.SOUNDS.chords) || []; return { own: own.length, bank: bank.length, shapes: [...new Set(own.map(x => x.shape + ' ' + x.dir).concat(bank.map(x => x.shape + ' ' + x.dir)))] }; }
  function bankReady() { return PD.samples && PD.samples.bankState ? PD.samples.bankState() : { n: 0, ok: 0 }; }
  /** the manifest the owner can keep beside the files: one entry per sample */
  function manifest() {
    const own = PD.samples ? PD.samples.list : [], labels = PD.instrument.profile.strings.map(x => x.label);
    return { instrument: 'Panduri', tuning: labels.join(' · '), frets: PD.instrument.fretCount, generated: new Date().toISOString(),
      samples: own.map(x => ({ file: x.name, string: x.s ? labels[x.s - 1] : null, stringIndex: x.s || null, fret: x.f != null ? x.f : null, note: x.s ? PD.theory.name(PD.theory.midi(x.s, x.f)) : null, rootMidi: x.root != null ? x.root : x.s ? Math.round(PD.theory.midi(x.s, x.f)) : null,
        articulation: x.art, chordShape: x.shape || null, direction: x.dir || null, dynamic: x.dyn || null, velocityRange: x.vlo != null || x.vhi != null ? [x.vlo != null ? x.vlo : 0, x.vhi != null ? x.vhi : 127] : null, roundRobin: x.take || 1, gainDb: x.gainDb || 0, start: x.trim || 0, end: x.end || null, loop: x.loopS != null ? [x.loopS, x.loopE] : null, release: !!x.release })),
      builtIn: { notes: Object.values((PD.SOUNDS && PD.SOUNDS.strings) || {}).reduce((a, b) => a + b.length, 0), chords: ((PD.SOUNDS && PD.SOUNDS.chords) || []).length, source: 'media/strings (recorded on a real panduri; re-tuned per fret)' } };
  }
  function stats() { return { played, missed, approx }; }
  function resetStats() { played = missed = approx = 0; }
  return { note, strum, damp, stopAll, coverage, missing, chordCoverage, bankReady, manifest, stats, resetStats, ARTS, _buf, _load,
    get params() { return prm; }, set(k, v) { prm[k] = v; save(); }, reset() { prm = Object.assign({}, DEF); save(); }, DEF };
})();
