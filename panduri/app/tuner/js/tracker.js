// Pitch stabilizer / state machine.
// Takes raw detector frames (~30 per second) and produces a trustworthy tuning snapshot:
// adaptive noise floor, attack rejection, outlier rejection, confidence, adaptive smoothing,
// measurement hold on decay, and string selection with hysteresis.

import { accuracyBand } from './guidance.js';

export const State = Object.freeze({
  OFF: 'off',
  CALIBRATING: 'calibrating',
  LISTENING: 'listening',   // mic on, nothing to hear
  ANALYZING: 'analyzing',   // sound present, not yet trustworthy (attack / building evidence)
  UNSTABLE: 'unstable',     // periodic but wandering
  VALID: 'valid',
  IN_TUNE: 'intune',
  HOLD: 'hold',             // sound faded, showing last reliable reading
});

const CALIBRATE_MS = 900;
const ATTACK_MS = 180;          // exclude the sharp start of a pluck; the stability check covers the remaining glide
export const TUNING_CONFIRM_MS = 200;
const HOLD_MS = 2400;            // the panduri fades fast: keep the last reading a little longer
const MIN_CLARITY = 0.8;
const HIST = 7;

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

function median(arr, n) {
  const k = Math.min(n, arr.length);
  const s = arr.slice(arr.length - k).sort((a, b) => a - b);
  return k % 2 ? s[k >> 1] : 0.5 * (s[(k >> 1) - 1] + s[k >> 1]);
}

export class PitchTracker {
  constructor() {
    this.cfg = { strings: [], mode: 'auto', selected: 0, autoSens: true, sens: 6, tol: 3, harmonic: false, speed: 5 };
    this.noiseFloor = 0.0015;
    this.state = State.OFF;
    this.snap = this.blankSnapshot();
    this.prior = (f) => this.priorFor(f);
    this.resetMeasurement();
  }

  blankSnapshot() {
    return {
      state: State.OFF, stringIndex: this.cfg?.selected ?? 0, freq: 0, rawFreq: 0, targetFreq: 0,
      cents: 0, rawCents: 0, octaveOffset: 0, octaveMismatch: false, confidence: 0, clarity: 0, spread: 0,
      rms: 0, gate: 0, noiseFloor: 0, inTuneMs: 0, band: 'out', holdProgress: 0, onset: false,
    };
  }

  configure(o) {
    const { strings, mode, selected, harmonic, tol } = this.cfg;
    Object.assign(this.cfg, o);
    if (strings !== this.cfg.strings || mode !== this.cfg.mode || harmonic !== this.cfg.harmonic ||
        tol !== this.cfg.tol || (this.cfg.mode !== 'auto' && selected !== this.cfg.selected)) {
      this.resetMeasurement();
      this.autoIdx = null;
      if (this.state !== State.OFF && this.state !== State.CALIBRATING) {
        this.state = State.LISTENING;
        this.snap = { ...this.blankSnapshot(), state: this.state };
      }
    }
  }

  resetMeasurement() {
    this.hist = [];            // recent raw cents (relative to locked string/octave)
    this.smoothed = null;
    this.outliers = [];
    this.lockedIdx = null;
    this.lockedOct = 0;
    this.lastValid = null;
    this.lastValidAt = 0;
    this.inTuneSince = 0;
    this.autoCand = -1;
    this.autoCandN = 0;
    this.pluckPeak = 0;
  }

  begin(now) {
    this.state = State.CALIBRATING;
    this.snap = { ...this.blankSnapshot(), state: State.CALIBRATING };
    this.calStart = now;
    this.calSamples = [];
    this.slowRms = 0;
    this.attackUntil = 0;
    this.onsetAt = -1e9;
    this.lastSignalAt = -1e9;
    this.lastFrameAt = -Infinity;
    this.hadSignal = false;
    this.autoIdx = null;
    this.cfg.awaitOnset = false;
    this.resetMeasurement();
  }

  end() { this.state = State.OFF; this.resetMeasurement(); this.snap = { ...this.blankSnapshot(), state: State.OFF }; }

  gate() {
    if (this.cfg.autoSens) return Math.max(.00028, this.noiseFloor * 1.75); // ≈ +5 dB over the room
    return 0.045 * Math.pow(0.62, this.cfg.sens); // manual: sens 1 (deaf) … 10 (very sensitive)
  }

  lowestTarget() { const s = this.cfg.strings; let m = Infinity; for (const x of s) m = Math.min(m, x.freq); return Number.isFinite(m) ? m : 0; }

  /** is f within `semis` of a string (or of its octave, e.g. a 12th-fret harmonic)? */
  nearString(f, semis) {
    for (const x of this.cfg.strings) {
      const d = 12 * Math.log2(f / x.freq);
      if (Math.abs(d) <= semis || Math.abs(d - 12) <= semis) return true;
    }
    return false;
  }

  /** plausibility of a frequency given the current string expectation (used by the detector) */
  priorFor(f) {
    const strs = this.cfg.strings;
    if (!strs.length || !(f > 0)) return 1;
    // harmonic mode: the 12th-fret harmonic sounds an octave above the open string
    const g = this.cfg.harmonic
      ? (ft) => { const d = 12 * Math.log2(f / (2 * ft)); return Math.exp(-0.5 * (d / 2.5) ** 2); }
      : (ft) => { const d = 12 * Math.log2(f / ft); return Math.exp(-0.5 * (d / 2.5) ** 2); };
    if (this.cfg.mode === 'auto') { let p = 0; for (const s of strs) p = Math.max(p, g(s.freq)); return Math.max(0.03, p); }
    const s = strs[this.cfg.selected] || strs[0];
    return Math.max(0.03, g(s.freq));
  }

  pickAuto(freq, now) {
    const strs = this.cfg.strings;
    const d = strs.map((s) => 12 * Math.log2(freq / s.freq) - (this.cfg.harmonic ? 12 : 0));
    let best = 0;
    for (let i = 1; i < d.length; i++) if (Math.abs(d[i]) < Math.abs(d[best])) best = i;
    let dist = d.map(Math.abs);
    if (dist[best] > 2.5) { // way off every string → compare octave-folded distances
      dist = d.map((v) => Math.abs(v - 12 * Math.round(v / 12)));
      best = 0;
      for (let i = 1; i < dist.length; i++) if (dist[i] < dist[best]) best = i;
    }
    if (this.autoIdx == null) { this.autoIdx = best; return best; }
    if (best === this.autoIdx) { this.autoCand = -1; this.autoCandN = 0; return best; }
    if (dist[best] + 0.35 < dist[this.autoIdx]) {           // hysteresis margin
      if (this.autoCand === best) this.autoCandN++; else { this.autoCand = best; this.autoCandN = 1; }
      const need = now - this.onsetAt < 600 ? 3 : 7;          // faster right after a new pluck
      if (this.autoCandN >= need) { this.autoIdx = best; this.autoCand = -1; this.autoCandN = 0; }
    } else { this.autoCand = -1; this.autoCandN = 0; }
    return this.autoIdx;
  }

  /**
   * @param det   detector result, or null when analysis is muted (reference tone playing)
   * @param now   ms timestamp
   */
  update(det, now) {
    const snap = this.snap;
    if (this.state === State.OFF) return snap;
    if (now - this.lastFrameAt > 100) this.inTuneSince = 0;
    this.lastFrameAt = now;

    if (!det) { // muted — keep noise floor untouched, drop to listening
      this.resetMeasurement();
      Object.assign(snap, { state: State.LISTENING, rms: 0, inTuneMs: 0, onset: false });
      this.state = State.LISTENING;
      return snap;
    }

    const rms = det.rms;

    // --- noise floor --------------------------------------------------------------------
    if (this.state === State.CALIBRATING) {
      // Do not calibrate away a string that is already ringing at mic start.
      if (!(det.clarity >= .88 && this.nearString(det.freq, 3))) this.calSamples.push(rms);
      if (now - this.calStart >= CALIBRATE_MS) {
        const s = this.calSamples.slice().sort((a, b) => a - b);
        const nf = s[Math.floor(s.length * .25)] ?? .00018;
        this.noiseFloor = Math.min(0.05, Math.max(0.00005, nf));
        this.state = State.LISTENING;
      } else {
        Object.assign(snap, { state: State.CALIBRATING, rms, gate: this.gate(), noiseFloor: this.noiseFloor, onset: false });
        return snap;
      }
    }
    const periodicNow = det.freq > 0 && det.clarity >= 0.6;
    if (!periodicNow) {
      const k = rms < this.noiseFloor ? 0.08 : 0.012; // falls quickly, rises slowly
      this.noiseFloor = Math.min(0.05, Math.max(0.00005, this.noiseFloor + (rms - this.noiseFloor) * k));
    }
    const gate = this.gate();
    const clearQuietNote = this.cfg.autoSens && rms >= Math.max(.00022, this.noiseFloor * 1.22)
      && det.clarity >= .91 && this.nearString(det.freq, 2.5);
    const signal = rms >= gate || clearQuietNote;

    // --- onset / attack rejection -------------------------------------------------------
    snap.onset = false;
    const risingPluck = rms > this.slowRms * 1.9 && now - this.onsetAt >= 100;
    if (signal && (!this.hadSignal || risingPluck) && (rms > gate * 1.3 || det.clarity >= MIN_CLARITY)) {
      this.attackUntil = now + ATTACK_MS;
      this.onsetAt = now;
      this.pluckPeak = rms;
      snap.onset = true;
      this.hist = []; this.outliers = []; this.smoothed = null; this.inTuneSince = 0;
    }
    this.pluckPeak = Math.max(this.pluckPeak || 0, rms);
    this.slowRms = this.slowRms ? this.slowRms * 0.8 + rms * 0.2 : rms;
    this.hadSignal = signal;
    if (signal) this.lastSignalAt = now;

    if (this.cfg.awaitOnset) {
      const target = this.cfg.strings[this.cfg.selected]?.freq * (this.cfg.harmonic ? 2 : 1);
      const selectedNote = det.clarity >= .91 && Math.abs(12 * Math.log2(det.freq / target)) <= 1.5;
      if (snap.onset || selectedNote) this.cfg.awaitOnset = false;
    }
    const inAttack = now < this.attackUntil;
    // a clearly periodic note is trusted even after it has faded close to the room noise
    // (only shortly after real sound — never from noise alone)
    const faint = this.cfg.autoSens && !signal && rms >= Math.max(.00016, this.noiseFloor * 1.15) &&
      det.clarity >= .9 && now - this.lastSignalAt < 800 && this.nearString(det.freq, 2.5);
    // nothing more than an octave below the lowest string is a panduri note (room hum, rumble,
    // a subharmonic); a string tuned a whole octave too low must still be seen, to warn about it
    const inRange = det.freq > 0 && det.freq >= this.lowestTarget() * 0.45;
    // An A pluck loses most of its attack level very quickly. Keep measuring its clean
    // resonance even when it falls below a fixed percentage of the attack peak.
    const decayed = this.lastValid && now - this.onsetAt > 450 && rms < this.pluckPeak * .07 &&
      !(this.cfg.autoSens && det.clarity >= .9 && this.nearString(det.freq, 2.5));
    const valid = !decayed && (signal || faint) && inRange && !inAttack && !this.cfg.awaitOnset && det.clarity >= MIN_CLARITY;

    snap.rms = rms; snap.gate = gate; snap.noiseFloor = this.noiseFloor;
    snap.clarity = det.clarity; snap.rawFreq = det.freq;

    if (!valid) {
      this.inTuneSince = 0; // silence/attack cannot count toward a sustained in-tune reading
      if (this.lastValid && now - this.lastValidAt < HOLD_MS) return this.hold(now, snap);
      if (this.lastValid) this.resetMeasurement();
      this.state = signal ? State.ANALYZING : State.LISTENING;
      snap.state = this.state; snap.inTuneMs = 0; snap.confidence = 0; snap.holdProgress = 0;
      return snap;
    }

    // --- string selection ---------------------------------------------------------------
    const strs = this.cfg.strings;
    const idx = this.cfg.mode === 'auto' ? this.pickAuto(det.freq, now) : Math.min(this.cfg.selected, strs.length - 1);
    const target = strs[idx];
    const semis = 12 * Math.log2(det.freq / target.freq);
    // fold octaves only when the pitch really sits near an octave of the target;
    // otherwise it is simply a different note (e.g. the wrong string) and stays unfolded
    let oct = Math.round(semis / 12);
    if (Math.abs(semis - 12 * oct) > 1.5) oct = 0;
    const rawCents = (semis - 12 * oct) * 100;
    const octaveMismatch = oct !== (this.cfg.harmonic ? 1 : 0);

    if (this.lockedIdx !== idx || this.lockedOct !== oct) {
      this.hist = []; this.smoothed = null; this.outliers = []; this.inTuneSince = 0;
      this.lockedIdx = idx; this.lockedOct = oct;
    }

    // --- outlier rejection (no plain averaging) -----------------------------------------
    if (this.hist.length >= 3) {
      const med = median(this.hist, 5);
      if (Math.abs(rawCents - med) > 30) {
        this.outliers.push(rawCents);
        if (this.outliers.length < 3) { // ignore isolated jumps
          return this.hold(now, snap);
        }
        // three consistent jumps → the pitch really moved (re-tuned or re-plucked)
        const o = this.outliers;
        const om = median(o, 3);
        if (o.slice(-3).every(v => Math.abs(v - om) < 12)) { this.hist = o.slice(-3); this.smoothed = null; }
        else { this.outliers = o.slice(-2); return this.hold(now, snap); }
        this.outliers = [];
      } else {
        this.outliers = [];
      }
    }
    this.hist.push(rawCents);
    if (this.hist.length > HIST) this.hist.shift();

    const robust = median(this.hist, 3);
    const med5 = median(this.hist, 5);
    let spread = 0;
    { const k = Math.min(5, this.hist.length); for (let i = this.hist.length - k; i < this.hist.length; i++) spread += Math.abs(this.hist[i] - med5); spread /= k; }

    // --- adaptive smoothing: fast when far/jumping, calm and precise near zero ------------
    if (this.smoothed == null) this.smoothed = robust;
    else {
      const delta = robust - this.smoothed;
      // needle speed setting: 5 = default; 1 calm (~0.5×), 10 fast (~2.4×)
      const g = Math.pow(2, ((this.cfg.speed ?? 5) - 5) / 4);
      const alpha = Math.min(0.95, Math.max(0.03, g * (0.1 + 0.5 * clamp01(Math.abs(delta) / 25) + 0.15 * clamp01(Math.abs(this.smoothed) / 30))));
      this.smoothed += delta * alpha;
    }
    const cents = this.smoothed;

    // --- confidence ---------------------------------------------------------------------
    const cClar = clamp01((det.periodicity - 0.75) / 0.2);
    const cSnr = clamp01(Math.log10(rms / gate) / 0.7);
    const cStab = clamp01(1 - spread / 12);
    let conf = 0.4 * cClar + 0.2 * cSnr + 0.4 * cStab;
    if (this.hist.length < 3) conf *= this.hist.length / 3;

    const tol = this.cfg.tol;
    let state;
    if (conf < 0.45 || spread > 9) state = State.UNSTABLE;
    else state = !octaveMismatch && Math.abs(cents) <= tol ? State.IN_TUNE : State.VALID;

    if (state === State.IN_TUNE) { if (!this.inTuneSince) this.inTuneSince = now; }
    else this.inTuneSince = 0;

    this.state = state;
    Object.assign(snap, {
      state, stringIndex: idx, targetFreq: target.freq,
      freq: target.freq * Math.pow(2, oct + cents / 1200),
      cents, rawCents, octaveOffset: oct, octaveMismatch, confidence: conf, spread,
      inTuneMs: this.inTuneSince ? now - this.inTuneSince : 0,
      band: octaveMismatch ? 'out' : accuracyBand(Math.abs(cents)), holdProgress: 0,
    });
    if (state === State.VALID || state === State.IN_TUNE) {
      this.lastValid = { stringIndex: idx, freq: snap.freq, targetFreq: target.freq,
        cents, rawCents, octaveOffset: oct, octaveMismatch, band: snap.band };
      this.lastValidAt = now;
    }
    return snap;
  }

  hold(now, snap) {
    this.inTuneSince = 0;
    const elapsed = now - this.lastValidAt;
    if (this.lastValid && elapsed < HOLD_MS) {
      Object.assign(snap, this.lastValid);
      this.state = snap.state = State.HOLD;
      snap.holdProgress = elapsed / HOLD_MS;
    } else {
      this.state = snap.state = State.UNSTABLE;
      snap.holdProgress = 0;
    }
    snap.inTuneMs = 0;
    return snap;
  }
}
