/* A conservative microphone direction pilot. These are controlled test cases,
   not evidence of accuracy across actual instruments or phones. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const { readWav } = require('../sounds/wav.cjs');

const source = fs.readFileSync(path.join(__dirname, '../src/detector.js'), 'utf8');
const PD = { device: { key: 'test' }, store: { get: (_, fallback) => fallback } };
vm.runInNewContext(source, { PD });
const CoreSource = source.match(/const CORE = `([\s\S]*?)`;/)[1];
const Core = vm.runInNewContext(CoreSource + ';PDCore');
const OPEN = [220, 277.1826, 329.6276], sr = 24000, offset = .036;
const tune = semitones => Math.pow(2, semitones / 12);
function synth(onsets, { rate = sr, before = offset, after = .102, pitch = OPEN, phase = [0, 3, 6], gain = [.075, .075, .075] } = {}) {
  return Float32Array.from({ length: Math.round(rate * (before + after)) }, (_, i) =>
    onsets.reduce((out, attack, n) => {
      const d = i / rate - before - attack / 1000;
      if (d < 0) return out;
      const a = 2 * Math.PI * d * pitch[n];
      return out + (1 - Math.exp(-d * 1300)) * Math.exp(-d * 6) * gain[n] *
        (Math.sin(a + phase[n]) + .37 * Math.sin(a * 2 + n));
    }, 0));
}
const analyze = raw => PD.detector.inspectStroke(raw, sr, offset * sr, OPEN);
test('audio order independently resolves a slow open down and up sweep', () => {
  for (const [times, direction, order] of [[[0, 16, 30], 'down', [1, 2, 3]], [[29, 14, 0], 'up', [3, 2, 1]]]) {
    for (const phase of [[0, 3, 6], [1, 1, 1], [.2, 2.1, 4.6]]) {
      const reported = analyze(synth(times, { phase, gain: [.09, .05, .077] }));
      assert.equal(reported.direction, direction);
      assert.deepEqual(Array.from(reported.order), order);
    }
  }
});
test('ambiguous, simultaneous, missing and out-of-order string hits abstain', () => {
  for (const times of [[0, 0, 0], [0, 2, 4], [0, 13, 999], [999, 14, 0], [0, 26, 15]]) {
    assert.equal(analyze(synth(times)).direction, null, times.join('/'));
  }
});
test('unrelated noise, clipping and the wrong frets do not become a direction', () => {
  let state = 77;
  const noise = Float32Array.from(synth([999, 999, 999]), (_, i) => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return (state / 4294967296 - .5) * (i > sr * offset ? .3 : .01);
  });
  assert.equal(analyze(noise).direction, null);
  assert.equal(analyze(synth([0, 15, 30], { gain: [7, 7, 7] }).map(x => Math.min(1, Math.max(-1, x)))).direction, null);
  for (const pitch of [OPEN.map(x => x * tune(1)), [OPEN[0], OPEN[1] * tune(-1), OPEN[2]], [440, 523.25, 659.25]]) {
    assert.equal(analyze(synth([0, 15, 30], { pitch })).direction, null, pitch.join('/'));
  }
});
test('worklet/fallback capture is opt-in and does not receive chart direction', () => {
  for (const rate of [44100, 48000]) for (const reversed of [false, true]) {
    const times = reversed ? [34, 17, 0] : [0, 17, 34], expected = reversed ? 'up' : 'down';
    const audio = synth(times, { rate, before: .25, after: .22 });
    for (const probe of [0, 17]) {
      const events = [], core = new Core(rate, e => events.push(e));
      // Contradictory chart cue does not enter the independent capture or estimator.
      core.cfg({ strokeProbe: probe, expect: [330, 666, 1010], direction: reversed ? 'down' : 'up' });
      for (let i = 0; i < audio.length; i += 128) core.push(audio.subarray(i, i + 128), i / rate);
      const packets = events.filter(e => e.type === 'strokeProbe');
      if (!probe) assert.equal(packets.length, 0);
      else {
        assert.ok(packets.length >= 1, 'probe emitted');
        const p = packets[0];
        assert.equal(p.token, probe);
        assert.equal(p.direction, undefined);
        assert.equal(PD.detector.inspectStroke(p.samples, p.sr, p.anchor, OPEN).direction, expected);
      }
    }
  }
});
test('optional real-pilot captures report coverage, never assert a ranking claim', { skip: !process.env.PANDURI_STROKE_REAL }, () => {
  const dir = process.env.PANDURI_STROKE_REAL;
  const files = [
    ['BARI AMOKVRA.wav', 'up', [.704, 3, 5.024, 7.077, 9.056]],
    ['BARI CHAKVRA.wav', 'down', [1.443, 4.069, 6.779, 9.288, 12.4]],
    ['სამივე სიმი.wav', 'down', [3.619, 8.259, 12.581]]
  ];
  for (const [name, label, anchors] of files) {
    const { x, sr: rate } = readWav(path.join(dir, name));
    const direction = anchors.map(t => {
      const start = Math.round((t - offset) * rate);
      return PD.detector.inspectStroke(x.slice(start, start + Math.floor(rate * .136)), rate, offset * rate, OPEN).direction;
    });
    const correct = direction.filter(p => p === label).length, wrong = direction.filter(p => p && p !== label).length;
    console.log(name, { label, correct, wrong, unknown: direction.length - correct - wrong });
    assert.equal(wrong, 0, 'ambiguous/fretted real captures must not flip the sample direction');
  }
});
