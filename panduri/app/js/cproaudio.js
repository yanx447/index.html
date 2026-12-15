/* =====================================================================
   PANDURI Creator Pro — the audio engine (one for every workspace).

   Clock     · the AudioContext's own clock; the transport keeps one anchor
               (context time ⇄ timeline second) and everything — playhead,
               MIDI timestamps, recording — is converted through it. The UI
               only reads the position; nothing is timed by rendering.
   Scheduler · one look-ahead timer (25 ms tick, 150 ms window) schedules
               audio regions (sample-exact start, offset, fades), strokes and
               notes of PANDURI VI, the metronome and automation. A loop is
               split into segments, so the next cycle is already scheduled
               before the seam (gapless).
   Mixer     · per track: trim → phase → mono/stereo → inserts → fader → pan
               → mute/solo → output (master or a bus), sends pre / post fader,
               meters (peak, RMS, clip) read from AnalyserNodes on the real
               signal; master: inserts, fader, K-weighted loudness (BS.1770
               momentary and integrated LUFS).
   FX        · EQ (HP · LS · 3 bells · HS · LP), compressor, reverb
               (generated impulse, pre-delay, damping, cuts), delay (tempo
               sync, ping-pong), gate and recorder (AudioWorklet), limiter,
               saturation, stereo width, gain — the same builders run in the
               OfflineAudioContext, so an export sounds like the mix.
   ===================================================================== */
PD.cpro = PD.cpro || {};
PD.cpro.eng = (() => {
  const C = PD.cpro, LOOK = .15, TICK = 25;
  let ctx = null, G = null, timer = null, clickBufs = null;
  const subs = new Set(), buffers = new Map(), peaks = new Map(), loading = new Map(), workletReady = new WeakMap();
  const T = { playing: false, pos: 0, playFrom: 0, aCtx: 0, aPos: 0, rate: 1, loop: { on: false, a: 0, b: 8 }, click: false, clickMode: 'pulse', countIn: 0, preview: false, schedTo: 0, segCont: false, punch: { on: false, a: 0, b: 0 }, recStart: null, clickLevel: .7, preRoll: 0, lateMax: 0, starting: null, err: null, stall: false, wd: { ct: 0, at: 0 } };
  const emit = k => subs.forEach(fn => { try { fn(k); } catch (e) { console.error(e); } });
  const cfg = () => PD.store.get('cpro.audio', {});
  const P = () => C.store.P;

  /* ---------------- context ---------------- */
  function ensure() {
    if (ctx && ctx.state !== 'closed') { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return ctx; }
    const o = cfg(), AC = window.AudioContext || window.webkitAudioContext;
    try { ctx = new AC({ latencyHint: o.latency || 'interactive', sampleRate: o.sr || undefined }); } catch (_) { ctx = new AC(); }
    if (o.sink && ctx.setSinkId) ctx.setSinkId(o.sink).catch(e => console.warn('sink', e));
    ctx.onstatechange = () => emit('state');
    G = new Graph(ctx, {}); worklets(ctx).catch(e => console.warn('worklets', e));
    if (PD.samples && PD.samples.warm) PD.samples.warm();
    return ctx;
  }

  /* ---------------- AudioWorklet: recorder and gate ---------------- */
  const WORKLET = `class Rec extends AudioWorkletProcessor{constructor(){super();this.on=false;this.port.onmessage=e=>{if(e.data==='start')this.on=true;else if(e.data==='stop'){this.on=false;this.port.postMessage({end:currentFrame});}};}
process(ins){const i=ins[0];if(this.on&&i&&i.length&&i[0].length){const ch=i.map(c=>c.slice(0));this.port.postMessage({f:currentFrame,ch},ch.map(c=>c.buffer));}return true;}}
registerProcessor('cpro-rec',Rec);
class Gate extends AudioWorkletProcessor{static get parameterDescriptors(){return[{name:'threshold',defaultValue:-50},{name:'attack',defaultValue:1},{name:'release',defaultValue:120},{name:'hold',defaultValue:30},{name:'range',defaultValue:-80}];}
constructor(){super();this.env=0;this.g=0;this.h=0;this.open=0;}
process(ins,outs,p){const i=ins[0],o=outs[0];if(!i||!i.length){return true;}const n=i[0].length,th=Math.pow(10,p.threshold[0]/20),at=Math.exp(-1/(sampleRate*Math.max(.05,p.attack[0])/1000)),rl=Math.exp(-1/(sampleRate*Math.max(1,p.release[0])/1000)),ef=Math.exp(-1/(sampleRate*.01)),hold=p.hold[0]*sampleRate/1000,fl=Math.pow(10,p.range[0]/20);
for(let k=0;k<n;k++){let pk=0;for(let c=0;c<i.length;c++){const v=Math.abs(i[c][k]);if(v>pk)pk=v;}this.env=pk>this.env?pk:this.env*ef;let tg;if(this.env>=th){tg=1;this.h=hold;}else if(this.h>0){this.h--;tg=1;}else tg=fl;this.g=tg>this.g?tg+(this.g-tg)*at:tg+(this.g-tg)*rl;for(let c=0;c<o.length;c++)o[c][k]=(i[c]||i[0])[k]*this.g;}
return true;}}
registerProcessor('cpro-gate',Gate);`;
  let wUrl = null;
  function worklets(c) {
    if (workletReady.has(c)) return workletReady.get(c);
    if (!c.audioWorklet) { const p = Promise.reject(new Error('no AudioWorklet')); p.catch(() => {}); workletReady.set(c, p); return p; }
    wUrl = wUrl || URL.createObjectURL(new Blob([WORKLET], { type: 'text/javascript' }));
    const p = c.audioWorklet.addModule(wUrl); workletReady.set(c, p); return p;
  }

  /* ================= effects ================= */
  const FX_DEF = {
    eq: { hp: { on: false, f: 80 }, ls: { f: 120, g: 0 }, b1: { f: 400, g: 0, q: 1 }, b2: { f: 1500, g: 0, q: 1 }, b3: { f: 5000, g: 0, q: 1 }, hs: { f: 8000, g: 0 }, lp: { on: false, f: 16000 } },
    comp: { threshold: -18, ratio: 3, attack: 10, release: 160, knee: 6, makeup: 0 },
    reverb: { mix: .22, decay: 2.2, predelay: 20, size: .6, damping: .5, hicut: 9000, locut: 150 },
    delay: { time: 320, sync: null, feedback: .3, mix: .2, mode: 'mono' },
    gate: { threshold: -50, attack: 1, release: 120, hold: 30, range: -80 },
    limiter: { ceiling: -1, drive: 0, release: 80 },
    sat: { drive: 4, mix: .5, out: 0 },
    width: { width: 1 },
    gain: { db: 0 }
  };
  const FX_NAMES = { eq: 'Parametric EQ', comp: 'Compressor', reverb: 'Reverb', delay: 'Delay', gate: 'Noise Gate', limiter: 'Limiter', sat: 'Saturation', width: 'Stereo Width', gain: 'Gain / Trim' };
  const ramp = (p, v, c) => { try { p.setTargetAtTime(v, c.currentTime, .012); } catch (_) { p.value = v; } };
  function irOf(c, p) {
    const sr = c.sampleRate, len = Math.max(64, Math.floor(sr * C.clamp(p.decay, .1, 10))), b = c.createBuffer(2, len, sr), damp = C.clamp(p.damping, 0, 1), size = C.clamp(p.size, 0, 1);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch); let lp = 0, seed = ch ? 7 : 3; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741823.5 - 1; };
      for (let i = 0; i < len; i++) { const x = i / len, a = 1 - Math.min(.97, damp * x * 1.4); lp += a * (rnd() - lp); d[i] = lp * Math.exp(-6.9 * x) * (.35 + .65 * size); }
      for (let k = 1; k <= 6; k++) { const at = Math.floor(sr * (.004 + .012 * k * (.4 + size))); if (at < len) d[at] += (ch ? -1 : 1) * .5 * Math.pow(.7, k); }
    }
    return b;
  }
  /** one insert effect: { input, output, set(p), on(bool), info() } — the dry path takes over when it is bypassed */
  function fxMake(c, def) {
    const p = Object.assign({}, C.clone(FX_DEF[def.type]), def.p || {}), input = c.createGain(), output = c.createGain(), dry = c.createGain(), wetOut = c.createGain();
    input.connect(dry); dry.connect(output); wetOut.connect(output);
    let inner = { i: c.createGain(), o: c.createGain() }, set = () => {}, info = () => ({});
    const node = (type, f, q, g) => { const n = c.createBiquadFilter(); n.type = type; n.frequency.value = f; if (q != null) n.Q.value = q; if (g != null) n.gain.value = g; return n; };
    switch (def.type) {
      case 'eq': {
        const F = { hp: node('highpass', 20, .707), ls: node('lowshelf', 120, null, 0), b1: node('peaking', 400, 1, 0), b2: node('peaking', 1500, 1, 0), b3: node('peaking', 5000, 1, 0), hs: node('highshelf', 8000, null, 0), lp: node('lowpass', 20000, .707) }, L = ['hp', 'ls', 'b1', 'b2', 'b3', 'hs', 'lp'];
        L.reduce((a, k) => { a.connect(F[k]); return F[k]; }, inner.i).connect(inner.o);
        set = q => { const ny = c.sampleRate / 2 - 100; ramp(F.hp.frequency, q.hp.on ? C.clamp(q.hp.f, 10, ny) : 5, c); ramp(F.lp.frequency, q.lp.on ? C.clamp(q.lp.f, 20, ny) : ny, c);
          ['ls', 'hs', 'b1', 'b2', 'b3'].forEach(k => { ramp(F[k].frequency, C.clamp(q[k].f, 20, ny), c); ramp(F[k].gain, C.clamp(q[k].g, -24, 24), c); if (q[k].q != null) ramp(F[k].Q, C.clamp(q[k].q, .1, 18), c); }); };
        info = () => ({ response(fr) { const n = fr.length, mag = new Float32Array(n).fill(1), m = new Float32Array(n), ph = new Float32Array(n); L.forEach(k => { F[k].getFrequencyResponse(fr, m, ph); for (let i = 0; i < n; i++) mag[i] *= m[i]; }); return Array.from(mag, v => 20 * Math.log10(Math.max(1e-6, v))); } });
        break;
      }
      case 'comp': {
        const k = c.createDynamicsCompressor(), mk = c.createGain(); inner.i.connect(k); k.connect(mk); mk.connect(inner.o);
        set = q => { ramp(k.threshold, C.clamp(q.threshold, -100, 0), c); ramp(k.ratio, C.clamp(q.ratio, 1, 20), c); ramp(k.attack, C.clamp(q.attack, 0, 1000) / 1000, c); ramp(k.release, C.clamp(q.release, 10, 1000) / 1000, c); ramp(k.knee, C.clamp(q.knee, 0, 40), c); ramp(mk.gain, C.dbToGain(q.makeup || 0), c); };
        info = () => ({ reduction: () => k.reduction }); break;
      }
      case 'reverb': {
        const pre = c.createDelay(1), cv = c.createConvolver(), hi = node('lowpass', 9000, .5), lo = node('highpass', 150, .5), wet = c.createGain(), dr = c.createGain();
        inner.i.connect(dr); dr.connect(inner.o); inner.i.connect(pre); pre.connect(cv); cv.connect(lo); lo.connect(hi); hi.connect(wet); wet.connect(inner.o);
        let key = ''; set = q => { const k2 = [q.decay, q.size, q.damping].join(); if (k2 !== key) { key = k2; cv.buffer = irOf(c, q); } ramp(pre.delayTime, C.clamp(q.predelay, 0, 500) / 1000, c); ramp(hi.frequency, C.clamp(q.hicut, 500, 20000), c); ramp(lo.frequency, C.clamp(q.locut, 20, 2000), c); ramp(wet.gain, C.clamp(q.mix, 0, 1), c); ramp(dr.gain, 1 - C.clamp(q.mix, 0, 1) * .5, c); };
        break;
      }
      case 'delay': {
        const dl = c.createDelay(4), dr2 = c.createDelay(4), fb = c.createGain(), wet = c.createGain(), dr = c.createGain(), mer = c.createChannelMerger(2), spl = c.createChannelSplitter(2);
        inner.i.connect(dr); dr.connect(inner.o);
        let mode = null; set = q => {
          const sec = q.sync ? C.GRIDS[q.sync] / C.PPQ * 60 / (C.tm ? C.tm.getTempoAtTime(T.playing ? position() : T.pos) : 120) : q.time / 1000;
          ramp(dl.delayTime, C.clamp(sec, .001, 3.9), c); ramp(dr2.delayTime, C.clamp(sec, .001, 3.9), c); ramp(fb.gain, C.clamp(q.feedback, 0, .95), c); ramp(wet.gain, C.clamp(q.mix, 0, 1), c); ramp(dr.gain, 1 - C.clamp(q.mix, 0, 1) * .5, c);
          if (q.mode !== mode) { mode = q.mode; [dl, dr2, fb, spl, mer].forEach(n => { try { n.disconnect(); } catch (_) {} }); try { inner.i.disconnect(dl); } catch (_) {}
            if (mode === 'pingpong') { inner.i.connect(spl); spl.connect(dl, 0); dl.connect(mer, 0, 0); dl.connect(fb); fb.connect(dr2); dr2.connect(mer, 0, 1); dr2.connect(dl); mer.connect(wet); }
            else { inner.i.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); } wet.connect(inner.o); } };
        info = () => ({ retime: () => set(p) }); break;
      }
      case 'gate': {
        let g = null; inner.i.connect(inner.o);   // until the worklet is ready the signal passes
        worklets(c).then(() => { g = new AudioWorkletNode(c, 'cpro-gate', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2] }); try { inner.i.disconnect(inner.o); } catch (_) {} inner.i.connect(g); g.connect(inner.o); set(p); }).catch(() => {});
        set = q => { if (!g) return; ['threshold', 'attack', 'release', 'hold', 'range'].forEach(k => ramp(g.parameters.get(k), q[k], c)); }; break;
      }
      case 'limiter': {
        const dv = c.createGain(), k = c.createDynamicsCompressor(), ce = c.createGain(); inner.i.connect(dv); dv.connect(k); k.connect(ce); ce.connect(inner.o);
        k.knee.value = 0; k.ratio.value = 20; k.attack.value = .001;
        // a fast 20:1 compressor at the ceiling — not a true-peak limiter (the UI says so)
        set = q => { ramp(dv.gain, C.dbToGain(q.drive || 0), c); ramp(k.threshold, C.clamp(q.ceiling, -60, 0), c); ramp(k.release, C.clamp(q.release, 10, 1000) / 1000, c); ce.gain.value = 1; };
        info = () => ({ reduction: () => k.reduction }); break;
      }
      case 'sat': {
        const ws = c.createWaveShaper(), wet = c.createGain(), dr = c.createGain(), og = c.createGain(); ws.oversample = '4x'; inner.i.connect(dr); dr.connect(og); inner.i.connect(ws); ws.connect(wet); wet.connect(og); og.connect(inner.o);
        let dk = null; set = q => { if (q.drive !== dk) { dk = q.drive; const n = 2048, cu = new Float32Array(n), k = Math.max(1, q.drive); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; cu[i] = Math.tanh(k * x) / Math.tanh(k); } ws.curve = cu; } ramp(wet.gain, C.clamp(q.mix, 0, 1), c); ramp(dr.gain, 1 - C.clamp(q.mix, 0, 1), c); ramp(og.gain, C.dbToGain(q.out || 0), c); };
        break;
      }
      case 'width': {
        const sp = c.createChannelSplitter(2), mg = c.createChannelMerger(2), mL = c.createGain(), mR = c.createGain(), sL = c.createGain(), sR = c.createGain(), oL = c.createGain(), oR = c.createGain();
        inner.i.connect(sp); sp.connect(mL, 0); sp.connect(mR, 1); sp.connect(sL, 0); sp.connect(sR, 1);
        mL.gain.value = .5; mR.gain.value = .5; mL.connect(oL); mR.connect(oL); mL.connect(oR); mR.connect(oR); sL.connect(oL); sR.connect(oL); oL.connect(mg, 0, 0); oR.connect(mg, 0, 1); mg.connect(inner.o);
        const sLR = c.createGain(), sRL = c.createGain(); sp.connect(sLR, 0); sp.connect(sRL, 1); sLR.connect(oR); sRL.connect(oR);
        set = q => { const w = C.clamp(q.width, 0, 2) * .5; ramp(sL.gain, w, c); ramp(sR.gain, -w, c); ramp(sLR.gain, -w, c); ramp(sRL.gain, w, c); };   // L = M + S, R = M − S, S = (L − R)/2 · width
        break;
      }
      default: { const g = c.createGain(); inner.i.connect(g); g.connect(inner.o); set = q => ramp(g.gain, C.dbToGain(q.db || 0), c); }
    }
    input.connect(inner.i); inner.o.connect(wetOut);
    const fx = { id: def.id, type: def.type, input, output, p,
      set(q) { Object.assign(p, q || {}); set(p); }, on(v) { ramp(dry.gain, v ? 0 : 1, c); ramp(wetOut.gain, v ? 1 : 0, c); }, info: () => info(), dispose() { try { input.disconnect(); output.disconnect(); } catch (_) {} } };
    set(p); dry.gain.value = def.on === false ? 1 : 0; wetOut.gain.value = def.on === false ? 0 : 1;
    return fx;
  }

  /* ================= the mixer graph (realtime or offline) ================= */
  class Graph {
    constructor(c, o) { this.c = c; this.o = o || {}; this.strips = new Map(); this.master = this.strip({ id: 'master' }, true); this.master.out.connect(c.destination); this.click = c.createGain(); this.click.connect(this.master.input); }
    strip(t, isMaster) {
      const c = this.c, s = { id: t.id, input: c.createGain(), trim: c.createGain(), phase: c.createGain(), mono: c.createGain(), fxIn: c.createGain(), fxOut: c.createGain(), fader: c.createGain(), pan: c.createStereoPanner(), mute: c.createGain(), out: c.createGain(), fx: [], sends: new Map(), fxKey: '' };
      s.mono.channelCountMode = 'explicit'; s.mono.channelCount = 2; s.mono.channelInterpretation = 'speakers';
      s.input.connect(s.trim); s.trim.connect(s.phase); s.phase.connect(s.mono); s.mono.connect(s.fxIn); s.fxIn.connect(s.fxOut); s.fxOut.connect(s.fader); s.fader.connect(s.pan); s.pan.connect(s.mute); s.mute.connect(s.out);
      if (!this.o.offline) { s.split = c.createChannelSplitter(2); s.mute.connect(s.split); s.an = [0, 1].map(i => { const a = c.createAnalyser(); a.fftSize = 2048; a.smoothingTimeConstant = 0; s.split.connect(a, i); return a; }); s.buf = new Float32Array(2048); s.clip = 0; s.peakHold = [0, 0]; }
      if (isMaster && !this.o.offline) {   // K-weighting (BS.1770): a high shelf and a high-pass in front of the loudness meter
        const sh = c.createBiquadFilter(); sh.type = 'highshelf'; sh.frequency.value = 1681; sh.gain.value = 4; const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 38; hp.Q.value = .5;
        const ks = c.createChannelSplitter(2); s.mute.connect(sh); sh.connect(hp); hp.connect(ks); s.kw = [0, 1].map(i => { const a = c.createAnalyser(); a.fftSize = 32768; ks.connect(a, i); return a; }); s.kbuf = new Float32Array(32768);
      }
      if (!isMaster) this.strips.set(t.id, s);
      return s;
    }
    target(id) { if (!id || id === 'master') return this.master; return this.strips.get(id) || this.master; }
    /** make the graph match the project's tracks (create, remove, route, parameters, inserts, sends) */
    sync(Pj, only) {
      const c = this.c, tracks = Pj.tracks, soloOn = tracks.some(t => t.solo), seen = new Set();
      tracks.forEach(t => { seen.add(t.id); if (!this.strips.has(t.id)) this.strip(t); });
      [...this.strips.keys()].forEach(id => { if (!seen.has(id)) { const s = this.strips.get(id); try { s.out.disconnect(); s.input.disconnect(); } catch (_) {} s.fx.forEach(f => f.dispose()); this.strips.delete(id); } });
      tracks.forEach(t => this.apply(t, this.strips.get(t.id), soloOn, only));
      this.apply(Object.assign({ id: 'master', kind: 'master', out: null }, Pj.master), this.master, false, null);
    }
    apply(t, s, soloOn, only) {
      const c = this.c, bus = t.kind === 'bus' || t.kind === 'aux' || t.kind === 'master', autoVol = t.auto && t.auto.vol && t.auto.vol.pts && t.auto.vol.pts.length && t.autoMode !== 'off';
      ramp(s.trim.gain, C.dbToGain(t.trim || 0), c); ramp(s.phase.gain, t.phase ? -1 : 1, c); s.mono.channelCount = t.mono ? 1 : 2;
      if (!autoVol || this.o.offline) ramp(s.fader.gain, C.dbToGain(t.vol || 0), c);
      if (!(t.auto && t.auto.pan && t.auto.pan.pts && t.auto.pan.pts.length && t.autoMode !== 'off')) ramp(s.pan.pan, C.clamp(t.pan || 0, -1, 1), c);
      const audible = only ? (bus || only.has(t.id)) : (!t.mute && (!soloOn || t.solo || bus));
      ramp(s.mute.gain, audible ? 1 : 0, c);
      if (t.kind !== 'master') { const want = t.out || 'master'; if (s.route !== want) { try { s.out.disconnect(); } catch (_) {} s.out.connect(this.target(want === t.id ? 'master' : want).input); s.route = want; } }
      // inserts: rebuilt when the list changes, otherwise only their parameters
      const key = (t.fx || []).map(f => f.id + ':' + f.type).join('|');
      if (key !== s.fxKey) { s.fxKey = key; try { s.fxIn.disconnect(); } catch (_) {} s.fx.forEach(f => f.dispose()); s.fx = (t.fx || []).map(d => fxMake(c, d)); let n = s.fxIn; s.fx.forEach(f => { n.connect(f.input); n = f.output; }); n.connect(s.fxOut); }
      s.fx.forEach((f, i) => { const d = t.fx[i]; f.set(d.p); f.on(d.on !== false); });
      // sends
      const sk = new Set(); (t.sends || []).forEach(sd => { const k = sd.bus; sk.add(k); let g = s.sends.get(k); if (!g || g.pre !== !!sd.pre) { if (g) try { g.node.disconnect(); } catch (_) {} const n = c.createGain(); (sd.pre ? s.fxOut : s.mute).connect(n); n.connect(this.target(k).input); g = { node: n, pre: !!sd.pre }; s.sends.set(k, g); } ramp(g.node.gain, sd.on === false ? 0 : C.dbToGain(sd.db != null ? sd.db : -12), c); });
      [...s.sends.keys()].forEach(k => { if (!sk.has(k)) { try { s.sends.get(k).node.disconnect(); } catch (_) {} s.sends.delete(k); } });
    }
  }

  /* ================= meters ================= */
  const LUFS = { blocks: [], last: 0, m: -Infinity, i: -Infinity };
  /** { peak: [dBL, dBR], rms: [..], clip } of a track or 'master', from the analysers (the real signal) */
  function meter(id) {
    if (!G) return null; const s = id === 'master' ? G.master : G.strips.get(id); if (!s || !s.an) return null;
    const out = { peak: [-Infinity, -Infinity], rms: [-Infinity, -Infinity], clip: false };
    s.an.forEach((a, i) => { a.getFloatTimeDomainData(s.buf); let pk = 0, sq = 0; for (let k = 0; k < s.buf.length; k++) { const v = s.buf[k], av = v < 0 ? -v : v; if (av > pk) pk = av; sq += v * v; } out.peak[i] = C.gainToDb(pk); out.rms[i] = C.gainToDb(Math.sqrt(sq / s.buf.length)); if (pk >= .999) s.clip = performance.now(); });
    out.clip = s.clip && performance.now() - s.clip < 2500; return out;
  }
  /** momentary (400 ms) and integrated loudness of the master, K-weighted; call every ~100 ms */
  function loudness() {
    const s = G && G.master; if (!s || !s.kw) return LUFS; const n = Math.min(s.kbuf.length, Math.round(ctx.sampleRate * .4)); let sum = 0;
    s.kw.forEach(a => { a.getFloatTimeDomainData(s.kbuf); let q = 0; for (let k = s.kbuf.length - n; k < s.kbuf.length; k++) q += s.kbuf[k] * s.kbuf[k]; sum += q / n; });
    LUFS.m = sum > 0 ? -.691 + 10 * Math.log10(sum) : -Infinity;
    if (T.playing && isFinite(LUFS.m)) { LUFS.blocks.push(sum); if (LUFS.blocks.length > 36000) LUFS.blocks.shift(); }
    const abs = LUFS.blocks.filter(z => -.691 + 10 * Math.log10(z) > -70); if (abs.length) { const mean = abs.reduce((a, b) => a + b, 0) / abs.length, rel = -.691 + 10 * Math.log10(mean) - 10, gated = abs.filter(z => -.691 + 10 * Math.log10(z) > rel); const mg = gated.reduce((a, b) => a + b, 0) / Math.max(1, gated.length); LUFS.i = gated.length ? -.691 + 10 * Math.log10(mg) : -Infinity; }
    return LUFS;
  }
  function resetLoudness() { LUFS.blocks = []; LUFS.i = -Infinity; }
  function clearClip(id) { const s = id === 'master' ? G && G.master : G && G.strips.get(id); if (s) s.clip = 0; }

  /* ================= assets: decode, peaks (worker), WAV ================= */
  const PEAK_WORKER = `onmessage=e=>{const{id,ch,len}=e.data,L=[64,256,1024,4096],out={};let pk=0,sq=0;
const n0=Math.ceil(len/64),a0=new Float32Array(n0*2);for(let i=0;i<n0;i++){let mn=1,mx=-1;const s0=i*64,s1=Math.min(len,s0+64);for(const c of ch)for(let k=s0;k<s1;k++){const v=c[k];if(v<mn)mn=v;if(v>mx)mx=v;const av=v<0?-v:v;if(av>pk)pk=av;sq+=v*v;}if(mn>mx){mn=0;mx=0;}a0[2*i]=mn;a0[2*i+1]=mx;}out[64]=a0;
let prev=a0,ps=64;for(const spp of L.slice(1)){const f=spp/ps,n=Math.ceil(prev.length/2/f),a=new Float32Array(n*2);for(let i=0;i<n;i++){let mn=1,mx=-1;for(let k=i*f;k<Math.min(prev.length/2,(i+1)*f);k++){if(prev[2*k]<mn)mn=prev[2*k];if(prev[2*k+1]>mx)mx=prev[2*k+1];}a[2*i]=mn;a[2*i+1]=mx;}out[spp]=a;prev=a;ps=spp;}
postMessage({id,out,peak:pk,rms:Math.sqrt(sq/Math.max(1,len*ch.length))});};`;
  let pw = null; const pwWait = new Map();
  function peakWorker() { if (pw) return pw; pw = new Worker(URL.createObjectURL(new Blob([PEAK_WORKER], { type: 'text/javascript' }))); pw.onmessage = e => { const r = e.data, w = pwWait.get(r.id); peaks.set(r.id, { levels: r.out, peak: r.peak, rms: r.rms }); if (w) { pwWait.delete(r.id); w(peaks.get(r.id)); } emit('peaks'); }; return pw; }
  function makePeaks(id, b) { return new Promise(res => { pwWait.set(id, res); const ch = []; for (let i = 0; i < b.numberOfChannels; i++) ch.push(b.getChannelData(i).slice()); peakWorker().postMessage({ id, ch, len: b.length }, ch.map(channel => channel.buffer)); }); }
  /** WAV / FLAC / MP3 / M4A / OGG through the browser's decoder; AIFF through crdsp's reader */
  async function decode(blob, name) {
    const ab = await blob.arrayBuffer(), c = ensure();
    if (/\.(aif|aiff|aifc)$/i.test(name || '') || /aiff/.test(blob.type)) { const A = PD.crdsp.aiff(ab), b = c.createBuffer(A.ch.length, A.ch[0].length, A.sr); A.ch.forEach((d, i) => b.copyToChannel(d, i)); return { buf: b, bits: A.bits || null, sr: A.sr, ch: A.ch.length }; }
    const info = headerInfo(new DataView(ab));
    const buf = await c.decodeAudioData(ab);
    return Object.assign({ buf }, info);
  }
  /** what the file itself says — sample rate, channels, bit depth — read from its header (WAV, FLAC, MP3, M4A/AAC, OGG);
      the browser's decoder resamples to the context's rate, so the decoded buffer cannot tell the file's own rate */
  function headerInfo(v) {
    const out = { sr: null, ch: null, bits: null }, n = v.byteLength, str = (o, l) => { let x = ''; for (let i = 0; i < l && o + i < n; i++) x += String.fromCharCode(v.getUint8(o + i)); return x; };
    try {
      const tag = str(0, 4);
      if (tag === 'RIFF') { let o = 12; while (o < Math.min(n - 8, 1 << 20)) { const id = str(o, 4), sz = v.getUint32(o + 4, true); if (id === 'fmt ') { out.ch = v.getUint16(o + 10, true); out.sr = v.getUint32(o + 12, true); out.bits = v.getUint16(o + 22, true); break; } o += 8 + sz + (sz & 1); } }
      else if (tag === 'fLaC') { const b = i => v.getUint8(8 + i); out.sr = (b(10) << 12) | (b(11) << 4) | (b(12) >> 4); out.ch = ((b(12) >> 1) & 7) + 1; out.bits = (((b(12) & 1) << 4) | (b(13) >> 4)) + 1; }
      else if (tag === 'OggS') { for (let i = 0; i < Math.min(n - 20, 4096); i++) { if (str(i, 7) === '\x01vorbis') { out.ch = v.getUint8(i + 11); out.sr = v.getUint32(i + 12, true); break; } if (str(i, 8) === 'OpusHead') { out.ch = v.getUint8(i + 9); out.sr = v.getUint32(i + 12, true) || 48000; break; } } }
      else if (str(4, 4) === 'ftyp') { for (let i = 8; i < Math.min(n - 40, 4 << 20); i++) if (v.getUint8(i) === 0x6d && str(i, 4) === 'mp4a') { out.ch = v.getUint16(i + 20); out.sr = v.getUint16(i + 28); break; } }
      else { let o = 0; if (str(0, 3) === 'ID3') o = 10 + ((v.getUint8(6) & 127) << 21 | (v.getUint8(7) & 127) << 14 | (v.getUint8(8) & 127) << 7 | (v.getUint8(9) & 127));   // MP3: the first frame header after the ID3 tag
        for (let i = o; i < Math.min(n - 4, o + 65536); i++) { if (v.getUint8(i) !== 0xFF || (v.getUint8(i + 1) & 0xE0) !== 0xE0) continue; const b1 = v.getUint8(i + 1), b2 = v.getUint8(i + 2), b3 = v.getUint8(i + 3), ver = (b1 >> 3) & 3, layer = (b1 >> 1) & 3, si = (b2 >> 2) & 3; if (ver === 1 || layer === 0 || si === 3 || (b2 >> 4) === 15 || (b2 >> 4) === 0) continue;
          out.sr = [[11025, 12000, 8000], null, [22050, 24000, 16000], [44100, 48000, 32000]][ver][si]; out.ch = (b3 >> 6) === 3 ? 1 : 2; break; } }
    } catch (_) {}
    return out;
  }
  const blobKey = (pid, aid) => 'cr.a.' + pid + '.' + aid;
  /** the audio of an asset, from this device (IndexedDB) or the private bucket; null when it is missing (→ Relink) */
  async function loadAsset(a) {
    if (buffers.has(a.id)) return buffers.get(a.id);
    if (loading.has(a.id)) return loading.get(a.id);
    const pid = P().id, job = (async () => {
      let b = await PD.blobs.get(blobKey(pid, a.id) + '.play').catch(() => null) || await PD.blobs.get(blobKey(pid, a.id)).catch(() => null);
      if (!b && a.main) b = await PD.blobs.get('ml.own.' + pid).catch(() => null);
      if (!b && (a.playPath || a.path) && PD.cloud && PD.cloud.user) b = await PD.cloud.storage.read(a.playPath || a.path, 'creator-audio').catch(() => null);
      if (!b) { a.missing = true; emit('assets'); return null; }
      const d = await decode(b, a.name); a.missing = false; buffers.set(a.id, d.buf); makePeaks(a.id, d.buf); emit('assets'); if (T.playing) seek(position()); return d.buf;   // playing already: it joins now, not at the next start
    })().finally(() => loading.delete(a.id));
    loading.set(a.id, job); return job;
  }
  /** a new file → an asset (kept on this device first; the project says where it lives) */
  async function importFile(file, o) {
    o = o || {};
    const project = P(), id = C.uid('a'), pid = project.id;
    const d = await decode(file, file.name), b = d.buf;
    if (P() !== project) return null;
    const key = blobKey(pid, id);
    await PD.blobs.put(key, file);
    const pk = await makePeaks(id, b);
    if (P() !== project) {
      PD.blobs.del(key).catch(() => {});
      return null;
    }
    buffers.set(id, b);
    return { id, kind: 'audio', name: file.name, mime: file.type || '', size: file.size, ext: ((file.name.match(/\.([a-z0-9]{1,5})$/i) || [])[1] || 'bin').toLowerCase(), dur: +b.duration.toFixed(6), sr: d.sr || b.sampleRate, srDecoded: d.sr ? null : b.sampleRate, ch: d.ch || b.numberOfChannels, bits: d.bits, peak: +C.gainToDb(pk.peak).toFixed(2), role: o.role || null, added: Date.now(), local: true };
  }
  async function putBuffer(b, name, o) {   // a recording or a stem → asset (32-bit float WAV, nothing lost)
    const id = C.uid('a'), pid = P().id, blob = new Blob([wav(b, { bits: 32, float: true })], { type: 'audio/wav' });
    await PD.blobs.put(blobKey(pid, id), blob); buffers.set(id, b); const pk = await makePeaks(id, b);
    return Object.assign({ id, kind: 'audio', name, mime: 'audio/wav', size: blob.size, ext: 'wav', dur: +b.duration.toFixed(6), sr: b.sampleRate, ch: b.numberOfChannels, bits: 32, peak: +C.gainToDb(pk.peak).toFixed(2), added: Date.now(), local: true }, o || {});
  }
  /** relink a missing asset to a file the owner picks (its length must match within 50 ms) */
  async function relink(a, file) { const d = await decode(file, file.name); if (a.dur && Math.abs(d.buf.duration - a.dur) > .05) throw new Error('length ' + d.buf.duration.toFixed(3) + ' s ≠ ' + a.dur.toFixed(3) + ' s'); await PD.blobs.put(blobKey(P().id, a.id), file); buffers.set(a.id, d.buf); makePeaks(a.id, d.buf); a.missing = false; emit('assets'); return true; }
  /** an AudioBuffer (or channel arrays) → WAV: 16 / 24-bit integer (TPDF dither optional) or 32-bit float */
  /** FLAC, lossless: STREAMINFO, frames of 4096 samples, a FIXED predictor (order 0–4, the best per channel and frame), Rice-coded
      residuals, CRC-8 / CRC-16. The samples are quantised exactly as wav() does with the same settings (gain, dither, mono). */
  const CRC8 = new Uint8Array(256), CRC16 = new Uint16Array(256);
  for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 0x80 ? ((c << 1) ^ 0x07) & 255 : (c << 1) & 255; CRC8[i] = c; let d = i << 8; for (let k = 0; k < 8; k++) d = d & 0x8000 ? ((d << 1) ^ 0x8005) & 0xFFFF : (d << 1) & 0xFFFF; CRC16[i] = d; }
  function flac(b, o) {
    o = o || {}; const ch = b.getChannelData ? Array.from({ length: b.numberOfChannels }, (_, i) => b.getChannelData(i)) : b.ch, sr = b.sampleRate || b.sr, n = ch[0].length, bits = o.bits === 24 ? 24 : 16, nc = o.mono ? 1 : ch.length;
    const gain = o.gain || 1, max = Math.pow(2, bits - 1) - 1, dith = o.dither ? 1 / max : 0, Q = Array.from({ length: nc }, () => new Int32Array(n));
    for (let i = 0; i < n; i++) for (let c = 0; c < nc; c++) { let v = (o.mono ? ch.reduce((a, x) => a + x[i], 0) / ch.length : ch[c][i]) * gain; if (dith) v += (Math.random() - Math.random()) * dith; Q[c][i] = Math.round(C.clamp(v, -1, 1) * max); }
    let out = new Uint8Array(Math.max(1 << 16, n * nc * (bits / 8) + 8192)), pos = 0, acc = 0, nb = 0; const POW = []; for (let k = 0; k <= 40; k++) POW[k] = Math.pow(2, k);
    const byte = v => { if (pos >= out.length) { const o2 = new Uint8Array(out.length * 2); o2.set(out); out = o2; } out[pos++] = v; };
    const put = (v, k) => { if (!k) return; acc = acc * POW[k] + (k >= 32 ? v : (v & (POW[k] - 1))); nb += k; while (nb >= 8) { nb -= 8; const d = POW[nb], by = Math.floor(acc / d); byte(by & 255); acc -= by * d; } };
    const unary = q => { while (q >= 24) { put(0, 24); q -= 24; } put(1, q + 1); };
    const BS = 4096, frames = Math.ceil(n / BS);
    // fLaC · STREAMINFO (the MD5 is left zero: "not computed", which the format allows)
    [0x66, 0x4C, 0x61, 0x43].forEach(byte); put(1, 1); put(0, 7); put(34, 24); put(Math.min(BS, n) || 16, 16); put(Math.min(BS, n) || 16, 16); put(0, 24); put(0, 24); put(sr, 20); put(nc - 1, 3); put(bits - 1, 5); put(Math.floor(n / POW[32]), 4); put(Math.floor(n / 65536) % 65536, 16); put(n % 65536, 16); for (let i = 0; i < 16; i++) byte(0);
    const res = new Int32Array(BS);
    for (let fr = 0; fr < frames; fr++) {
      const a = fr * BS, bs = Math.min(BS, n - a), fs = pos;
      put(0x3FFE, 14); put(0, 1); put(0, 1); put(7, 4); put(0, 4); put(nc - 1, 4); put(bits === 24 ? 6 : 4, 3); put(0, 1);
      if (fr < 0x80) byte(fr); else if (fr < 0x800) { byte(0xC0 | (fr >> 6)); byte(0x80 | (fr & 63)); } else if (fr < 0x10000) { byte(0xE0 | (fr >> 12)); byte(0x80 | ((fr >> 6) & 63)); byte(0x80 | (fr & 63)); } else { byte(0xF0 | (fr >> 18)); byte(0x80 | ((fr >> 12) & 63)); byte(0x80 | ((fr >> 6) & 63)); byte(0x80 | (fr & 63)); }
      put(bs - 1, 16); let c8 = 0; for (let i = fs; i < pos; i++) c8 = CRC8[c8 ^ out[i]]; byte(c8);
      for (let c = 0; c < nc; c++) {
        const x = Q[c].subarray(a, a + bs); let best = 0, bestS = Infinity;
        if (bs > 4) for (let ord = 0; ord <= 4; ord++) { let sm = 0; for (let i = 4; i < bs; i++) { const r = ord === 0 ? x[i] : ord === 1 ? x[i] - x[i - 1] : ord === 2 ? x[i] - 2 * x[i - 1] + x[i - 2] : ord === 3 ? x[i] - 3 * x[i - 1] + 3 * x[i - 2] - x[i - 3] : x[i] - 4 * x[i - 1] + 6 * x[i - 2] - 4 * x[i - 3] + x[i - 4]; sm += r < 0 ? -r : r; } if (sm < bestS) { bestS = sm; best = ord; } }
        const ord = best; put(0, 1); put(8 | ord, 6); put(0, 1);
        for (let i = 0; i < ord; i++) put(x[i], bits);
        let su = 0; const m = bs - ord; for (let i = ord; i < bs; i++) { const r = ord === 0 ? x[i] : ord === 1 ? x[i] - x[i - 1] : ord === 2 ? x[i] - 2 * x[i - 1] + x[i - 2] : ord === 3 ? x[i] - 3 * x[i - 1] + 3 * x[i - 2] - x[i - 3] : x[i] - 4 * x[i - 1] + 6 * x[i - 2] - 4 * x[i - 3] + x[i - 4]; const u = r >= 0 ? 2 * r : -2 * r - 1; res[i - ord] = u; su += u; }
        let k0 = m ? C.clamp(Math.floor(Math.log2(su / m + 1)), 0, 30) : 0, kb = k0, bb = Infinity;   // RICE (4-bit parameter, ≤ 14) or RICE2 (5-bit, ≤ 30: 24-bit audio)
        for (let k = Math.max(0, k0 - 1); k <= Math.min(30, k0 + 1); k++) { let tb = m * (k + 1); for (let i = 0; i < m; i++) tb += Math.floor(res[i] / POW[k]); if (tb < bb) { bb = tb; kb = k; } }
        const r2 = kb > 14 ? 1 : 0; put(r2, 2); put(0, 4); put(kb, r2 ? 5 : 4); const P2 = POW[kb]; for (let i = 0; i < m; i++) { const u = res[i]; unary(Math.floor(u / P2)); put(u % P2, kb); }
      }
      if (nb) put(0, 8 - nb); let c16 = 0; for (let i = fs; i < pos; i++) c16 = ((c16 << 8) & 0xFFFF) ^ CRC16[(c16 >> 8) ^ out[i]]; put(c16, 16);
    }
    return out.slice(0, pos);
  }
  function wav(b, o) {
    o = o || {}; const ch = b.getChannelData ? Array.from({ length: b.numberOfChannels }, (_, i) => b.getChannelData(i)) : b.ch, sr = b.sampleRate || b.sr, n = ch[0].length, bits = o.bits || 16, fl = !!o.float && bits === 32, bps = bits / 8, nc = o.mono ? 1 : ch.length;
    const gain = o.gain || 1, dv = new DataView(new ArrayBuffer(44 + n * nc * bps)), str = (p, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(p + i, s.charCodeAt(i)); };
    str(0, 'RIFF'); dv.setUint32(4, 36 + n * nc * bps, true); str(8, 'WAVE'); str(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, fl ? 3 : 1, true); dv.setUint16(22, nc, true); dv.setUint32(24, sr, true); dv.setUint32(28, sr * nc * bps, true); dv.setUint16(32, nc * bps, true); dv.setUint16(34, bits, true); str(36, 'data'); dv.setUint32(40, n * nc * bps, true);
    const max = Math.pow(2, bits - 1) - 1, dith = o.dither && !fl ? 1 / max : 0; let p = 44;
    for (let i = 0; i < n; i++) for (let c2 = 0; c2 < nc; c2++) {
      let v = (o.mono ? ch.reduce((a, x) => a + x[i], 0) / ch.length : ch[c2][i]) * gain;
      if (fl) { dv.setFloat32(p, v, true); p += 4; continue; }
      if (dith) v += (Math.random() - Math.random()) * dith;
      const q = Math.round(C.clamp(v, -1, 1) * max);
      if (bits === 16) dv.setInt16(p, q, true); else { dv.setUint8(p, q & 255); dv.setUint8(p + 1, (q >> 8) & 255); dv.setUint8(p + 2, (q >> 16) & 255); }
      p += bps;
    }
    return dv.buffer;
  }

  /* ================= transport ================= */
  const outLat = () => ctx ? (ctx.outputLatency || ctx.baseLatency || 0) : 0;
  /** timeline second at a context time (loop aware) */
  function posAt(c) {
    if (!T.playing) return T.pos;
    const lin = T.aPos + (c - T.aCtx) * T.rate, L = T.loop;
    if (L.on && L.b - L.a > .01 && T.aPos < L.b && lin >= L.b) return L.a + ((lin - L.b) % (L.b - L.a));
    return lin;
  }
  /** what is heard now (the output latency taken into account) */
  function position() { return T.playing ? posAt(ctx.currentTime - outLat()) : T.pos; }
  /** context time of a timeline second in the current pass (for an immediate sound at a place) */
  function ctxAt(s) { return T.aCtx + (s - T.aPos) / T.rate; }
  /** Play from the playhead. When the audio device is not running yet (suspended, a Bluetooth output waking up) the
      transport waits for it — T.starting — instead of starting a clock that does not move; a device that does not start
      within 2.5 s is an error the UI shows (T.err), never a silent "playing" state. */
  function play(o) {
    o = o || {}; const c = ensure(); if (T.playing) return Promise.resolve(true); if (T.starting) return T.starting;
    if (c.state !== 'running') {
      const tok = {}; T.startTok = tok;
      const job = (async () => {
        emit('starting');
        const ok = await Promise.race([c.resume().then(() => true, () => false), new Promise(r => setTimeout(() => r(false), 2500))]);
        if (T.startTok !== tok) return false;   // pressed again while waiting: cancelled
        T.starting = null;
        if (!ok || c.state !== 'running') { T.err = { at: Date.now(), why: 'ctx:' + c.state }; emit('error'); return false; }
        if (T.playing) return true; begin(c, o); return true;
      })();
      T.starting = job; return job;
    }
    begin(c, o); return Promise.resolve(true);
  }
  function begin(c, o) {
    T.err = null; T.stall = false;
    resetLoudness(); C.vi.resetStats();
    let from = o.from != null ? o.from : T.pos;
    if (T.loop.on && (from >= T.loop.b || from < T.loop.a - 1e-6) && o.loopStart !== false && !o.keepPos) from = T.loop.a;
    T.playFrom = from; T.preRoll = 0;
    if (o.countIn) { const bar = barSec(from); T.preRoll = bar * o.countIn; }
    T.aCtx = c.currentTime + .06; T.aPos = from - T.preRoll; T.playing = true; T.schedTo = T.aCtx; T.segCont = false; T.started = new Set(); T.live = [];
    T.wd = { ct: c.currentTime, at: performance.now() };
    G.sync(P());
    clearInterval(timer); timer = setInterval(tick, TICK); tick();
    emit('play');
  }
  const barSec = s => { const tm = C.tm, tk = tm.secondsToTicks(s), B = tm.barAt(tk); return tm.ticksToSeconds(B.tk + B.len) - tm.ticksToSeconds(B.tk); };
  function silence(at) { (T.live || []).forEach(n => { try { if (n.g) { n.g.gain.cancelScheduledValues(at); n.g.gain.setTargetAtTime(0, at, .006); } n.src.stop(at + .05); } catch (_) {} }); T.live = []; C.vi.stopAll(ctx, at); }
  function pause() { if (!T.playing) return; const p = position(); clearInterval(timer); timer = null; silence(ctx.currentTime); T.playing = false; T.pos = Math.max(0, p); emit('stop'); }
  function stop() { const was = T.playing; pause(); if (was) T.pos = T.playFrom; else T.pos = 0; emit('seek'); }
  function seek(s) { s = Math.max(-30, +s || 0); if (T.playing) { silence(ctx.currentTime); T.aCtx = ctx.currentTime + .03; T.aPos = s; T.schedTo = T.aCtx; T.segCont = false; T.preRoll = 0; } else T.pos = s; emit('seek'); }
  function setRate(r) { const p = position(); T.rate = C.clamp(r, .25, 2); if (T.playing) seek(p); emit('rate'); }
  function setLoop(a, b, on) { if (a != null) T.loop.a = Math.max(0, Math.min(a, b)); if (b != null) T.loop.b = Math.max(a, b); if (on != null) T.loop.on = on; emit('loop'); }

  /* ================= the scheduler ================= */
  function tick() {
    if (!T.playing) return;
    const now = ctx.currentTime, until = now + LOOK, late = now - T.schedTo; if (late > 0) T.lateMax = Math.max(T.lateMax, late);
    // the device clock must move: a stalled output (device gone, asleep) is reported and woken, not shown as playing
    { const w = T.wd, pn = performance.now(); if (now > w.ct + 1e-4) { w.ct = now; w.at = pn; if (T.stall) { T.stall = false; emit('state'); } } else if (pn - w.at > 1000 && !T.stall) { T.stall = true; emit('stall'); ctx.resume().catch(() => {}); } }
    if (T.schedTo < now) T.schedTo = now;
    while (T.schedTo < until - 1e-4) {
      const c0 = T.schedTo, L = T.loop;
      let c1 = until, wrap = false;
      if (L.on && L.b - L.a > .01 && T.aPos < L.b) {   // stop the segment at the loop's end; the next one starts at its beginning
        const p0 = posAt(c0), toEnd = (L.b - p0) / T.rate; if (c0 + toEnd <= until) { c1 = c0 + toEnd; wrap = true; }
      }
      const p0 = posAt(c0 + 1e-9), p1 = wrap ? L.b : p0 + (c1 - c0) * T.rate;
      schedule(G, { p0, p1, c0, rate: T.rate, cont: T.segCont, loopEnd: wrap ? c1 : null }, { click: T.click, forceClick: T.preRoll > 0 && p0 < T.playFrom, previewOrig: T.previewOrig, countLimit: T.playFrom, live: T.live });
      T.segCont = !wrap; T.schedTo = c1;
      if (c1 - c0 < 1e-6) break;
    }
    if (T.live.length > 400) T.live = T.live.filter(n => n.end > now);
  }
  const startOf = (e, o) => o.previewOrig && e.orig ? e.orig.s : C.ev.s(e);
  /** everything that sounds in one stretch of the timeline [p0, p1) starting at context time c0 */
  function schedule(Gr, seg, o) {
    const Pj = P(), c = Gr.c, at = s => seg.c0 + (s - seg.p0) / seg.rate, tracks = Pj.tracks;
    const ok = (t) => !(o.only && !o.only.has(t.id) && t.kind !== 'bus' && t.kind !== 'aux');
    // audio regions
    tracks.forEach(t => {
      if (t.kind !== 'audio' || !ok(t)) return; const st = Gr.target(t.id);
      C.store.of(t.id).forEach(e => {
        if (e.type !== 'audio' || e.muted || (o.audioAsset && o.audioAsset !== e.asset)) return; const b = buffers.get(e.asset); if (!b) return;
        const rs = C.ev.s(e), re = C.ev.e(e); let from;
        if (rs >= seg.p0 && rs < seg.p1) from = rs; else if (!seg.cont && rs < seg.p0 && re > seg.p0 + .002) from = seg.p0; else return;
        const when = Math.max(c.currentTime, at(from)), off = (e.off || 0) + (from - rs), len = Math.min(re, seg.loopEnd != null ? Infinity : re) - from; if (off >= b.duration || len <= 0) return;
        const src = c.createBufferSource(), g = c.createGain(); src.buffer = b; src.playbackRate.value = seg.rate; src.connect(g); g.connect(st.input);
        const base = C.dbToGain(e.gain || 0), fin = e.fin || 0, fout = e.fout || 0, edge = .003;
        g.gain.setValueAtTime(0, when);
        if (fin > 0 && from < rs + fin) { const v0 = base * (from - rs) / fin; g.gain.linearRampToValueAtTime(v0, when + edge); g.gain.linearRampToValueAtTime(base, at(rs + fin)); } else g.gain.linearRampToValueAtTime(base, when + edge);
        if (fout > 0) { const fs = Math.max(from, re - fout); g.gain.setValueAtTime(fs > from ? base : base * (re - from) / fout, at(fs)); g.gain.linearRampToValueAtTime(0, at(re)); }
        let stopAt = at(re);
        if (seg.loopEnd != null && stopAt > seg.loopEnd) { stopAt = seg.loopEnd; g.gain.setValueAtTime(base, stopAt - edge); g.gain.linearRampToValueAtTime(0, stopAt); }
        src.start(when, off, Math.max(0, (stopAt - when) * seg.rate + .01)); src.stop(stopAt + .01);
        if (o.live) o.live.push({ src, g, end: stopAt });
      });
    });
    // rhythm (with the chord that sounds at each stroke), notes
    const chordTrack = tid => { const t = tracks.find(x => x.id === tid); const own = t && t.chords && tracks.find(x => x.id === t.chords); return (own || tracks.find(x => x.kind === 'chords') || {}).id; };
    const noChord = (Pj.prefs.noChord || 'last'), defV = Pj.prefs.defaultVoicing || [0, 0, 0];
    tracks.forEach(t => {
      if (!ok(t)) return; const st = Gr.target(t.id);
      if (t.kind === 'rhythm') {
        const ct = chordTrack(t.id);
        C.store.of(t.id).forEach(e => {
          if (e.type !== 'rhythm' || e.muted || e.guide) return; const s0 = startOf(e, o), s1 = s0 + C.ev.d(e); if (s1 < seg.p0 - .001 || s0 >= seg.p1) return;
          C.expandStroke(e, s0, s1).forEach(x => {
            if (x.s < seg.p0 || x.s >= seg.p1) return; const when = at(x.s);
            if (x.rest) return C.vi.damp(c, st.input, when);
            let fr = null; const ca = ct && C.chordAt(ct, x.s);
            if (ca && !ca.gap) fr = (ca.ev.voicing && ca.ev.voicing.length === 3 ? ca.ev.voicing : (C.voicingsOf(ca.ev.name)[0] || {}).frets) || null;
            else if (ca && noChord === 'last') fr = ca.ev.voicing || (C.voicingsOf(ca.ev.name)[0] || {}).frets || null;
            else if (noChord === 'default') fr = defV;
            if (!fr) return;
            C.vi.strum(c, st.input, { frets: fr, dir: x.dir, vel: x.vel, acc: x.acc, art: x.art, str: x.str, when, dur: 2.4 });
          });
        });
      } else if (C.trackSounds ? C.trackSounds(t, Pj) : t.kind === 'midi') {
        C.store.of(t.id).forEach(e => {
          if (e.type !== 'note' || e.muted) return; const s0 = startOf(e, o); if (s0 < seg.p0 || s0 >= seg.p1) return;
          const fixed = e.str && e.fret != null && Math.abs(PD.theory.midi(e.str, e.fret) - e.m) < .5;
          C.vi.note(c, st.input, Object.assign(fixed ? { s: e.str, f: e.fret } : { m: e.m }, { vel: (e.vel || 90) / 127, when: at(s0), dur: C.ev.d(e) / seg.rate, art: e.art === 'mute' ? 'mute' : null }));
        });
      }
    });
    // automation (read): the value at both ends of the stretch, a straight line between
    tracks.concat([Object.assign({ id: 'master' }, Pj.master)]).forEach(t => {
      if (!t.auto || t.autoMode === 'off' || (Gr.o && Gr.o.noAuto) || (t.autoMode === 'write' && T.playing && !(Gr.o && Gr.o.offline))) return; const st = t.id === 'master' ? Gr.master : Gr.strips.get(t.id); if (!st) return;
      if (Writing.has(t.id + ':vol') || Writing.has(t.id + ':pan')) return;
      const A = t.auto, put = (param, lane, conv) => { if (!lane || !lane.pts || !lane.pts.length) return; const v0 = conv(valueAt(lane.pts, seg.p0)), v1 = conv(valueAt(lane.pts, seg.p1)), c0 = Math.max(c.currentTime, seg.c0), c1 = at(seg.p1); try { if (!seg.cont) { param.cancelScheduledValues(c0); param.setValueAtTime(v0, c0); } param.linearRampToValueAtTime(v1, c1); } catch (_) {} };
      put(st.fader.gain, A.vol, v => C.dbToGain(v)); put(st.pan.pan, A.pan, v => C.clamp(v, -1, 1)); if (A.mute && A.mute.pts && A.mute.pts.length) { const v = valueAt(A.mute.pts, seg.p0) >= .5 ? 0 : 1; try { st.mute.gain.setValueAtTime(t.mute ? 0 : v, Math.max(c.currentTime, seg.c0)); } catch (_) {} }
    });
    // metronome (and the count-in, which always clicks)
    if (o.click || o.forceClick) {
      const bufs = clicks(c), tm = C.tm, s0 = Math.max(seg.p0, -600);
      tm.getGridPositions(s0, seg.p1 - 1e-6, PD.cpro.PPQ / 2 / 1, 2000).forEach(g => {
        if (g.s < seg.p0 || g.s >= seg.p1) return; const sg = tm.sigAtTk(g.tk), bt = tm.beatTicks(sg), grouped = tm.groups(sg), isQuarter = sg.den <= 4;
        const onBeat = Math.abs((g.tk - tm.barAt(g.tk).tk) % bt) < 1e-6 || Math.abs(((g.tk - tm.barAt(g.tk).tk) % bt) - bt) < 1e-6;
        if (!onBeat) return;   // a click per beat of the denominator (eighths in x/8) …
        if (!isQuarter && T.clickMode === 'pulse' && g.lvl === 2 && grouped.length < sg.num) return;   // … or only the pulses (6/8: two, 7/8: 2+2+3)
        if (!o.click && !(o.countLimit != null && g.s < o.countLimit)) return;   // the count-in clicks even with the metronome off
        const src = c.createBufferSource(), gg = c.createGain(); src.buffer = g.lvl === 0 ? bufs[0] : g.lvl === 1 ? bufs[1] : bufs[2]; gg.gain.value = T.clickLevel; src.connect(gg); gg.connect(Gr.click); src.start(at(g.s));
      });
    }
  }
  function valueAt(pts, s) { if (s <= pts[0].t) return pts[0].v; for (let i = 1; i < pts.length; i++) if (pts[i].t >= s) { const a = pts[i - 1], b = pts[i]; return a.v + (b.v - a.v) * (s - a.t) / Math.max(1e-9, b.t - a.t); } return pts[pts.length - 1].v; }
  function clicks(c) {
    if (c === ctx && clickBufs) return clickBufs;
    const mk = (f, d, a) => { const n = Math.floor(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.sin(2 * Math.PI * f * i / c.sampleRate) * Math.exp(-i / (c.sampleRate * .012)) * a; return b; };
    const B = [mk(1760, .05, .9), mk(1320, .045, .7), mk(990, .035, .45)]; if (c === ctx) clickBufs = B; return B;
  }

  /* ================= automation writing (touch · latch · write) ================= */
  const Writing = new Map();   // 'track:param' → { pts, from }
  /** a control moved while playing: record it in the track's mode; one Undo step when the pass ends */
  function autoTouch(tid, param, v, phase) {
    const t = C.store.track(tid); if (!t || !T.playing) return false; const mode = t.autoMode || 'read'; if (mode === 'read' || mode === 'off') return false;
    const k = tid + ':' + param, s = position();
    if (phase === 'start' || (!Writing.has(k) && (mode === 'write' || phase === 'move'))) Writing.set(k, { pts: [], from: s, param, tid });
    const w = Writing.get(k); if (!w) return false; const last = w.pts[w.pts.length - 1];
    if (!last || s - last.t > .03 || Math.abs(v - last.v) > .5) w.pts.push({ t: +s.toFixed(4), v });
    if (phase === 'end' && mode === 'touch') commitAuto(k);
    return true;
  }
  function commitAuto(k) {
    const w = Writing.get(k); Writing.delete(k); if (!w || !w.pts.length) return; const t = C.store.track(w.tid); if (!t) return;
    const lane = C.clone((t.auto || {})[w.param]) || { pts: [] }, a = w.pts[0].t, b = w.pts[w.pts.length - 1].t;
    lane.pts = lane.pts.filter(p => p.t < a - 1e-4 || p.t > b + 1e-4).concat(w.pts).sort((x, y) => x.t - y.t);
    const auto = Object.assign({}, t.auto, { [w.param]: lane }); C.store.setTrack(w.tid, { auto });
  }
  function endPass() { C.store.tx('Automation', () => [...Writing.keys()].forEach(commitAuto)); }

  /* ================= recording audio (the microphone or an interface input) ================= */
  const R = { on: false, chunks: [], first: null, node: null, stream: null, src: null, mon: null, an: null, track: null };
  async function inputs() { try { const d = await navigator.mediaDevices.enumerateDevices(); return { in: d.filter(x => x.kind === 'audioinput'), out: d.filter(x => x.kind === 'audiooutput') }; } catch (_) { return { in: [], out: [] }; } }
  /** open the chosen input (device, channel 1 / 2 / both) for metering, monitoring and recording */
  async function openInput() {
    const c = ensure(), o = cfg(); if (R.stream) return R;
    await worklets(c);
    R.stream = await navigator.mediaDevices.getUserMedia({ audio: { deviceId: o.input ? { exact: o.input } : undefined, echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: { ideal: 2 } } });
    R.src = c.createMediaStreamSource(R.stream); const sp = c.createChannelSplitter(2), mg = c.createChannelMerger(o.inStereo ? 2 : 1), chn = o.inChannel || 0; R.src.connect(sp);
    if (o.inStereo) { sp.connect(mg, 0, 0); sp.connect(mg, 1, 1); } else sp.connect(mg, Math.min(chn, 1), 0);
    R.in = mg; R.an = c.createAnalyser(); R.an.fftSize = 2048; mg.connect(R.an); R.abuf = new Float32Array(2048);
    R.node = new AudioWorkletNode(c, 'cpro-rec', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: o.inStereo ? 2 : 1, channelCountMode: 'explicit' }); mg.connect(R.node); const z = c.createGain(); z.gain.value = 0; R.node.connect(z); z.connect(c.destination);
    R.node.port.onmessage = e => { const m = e.data; if (m.ch && R.on) { if (R.first == null) R.first = m.f; R.chunks.push(m.ch); } };
    R.mon = c.createGain(); R.mon.gain.value = 0; mg.connect(R.mon);   // monitoring is off unless the track asks for it (no feedback through the speakers)
    emit('input'); return R;
  }
  function closeInput() { if (R.on) return; try { R.stream && R.stream.getTracks().forEach(t => t.stop()); R.src && R.src.disconnect(); R.node && R.node.disconnect(); R.mon && R.mon.disconnect(); } catch (_) {} Object.assign(R, { stream: null, src: null, node: null, mon: null, an: null }); emit('input'); }
  function inputLevel() { if (!R.an) return -Infinity; R.an.getFloatTimeDomainData(R.abuf); let pk = 0; for (const v of R.abuf) pk = Math.max(pk, Math.abs(v)); return C.gainToDb(pk); }
  function monitor(tid, on) { if (!R.mon) return; try { R.mon.disconnect(); } catch (_) {} if (on && tid) { R.mon.connect(G.target(tid).input); R.mon.gain.setTargetAtTime(1, ctx.currentTime, .02); } else R.mon.gain.value = 0; }
  async function recStart(tid) { await openInput(); R.chunks = []; R.first = null; R.track = tid; R.on = true; R.node.port.postMessage('start'); emit('rec'); }
  /** stop: the take → a 32-bit float asset and a region exactly where it was played (input latency compensated) */
  async function recStop() {
    if (!R.on) return null; R.on = false; R.node.port.postMessage('stop'); await new Promise(r => setTimeout(r, 60));
    const ch = R.chunks, n = ch.reduce((a, x) => a + x[0].length, 0); if (!n || R.first == null) return null;
    const nc = ch[0].length, b = ctx.createBuffer(nc, n, ctx.sampleRate); for (let c2 = 0; c2 < nc; c2++) { const d = b.getChannelData(c2); let o = 0; ch.forEach(x => { d.set(x[c2], o); o += x[c2].length; }); }
    const startCtx = R.first / ctx.sampleRate, lat = (cfg().inLatency || 0) / 1000, at = posAt(startCtx) - lat - (ctx.baseLatency || 0);
    return { buf: b, at, track: R.track };
  }

  /* ================= offline render (export) ================= */
  /** the mix (or chosen tracks) between two times, at a sample rate, through the same graph and FX */
  async function render(o) {
    o = o || {}; const sr = o.sr || 48000, from = o.from || 0, to = Math.max(from + .05, o.to), tail = o.tail != null ? o.tail : 2, len = Math.ceil((to - from + tail) * sr);
    const oc = new OfflineAudioContext(2, len, sr); await worklets(oc).catch(() => {});
    const Gr = new Graph(oc, { offline: true, noAuto: !!o.noAuto }); Gr.sync(P(), o.only || null);
    if (o.noMasterFx || o.noFx) { Gr.master.fx.forEach(f => f.on(false)); }
    if (o.noFx) Gr.strips.forEach(st => (st.fx || []).forEach(f => f.on(false)));   // the export without the inserts
    for (const a of P().assets) if (a.kind === 'audio') await loadAsset(a).catch(() => null);
    const keepT = Object.assign({}, T); T.playing = false;
    try { schedule(Gr, { p0: from, p1: to, c0: 0, rate: 1, cont: false, loopEnd: null }, { click: !!o.click, only: o.only || null, audioAsset: o.audioAsset }); }
    finally { Object.assign(T, keepT); }
    // automation over the whole range (read), with a point every 20 ms
    if (!o.noAuto) P().tracks.concat([Object.assign({ id: 'master' }, P().master)]).forEach(t => { if (!t.auto || t.autoMode === 'off') return; const st = t.id === 'master' ? Gr.master : Gr.strips.get(t.id); if (!st) return; ['vol', 'pan'].forEach(k => { const L = t.auto[k]; if (!L || !L.pts || !L.pts.length) return; const prm = k === 'vol' ? st.fader.gain : st.pan.pan; for (let s = from; s <= to; s += .02) prm.linearRampToValueAtTime(k === 'vol' ? C.dbToGain(valueAt(L.pts, s)) : valueAt(L.pts, s), s - from); }); });
    return oc.startRendering();
  }

  /* ================= latency calibration (needs a loop-back: speakers into the microphone, or a cable) ================= */
  async function calibrate() {
    const c = ensure(); await openInput(); const keep = R.mon.gain.value; R.mon.gain.value = 0; R.chunks = []; R.first = null; R.on = true; R.node.port.postMessage('start');
    const t0 = c.currentTime + .3, clicksAt = [0, .5, 1, 1.5].map(x => t0 + x), b = clicks(c)[0]; clicksAt.forEach(t => { const s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(t); });
    await new Promise(r => setTimeout(r, 2400)); R.on = false; R.node.port.postMessage('stop'); R.mon.gain.value = keep;
    const ch = R.chunks.map(x => x[0]), n = ch.reduce((a, x) => a + x.length, 0), d = new Float32Array(n); let o2 = 0; ch.forEach(x => { d.set(x, o2); o2 += x.length; });
    const startT = R.first / c.sampleRate, thr = Math.max(.05, Math.max(...d.map(Math.abs)) * .4), found = [];
    clicksAt.forEach(t => { const i0 = Math.max(0, Math.floor((t - startT) * c.sampleRate)), i1 = Math.min(n, i0 + Math.floor(c.sampleRate * .35)); for (let i = i0; i < i1; i++) if (Math.abs(d[i]) > thr) { found.push((i / c.sampleRate + startT - t) * 1000); break; } });
    if (found.length < 3) throw new Error('no-loopback'); found.sort((a, b2) => a - b2); return { ms: Math.round(found[Math.floor(found.length / 2)]), n: found.length };
  }

  return {
    get ctx() { return ensure(); }, get raw() { return ctx; }, get loadingN() { return loading.size; }, cancelStart() { if (T.starting) { T.startTok = null; T.starting = null; emit('stop'); } }, get graph() { return G; }, get T() { return T; }, buffers, peaks, R,
    on: fn => { subs.add(fn); return () => subs.delete(fn); }, emit,
    ensure, play, pause, stop, seek, setRate, setLoop, position, posAt, ctxAt, outLat,
    sync() { if (G && P()) G.sync(P()); }, dest: id => { ensure(); if (!G.strips.has(id) && P()) G.sync(P()); return G.target(id).input; }, meter, loudness, resetLoudness, clearClip,
    decode, loadAsset, importFile, putBuffer, relink, makePeaks, wav, flac, render, blobKey,
    inputs, openInput, closeInput, inputLevel, monitor, recStart, recStop, calibrate,
    autoTouch, endPass, valueAt, FX_DEF, FX_NAMES, fxMake, Graph, irOf,
    setClick(v) { T.click = v; emit('click'); }, async setSink(id) { const c = ensure(); if (!c.setSinkId) throw new Error('no setSinkId'); await c.setSinkId(id || ''); PD.store.set('cpro.audio', Object.assign(cfg(), { sink: id })); },
    /** a new context with other settings (sample rate, latency): the transport stops first */
    reopen() { pause(); const old = ctx; ctx = null; G = null; clickBufs = null; closeInput(); if (old) old.close().catch(() => {}); ensure(); emit('state'); }
  };
})();
