/* =====================================================================
   PANDURI Creator Pro — MIDI: devices, mapping, learn, recording, export.

   Devices   · Web MIDI. In the desktop app (Electron = Chromium) it is
               Chromium's native MIDI layer: CoreMIDI on macOS, the Windows
               MIDI API on Windows; desktop/main.js grants the 'midi'
               permission to this app only. Hot-plug: a keyboard that is
               connected later appears by itself (statechange).
   Time      · a note's time is the MIDI message's own timestamp, carried to
               the audio clock with getOutputTimestamp() (what was heard
               when the key went down) and then to the timeline through the
               transport's anchor; minus the latency the owner set. Rendering
               never decides when a note happened.
   Modes     · Rhythm (keys → ↓ ↑ ↓! ↑! — × ↕ and strings, editable),
               Chord (the notes held together → a chord, its inversion and
               alternatives, put on the panduri), Melody (notes, lengths,
               velocities), Play (the instrument only).
   Recording · real time (overdub / replace, punch in / out, loop passes,
               count-in, auto quantize) as ONE undo step; step recording;
               Capture (the last minutes played without recording).
   ===================================================================== */
PD.cpro = PD.cpro || {};
PD.cpro.midi = (() => {
  const C = PD.cpro, E = () => C.eng, S = () => C.store;
  const DEF_MAP = { d: 60, u: 62, r: 64, t: 65, D: 67, U: 69, x: 71, s1: 72, s2: 74, s3: 76, g: 61, f: 63, tr: 66 };
  const ACTIONS = ['d', 'u', 'D', 'U', 'r', 't', 'f', 'x', 'g', 'tr', 's1', 's2', 's3'];
  const TRANSPORT = ['play', 'stop', 'rec', 'loop', 'click', 'undo', 'marker'];
  const cfg = Object.assign({ enabled: true, input: 'all', output: null, channel: 0, mode: 'rhythm', octave: 0, transpose: 0, curve: 'linear', fixedVel: 100, latency: 0, thru: true, chordWindow: 90, chordHold: 'latch', triplet: 't', keys: false, take: 'overdub', autoQ: null, countIn: 1, recTB: 'abs', stepGrid: '1/8' }, PD.store.get('cpro.midi', {}));
  let map = Object.assign({}, DEF_MAP, PD.store.get('cpro.midi.map', {})), learnMap = PD.store.get('cpro.midi.learn', {});
  const save = () => { PD.store.set('cpro.midi', cfg); PD.store.set('cpro.midi.map', map); PD.store.set('cpro.midi.learn', learnMap); };
  const subs = new Set(), emit = k => subs.forEach(fn => { try { fn(k); } catch (e) { console.error(e); } });
  let access = null, learning = null, lastAct = 0;
  const monitor = [];   // the last 300 messages: { ts, dev, type, ch, d1, d2 }
  const held = new Map();   // note → { t, vel, ev (recorded event id), src }

  /* ---------------- devices ---------------- */
  async function connect() {
    if (!navigator.requestMIDIAccess) throw new Error('no-webmidi');
    access = await navigator.requestMIDIAccess({ sysex: false });
    access.onstatechange = () => { attach(); emit('devices'); };
    attach(); emit('devices'); return devices();
  }
  function devices() { if (!access) return { inputs: [], outputs: [], on: false }; return { on: true, inputs: [...access.inputs.values()].map(d => ({ id: d.id, name: d.name, man: d.manufacturer, state: d.state })), outputs: [...access.outputs.values()].map(d => ({ id: d.id, name: d.name, state: d.state })) }; }
  function attach() { if (!access) return; access.inputs.forEach(d => { d.onmidimessage = cfg.enabled && (cfg.input === 'all' || cfg.input === d.id) ? e => onMsg(e, d.name) : null; }); }
  function setCfg(k, v) { cfg[k] = v; save(); if (k === 'enabled' || k === 'input') attach(); emit('cfg'); }
  function out() { if (!access || !cfg.output) return null; return access.outputs.get(cfg.output) || null; }

  /* ---------------- time: MIDI timestamp → audio clock → timeline ---------------- */
  function toCtx(perfMs) {
    const c = E().ctx; let ct;
    if (c.getOutputTimestamp) { const o = c.getOutputTimestamp(); if (o && o.performanceTime) ct = o.contextTime + (perfMs - o.performanceTime) / 1000; }
    if (ct == null) ct = c.currentTime - (performance.now() - perfMs) / 1000 - E().outLat();
    return ct - (cfg.latency || 0) / 1000;
  }
  const toPos = ct => E().T.playing ? E().posAt(ct) : E().T.pos;
  const velOf = v => { const x = v / 127; return cfg.curve === 'fixed' ? cfg.fixedVel : Math.round(C.clamp(127 * (cfg.curve === 'soft' ? Math.pow(x, .6) : cfg.curve === 'hard' ? Math.pow(x, 1.6) : x), 1, 127)); };

  /* ---------------- messages ---------------- */
  function onMsg(e, dev) {
    const d = e.data, st = d[0] & 0xF0, ch = (d[0] & 15) + 1, d1 = d[1], d2 = d[2];
    if (st === 0xF0 || st === 0xF8 || d[0] >= 0xF8) return;   // clock and active sensing are not shown
    monitor.push({ ts: e.timeStamp, dev, type: st === 0x90 && d2 ? 'note-on' : st === 0x80 || st === 0x90 ? 'note-off' : st === 0xB0 ? 'cc' : st === 0xE0 ? 'pitch' : st === 0xC0 ? 'program' : st === 0xD0 ? 'pressure' : 'other', ch, d1, d2 }); if (monitor.length > 300) monitor.shift();
    lastAct = performance.now(); emit('activity');
    if (cfg.channel && ch !== cfg.channel) return;
    if (learning) { if ((st === 0x90 && d2) || st === 0xB0) { const a = learning; learning = null; if (ACTIONS.includes(a) && st === 0x90) { map[a] = d1; } else learnMap[a] = { t: st === 0xB0 ? 'cc' : 'note', n: d1, ch }; save(); emit('learned'); } return; }
    // learned transport controls and buttons
    for (const a in learnMap) { const L = learnMap[a]; if (((L.t === 'cc' && st === 0xB0 && d2 > 63) || (L.t === 'note' && st === 0x90 && d2)) && L.n === d1 && (!L.ch || L.ch === ch)) { if (TRANSPORT.includes(a) || /^cmd:/.test(a)) { C.cmd && C.cmd.run(TRANSPORT.includes(a) ? { play: 'transport.toggle', stop: 'transport.stop', rec: 'transport.record', loop: 'transport.loop', click: 'transport.click', undo: 'edit.undo', marker: 'marker.add' }[a] : a.slice(4)); return; } } }
    if (st === 0x90 && d2) noteOn(d1, d2, toCtx(e.timeStamp), { src: 'midi', ts: e.timeStamp, ch, dev });
    else if (st === 0x80 || (st === 0x90 && !d2)) noteOff(d1, toCtx(e.timeStamp), { ts: e.timeStamp });
    else if (st === 0xB0 && d1 === 64) sustain = d2 > 63;
  }
  let sustain = false;

  /* ---------------- what a note does in each mode ---------------- */
  const actionOf = n => { for (const a in map) if (map[a] === n) return a; return null; };
  const target = kind => { const P = S().P; if (!P) return null; const sel = C.sel.track && P.tracks.find(t => t.id === C.sel.track); const armed = P.tracks.find(t => t.arm && (!kind || kind.includes(t.kind))); return armed || (sel && (!kind || kind.includes(sel.kind)) ? sel : P.tracks.find(t => !kind || kind.includes(t.kind))); };
  const chordTrackFor = t => { const P = S().P; return (t && t.chords && P.tracks.find(x => x.id === t.chords)) || P.tracks.find(x => x.kind === 'chords'); };
  function noteOn(n, v, ct, o) {
    const P = S().P; if (!P) return; o = o || {}; const vel = velOf(v), pos = toPos(ct), mode = cfg.mode;
    if (stepOn && !E().T.playing && !Rec.on && !o.sf) return step(n, vel);
    if (mode === 'rhythm') {
      const a = actionOf(n); if (!a) return; const t = target(['rhythm']); if (!t) return;
      const k = /^s\d$/.test(a) ? 's' : a === 't' ? cfg.triplet : a, str = /^s\d$/.test(a) ? +a[1] : null;
      if (cfg.thru) audition(t, { k, str, vel }, pos);
      if (Rec.on && Rec.accept(pos)) { const e = S().add({ type: 'rhythm', trackId: t.id, tb: 'abs', s: pos, d: .12, k, str, vel, src: 'midi', midi: { ts: o.ts, ctx: +ct.toFixed(6), note: n, vel: v, ch: o.ch, bbt: C.tm.fmtBBT(pos), dev: o.dev }, orig: null }); held.set(n, { t: pos, ev: e.id }); Rec.mark(e.id); }
      else capture.push({ pos, n, v, mode, playing: E().T.playing, at: Date.now() });
      return;
    }
    if (mode === 'chord') { chordBuf.push({ n: n + cfg.transpose + 12 * cfg.octave, v: vel, pos, ct, ts: o.ts }); clearTimeout(chordTimer); chordTimer = setTimeout(chordDone, cfg.chordWindow); held.set(n, { t: pos }); return; }
    const m = o.src === 'screen' ? n : n + cfg.transpose + 12 * cfg.octave;
    const t = Rec.on && mode === 'melody' ? S().track(Rec.track) : target(['melody', 'solo', 'midi']);
    if (!t || t.lock) return;
    if ((cfg.thru || o.src === 'screen') && (mode === 'play' || t.kind === 'midi' || C.pianoAudition?.())) { const v2 = C.vi.note(E().ctx, E().dest(t.id), o.sf ? { s: o.sf.s, f: o.sf.f, vel: vel / 127, dur: 6 } : { m, vel: vel / 127, dur: 6 }); held.set(n, { t: pos, voice: v2 }); } else held.set(n, { t: pos });
    if (mode === 'melody' && Rec.on && Rec.accept(pos)) { const e = S().add(Object.assign({ type: 'note', trackId: t.id, tb: 'abs', s: pos, d: .25, m, vel, src: 'midi', midi: { ts: o.ts, ctx: +ct.toFixed(6), note: n, vel: v, ch: o.ch, bbt: C.tm.fmtBBT(pos) } }, o.sf ? { str: o.sf.s, fret: o.sf.f } : C.ed.tabFor(m))); held.get(n).ev = e.id; Rec.mark(e.id); }
    else if (mode === 'melody') capture.push({ pos, n: m, v: vel, mode, playing: E().T.playing, at: Date.now() });
  }
  function noteOff(n, ct) {
    const h = held.get(n); if (!h) return; held.delete(n); const pos = toPos(ct);
    if (h.voice && h.voice.g && !sustain) { try { h.voice.g.gain.setTargetAtTime(0, Math.max(E().ctx.currentTime, ct), C.vi.params.release / 3000); h.voice.src.stop(Math.max(E().ctx.currentTime, ct) + .5); } catch (_) {} }
    if (h.ev && S().ev(h.ev)) { const d = Math.max(.02, pos - h.t); S().set(h.ev, { d }); const e = S().ev(h.ev); if (e.midi) S().set(h.ev, { midi: Object.assign({}, e.midi, { dur: +d.toFixed(4) }) }); }
    if (cfg.mode === 'chord' && cfg.chordHold === 'hold' && lastChord && !held.size) { const e = S().ev(lastChord); if (e) S().set(lastChord, { d: Math.max(.05, pos - C.ev.s(e)) }); }
  }
  /** a stroke heard at once: the chord that sounds at the playhead */
  function audition(t, x, pos) {
    const ct = chordTrackFor(t), ca = ct && C.chordAt(ct.id, pos), fr = ca ? (ca.ev.voicing || (C.voicingsOf(ca.ev.name)[0] || {}).frets) : (S().P.prefs.defaultVoicing || [0, 0, 0]);
    const c = E().ctx, dest = E().dest(t.id);
    C.expandStroke(Object.assign({ tb: 'abs', s: 0, d: .3 }, x)).forEach(s => s.rest ? C.vi.damp(c, dest, c.currentTime) : fr && C.vi.strum(c, dest, { frets: fr, dir: s.dir, vel: s.vel, acc: s.acc, art: s.art, str: s.str, when: c.currentTime + s.s, dur: 2 }));
  }

  /* ---------------- chord recognition ---------------- */
  let chordBuf = [], chordTimer = null, lastChord = null;
  /** the chords a set of notes can be: every root and type of theory.js whose tones cover the notes (a missing 5th is allowed), best first */
  function recognize(notes) {
    const pcs = [...new Set(notes.map(m => ((m % 12) + 12) % 12))], bass = ((Math.min(...notes) % 12) + 12) % 12, out = [];
    if (pcs.length < 2) return [];
    PD.theory.CHORD_TYPES.forEach(T => { if (T.k === '5' && pcs.length > 2) return; for (let r = 0; r < 12; r++) {
      const tones = T.iv.map(i => (r + i) % 12); if (!pcs.every(p => tones.includes(p))) continue;
      const miss = tones.filter(x => !pcs.includes(x)); if (miss.length > 1 || (miss.length === 1 && !(miss[0] === (r + 7) % 12 && T.iv.length >= 4))) continue;
      const inv = bass === r ? 0 : bass === tones[1] ? 1 : bass === tones[2] ? 2 : bass === tones[3] ? 3 : -1;
      const score = miss.length + (inv ? .6 : 0) + (T.iv.length - 3) * .25 + (['', 'm'].includes(T.k) ? 0 : .3) + (pcs.includes(r) ? 0 : 2);
      out.push({ root: r, q: T.k, inv, bass, name: C.chordName(r, T.k, inv ? bass : null), score, missing: miss.map(x => PD.theory.ROOT_NAMES[x]) });
    } });
    return out.sort((a, b) => a.score - b.score).slice(0, 6);
  }
  /** a chord played on a keyboard → a panduri form (or a simpler one, said so) */
  function panduriForm(c) {
    const V = PD.theory.voicings(c.root, c.q); if (V.length) return { frets: V[0].frets, exact: true };
    const simple = /m(?!aj)/.test(c.q) || c.q === 'dim' ? 'm' : ''; const W = PD.theory.voicings(c.root, simple);
    return W.length ? { frets: W[0].frets, exact: false, as: C.chordName(c.root, simple) } : null;
  }
  function chordDone() {
    const B = chordBuf; chordBuf = []; if (!B.length) return; const P = S().P, cands = recognize(B.map(x => x.n));
    lastNotes = B.map(x => x.n); emit('chord');
    if (!cands.length) return; const c = cands[0], form = panduriForm(c), t = chordTrackFor(target(['chords'])), pos = B[0].pos;
    if (form && cfg.thru) { const rt = target(['rhythm']) || t; C.vi.strum(E().ctx, E().dest(rt.id), { frets: form.frets, dir: 'down', vel: B[0].v / 127, dur: 2 }); }
    lastCands = cands; lastForm = form;
    if (Rec.on && t && Rec.accept(pos)) {
      // latch: the previous chord on this track ends where this one starts
      const prev = S().of(t.id).filter(e => C.ev.s(e) < pos - .01).pop(); if (prev && C.ev.e(prev) > pos) S().set(prev.id, C.ev.span(prev, C.ev.s(prev), pos));
      const e = S().add({ type: 'chord', trackId: t.id, tb: 'abs', s: pos, d: 2, name: c.name, root: c.root, q: c.q, inv: c.inv, bass: c.bass, voicing: form ? form.frets : null, simplified: form && !form.exact ? form.as : null, alts: cands.slice(1).map(x => x.name), src: 'midi', midi: { notes: B.map(x => x.n), ts: B[0].ts, bbt: C.tm.fmtBBT(pos) } });
      lastChord = e.id; Rec.mark(e.id);
    }
  }
  let lastCands = [], lastForm = null, lastNotes = [];

  /* ---------------- recording ---------------- */
  const capture = [];
  const Rec = {
    on: false, ids: new Set(), pass: 0, from: 0, lastPos: 0, kind: null,
    accept(pos) { const T = E().T; if (pos < T.playFrom - .001 && T.preRoll) return false; if (T.punch.on && (pos < T.punch.a || pos > T.punch.b)) return false;
      if (pos < this.lastPos - .25) { this.pass++; if (cfg.take === 'replace' && T.loop.on) { [...this.ids].forEach(id => { const e = S().ev(id); if (e && e.pass !== this.pass && C.ev.s(e) >= T.loop.a && C.ev.s(e) < T.loop.b) { S().del(id); this.ids.delete(id); } }); } }
      this.lastPos = pos; return true; },
    mark(id) { this.ids.add(id); S().set(id, { pass: this.pass }); },
    /** count-in, then record into the armed track (or the selected one) */
    start(o) {
      if (this.on) return; const P = S().P; if (!P) return; o = o || {};
      const kind = cfg.mode === 'rhythm' ? ['rhythm'] : cfg.mode === 'chord' ? ['chords'] : ['melody', 'solo', 'midi'];
      const t = o.trackId ? S().track(o.trackId) : target(kind);
      if (!t || t.lock || !kind.includes(t.kind)) return;
      if (!t.arm) S().setTrack(t.id, { arm: true }, { noUndo: true });
      this.on = true; this.ids = new Set(); this.pass = 0; this.kind = kind; this.lastPos = -1e9; this.track = t.id;
      const T = E().T; this.from = T.punch.on ? Math.min(T.pos, T.punch.a) : T.pos;
      S().begin('MIDI recording · ' + t.name);
      if (!T.playing) E().play({ countIn: o.countIn != null ? o.countIn : cfg.countIn, from: this.from });
      emit('rec');
    },
    stop() {
      if (!this.on) return; this.on = false; clearTimeout(chordTimer); chordDone(); const T = E().T;
      held.forEach((h, n) => noteOff(n, E().ctx.currentTime)); const ids = [...this.ids];
      if (cfg.take === 'replace' && ids.length) {   // replace: what was there in the recorded stretch goes (the new take stays)
        const L = ids.map(id => S().ev(id)).filter(Boolean), a = Math.min(...L.map(C.ev.s)), b = Math.max(...L.map(C.ev.e)), types = new Set(L.map(e => e.type));
        S().of(this.track).slice().forEach(e => { if (!this.ids.has(e.id) && types.has(e.type) && !e.lock && C.ev.s(e) >= a - .001 && C.ev.s(e) <= b) S().del(e.id); });
      }
      if (cfg.recTB === 'mus') ids.forEach(id => { const e = S().ev(id); if (e) S().set(id, C.ev.toTB(e, 'mus')); });
      if (cfg.autoQ && ids.length) C.quantize(ids.map(id => S().ev(id)).filter(Boolean), cfg.autoQ);
      ids.forEach(id => { const e = S().ev(id); if (e && !e.orig) S().set(id, { orig: { s: C.ev.s(e), d: C.ev.d(e), vel: e.vel } }); });
      S().commit(); emit('rec');
      return ids.length;
    }
  };
  /** Capture: notes played in the last minutes while the transport ran without recording → the target track */
  function captureTake() {
    const P = S().P; if (!P) return 0; const recent = capture.filter(x => x.playing && Date.now() - x.at < 300000); if (!recent.length) return 0;
    let last = recent.length - 1, first = last; while (first > 0 && recent[first - 1].pos < recent[first].pos + .01 && recent[first].pos - recent[first - 1].pos < 10) first--;
    const take = recent.slice(first, last + 1); let n = 0;
    S().tx('Capture MIDI', () => take.forEach(x => { if (x.mode === 'rhythm') { const a = actionOf(x.n), t = target(['rhythm']); if (!a || !t) return; S().add({ type: 'rhythm', trackId: t.id, tb: 'abs', s: x.pos, d: .12, k: /^s\d$/.test(a) ? 's' : a === 't' ? cfg.triplet : a, str: /^s\d$/.test(a) ? +a[1] : null, vel: velOf(x.v), src: 'midi', captured: true }); n++; }
      else { const t = target(['melody', 'solo', 'midi']); if (!t) return; S().add({ type: 'note', trackId: t.id, tb: 'abs', s: x.pos, d: .25, m: x.n, vel: x.v, src: 'midi', captured: true }); n++; } }));
    capture.length = 0; return n;
  }
  /* ---- step recording: each key puts an event at the step cursor and moves it on ---- */
  let stepOn = false, stepPos = 0;
  function step(n, vel) {
    const P = S().P, grid = C.GRIDS[cfg.stepGrid] || C.PPQ / 2, tk = C.tm.secondsToTicks(stepPos), s = stepPos, nx = C.tm.ticksToSeconds(tk + grid);
    if (cfg.mode === 'rhythm') { const a = actionOf(n); if (!a) return; const t = target(['rhythm']); if (a !== 'r') S().tx('Step', () => S().add({ type: 'rhythm', trackId: t.id, tb: 'mus', tk, dk: grid, k: /^s\d$/.test(a) ? 's' : a === 't' ? cfg.triplet : a, str: /^s\d$/.test(a) ? +a[1] : null, vel, src: 'midi' })); if (cfg.thru) audition(t, { k: a === 't' ? cfg.triplet : a, vel }, s); }
    else { const t = target(['melody', 'solo', 'midi']); const m = n + cfg.transpose + 12 * cfg.octave; S().tx('Step', () => S().add({ type: 'note', trackId: t.id, tb: 'mus', tk, dk: grid, m, vel, src: 'midi' })); if (cfg.thru) C.vi.note(E().ctx, E().dest(t.id), { m, vel: vel / 127, dur: .4 }); }
    stepPos = nx; E().seek(nx); emit('step');
  }

  /* ---------------- the computer keyboard as a MIDI keyboard ---------------- */
  const KEYS = { KeyA: 0, KeyW: 1, KeyS: 2, KeyE: 3, KeyD: 4, KeyF: 5, KeyT: 6, KeyG: 7, KeyY: 8, KeyH: 9, KeyU: 10, KeyJ: 11, KeyK: 12, KeyO: 13, KeyL: 14, KeyP: 15, Semicolon: 16, Quote: 17 };
  const down = new Map(); let kbOct = 0;
  /** returns true when the key was a note (then no DAW shortcut runs) */
  function key(e, isDown) {
    if (!cfg.keys) return false;
    if (isDown && (e.code === 'KeyZ' || e.code === 'KeyX')) { kbOct = C.clamp(kbOct + (e.code === 'KeyX' ? 1 : -1), -3, 3); emit('octave'); return true; }
    if (!(e.code in KEYS) || e.metaKey || e.ctrlKey || e.altKey) return false;
    let n = 60 + 12 * kbOct + KEYS[e.code];
    if (isDown) {
      if (down.has(e.code)) return true;
      const routed = C.pianoTyping?.(n, true);
      down.set(e.code, { n, routed });
      if (!routed) noteOn(n, 100, E().ctx.currentTime - E().outLat(), { src: 'keys', ts: performance.now() });
    } else {
      const held = down.get(e.code); if (!held) return true;
      down.delete(e.code); n = held.n;
      if (held.routed) C.pianoTyping?.(n, false);
      else noteOff(n, E().ctx.currentTime - E().outLat());
    }
    monitor.push({ ts: performance.now(), dev: 'computer keyboard', type: isDown ? 'note-on' : 'note-off', ch: 1, d1: n, d2: isDown ? 100 : 0 }); lastAct = performance.now(); emit('activity');
    return true;
  }

  /* ---------------- Standard MIDI File ---------------- */
  const vlq = n => { n = Math.max(0, Math.round(n)); const b = [n & 127]; while ((n >>= 7)) b.unshift((n & 127) | 128); return b; };
  const txt = s => [...new TextEncoder().encode(String(s))];
  function chunk(id, bytes) { return [...txt(id), (bytes.length >>> 24) & 255, (bytes.length >>> 16) & 255, (bytes.length >>> 8) & 255, bytes.length & 255, ...bytes]; }
  function trackBytes(evs, name) {
    const L = (name ? [{ tk: 0, o: 0, b: [0xFF, 3, ...vlq(txt(name).length), ...txt(name)] }] : []).concat(evs).sort((a, b) => a.tk - b.tk || a.o - b.o); let last = 0; const out = [];
    L.forEach(e => { const tk = Math.max(0, Math.round(e.tk)); out.push(...vlq(tk - last), ...e.b); last = tk; });
    out.push(0, 0xFF, 0x2F, 0); return chunk('MTrk', out);
  }
  const noteEv = (tk, dk, m, v, ch) => [{ tk, o: 2, b: [0x90 | (ch - 1), C.clamp(Math.round(m), 0, 127), C.clamp(Math.round(v), 1, 127)] }, { tk: tk + Math.max(1, dk), o: 1, b: [0x80 | (ch - 1), C.clamp(Math.round(m), 0, 127), 0] }];
  const meta = (tk, type, s) => ({ tk, o: 0, b: [0xFF, type, ...vlq(txt(s).length), ...txt(s)] });
  /** what: { melody, solo, chords, rhythm, lyrics, markers } — format 1, 960 PPQ, the tempo map (ramps in 1/16 steps) and the time signatures */
  function exportSMF(what) {
    const P = S().P, tm = C.tm, w = Object.assign({ melody: true, solo: true, chords: true, rhythm: true, lyrics: true, markers: true }, what || {}), tks = s => tm.secondsToTicks(s);
    const t0 = [];
    tm.tempos.forEach((t, i) => { const nx = tm.tempos[i + 1], put = (tk, bpm) => { const us = Math.round(6e7 / bpm); t0.push({ tk, o: 0, b: [0xFF, 0x51, 3, (us >> 16) & 255, (us >> 8) & 255, us & 255] }); };
      if (t.ramp && nx) { for (let tk = t.tk; tk < nx.tk; tk += C.PPQ / 4) put(tk, tm.tempoAtTicks(tk + C.PPQ / 8)); } else put(t.tk, t.bpm); });
    tm.sigs.forEach((sg, i) => t0.push({ tk: tm.sigTk[i], o: 0, b: [0xFF, 0x58, 4, sg.num, Math.round(Math.log2(sg.den)), 24, 8] }));
    if (w.markers) P.events.filter(e => e.type === 'marker' || e.type === 'section').forEach(e => t0.push(meta(tks(C.ev.s(e)), e.type === 'marker' ? 6 : 6, (e.type === 'section' ? '[' + (e.kind || '') + '] ' : '') + (e.name || ''))));
    const chunks = [trackBytes(t0, (PD.i18n.pick(P.meta.title) || 'PANDURI') + ' · tempo')];
    const of = kinds => P.tracks.filter(t => kinds.includes(t.kind));
    if (w.melody || w.solo) of([w.melody ? 'melody' : '', w.solo ? 'solo' : '', 'midi']).forEach((t, i) => { const evs = [];
      S().of(t.id).filter(e => e.type === 'note').forEach(e => { const a = tks(C.ev.s(e)), b = tks(C.ev.e(e)); if (e.str) evs.push(meta(a, 1, 'PD:s=' + e.str + ',f=' + e.fret + (e.fi != null ? ',fi=' + e.fi : '') + (e.art ? ',art=' + e.art : ''))); evs.push(...noteEv(a, b - a, e.m, e.vel || 90, 1 + (i % 9))); });
      chunks.push(trackBytes(evs, t.name || t.kind)); });
    if (w.chords) of(['chords']).forEach(t => { const evs = []; S().of(t.id).filter(e => e.type === 'chord').forEach(e => { const a = tks(C.ev.s(e)), b = tks(C.ev.e(e)); evs.push(meta(a, 1, e.name || 'N.C.')); const fr = e.voicing || (C.voicingsOf(e.name)[0] || {}).frets; if (fr) fr.forEach((f, si) => { if (f != null) evs.push(...noteEv(a, b - a, PD.theory.midi(si + 1, f), 80, 11)); }); }); chunks.push(trackBytes(evs, (t.name || 'Chords') + ' (panduri voicings)')); });
    if (w.rhythm) of(['rhythm']).forEach(t => { const evs = []; S().of(t.id).filter(e => e.type === 'rhythm' && !e.guide).forEach(e => { const a = tks(C.ev.s(e)), b = tks(C.ev.e(e)), act = e.k === 's' ? 's' + (e.str || 1) : e.k, n = map[act] != null ? map[act] : map.d; evs.push(...noteEv(a, Math.max(10, b - a), n, e.vel || 90, 10)); }); chunks.push(trackBytes(evs, (t.name || 'Rhythm') + ' (PANDURI rhythm map)')); });
    if (w.lyrics) of(['lyrics']).forEach(t => { const evs = S().of(t.id).filter(e => e.type === 'lyric').map(e => meta(tks(C.ev.s(e)), 5, e.text || '')); chunks.push(trackBytes(evs, t.name || 'Lyrics')); });
    const hdr = chunk('MThd', [0, 1, (chunks.length >> 8) & 255, chunks.length & 255, (C.PPQ >> 8) & 255, C.PPQ & 255]);
    return new Uint8Array(hdr.concat(...chunks));
  }
  /** a .mid file → a melody track (and its tempo map when the project has none yet); crdsp reads the file */
  function importSMF(bytes, o) {
    const M = PD.crdsp.midi(bytes), P = S().P; o = o || {};
    S().tx('Import MIDI', () => {
      // the file's own grid: every quarter of it becomes an anchor (exact, whatever its tempo changes), and its first time signature
      if (o.tempo && M.beats && M.beats.length > 1) S().tempo(T => { T.anchorBeats(M.beats, C.PPQ); if (M.meter) T.sigs = [{ bar: 0, num: M.meter.num, den: M.meter.den, groups: null }]; T.rebuild(); });
      const t = S().addTrack({ kind: 'melody', name: o.name || 'MIDI', tb: 'abs' });
      M.notes.forEach(n => S().add({ type: 'note', trackId: t.id, tb: 'abs', s: n.t, d: n.d, m: n.m, vel: n.v || 90, src: 'import' }));
    });
    return M.notes.length;
  }

  return {
    connect, devices, setCfg, get cfg() { return cfg; }, get map() { return map; }, get learnMap() { return learnMap; }, DEF_MAP, ACTIONS, TRANSPORT,
    setMap(a, n) { map[a] = n; save(); emit('map'); }, resetMap() { map = Object.assign({}, DEF_MAP); learnMap = {}; save(); emit('map'); },
    learn(a) { learning = a; emit('learn'); }, get learning() { return learning; }, cancelLearn() { learning = null; emit('learn'); },
    presets: () => PD.store.get('cpro.midi.presets', {}), savePreset(name) { const p = PD.store.get('cpro.midi.presets', {}); p[name] = { map: Object.assign({}, map), learn: C.clone(learnMap), cfg: { curve: cfg.curve, triplet: cfg.triplet } }; PD.store.set('cpro.midi.presets', p); emit('map'); },
    loadPreset(name) { const p = PD.store.get('cpro.midi.presets', {})[name]; if (!p) return; map = Object.assign({}, DEF_MAP, p.map); learnMap = p.learn || {}; Object.assign(cfg, p.cfg || {}); save(); emit('map'); }, delPreset(name) { const p = PD.store.get('cpro.midi.presets', {}); delete p[name]; PD.store.set('cpro.midi.presets', p); emit('map'); },
    get monitor() { return monitor; }, get active() { return performance.now() - lastAct < 140; }, get lastAct() { return lastAct; },
    noteOn, noteOff, onMsg, key, recognize, panduriForm, get lastChord() { return { cands: lastCands, form: lastForm, notes: lastNotes }; },
    Rec, captureTake, get captureSize() { return capture.filter(x => x.playing).length; },
    step: { get on() { return stepOn; }, set on(v) { stepOn = v; if (v) stepPos = E().T.pos; emit('step'); }, get pos() { return stepPos; } },
    exportSMF, importSMF, actionOf, get kbOct() { return kbOct; }, on: fn => { subs.add(fn); return () => subs.delete(fn); },
    send(n, v, on) { const o = out(); if (o) o.send([on ? 0x90 : 0x80, n, on ? v : 0]); }
  };
})();
