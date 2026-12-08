const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

const src = fs.readFileSync(require.resolve('../src/engine.js'), 'utf8');
function fixture(meter = 4, positions = [0, 1, 4, 5, 8]) {
  let now = 10;
  const noop = () => {}, calls = [];
  const l = {
    id: 'rhythm-acharuli', bpm: 107, meter: [meter, 4], sections: [],
    chart: positions.map((t, i) => ({ t, i, d: .5, kind: 'strum', st: 'down', notes: [], frets: [0, 0, 0] }))
  };
  const PD = {
    theory: {}, i18n: { add: noop, pick: () => '' },
    lessons: { steps: v => v.chart, bpb: v => v.meter[0] },
    store: { get: (_, fallback) => fallback },
    audio: { now: () => now, ensure: noop, click: (time, accent) => calls.push({ time, accent }), ref: { unload: noop, sync: noop, ready: () => true } },
    detector: { expect: noop, on: noop, guard: noop }, media: { sync: noop, load: noop }, samples: { preload: noop }
  };
  vm.runInNewContext(src, { PD, t: k => k, setInterval: noop, document: { addEventListener: noop }, performance: { now: () => now * 1000 } });
  const E = PD.engine;
  E.load(l, { mode: 'practice', wait: false, tempo: 1 });
  E.S.countIn = false;
  const good = (i, off = 0, grade = 'perfect') => Object.assign(E.S.res[i], { attempts: 1, ok: true, first: true, grade, off });
  const cycle = () => {
    E.S.cur = Math.max(E.S.cur, E.S.res.findLastIndex(r => r.ok) + 1);
    now = E.S.anchorTime + E.secs(E.S.loop.a, E.S.loop.b) + .001;
    E.tick();
  };
  return { E, good, cycle, calls, set now(t) { now = t; } };
}
const plain = x => JSON.parse(JSON.stringify(x));

test('groups only judged errors per exact bar, using recorded grading and no inferred error for uncertain notes', () => {
  const { E, good } = fixture(4, [0, 1, 4, 5, 6, 8, 8.75, 9.25, 12]);
  good(0); good(1, 0.12, 'good'); // lesson-specific timing leniency: grade, not a hard-coded threshold
  good(2, 0.14, 'late'); good(3, 0.16, 'late');
  E.S.res[4].unsure = true; E.S.res[4].off = 0.25;
  Object.assign(E.S.res[5], { missed: true, attempts: 1 });
  good(6, -.2, 'early');
  Object.assign(E.S.res[7], { attempts: 2, ok: true });
  assert.deepEqual(plain(E.results().barIssues), [
    {bar:3,a:8,b:12,total:3,clean:0,late:0,early:1,missed:1,retry:1,bpm:107},
    {bar:2,a:4,b:8,total:2,clean:0,late:2,early:0,missed:0,retry:0,bpm:107}
  ]);
});

test('opening the recommended retry uses exactly the chosen bar and correct 80 → 107 BPM ladder', () => {
  const { E, good } = fixture();
  good(2, .16, 'late'); good(3, .17, 'late');
  assert.equal(E.retryBar(1), false);
  assert.equal(E.retryBar(2), true);
  assert.deepEqual(plain(E.S.loop), { a: 4, b: 8, on: true });
  assert.equal(E.S.now, 4);
  assert.equal(E.bpm(), 80);
  assert.equal(E.S.drill.ladder.to, 107);
  assert.equal(E.S.drill.focus.late, 2);
  assert.equal(E.S.playing, true);
});

test('keeps feedback from a completed loop so the pause review can retry after the playhead wraps', () => {
  const { E, good, cycle } = fixture();
  E.loopBars(0, 8);
  good(2, .2, 'late'); good(3, 0, 'perfect');
  cycle();
  assert.equal(E.S.now, 0);
  assert.equal(E.S.res[2].ok, false);
  assert.equal(E.results().barIssues.find(x => x.bar === 2).late, 1);
  assert.equal(E.retryBar(2), true);
  assert.equal(E.S.loop.a, 4);
});

test('times and compares focused repeats; two accurate passes step up, two late passes do not', () => {
  const { E, good, cycle } = fixture();
  const reports = [];
  E.on('barPass', p => reports.push(p));
  good(2, .15, 'late'); good(3, .18, 'late');
  E.retryBar(2);
  const tempo = E.bpm();
  good(2, .15, 'late'); good(3, .18, 'late'); cycle();
  good(2, .15, 'late'); good(3, .18, 'late'); cycle();
  assert.equal(E.bpm(), tempo);
  good(2); good(3); cycle();
  good(2); good(3); cycle();
  assert.equal(E.bpm(), tempo + 5);
  assert.equal(reports.at(-1).attempt.clean, 2);
  assert.equal(reports.at(-1).attempt.total, 2);
  assert.equal(reports.at(-1).baseline.late, 2);
  assert.equal(E.S.res[4].attempts, 0);
});

test('leaving retry restores the learner’s original mode and does not expand a partial last bar', () => {
  const { E, good } = fixture();
  E.configure({ mode: 'learn', wait: true, stepMode: true, autoPause: true });
  good(4, .18, 'late');
  assert.equal(E.retryBar(3), true);
  assert.deepEqual(plain(E.S.loop), { a: 8, b: 8.5, on: true });
  assert.equal(E.S.stepMode, false);
  E.endDrill();
  assert.equal(E.S.mode, 'learn');
  assert.equal(E.S.wait, true);
  assert.equal(E.S.stepMode, true);
  assert.equal(E.S.autoPause, true);
  assert.equal(E.S.loop.on, false);
});
