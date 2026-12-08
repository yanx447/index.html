const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

const PD = {};
vm.runInNewContext(fs.readFileSync(require.resolve('../src/gamecore.js'), 'utf8'), { PD });
const G = PD.gameCore, D = G.diff('normal');
const hz = [220, 277.18, 329.63];
const full = t => ({ t, exp: hz, present: [true, true, true] });
const chordRound = () => {
  const sc = G.scorer(), chart = [{ t: 1 }, { t: 1.5 }];
  return { sc, M: G.rhythmMatcher(chart, D, sc, { chord: () => hz, chordBonus: 10 }) };
};
test('uncertain and unfinished targets never inflate accuracy or stars', () => {
  const sc = G.scorer();
  for (let i = 0; i < 5; i++) sc.hit('perfect');
  sc.unsure();
  assert.equal(sc.s.combo, 0);
  const r = G.result(sc.s, 10, D);
  assert.equal(r.acc, .5);
  assert.equal(r.pitchAcc, .5);
  assert.equal(r.stars, 1);
  assert.equal(r.unsure, 1);
  assert.equal(r.wrong, 0);
});
test('a duplicate note timestamp never hits two nearby notes', () => {
  const sc = G.scorer(), M = G.noteMatcher([{t: 1, midi: 57}, {t: 1.09, midi: 57}], D, sc);
  const e = { t: 1.04, midi: 57, conf: .95 };
  assert.equal(M.input(e).i, 0);
  assert.equal(M.input(e).same, true);
  M.advance(2);
  assert.equal(sc.s.perfect + sc.s.great + sc.s.good, 1);
  assert.equal(sc.s.miss, 1);
});
test('an onset alone cannot score a chord or increase its combo/bonus', () => {
  const { sc, M } = chordRound();
  assert.equal(M.input({ t: 1, strength: .4 }).pending, true);
  assert.equal(sc.s.score, 0);
  assert.equal(sc.s.combo, 0);
  M.advance(2.5);
  assert.equal(M.st[0].kind, 'chord');
  assert.equal(sc.s.miss, 2);
});
test('an incomplete chord is missed even when its attack timing is perfect', () => {
  const { sc, M } = chordRound();
  M.input({ t: 1, strength: .3 });
  const r = M.chord({ t: 1, exp: hz, present: [true, false, true] });
  assert.equal(r.miss, true);
  assert.equal(r.tones, 2);
  assert.equal(sc.s.score, 0);
});
test('unrelated, wrong or detached chord results cannot earn points; full matching proof only scores once', () => {
  const { sc, M } = chordRound();
  M.input({ t: 1, strength: .2 });
  assert.equal(M.chord(full(1.045)), null);
  assert.equal(M.chord({ ...full(1), exp: [220, 262, 330] }), null);
  assert.equal(M.chord({ t: 1, present: [true, true, true] }), null);
  assert.equal(M.chord(full(1)).grade, 'perfect');
  assert.equal(M.chord(full(1)), null);
  assert.equal(sc.s.score, 110);
  assert.equal(sc.s.combo, 1);
});
test('a guarded onset can arrive after matching chord proof and still receive its original timing', () => {
  const { sc, M } = chordRound();
  assert.equal(M.chord(full(1.01)), null);
  M.advance(1.28);
  const result = M.input({ t: 1.01, strength: .3 });
  assert.equal(result.grade, 'perfect');
  assert.equal(sc.s.score, 110);
});

test('Note Rush keeps a click-guarded note eligible until its delayed onset and pitch', () => {
  const sc = G.scorer(), M = G.noteMatcher([{t: 1, midi: 57}], G.diff('expert'), sc, { deferredOnsets: true });
  assert.equal(M.advance(1.28).length, 0);
  M.onset(1.01);
  assert.equal(M.input({ t: 1.01, midi: 57, conf: .95 }).grade, 'perfect');
});
test('a distinct earlier stroke can arrive after a newer one without being mistaken for the same attack', () => {
  const sc = G.scorer(), M = G.rhythmMatcher([{t: 1}, {t: 1.2}], D, sc);
  assert.equal(M.input({ t: 1.2, strength: .2 }).grade, 'perfect');
  assert.equal(M.input({ t: 1.01, strength: .3 }).grade, 'perfect');
  assert.equal(M.input({ t: 1.01, strength: .3 }).same, true);
  assert.equal(sc.s.perfect, 2);
});
