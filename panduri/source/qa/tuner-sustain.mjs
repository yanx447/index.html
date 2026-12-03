import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PitchDetector } from '../ext/sami-simi/js/pitch-detector.js';
import { PitchTracker, State, TUNING_CONFIRM_MS } from '../ext/sami-simi/js/tracker.js';
import { TuningModel } from '../ext/sami-simi/js/tuning.js';

const quiet = { freq: 0, clarity: 0, periodicity: 0, rms: .001 };
const tone = { freq: 220, clarity: .99, periodicity: .99, rms: .08 };
function tracker() {
  const tr = new PitchTracker();
  tr.configure({ strings: [{ freq: 220 }], mode: 'manual', selected: 0 });
  tr.begin(0);
  for (let t = 0; t <= 1000; t += 25) tr.update(quiet, t);
  for (let t = 1025; t <= 1500; t += 25) tr.update(tone, t);
  assert.equal(tr.snap.state, State.IN_TUNE);
  assert.ok(tr.snap.inTuneMs > 0);
  return tr;
}

test('a new pluck earns its own sustained tuning time after a hold', () => {
  const tr = tracker();
  for (let t = 1525; t <= 2500; t += 25) tr.update(quiet, t);
  assert.equal(tr.snap.state, State.HOLD);
  let first;
  for (let t = 2525; t <= 3100; t += 25) {
    const snap = tr.update(tone, t);
    if (!first && snap.state === State.IN_TUNE) first = { ...snap };
  }
  assert.ok(first);
  assert.equal(first.inTuneMs, 0, 'the silent interval must not instantly complete a guided string');
  assert.ok(tr.snap.inTuneMs > 0, 'continuous sound still accumulates tuning time');
});

test('unstable measurements interrupt sustained tuning time', () => {
  const tr = tracker();
  for (let t = 1525; t <= 2000; t += 25) {
    tr.update({ ...tone, periodicity: .1, freq: 220 * 2 ** ((t % 50 ? 8 : -8) / 1200) }, t);
    if (tr.snap.state === State.UNSTABLE) break;
  }
  assert.equal(tr.snap.state, State.UNSTABLE);
  assert.equal(tr.snap.inTuneMs, 0);
});

test('a quiet A string sounding during microphone calibration is detected', () => {
  const tracker = new PitchTracker();
  tracker.configure({ strings: [{ freq: 220 }, { freq: 277.18 }, { freq: 329.63 }] });
  tracker.begin(0);
  const faintA = { freq: 220.2, clarity: .98, periodicity: .98, rms: .00032 };
  for (let time = 0; time < 1600; time += 33) tracker.update(faintA, time);
  assert.equal(tracker.snap.stringIndex, 0);
  assert.equal(tracker.snap.state, State.IN_TUNE);
  assert.ok(Math.abs(tracker.snap.cents) < 2);
});

test('a short recorded bass pluck confirms at 220 Hz and still reads sharp at its original pitch', () => {
  const wav = readFileSync(new URL('../../../ფანდურის თითოელი სიმი/ბანი სიმი.wav', import.meta.url));
  let chunk = 12;
  while (wav.toString('ascii', chunk, chunk + 4) !== 'data') {
    const size = wav.readUInt32LE(chunk + 4);
    chunk += 8 + size + size % 2;
  }
  const sr = 48000, offset = chunk + 8;
  const audio = Float32Array.from({ length: sr * 2 }, (_, i) => wav.readIntLE(offset + i * 3, 3) / 8388608);
  const detector = new PitchDetector(sr);
  const window = new Float32Array(4096);
  const strings = new TuningModel().strings;
  const measure = (rate) => {
    const tr = new PitchTracker();
    tr.configure({ strings, selected: 0, mode: 'guided' });
    tr.begin(0);
    let confirmed = false, reading;
    for (let end = window.length; end < sr * 1.65; end += sr / 30) {
      for (let i = 0; i < window.length; i++) {
        const pos = (end - window.length + i) * rate;
        const left = Math.floor(pos);
        window[i] = audio[left] + (pos - left) * (audio[left + 1] - audio[left]);
      }
      const snap = tr.update(detector.analyze(window, tr.prior), end / sr * 1000);
      if (snap.state === State.VALID || snap.state === State.IN_TUNE) reading = { ...snap };
      if (snap.inTuneMs >= TUNING_CONFIRM_MS) confirmed = true;
    }
    return { confirmed, reading };
  };
  const original = measure(1);
  assert.equal(original.confirmed, false);
  assert.ok(original.reading.cents > 10 && original.reading.cents < 20);
  const tuned = measure(0.99167); // normalize the recorded fundamental, about 221.85 Hz, to 220 Hz
  assert.equal(tuned.confirmed, true);
  assert.ok(Math.abs(tuned.reading.freq - 220) < 0.3);
});

test('a weak A3 fundamental survives a dominant second harmonic; a real A4 stays an octave high', () => {
  const sr = 48000;
  const detector = new PitchDetector(sr);
  const tr = new PitchTracker();
  tr.configure({ strings: new TuningModel().strings, selected: 0, mode: 'manual' });
  for (const fundamental of [0, 0.045]) {
    const audio = Float32Array.from({ length: 4096 }, (_, i) => {
      const phase = 2 * Math.PI * i / sr;
      return .1 * (Math.sin(440 * phase) + fundamental * Math.sin(220.08 * phase) + .5 * Math.sin(881.6 * phase));
    });
    const expected = fundamental ? 220.08 : 440;
    assert.ok(Math.abs(detector.analyze(audio, tr.prior).freq - expected) < .2);
  }
});

test('an octave error never confirms an open string and the harmonic mode accepts its expected octave', () => {
  for (const [harmonic, freq, expected] of [
    [false, 110, State.VALID], [false, 440, State.VALID],
    [true, 220, State.VALID], [true, 440, State.IN_TUNE],
  ]) {
    const tr = new PitchTracker();
    tr.configure({ strings: [{ freq: 220 }], selected: 0, mode: 'guided', harmonic });
    tr.begin(0);
    for (let t = 0; t <= 1000; t += 25) tr.update(quiet, t);
    for (let t = 1025; t <= 1600; t += 25) tr.update({ ...tone, freq }, t);
    assert.equal(tr.snap.state, expected);
    assert.equal(tr.snap.octaveMismatch, expected === State.VALID);
    assert.equal(tr.snap.inTuneMs >= TUNING_CONFIRM_MS, expected === State.IN_TUNE);
  }
});

test('a stray harmonic or string holds the reading; a consistent change takes over', () => {
  const tr = tracker();
  const strings = new TuningModel().strings;
  tr.configure({ strings, mode: 'auto' });
  for (let t = 1525; t <= 1850; t += 25) tr.update(tone, t);
  assert.equal(tr.snap.state, State.IN_TUNE);

  for (const [i, freq] of [strings[2].freq, 440, strings[2].freq, 440].entries()) {
    const snap = tr.update({ ...tone, freq }, 1875 + 25 * i);
    assert.equal(snap.state, State.HOLD);
    assert.equal(snap.stringIndex, 0);
    assert.equal(snap.octaveOffset, 0);
    assert.equal(snap.inTuneMs, 0);
  }

  const sharpE = strings[2].freq * 2 ** (12 / 1200);
  for (let t = 1975; t <= 2100; t += 25) {
    assert.equal(tr.update({ ...tone, freq: sharpE }, t).state, State.HOLD);
  }
  const snap = tr.update({ ...tone, freq: sharpE }, 2125);
  assert.equal(snap.state, State.VALID);
  assert.equal(snap.stringIndex, 2);
  assert.ok(Math.abs(snap.cents - 12) < .01);
});

test('an interruption discards pending changes and consistent detuning releases the hold', () => {
  const tr = tracker();
  const sharp = { ...tone, freq: 220 * 2 ** (24 / 1200) };
  assert.equal(tr.update(sharp, 1525).state, State.HOLD);
  assert.equal(tr.update(sharp, 1550).state, State.HOLD);
  assert.equal(tr.update({ ...quiet, rms: tone.rms }, 1575).state, State.HOLD);
  assert.equal(tr.update(sharp, 1600).state, State.HOLD);
  assert.equal(tr.update(sharp, 1625).state, State.HOLD);
  const snap = tr.update(sharp, 1650);
  assert.equal(snap.state, State.VALID);
  assert.ok(Math.abs(snap.cents - 24) < .01);
});

test('a recent bass reading survives a brief half-frequency estimate', () => {
  const tr = tracker();
  const lowerOctave = { ...tone, freq: 110 };
  for (let t = 1525; t <= 1650; t += 25) {
    const snap = tr.update(lowerOctave, t);
    assert.equal(snap.state, State.HOLD);
    assert.equal(snap.freq, 220);
  }
  assert.equal(tr.update(tone, 1675).state, State.IN_TUNE);
  for (let t = 1700; t <= 1850; t += 25) tr.update(lowerOctave, t);
  assert.equal(tr.snap.state, State.VALID);
  assert.equal(tr.snap.octaveOffset, -1);
  assert.equal(tr.snap.inTuneMs, 0);
});
