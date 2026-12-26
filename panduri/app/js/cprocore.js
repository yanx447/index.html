/* =====================================================================
   PANDURI Creator Pro — the music core (one model for every workspace).

   TempoMap  · PPQ 960, tempo events (instant or a linear ramp with an exact
               integral), time signatures by bar with beat grouping, beat
               anchors (Beat Mapping: the grid follows the audio, the audio
               is never touched), seconds ⇄ ticks ⇄ samples ⇄ bars.beats.ticks.
   Events    · one array for the whole project: audio regions, chords,
               strokes, notes, lyrics, markers, sections, keys. An event is
               either Absolute (seconds, stays with the audio when the tempo
               map changes) or Musical (ticks, moves with the grid).
   Store     · every change is a transaction of reversible operations, so a
               drag or a whole MIDI take is one Undo step; listeners get
               flags (events / tracks / tempo / meta) and redraw only that.
   Legacy    · a PANDURI Creator draft (song_lesson_drafts) opens as a Pro
               project, and a Pro project compiles back to the same learner
               format — the lesson engine, the student preview and publishing
               stay the ones the app already has.
   ===================================================================== */
PD.cpro = PD.cpro || {};
(() => {
  const C = PD.cpro, PPQ = 960;
  C.PPQ = PPQ; C.SCHEMA = 'panduri-pro'; C.VERSION = 1;
  C.uid = p => (p || 'e') + Date.now().toString(36).slice(-6) + Math.random().toString(36).slice(2, 7);
  C.clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  C.clone = o => o == null ? o : JSON.parse(JSON.stringify(o));
  C.dbToGain = d => Math.pow(10, d / 20); C.gainToDb = g => g > 0 ? 20 * Math.log10(g) : -Infinity;

  /* ---------------- time formatting ---------------- */
  const pad = (n, w) => String(n).padStart(w, '0');
  /** 00:06.125 (minutes may exceed 59; hours appear only when needed) */
  C.fmt = s => {
    if (!isFinite(s)) return '--:--.---';
    const neg = s < 0; s = Math.abs(s); let ms = Math.round(s * 1000);
    const h = Math.floor(ms / 3600000); ms -= h * 3600000; const m = Math.floor(ms / 60000); ms -= m * 60000; const sec = Math.floor(ms / 1000); ms -= sec * 1000;
    return (neg ? '-' : '') + (h ? h + ':' + pad(m, 2) : pad(m, 2)) + ':' + pad(sec, 2) + '.' + pad(ms, 3);
  };
  /** "00:06.125" · "6.125" · "1:02:03.5" · "6s" · "-0.5" → seconds; null when it cannot be read */
  C.parseTime = str => {
    const x = String(str || '').trim().replace(',', '.').replace(/s$/, ''); if (!x) return null;
    const neg = x[0] === '-', p = x.replace(/^[-+]/, '').split(':'); if (p.length > 3 || p.some(v => !/^\d*\.?\d*$/.test(v) || v === '')) return null;
    const v = p.reduce((a, b) => a * 60 + parseFloat(b), 0); return isFinite(v) ? (neg ? -v : v) : null;
  };

  /* ================= TempoMap ================= */
  class TempoMap {
    constructor(j) { this.load(j || {}); }
    load(j) {
      this.ppq = PPQ; this.offset = +j.offset || 0;
      this.tempos = (j.tempos && j.tempos.length ? j.tempos : [{ tk: 0, bpm: 120 }]).map(t => ({ tk: Math.max(0, +t.tk || 0), bpm: C.clamp(+t.bpm || 120, 5, 999), ramp: !!t.ramp, end: t.end != null ? C.clamp(+t.end, 5, 999) : null, anc: !!t.anc })).sort((a, b) => a.tk - b.tk);
      this.tempos[0].tk = 0;
      this.sigs = (j.sigs && j.sigs.length ? j.sigs : [{ bar: 0, num: 4, den: 4 }]).map(s => ({ bar: Math.max(0, Math.round(+s.bar || 0)), num: C.clamp(Math.round(+s.num || 4), 1, 32), den: [1, 2, 4, 8, 16, 32].includes(+s.den) ? +s.den : 4, groups: Array.isArray(s.groups) && s.groups.length ? s.groups.map(Number) : null, pulse: s.pulse || null, manual: !!s.manual })).sort((a, b) => a.bar - b.bar);
      this.sigs[0].bar = 0;
      this.anchors = (j.anchors || []).map(a => ({ tk: Math.max(0, +a.tk), s: +a.s, ramp: !!a.ramp, kind: a.kind === 'bar' ? 'bar' : 'beat', lock: !!a.lock, ai: !!a.ai })).filter(a => isFinite(a.tk) && isFinite(a.s)).sort((a, b) => a.tk - b.tk);
      this.rebuild();
    }
    toJSON() { return { offset: this.offset, tempos: this.tempos.filter(t => !t.anc).map(t => Object.assign({ tk: t.tk, bpm: t.bpm }, t.ramp ? { ramp: true } : {}, t.end != null ? { end: t.end } : {})), sigs: this.sigs.map(s => Object.assign({ bar: s.bar, num: s.num, den: s.den }, s.groups ? { groups: s.groups } : {}, s.pulse ? { pulse: s.pulse } : {}, s.manual ? { manual: true } : {})), anchors: this.anchors.map(a => Object.assign({ tk: a.tk, s: a.s }, a.ramp ? { ramp: true } : {}, a.kind === 'bar' ? { kind: 'bar' } : {}, a.lock ? { lock: true } : {}, a.ai ? { ai: true } : {})) }; }
    /** the anchors define the tempo between them; everything else is derived again from the events */
    rebuild() {
      this.bad = [];
      if (this.anchors.length) this._fromAnchors();
      const T = this.tempos; this.seg = []; let s = this.offset;
      for (let i = 0; i < T.length; i++) {
        const a = T[i], b = T[i + 1], g = { tk0: a.tk, tk1: b ? b.tk : Infinity, s0: s, b0: a.bpm, b1: a.ramp && b ? (a.end != null ? a.end : b.bpm) : a.bpm };
        this.seg.push(g); if (b) s += this._dur(g, b.tk - a.tk);
      }
      // bars: the tick where each time signature starts
      let tk = 0; this.sigTk = this.sigs.map((sg, i) => { if (i) { const p = this.sigs[i - 1]; tk += (sg.bar - p.bar) * this.barTicks(p); } return tk; });
    }
    _fromAnchors() {
      const user = this.tempos.filter(t => !t.anc), A = [];
      this.anchors.forEach(a => { const last = A[A.length - 1]; if (last && a.tk === last.tk) A[A.length - 1] = a; else if (last && a.s <= last.s) this.bad.push(a); else A.push(a); });
      if (A.length < 2) {   // one anchor: the grid keeps its tempo and is shifted so that this beat lands on the audio
        this.tempos = user.length ? user : [{ tk: 0, bpm: 120 }]; this.offset = 0; this.seg = null;
        const T = this.tempos; this.seg = []; let s = 0; T.forEach((a, i) => { const b = T[i + 1], g = { tk0: a.tk, tk1: b ? b.tk : Infinity, s0: s, b0: a.bpm, b1: a.ramp && b ? (a.end != null ? a.end : b.bpm) : a.bpm }; this.seg.push(g); if (b) s += this._dur(g, b.tk - a.tk); });
        if (A.length) this.offset = A[0].s - this.ticksToSeconds(A[0].tk) + 0;
        return;
      }
      const T = []; let prevEnd = null;
      for (let i = 0; i < A.length - 1; i++) {
        const a = A[i], b = A[i + 1], dtk = b.tk - a.tk, ds = b.s - a.s, flat = 60 * dtk / (PPQ * ds);
        if (b.ramp && prevEnd != null) { const e = solveRamp(prevEnd, dtk, ds); if (e) { T.push({ tk: a.tk, bpm: prevEnd, ramp: true, end: e, anc: true }); prevEnd = e; continue; } }
        T.push({ tk: a.tk, bpm: flat, anc: true }); prevEnd = flat;
      }
      // after the last anchor the last measured tempo goes on, until a tempo point the owner set there himself
      const last = A[A.length - 1];
      T.push({ tk: last.tk, bpm: prevEnd, anc: true });
      user.filter(t => t.tk > last.tk).forEach(t => T.push(t));
      T.sort((a, b) => a.tk - b.tk);
      const first = T[0], fb = first.bpm;
      // before the first anchor the first segment's tempo continues, so tick 0 lands where it must
      this.offset = A[0].s - A[0].tk * 60 / (PPQ * fb);
      if (first.tk > 0) T.unshift({ tk: 0, bpm: fb, anc: true }); else first.tk = 0;
      this.tempos = T;
    }
    _dur(g, dtk) {
      const k = 60 / PPQ; if (dtk === 0) return 0;
      if (Math.abs(g.b1 - g.b0) < 1e-9 || !isFinite(g.tk1)) return dtk * k / g.b0;
      const T = g.tk1 - g.tk0, r = (g.b1 - g.b0) / T; return k / r * Math.log((g.b0 + r * dtk) / g.b0);
    }
    _segTk(tk) { const S = this.seg; let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].tk0 <= tk) lo = m; else hi = m - 1; } return S[lo]; }
    _segS(s) { const S = this.seg; let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].s0 <= s) lo = m; else hi = m - 1; } return S[lo]; }
    ticksToSeconds(tk) { const g = this._segTk(tk); if (tk < g.tk0) return g.s0 + (tk - g.tk0) * 60 / (PPQ * g.b0); return g.s0 + this._dur(g, tk - g.tk0); }
    secondsToTicks(s) {
      const g = this._segS(s), ds = s - g.s0, k = 60 / PPQ;
      if (ds <= 0 || Math.abs(g.b1 - g.b0) < 1e-9 || !isFinite(g.tk1)) return g.tk0 + ds * g.b0 / k;
      const r = (g.b1 - g.b0) / (g.tk1 - g.tk0); return g.tk0 + g.b0 * (Math.exp(ds * r / k) - 1) / r;
    }
    samplesToSeconds(n, sr) { return n / sr; }
    secondsToSamples(s, sr) { return Math.round(s * sr); }
    /** quarter-note BPM at a tick / at a second */
    tempoAtTicks(tk) { const g = this._segTk(tk); if (g.b0 === g.b1 || !isFinite(g.tk1)) return g.b0; return g.b0 + (g.b1 - g.b0) * C.clamp((tk - g.tk0) / (g.tk1 - g.tk0), 0, 1); }
    getTempoAtTime(s) { return this.tempoAtTicks(this.secondsToTicks(s)); }
    /* ---- bars ---- */
    barTicks(sg) { return sg.num * PPQ * 4 / sg.den; }
    beatTicks(sg) { return PPQ * 4 / sg.den; }
    /** the groups of a bar in beats of its denominator: 6/8 → 3+3, 7/8 → 2+2+3, 4/4 → 1+1+1+1 */
    groups(sg) {
      if (sg.groups && sg.groups.reduce((a, b) => a + b, 0) === sg.num) return sg.groups;
      if (sg.den >= 8 && sg.num % 3 === 0 && sg.num > 3) return new Array(sg.num / 3).fill(3);
      if (sg.den >= 8 && sg.num > 4) { const g = []; let n = sg.num; while (n > 4) { g.push(2); n -= 2; } g.push(n); return g.reverse().sort((a, b) => a - b); }
      return new Array(sg.num).fill(1);
    }
    sigIndexAtTk(tk) { let i = 0; while (i + 1 < this.sigs.length && this.sigTk[i + 1] <= tk) i++; return i; }
    sigAtTk(tk) { return this.sigs[this.sigIndexAtTk(tk)]; }
    sigAtTime(s) { return this.sigAtTk(this.secondsToTicks(s)); }
    /** bar (0-based) that contains a tick, with its start tick */
    barAt(tk) {
      const i = this.sigIndexAtTk(tk), sg = this.sigs[i], bt = this.barTicks(sg), rel = tk - this.sigTk[i], n = Math.floor(rel / bt + 1e-9);
      return { bar: sg.bar + n, tk: this.sigTk[i] + n * bt, sig: sg, len: bt };
    }
    barStartTk(bar) { let i = 0; while (i + 1 < this.sigs.length && this.sigs[i + 1].bar <= bar) i++; return this.sigTk[i] + (bar - this.sigs[i].bar) * this.barTicks(this.sigs[i]); }
    /** ticks → { bar, beat, tick } (1-based bar and beat, beat in units of the denominator) */
    ticksToBBT(tk) { const B = this.barAt(tk), bt = this.beatTicks(B.sig), w = tk - B.tk, beat = Math.floor(w / bt + 1e-9); return { bar: B.bar + 1, beat: beat + 1, tick: w - beat * bt }; }
    BBTToTicks(b) { const bar = Math.max(1, Math.round(b.bar || 1)) - 1, tk0 = this.barStartTk(bar), sg = this.sigAtTk(tk0 + .5); return tk0 + (Math.max(1, b.beat || 1) - 1) * this.beatTicks(sg) + (+b.tick || 0); }
    positionToBarsBeatsTicks(s) { return this.ticksToBBT(this.secondsToTicks(s)); }
    barsBeatsTicksToPosition(b) { return this.ticksToSeconds(this.BBTToTicks(b)); }
    fmtBBT(s) { const b = this.positionToBarsBeatsTicks(s); return (b.bar < 1 ? '-' + pad(1 - b.bar, 3) : pad(b.bar, 3)) + '.' + b.beat + '.' + pad(Math.max(0, Math.round(b.tick)), 3); }
    parseBBT(str) { const m = /^\s*(-?\d+)[.:\s](\d+)(?:[.:\s](\d+))?\s*$/.exec(String(str || '')); return m ? this.barsBeatsTicksToPosition({ bar: +m[1], beat: +m[2], tick: +(m[3] || 0) }) : null; }
    /** grid lines between two times: { tk, s, lvl } — lvl 0 bar, 1 beat group / beat, 2 subdivision. res: ticks, 'bar' or 'beat' */
    getGridPositions(s0, s1, res, max) {
      const out = [], tkA = this.secondsToTicks(s0), tkB = this.secondsToTicks(s1); max = max || 20000;
      let B = this.barAt(Math.max(tkA, -1e12));
      while (B.tk <= tkB && out.length < max) {
        const sg = B.sig, bt = this.beatTicks(sg), G = this.groups(sg), starts = new Set(); let acc = 0; G.forEach(g => { starts.add(Math.round(acc * bt)); acc += g; });
        const step = res === 'bar' ? B.len : res === 'beat' ? bt : res;
        for (let w = 0; w < B.len - 1e-6 && out.length < max; w += step) {
          const tk = B.tk + w; if (tk < tkA - 1e-6 || tk > tkB) continue;
          const wr = Math.round(w), lvl = wr === 0 ? 0 : starts.has(wr) || (G.length === sg.num && wr % Math.round(bt) === 0) ? 1 : 2;
          out.push({ tk, s: this.ticksToSeconds(tk), lvl });
        }
        const nb = this.barAt(B.tk + B.len + .5); if (nb.tk <= B.tk) break; B = nb;
      }
      return out;
    }
    /** the nearest grid point (restarting at every bar, so odd metres keep their grid) */
    getNearestGridPosition(s, res) {
      const tk = this.secondsToTicks(s), B = this.barAt(tk), step = res === 'bar' ? B.len : res === 'beat' ? this.beatTicks(B.sig) : res;
      let q = B.tk + Math.round((tk - B.tk) / step) * step; if (q > B.tk + B.len) q = B.tk + B.len;
      return this.ticksToSeconds(q);
    }
    snapTicks(tk, res) { const B = this.barAt(tk), step = res === 'bar' ? B.len : res === 'beat' ? this.beatTicks(B.sig) : res; return Math.min(B.tk + B.len, B.tk + Math.round((tk - B.tk) / step) * step); }
    /* ---- Beat Mapping ---- */
    addAnchor(tk, s, o) { o = o || {}; this.anchors = this.anchors.filter(a => Math.abs(a.tk - tk) > .5).concat([{ tk: Math.max(0, tk), s, ramp: !!o.ramp, kind: o.kind || 'beat', lock: !!o.lock, ai: !!o.ai }]).sort((a, b) => a.tk - b.tk); this.rebuild(); }
    removeAnchor(tk) { this.anchors = this.anchors.filter(a => Math.abs(a.tk - tk) > .5); if (!this.anchors.length) this.tempos = this.tempos.filter(t => !t.anc).length ? this.tempos.filter(t => !t.anc) : [{ tk: 0, bpm: Math.round(this.tempos[0].bpm * 100) / 100 }]; this.rebuild(); }
    /** forget the anchors: keep the tempo the grid has now at its start */
    reset(bpm) { this.anchors = []; this.tempos = [{ tk: 0, bpm: bpm || Math.round(this.tempos[0].bpm * 100) / 100 }]; this.offset = 0; this.rebuild(); }
    /** every beat of a bar list → anchors (detected beats, a MIDI file's own grid) */
    anchorBeats(times, beatTk, o) { const A = times.map((s, i) => ({ tk: i * beatTk + ((o && o.firstTk) || 0), s, kind: 'beat' })); this.anchors = A; this.rebuild(); }
  }
  /** the end tempo b1 of a linear ramp from b0 that covers dtk ticks in exactly ds seconds (bisection; null if impossible) */
  function solveRamp(b0, dtk, ds) {
    const k = 60 / PPQ, dur = b1 => Math.abs(b1 - b0) < 1e-9 ? dtk * k / b0 : k * dtk / (b1 - b0) * Math.log(b1 / b0);
    let lo = 1, hi = 3000; if (dur(lo) < ds || dur(hi) > ds) return null;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (dur(m) > ds) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  C.TempoMap = TempoMap; C.solveRamp = solveRamp;

  /* ---- grid values (ticks) ---- */
  C.GRIDS = { 'bar': 'bar', 'beat': 'beat', '1/1': PPQ * 4, '1/2': PPQ * 2, '1/4': PPQ, '1/8': PPQ / 2, '1/16': PPQ / 4, '1/32': PPQ / 8, '1/64': PPQ / 16,
    '1/4T': PPQ * 2 / 3, '1/8T': PPQ / 3, '1/16T': PPQ / 6, '1/32T': PPQ / 12, '1/4.': PPQ * 1.5, '1/8.': PPQ * .75, '1/16.': PPQ * .375 };
  C.SNAPS = ['off', 'bar', 'beat', '1/2', '1/4', '1/8', '1/16', '1/32', '1/64', '1/4T', '1/8T', '1/16T', '1/4.', '1/8.', '1/16.', 'transient', 'marker', 'playhead', 'region'];

  /* ================= events ================= */
  const tm = () => C.tm;
  C.ev = {
    /** start / end in seconds, whatever the event's time base */
    s: e => e.tb === 'mus' ? tm().ticksToSeconds(e.tk) : e.s,
    e: e => e.tb === 'mus' ? tm().ticksToSeconds(e.tk + (e.dk || 0)) : e.s + (e.d || 0),
    d: e => C.ev.e(e) - C.ev.s(e),
    /** a patch that moves the event to second s (keeping its length in its own time base) */
    at(e, s) { return e.tb === 'mus' ? { tk: tm().secondsToTicks(s) } : { s }; },
    /** a patch that sets start and end in seconds */
    span(e, s, end) { if (e.tb === 'mus') { const a = tm().secondsToTicks(s); return { tk: a, dk: Math.max(1, tm().secondsToTicks(end) - a) }; } return { s, d: Math.max(.001, end - s) }; },
    /** the patch that changes the time base and keeps the place */
    toTB(e, tb) { if (e.tb === tb) return {}; const s = C.ev.s(e), en = C.ev.e(e); if (tb === 'mus') { const a = tm().secondsToTicks(s); return { tb, tk: a, dk: tm().secondsToTicks(en) - a, s: undefined, d: undefined }; } return { tb, s, d: en - s, tk: undefined, dk: undefined }; },
    make(o) { return Object.assign({ id: C.uid(o.type ? o.type[0] : 'e'), tb: 'abs', src: 'manual', conf: null, lock: false }, o); }
  };
  /* ---- the panduri stroke kinds (rhythm events) ---- */
  C.STROKES = {
    d: { sym: '↓', ka: 'ჩაკვრა', en: 'Down stroke', dir: 'down' }, u: { sym: '↑', ka: 'ამოკვრა', en: 'Up stroke', dir: 'up' },
    D: { sym: '↓!', ka: 'აქცენტირებული ჩაკვრა', en: 'Accented down', dir: 'down', acc: true }, U: { sym: '↑!', ka: 'აქცენტირებული ამოკვრა', en: 'Accented up', dir: 'up', acc: true },
    r: { sym: '—', ka: 'პაუზა', en: 'Pause', dir: null }, t: { sym: '↕3', ka: 'ტრიოლი (3 თანაბარი)', en: 'Triplet (3 even)', dir: 'down' },
    f: { sym: '↕', ka: 'სწრაფი მონაცვლეობა', en: 'Fast alternation', dir: 'down' }, x: { sym: '×', ka: 'ჩახშობილი დარტყმა', en: 'Muted stroke', dir: 'down' },
    g: { sym: '·↓', ka: 'Ghost დარტყმა', en: 'Ghost stroke', dir: 'down' }, tr: { sym: '≋', ka: 'ტრემოლო', en: 'Tremolo', dir: 'down' },
    s: { sym: '↓¹', ka: 'ერთ სიმზე', en: 'Single string', dir: 'down' }, c: { sym: '✳', ka: 'სხვა არტიკულაცია', en: 'Custom articulation', dir: 'down' }
  };
  /** does a note track sound on Play? MIDI always; a melody or solo track when the owner says so (track.sound),
      by default only in a project without a recording — over a recording its notes are the silent teaching chart */
  C.trackSounds = (t, Pj) => t.kind === 'midi' || ((t.kind === 'melody' || t.kind === 'solo') && (t.sound != null ? !!t.sound : !((Pj || C.store.P || {}).events || []).some(e => e.type === 'audio')));
  C.guideKinds = ['d', 'u', 'D', 'U'];
  C.guideEvent = (trackId, s, k) => ({
    type: 'rhythm', trackId, tb: 'abs', s: Math.round(s * 1000) / 1000, d: .12, k, guide: true
  });
  C.putGuide = (track, s, k) => {
    if (!track || track.lock || !C.guideKinds.includes(k)) return null;
    const S = C.store, guide = C.guideEvent(track.id, s, k);
    return S.tx('Stroke guide', () => {
      const prev = S.of(track.id).find(e => e.guide && Math.abs(C.ev.s(e) - guide.s) < .0005);
      if (!prev) return S.add(guide);
      if (prev.lock) return null;
      S.set(prev.id, { k, edited: true });
      return S.ev(prev.id);
    });
  };
  /** one rhythm event → the strokes the instrument plays: { s, dir, acc, art, vel, str } — a triplet is three even strokes,
      a fast alternation is n strokes that are not a musical triplet, a tremolo fills its length */
  C.expandStroke = (e, startS, endS) => {
    const s = startS != null ? startS : C.ev.s(e), end = endS != null ? endS : C.ev.e(e), d = Math.max(.02, end - s), vel = (e.vel != null ? e.vel : 90) / 127, K = C.STROKES[e.k] || C.STROKES.d;
    const first = e.dir || K.dir || 'down', alt = i => (i % 2 ? (first === 'down' ? 'up' : 'down') : first);
    switch (e.k) {
      case 'r': return [{ s, rest: true }];
      case 't': return [0, 1, 2].map(i => ({ s: s + i * d / 3, dir: alt(i), acc: !!e.acc && !i, vel: i ? vel * .85 : vel }));
      case 'f': { const n = C.clamp(e.n || 4, 2, 16); return Array.from({ length: n }, (_, i) => ({ s: s + i * d / n, dir: alt(i), acc: !!e.acc && !i, vel: vel * (i ? .8 : 1) })); }
      case 'tr': { const rate = C.clamp(e.rate || 12, 4, 30), n = Math.max(2, Math.floor(d * rate)); return Array.from({ length: n }, (_, i) => ({ s: s + i / rate, dir: alt(i), vel: vel * .75, art: 'trem' })); }
      case 'x': return [{ s, dir: first, vel, art: 'mute' }];
      case 'g': return [{ s, dir: first, vel: vel * .35, art: 'ghost' }];
      case 's': return [{ s, dir: first, vel, str: e.str || 1 }];
      default: return [{ s, dir: K.dir || first, acc: !!K.acc || !!e.acc, vel: K.acc ? Math.min(1, vel * 1.2) : vel, art: e.art || null }];
    }
  };

  /* ================= the project ================= */
  C.TRACK_KINDS = ['audio', 'chords', 'rhythm', 'melody', 'solo', 'lyrics', 'midi', 'bus', 'aux'];
  C.ROLES = ['original', 'panduri', 'chonguri', 'doli', 'garmoni', 'duduki', 'salamuri', 'bass', 'vocals', 'drums', 'other', 'recorded'];
  C.COLORS = { original: '#7FA7C9', panduri: '#D7A574', chonguri: '#C9935F', doli: '#E58B88', garmoni: '#91B5D7', duduki: '#B3A0DC', salamuri: '#8FD0C2', bass: '#8BC7A9', vocals: '#B3A0DC', drums: '#E0A06A', other: '#A7A7AF', recorded: '#FF7A70',
    chords: '#D7A574', rhythm: '#8BC7A9', melody: '#B3A0DC', solo: '#E0B0E8', lyrics: '#C9B48A', midi: '#91B5D7', bus: '#77777F', aux: '#6E8CA8' };
  /** a track's colour: its own, or the colour of its kind (functional: the same kind looks the same everywhere) */
  const KCOL = { audio: '#7FA7C9', chords: '#D8A573', rhythm: '#8BC7A9', melody: '#B3A0DC', solo: '#E0B0E8', midi: '#91B5D7', lyrics: '#C9B48A', bus: '#8A8F99', aux: '#8FD0C2', master: '#D8A573' };
  C.trackColor = tr => (tr && tr.color) || KCOL[tr && tr.kind] || '#A7A7AF';
  C.track = o => Object.assign({ id: C.uid('t'), kind: 'audio', name: '', role: null, color: null, mute: false, solo: false, arm: false, mon: false, vol: 0, pan: 0, trim: 0, phase: false, mono: false, height: 52, collapsed: false, lock: false, out: 'master', sends: [], fx: [], auto: {}, autoMode: 'read', input: null, group: null, tb: 'mus' }, o, { color: o.color || C.COLORS[o.role] || C.COLORS[o.kind] || '#A7A7AF' });
  C.newProject = o => {
    o = o || {};
    const P = { schema: C.SCHEMA, v: C.VERSION, id: o.id || ('cr-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6)), created: Date.now(), updated: Date.now(),
      meta: { title: o.title || { ka: '', en: '' }, artist: '', author: '', desc: { ka: '', en: '' }, cats: ['songs'], genre: '', level: 2, key: null, cover: null, goals: { ka: '', en: '' }, type: o.type || 'song', tuning: 'A · C♯ · E', rights: false },
      tempo: { offset: 0, tempos: [{ tk: 0, bpm: o.bpm || 90 }], sigs: [{ bar: 0, num: 4, den: 4 }], anchors: [] },
      tracks: [], events: [], assets: [], buses: [], master: { vol: 0, fx: [], auto: {} },
      lesson: { status: 'draft', exercises: [], checks: {}, publishedRev: null },
      ai: { jobs: [], suggestions: [], runs: [] }, prefs: {} };
    P.tracks.push(C.track({ kind: 'chords', name: '' }), C.track({ kind: 'rhythm', name: '' }), C.track({ kind: 'melody', name: '' }), C.track({ kind: 'lyrics', name: '' }));
    return P;
  };
  /** a project from an older schema → this one (nothing is dropped: unknown keys are kept) */
  C.migrate = P => {
    if (!P || P.schema !== C.SCHEMA) throw new Error('not-a-pro-project');
    P.v = P.v || 1; P.tracks = P.tracks || []; P.events = P.events || []; P.assets = P.assets || []; P.buses = P.buses || []; P.master = P.master || { vol: 0, fx: [], auto: {} };
    P.lesson = P.lesson || { status: 'draft', exercises: [], checks: {} }; P.ai = P.ai || { jobs: [], suggestions: [], runs: [] }; P.prefs = P.prefs || {}; P.meta = P.meta || {};
    P.tracks.forEach(t => { t.sends = t.sends || []; t.fx = t.fx || []; t.auto = t.auto || {}; });
    // jobs that were running when the app closed are not left "analysing" for ever
    P.ai.jobs.forEach(j => { if (!/^(completed|failed|cancelled)$/.test(j.status)) { j.status = 'failed'; j.error = 'interrupted (the app was closed)'; } });
    return P;
  };

  /* ================= the store: transactions, undo / redo ================= */
  C.store = (() => {
    let P = null, open = null, undo = [], redo = [], gest = new Map(), byId = new Map(), byTrack = null, saved = 0, seq = 0;
    const subs = new Set();
    const reindex = () => { byId = new Map(P.events.map(e => [e.id, e])); byTrack = null; };
    const emit = f => subs.forEach(fn => { try { fn(f); } catch (e) { console.error('cpro listener', e); } });
    const flag = k => { if (open) open.f[k] = true; };
    function rec(op) { if (open) open.ops.push(op); else { const tx = { label: op.label || '', ops: [op], f: {} }; finish(tx); } }
    function finish(tx) {
      if (!tx.ops.length) return;
      undo.push({ label: tx.label, ops: tx.ops, at: Date.now() }); if (undo.length > 400) undo.shift(); redo = [];
      P.updated = Date.now(); seq++; emit(Object.assign({ hist: true }, tx.f));
    }
    function applyOp(op, dir) {   // dir 1 = redo, -1 = undo
      const T = op.t;
      if (T === 'add' || T === 'del') {
        const adding = (T === 'add') === (dir === 1);
        if (adding) { const e = C.clone(op.e); P.events.splice(Math.min(op.i != null ? op.i : P.events.length, P.events.length), 0, e); byId.set(e.id, e); }
        else { const i = P.events.findIndex(x => x.id === op.e.id); if (i >= 0) P.events.splice(i, 1); byId.delete(op.e.id); }
        byTrack = null; return 'ev';
      }
      if (T === 'set') { const e = byId.get(op.id); if (e) setKeys(e, dir === 1 ? op.after : op.before); byTrack = null; return 'ev'; }
      if (T === 'tadd' || T === 'tdel') {
        const adding = (T === 'tadd') === (dir === 1);
        if (adding) P.tracks.splice(Math.min(op.i, P.tracks.length), 0, C.clone(op.t2)); else { const i = P.tracks.findIndex(x => x.id === op.t2.id); if (i >= 0) P.tracks.splice(i, 1); }
        return 'trk';
      }
      if (T === 'tset') { const t = P.tracks.find(x => x.id === op.id) || (op.id === 'master' ? P.master : null); if (t) setKeys(t, dir === 1 ? op.after : op.before); return 'trk'; }
      if (T === 'tmove') { const i = P.tracks.findIndex(x => x.id === op.id); if (i >= 0) { const [t] = P.tracks.splice(i, 1); P.tracks.splice(dir === 1 ? op.to : op.from, 0, t); } return 'trk'; }
      if (T === 'tempo') { P.tempo = C.clone(dir === 1 ? op.after : op.before); C.tm = new TempoMap(P.tempo); byTrack = null; return 'tempo'; }
      if (T === 'path') { setPath(P, op.path, C.clone(dir === 1 ? op.after : op.before)); return op.kind || 'meta'; }
    }
    function setKeys(o, kv) { for (const k in kv) { if (kv[k] === undefined) delete o[k]; else o[k] = C.clone(kv[k]); } }
    function getPath(o, p) { return p.split('.').reduce((a, k) => a == null ? a : a[k], o); }
    function setPath(o, p, v) { const ks = p.split('.'), last = ks.pop(); const tgt = ks.reduce((a, k) => (a[k] == null ? (a[k] = {}) : a[k]), o); if (v === undefined) delete tgt[last]; else tgt[last] = v; }
    const S = {
      get P() { return P; }, get seq() { return seq; }, get dirty() { return seq !== saved; }, markSaved(at) { saved = at != null ? at : seq; emit({ saved: true }); },   // at: the change number the written snapshot had (an edit made while saving stays unsaved)
      load(p) { P = C.migrate(p); C.tm = new TempoMap(P.tempo); reindex(); undo = []; redo = []; seq = 0; saved = 0; gest.clear(); emit({ all: true, ev: true, trk: true, tempo: true, meta: true }); },
      close() { P = null; undo = []; redo = []; byId = new Map(); emit({ all: true, closed: true }); },
      on(fn) { subs.add(fn); return () => subs.delete(fn); },
      ev: id => byId.get(id), track: id => P && (P.tracks.find(t => t.id === id) || (id === 'master' ? P.master : null)),
      /** events of one track, sorted by start (cached until the next change) */
      of(trackId) {
        if (!byTrack) { byTrack = new Map(); P.events.forEach(e => { const k = e.trackId || '_'; if (!byTrack.has(k)) byTrack.set(k, []); byTrack.get(k).push(e); }); byTrack.forEach(a => a.sort((x, y) => C.ev.s(x) - C.ev.s(y))); }
        return byTrack.get(trackId) || [];
      },
      /** a transaction: everything fn changes is one Undo step */
      tx(label, fn) {
        if (open) { const r = fn(); return r; }
        open = { label, ops: [], f: {}, touched: new Map() };
        try { return fn(); } finally { const tx = open; open = null; finish(tx); }
      },
      /** a drag: begin → many changes → commit (one step) or cancel (nothing happened) */
      begin(label) { if (!open) open = { label, ops: [], f: {}, touched: new Map(), live: true }; },
      commit() { if (!open) return; const tx = open; open = null; finish(tx); },
      cancel() { if (!open) return; const tx = open; open = null; for (let i = tx.ops.length - 1; i >= 0; i--) applyOp(tx.ops[i], -1); emit(Object.assign({}, tx.f, { ev: true })); },
      get busy() { return !!open; },
      add(e) { e = C.ev.make(e); P.events.push(e); byId.set(e.id, e); byTrack = null; rec({ t: 'add', e: C.clone(e), label: 'add' }); flag('ev'); if (!open) emit({ ev: true }); else if (open.live) emit({ ev: true, live: true }); return e; },
      del(id) { const i = P.events.findIndex(x => x.id === id); if (i < 0) return; const e = P.events[i]; P.events.splice(i, 1); byId.delete(id); byTrack = null; rec({ t: 'del', e: C.clone(e), i }); flag('ev'); if (!open) emit({ ev: true }); else if (open.live) emit({ ev: true, live: true }); },
      /** change keys of an event; inside one transaction the first old value is kept, so a drag is one step */
      set(id, patch) {
        const e = byId.get(id); if (!e) return;
        /* a finger belongs to its string and fret: another place clears it, and a drag that comes back to where it began brings it back */
        if (e.type === 'note' && !('fi' in patch) && ('str' in patch || 'fret' in patch)) {
          const s = 'str' in patch ? patch.str : e.str, f = 'fret' in patch ? patch.fret : e.fret;
          if (s !== e.str || f !== e.fret) { const op = open && open.touched.get('e:' + id), was = k => op && k in op.before ? op.before[k] : e[k], fi = s === was('str') && f === was('fret') ? was('fi') : null; if ((e.fi ?? null) !== (fi ?? null)) patch = Object.assign({}, patch, { fi: fi ?? null }); }
        }
        if (open) {
          const key = 'e:' + id; let op = open.touched.get(key);
          if (!op) { op = { t: 'set', id, before: {}, after: {} }; open.touched.set(key, op); open.ops.push(op); }
          for (const k in patch) { if (!(k in op.before)) op.before[k] = C.clone(e[k]); op.after[k] = C.clone(patch[k]); }
          setKeys(e, patch); byTrack = null; open.f.ev = true; if (open.live) emit({ ev: true, live: true, ids: [id] }); return;
        }
        const before = {}; for (const k in patch) before[k] = C.clone(e[k]); setKeys(e, patch); byTrack = null; rec({ t: 'set', id, before, after: C.clone(patch) }); emit({ ev: true });
      },
      addTrack(t, i) { t = C.track(t); i = i == null ? P.tracks.length : i; P.tracks.splice(i, 0, t); rec({ t: 'tadd', t2: C.clone(t), i }); flag('trk'); if (!open) emit({ trk: true }); return t; },
      delTrack(id) { S.tx('delete track', () => { S.of(id).slice().forEach(e => S.del(e.id)); const i = P.tracks.findIndex(x => x.id === id); if (i < 0) return; const t = P.tracks[i]; P.tracks.splice(i, 1); rec({ t: 'tdel', t2: C.clone(t), i }); flag('trk'); flag('ev'); }); },
      setTrack(id, patch, o) {
        const t = S.track(id); if (!t) return;
        if (o && o.noUndo) {   // a fader while it moves: the engine follows, the history does not fill
          if (o.live) for (const k in patch) { const g = id + '\u0000' + k, q = gest.get(g); if (!q || performance.now() - q.at > 30000) gest.set(g, { v: C.clone(t[k]), at: performance.now() }); else q.at = performance.now(); }   // …but where it started is kept for the step that ends the gesture
          setKeys(t, patch); emit(Object.assign({ trk: true, mix: true, ids: [id] }, o.live ? { live: true } : {})); return;
        }
        const orig = k => { const g = id + '\u0000' + k, q = gest.get(g); if (!q) return C.clone(t[k]); gest.delete(g); return performance.now() - q.at > 30000 ? C.clone(t[k]) : q.v; };
        if (open) { const key = 't:' + id; let op = open.touched.get(key); if (!op) { op = { t: 'tset', id, before: {}, after: {} }; open.touched.set(key, op); open.ops.push(op); } for (const k in patch) { if (!(k in op.before)) op.before[k] = orig(k); op.after[k] = C.clone(patch[k]); } setKeys(t, patch); open.f.trk = true; if (open.live) emit({ trk: true, live: true, ids: [id] }); return; }
        const before = {}; for (const k in patch) before[k] = orig(k); setKeys(t, patch); rec({ t: 'tset', id, before, after: C.clone(patch) }); emit({ trk: true, ids: [id] });
      },
      moveTrack(id, to) { const from = P.tracks.findIndex(x => x.id === id); if (from < 0 || to === from) return; const [t] = P.tracks.splice(from, 1); P.tracks.splice(to, 0, t); rec({ t: 'tmove', id, from, to }); flag('trk'); if (!open) emit({ trk: true }); },
      /** change the tempo map through a function on a working copy; one step */
      tempo(fn) { const before = C.clone(P.tempo), M = new TempoMap(before); fn(M); const after = M.toJSON(); P.tempo = after; C.tm = new TempoMap(after); byTrack = null; if (open) { let op = open.touched.get('tempo'); if (!op) { op = { t: 'tempo', before, after }; open.touched.set('tempo', op); open.ops.push(op); } else op.after = after; open.f.tempo = true; if (open.live) emit({ tempo: true, live: true }); } else { rec({ t: 'tempo', before, after }); emit({ tempo: true }); } },
      setPath(path, v, kind) { const before = C.clone(getPath(P, path)); setPath(P, path, C.clone(v)); if (open) { const key = 'p:' + path; let op = open.touched.get(key); if (!op) { op = { t: 'path', path, before, after: C.clone(v), kind }; open.touched.set(key, op); open.ops.push(op); } else op.after = C.clone(v); open.f[kind || 'meta'] = true; } else { rec({ t: 'path', path, before, after: C.clone(v), kind }); emit({ [kind || 'meta']: true }); } },
      get: path => getPath(P, path),
      undo() { if (open) S.commit(); const u = undo.pop(); if (!u) return null; const f = {}; for (let i = u.ops.length - 1; i >= 0; i--) f[applyOp(u.ops[i], -1)] = true; redo.push(u); seq++; emit(Object.assign({ hist: true, undo: u.label }, f)); return u.label; },
      redo() { const u = redo.pop(); if (!u) return null; const f = {}; u.ops.forEach(op => { f[applyOp(op, 1)] = true; }); undo.push(u); seq++; emit(Object.assign({ hist: true, redo: u.label }, f)); return u.label; },
      history: () => ({ undo: undo.map(u => ({ label: u.label, at: u.at, n: u.ops.length })), redo: redo.map(u => ({ label: u.label, at: u.at, n: u.ops.length })).reverse() }),
      /** jump in the history view: n > 0 redo n steps, n < 0 undo */
      jump(n) { for (let i = 0; i < Math.abs(n); i++) n < 0 ? S.undo() : S.redo(); }
    };
    return S;
  })();

  /* ================= selection (UI state, never in the history) ================= */
  C.sel = (() => {
    const ids = new Set(), subs = new Set(); let track = null, range = null;
    const emit = () => subs.forEach(fn => fn());
    return {
      ids, get track() { return track; }, set track(v) { track = v; emit(); }, get range() { return range; }, set range(v) { range = v; emit(); },
      on: fn => { subs.add(fn); return () => subs.delete(fn); },
      set(list, add) { if (!add) ids.clear(); (list || []).forEach(i => ids.add(i)); emit(); },
      toggle(id) { ids.has(id) ? ids.delete(id) : ids.add(id); emit(); },
      clear() { ids.clear(); range = null; emit(); },
      events: () => [...ids].map(i => C.store.ev(i)).filter(Boolean),
      emit
    };
  })();

  /* ================= quantization (non-destructive) ================= */
  /** every event keeps its original timing in e.orig; a new quantize always starts from it, Restore brings it back */
  C.quantize = (events, o) => {
    const T = C.tm, grid = typeof o.grid === 'string' ? C.GRIDS[o.grid] : o.grid; if (!grid) return 0;
    const str = C.clamp(o.strength != null ? o.strength : 1, 0, 1), sw = C.clamp(o.swing || 0, 0, 1), off = (o.offsetMs || 0) / 1000, hum = (o.humanizeMs || 0) / 1000;
    const L = events.filter(e => !e.lock && e.type !== 'audio');
    let shift = null; const base = e => e.orig || { s: C.ev.s(e), d: C.ev.d(e), vel: e.vel };
    const target = s => {   // the grid point (in a bar, so odd metres keep theirs) with swing on every second step
      const tk = T.secondsToTicks(s), B = T.barAt(tk), step = grid === 'bar' ? B.len : grid === 'beat' ? T.beatTicks(B.sig) : grid, n = Math.round((tk - B.tk) / step);
      let q = B.tk + n * step; if (sw && n % 2) q += sw * step / 3; return T.ticksToSeconds(Math.min(q, B.tk + B.len)) + off;
    };
    if (o.relative && L.length) { const first = L.slice().sort((a, b) => base(a).s - base(b).s)[0], b0 = base(first); shift = (target(b0.s) - b0.s) * str; }
    C.store.tx(o.label || 'Quantize', () => L.forEach(e => {
      const b = base(e), ns = b.s + (shift != null ? shift : (target(b.s) - b.s) * str) + (hum ? (Math.random() * 2 - 1) * hum : 0);
      let nd = b.d; if (o.length && b.d > 0) { const ne = target(b.s + b.d); nd = Math.max(.01, b.d + (ne - (b.s + b.d)) * str); }
      const p = Object.assign({ orig: e.orig || C.clone(b), q: { grid: o.grid, strength: str, swing: sw || 0 } }, C.ev.span(e, ns, ns + nd));
      if (o.velocity != null && e.vel != null) p.vel = Math.round(C.clamp(b.vel + (o.velocity - b.vel) * str, 1, 127));
      C.store.set(e.id, p);
    }));
    return L.length;
  };
  C.unquantize = events => { let n = 0; C.store.tx('Restore timing', () => events.forEach(e => { if (!e.orig) return; n++; C.store.set(e.id, Object.assign(C.ev.span(e, e.orig.s, e.orig.s + e.orig.d), { orig: undefined, q: undefined }, e.orig.vel != null && e.vel != null ? { vel: e.orig.vel } : {})); })); return n; };

  /* ================= chords ================= */
  const QUALS = () => PD.theory.CHORD_TYPES.map(T => T.k);
  /** "Em", "F♯m7", "B♭", "C/E" → { root, q, bass } (null for N.C. / unknown) */
  C.parseChord = name => {
    const m = /^\s*([A-G])([#♯b♭]?)([^/\s]*)(?:\/([A-G][#♯b♭]?))?\s*$/.exec(String(name || '')); if (!m) return null;
    const pc = (l, a) => (({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 })[l] + (a === '#' || a === '♯' ? 1 : a === 'b' || a === '♭' ? -1 : 0) + 12) % 12;
    let q = m[3].replace('min', 'm').replace(/^maj$/, ''); if (!QUALS().includes(q)) { if (q === 'M') q = ''; else return null; }
    return { root: pc(m[1], m[2]), q, bass: m[4] ? pc(m[4][0], m[4].slice(1)) : null, name: name.trim() };
  };
  C.chordName = (root, q, bass) => PD.theory.ROOT_NAMES[root] + (q || '') + (bass != null && bass !== root ? '/' + PD.theory.ROOT_NAMES[bass] : '');
  /** the playable panduri forms of a chord (computed from the tuning, theory.js) — the owner's own form first when he chose one */
  C.voicingsOf = (name, own) => { const p = C.parseChord(name); if (!p) return []; const V = PD.theory.voicings(p.root, p.q).map(v => ({ frets: v.frets, fingers: v.fingers, pos: v.pos })); if (own && own.length === 3) V.unshift({ frets: own, fingers: (PD.theory.teacherFingers(own) || {}).fingers || [0, 0, 0], own: true }); return V; };
  /** chord sounding at second s on a chord track; a chord that starts within 1 ms of the stroke wins (defined ordering: chords before strokes) */
  C.CHORD_EPS = .0005;   // a chord that starts up to 0.5 ms after a stroke still counts as "at the same time": the stroke plays the new chord
  C.chordAt = (trackId, s) => { const L = C.store.of(trackId); let c = null; for (const e of L) { if (C.ev.s(e) <= s + C.CHORD_EPS) c = e; else break; } return c ? { ev: c, gap: C.ev.e(c) <= s + 1e-6 } : null; };

  /* ================= legacy Creator draft ⇄ Pro project ================= */
  /** an older PANDURI Creator draft (or a Studio song) → a Pro project; the draft itself is not changed */
  C.fromLegacy = D => {
    const P = C.newProject({ id: D.id, title: D.title, bpm: D.bpm || 90, type: (D.creator && D.creator.type) || (D.kind === 'song' ? 'song' : 'melody') });
    P.tracks = []; const meta = P.meta, cr = D.creator || {};
    Object.assign(meta, { artist: D.artist ? (D.artist.ka || D.artist.en || '') : '', desc: cr.desc || { ka: '', en: '' }, cats: cr.categories || ['songs'], genre: cr.genre || '', level: D.level || 2, key: D.key || null, cover: cr.cover || null, lyricsText: cr.lyricsText || '' });
    const m = D.meter || {}, sub = m.sub === 3 ? 3 : 2, bpb = m.beatsPerBar || 4;
    const sig = sub === 3 ? { bar: 0, num: bpb * 3, den: 8 } : { bar: 0, num: bpb, den: 4 };
    const beatTk = sub === 3 ? PPQ * 1.5 : PPQ;
    P.tempo = { offset: 0, tempos: [{ tk: 0, bpm: D.bpm || 90 }], sigs: [sig], anchors: [] };
    if (Array.isArray(D.beats) && D.beats.length > 1) P.tempo.anchors = D.beats.map((s, i) => ({ tk: i * beatTk, s }));
    C.tm = new TempoMap(P.tempo);
    (D.assets || []).filter(a => a.kind === 'audio').forEach(a => {
      P.assets.push({ id: a.id, name: a.name, kind: 'audio', role: a.role, dur: a.dur, sr: a.sr, ch: a.ch, size: a.size, mime: a.mime, ext: a.ext, path: a.path || null, playPath: a.playPath || null, main: !!a.main, legacy: true, derived: !!a.derived });
      const role = /^stem-/.test(a.role) ? ({ 'stem-vocals': 'vocals', 'stem-drums': 'drums', 'stem-bass': 'bass', 'stem-other': 'other' })[a.role] : a.role === 'mix' ? 'original' : a.role === 'lead' ? 'other' : a.role;
      const t = C.track({ kind: 'audio', role, name: a.name || role, tb: 'abs' }); P.tracks.push(t);
      P.events.push(C.ev.make({ type: 'audio', trackId: t.id, tb: 'abs', s: 0, d: a.dur || D.duration || 0, asset: a.id, off: 0, gain: 0, fin: 0, fout: 0, src: a.derived ? 'ai' : 'import', name: a.name }));
    });
    const tc = C.track({ kind: 'chords', tb: 'abs' }), tr = C.track({ kind: 'rhythm', tb: 'abs' }), tm2 = C.track({ kind: 'melody', tb: 'abs' }), tl = C.track({ kind: 'lyrics', tb: 'abs' });
    P.tracks.push(tc, tr, tm2, tl);
    const ed = D.edited || {}, src = k => ed[k] ? 'manual' : D.analysis ? 'ai' : 'manual';
    const ch = (D.chords || []).slice().sort((a, b) => a.t - b.t), dur = D.duration || (D.beats && D.beats[D.beats.length - 1]) || 0;
    ch.forEach((c, i) => { if (!c.chord) return; const end = (ch[i + 1] || { t: dur }).t, p = C.parseChord(c.chord) || {}; const conf = D.analysis && D.analysis.chordConf ? (D.analysis.chordConf.find(x => Math.abs(x[0] - c.t) < .002) || [])[1] : null;
      P.events.push(C.ev.make({ type: 'chord', trackId: tc.id, tb: 'abs', s: c.t, d: Math.max(.05, end - c.t), name: c.chord, root: p.root, q: p.q, voicing: c.v || null, src: src('chords'), conf: conf != null ? conf : null, lock: !!ed.chords })); });
    const KD = { d: 'd', D: 'D', u: 'u', U: 'U', m: 'x', r: 'r', s: 's', c: 'd' };
    const st = (D.strokes || []).slice().sort((a, b) => a.t - b.t);
    st.forEach((s, i) => { const nx = st[i + 1]; P.events.push(C.ev.make({ type: 'rhythm', trackId: tr.id, tb: 'abs', s: s.t, d: Math.max(.04, Math.min(.5, (nx ? nx.t : s.t + .25) - s.t)), k: KD[s.k] || 'd', vel: /[DU]/.test(s.k) ? 112 : 88, str: s.s || null, src: s.sug ? 'ai' : src('strokes'), conf: null, sug: !!s.sug })); });
    (D.strokeGuides || []).forEach(g => {
      if (C.guideKinds.includes(g.k) && Number.isFinite(g.t)) P.events.push(C.ev.make(C.guideEvent(tr.id, g.t, g.k)));
    });
    (D.notes || []).forEach(n => P.events.push(C.ev.make({ type: 'note', trackId: tm2.id, tb: 'abs', s: n[0], d: n[1], m: n[2], vel: 90, str: n[3] || null, fret: n[4] != null ? n[4] : null, fi: n[5] != null ? n[5] : null, art: n[6] || null, src: src('notes') })));
    (D.lyrics || []).forEach((l, li) => { const t0 = l.t != null ? l.t : (l.syl && l.syl[0] && l.syl[0].t); if (t0 == null) return; const t1 = l.syl && l.syl.length ? (l.syl[l.syl.length - 1].t || t0) + .6 : t0 + 2;
      P.events.push(C.ev.make({ type: 'lyric', trackId: tl.id, tb: 'abs', s: t0, d: Math.max(.2, t1 - t0), text: l.text, kind: 'line', syl: l.syl || null, src: src('lyrics') })); });
    (D.sections || []).forEach(sc => { const a = sc.start ?? (D.beats && D.beats[sc.from]), b = sc.end ?? (D.beats && D.beats[Math.min(sc.to, D.beats.length - 1)]); if (a == null || b == null) return;
      P.events.push(C.ev.make({ type: 'section', trackId: '_sections', tb: 'abs', s: a, d: Math.max(.1, b - a), name: sc.name || sc.letter || sc.kind || '', kind: sc.kind || 'custom', hard: !!sc.hard, src: 'manual' })); });
    P.legacy = { from: 'creator', at: Date.now(), rev: D.rev || null };
    P.lesson.stages = D.stages || null; P.lesson.status = D.status === 'published' ? 'published' : 'editing';
    return P;
  };
  /** the learner format (song_lesson_drafts.draft): the lesson engine, the song page and the student preview read this */
  C.compile = (P, o) => {
    o = o || {}; const T = new TempoMap(P.tempo), keep = C.tm; C.tm = T;
    try {
      const ev = P.events, kind = k => P.tracks.filter(t => t.kind === k).map(t => t.id), on = (ids, type) => ev.filter(e => e.type === type && ids.includes(e.trackId) && !e.muted).sort((a, b) => C.ev.s(a) - C.ev.s(b));
      const audio = ev.filter(e => e.type === 'audio'), mainA = P.assets.find(a => a.main) || P.assets.find(a => a.kind === 'audio');
      const end = Math.max(1, mainA ? mainA.dur || 0 : 0, ...ev.map(e => C.ev.e(e)).filter(isFinite));
      const sg = T.sigs[0], G = T.groups(sg), compound = sg.den === 8 && G.every(g => g === 3), beatTk = compound ? T.beatTicks(sg) * 3 : T.beatTicks(sg);
      const beats = []; for (let tk = 0; beats.length < 20000; tk += beatTk) { const s = T.ticksToSeconds(tk); if (s > end + 1e-6 && beats.length >= 2) { beats.push(+s.toFixed(4)); break; } beats.push(+s.toFixed(4)); }
      const bAt = s => { let lo = 0, hi = beats.length - 1; while (lo < hi) { const m2 = (lo + hi + 1) >> 1; if (beats[m2] <= s + 1e-4) lo = m2; else hi = m2 - 1; } return lo; };
      const chords = on(kind('chords'), 'chord').map(e => Object.assign({ t: +C.ev.s(e).toFixed(3), chord: e.name || null }, e.voicing ? { v: e.voicing } : {}));
      const rhythmEvents = on(kind('rhythm'), 'rhythm');
      const strokeGuides = rhythmEvents.filter(e => e.guide && C.guideKinds.includes(e.k))
        .map(e => ({ t: +C.ev.s(e).toFixed(3), k: e.k }));
      const strokes = [];
      rhythmEvents.filter(e => !e.guide).forEach(e => C.expandStroke(e).forEach(x => { if (x.rest) return strokes.push({ t: +x.s.toFixed(3), k: 'r' }); const k = x.art === 'mute' ? 'm' : x.str ? 's' : x.dir === 'up' ? (x.acc ? 'U' : 'u') : (x.acc ? 'D' : 'd'); strokes.push(Object.assign({ t: +x.s.toFixed(3), k }, x.str ? { s: x.str } : {})); }));
      const notes = on(kind('melody').concat(kind('solo')), 'note').map(e => { const r = [+C.ev.s(e).toFixed(3), +C.ev.d(e).toFixed(3), e.m]; if (e.str) r.push(e.str, e.fret, e.fi != null ? e.fi : null, e.art || null); return r; });
      const lyrics = on(kind('lyrics'), 'lyric').filter(e => e.kind !== 'word' && e.kind !== 'syl').map(e => ({ text: e.text || '', t: +C.ev.s(e).toFixed(3), syl: e.syl || null }));
      const sections = ev.filter(e => e.type === 'section').sort((a, b) => C.ev.s(a) - C.ev.s(b)).map(e => ({ kind: e.kind || 'custom', name: e.name || '', from: bAt(C.ev.s(e)), to: Math.max(bAt(C.ev.s(e)) + 1, bAt(C.ev.e(e))), start: +C.ev.s(e).toFixed(3), end: +C.ev.e(e).toFixed(3), hard: !!e.hard, practice: e.practice || null, instr: e.instr || null }));
      const label = sg.num + '/' + sg.den, tempoPts = T.tempos.map(t => ({ t: +T.ticksToSeconds(t.tk).toFixed(3), bpm: Math.round(t.bpm * 10) / 10 }));
      const D = { schema: 'panduri-song', v: 2, id: P.id, title: P.meta.title, artist: P.meta.artist ? { ka: P.meta.artist, en: P.meta.artist } : null, kind: P.meta.type === 'song' ? 'song' : 'melody', level: P.meta.level || 2,
        duration: +end.toFixed(3), key: P.meta.key || null, bpm: Math.round(T.tempos[0].bpm * 100) / 100, meter: { label, beatsPerBar: compound ? G.length : sg.num, sub: compound ? 3 : 2, phase: 0, groups: G },
        beats, tempoPts, tempo: [], sections: sections.length ? sections : [{ kind: 'verse', from: 0, to: beats.length - 1 }], chords, rhythm: [{ from: 0, id: 'custom', span: 1, strokes: [{ dir: 'down', pos: 0, acc: false }] }], strokes, notes, lyrics,
        creator: { type: P.meta.type, genre: P.meta.genre || '', desc: P.meta.desc, cover: P.meta.cover || null, goals: P.meta.goals, visualMelody: true, categories: P.meta.cats || ['songs'], created: P.created, lyricsText: P.meta.lyricsText || '', pro: true },
        assets: P.assets.filter(a => a.kind === 'audio').map(a => Object.assign({ id: a.id, kind: 'audio', role: a.role === 'original' ? 'mix' : a.role, name: a.name, size: a.size, ext: a.ext, dur: a.dur, sr: a.sr, ch: a.ch, mime: a.mime }, a.main ? { main: true } : {}, a.path ? { path: a.path } : {}, a.playPath ? { playPath: a.playPath } : {}, a.derived ? { derived: true } : {})),
        noFold: true, octave: 0, status: P.lesson.status === 'published' ? 'published' : 'manually-edited', stages: P.lesson.stages || null, edited: { chords: true, strokes: true, notes: true, beats: true, lyrics: true, sections: true } };
      if (!audio.length) D.duration = +end.toFixed(3);
      if (strokeGuides.length) D.strokeGuides = strokeGuides;
      if (!o.public) D.pro = P;
      return D;
    } finally { C.tm = keep; }
  };
})();
