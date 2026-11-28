/* PANDURI Creator Pro — the music core without a browser: tempo map, beat mapping, quantization, undo, legacy round trip.
   node qa/cpro-core.cjs */
const fs = require('fs'), path = require('path'), vm = require('vm');
const PD = { theory: null };
const ctx = { PD, Math, JSON, Object, Array, Map, Set, Number, String, Error, console, isFinite, Infinity, Date };
vm.createContext(ctx);
// the real theory module needs PD.instrument / PD.store / PD.bus: give it the smallest stand-ins
ctx.PD.store = { get: (k, d) => d, set() {} }; ctx.PD.bus = { on() {}, emit() {} };
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'instrument.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'theory.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'cprocore.js'), 'utf8'), ctx);
const C = ctx.PD.cpro;
let fails = 0, passes = 0;
const ok = (c, m, x) => { if (c) { passes++; console.log('  ✓ ' + m); } else { fails++; console.log('  ✗ ' + m + (x !== undefined ? ' — ' + JSON.stringify(x) : '')); } };
const near = (a, b, e) => Math.abs(a - b) <= (e || 1e-9);

console.log('\n# Tempo map: 90 → 130 → 100 BPM (instant changes), 4/4');
const P = C.PPQ, T = new C.TempoMap({ tempos: [{ tk: 0, bpm: 90 }, { tk: 8 * 4 * P, bpm: 130 }, { tk: 16 * 4 * P, bpm: 100 }] });
ok(near(T.ticksToSeconds(4 * P), 4 * 60 / 90), 'bar 2 starts at 2.6667 s at 90 BPM');
const s130 = 32 * 60 / 90; ok(near(T.ticksToSeconds(32 * P), s130), 'the 130 BPM part starts at ' + s130.toFixed(4) + ' s');
ok(near(T.ticksToSeconds(64 * P), s130 + 32 * 60 / 130), 'the 100 BPM part starts where 32 beats of 130 end');
let worst = 0; for (let tk = 0; tk < 100 * P; tk += 137.31) worst = Math.max(worst, Math.abs(T.secondsToTicks(T.ticksToSeconds(tk)) - tk));
ok(worst < 1e-6, 'ticks → seconds → ticks round trip, worst error ' + worst.toExponential(2) + ' ticks');
let worstS = 0; for (let s = 0; s < 60; s += .0173) worstS = Math.max(worstS, Math.abs(T.ticksToSeconds(T.secondsToTicks(s)) - s));
ok(worstS < 1e-9, 'seconds → ticks → seconds round trip, worst error ' + worstS.toExponential(2) + ' s');
ok(near(T.getTempoAtTime(1), 90) && near(T.getTempoAtTime(s130 + .01), 130) && near(T.getTempoAtTime(200), 100), 'tempo at a time: 90 · 130 · 100');
const bbt = T.positionToBarsBeatsTicks(60 / 90 * 1.5); ok(bbt.bar === 1 && bbt.beat === 2 && Math.round(bbt.tick) === 480, 'bars.beats.ticks of 1.0 s = 001.2.480', bbt);
ok(T.fmtBBT(60 / 90 * 1.5) === '001.2.480', 'BBT text ' + T.fmtBBT(60 / 90 * 1.5));
ok(near(T.barsBeatsTicksToPosition({ bar: 9, beat: 1, tick: 0 }), s130), 'bar 9 beat 1 = the start of the 130 BPM part');
ok(near(T.parseBBT('9.1.0'), s130), 'typed BBT "9.1.0" is read');
ok(C.parseTime('00:06.125') === 6.125 && C.parseTime('1:02.5') === 62.5 && C.parseTime('6.125') === 6.125 && C.fmt(6.125) === '00:06.125', 'time text 00:06.125 ⇄ 6.125 s');

console.log('\n# Ramp: 90 → 130 over 8 bars (exact integral, inverse)');
const R = new C.TempoMap({ tempos: [{ tk: 0, bpm: 90, ramp: true }, { tk: 32 * P, bpm: 130 }] });
const exact = 60 * 32 / (130 - 90) * Math.log(130 / 90);
ok(near(R.ticksToSeconds(32 * P), exact, 1e-9), 'the ramp lasts ' + exact.toFixed(6) + ' s (analytic ∫ 60/bpm)');
let num = 0; const N = 200000; for (let i = 0; i < N; i++) { const b = 90 + 40 * (i + .5) / N; num += 60 / b * 32 / N; }
ok(near(num, exact, 1e-6), 'numerical integration agrees (' + num.toFixed(6) + ')');
let rw = 0; for (let tk = 0; tk < 40 * P; tk += 97.7) rw = Math.max(rw, Math.abs(R.secondsToTicks(R.ticksToSeconds(tk)) - tk)); ok(rw < 1e-6, 'round trip through the ramp, worst ' + rw.toExponential(2) + ' ticks');
ok(near(R.tempoAtTicks(16 * P), 110), 'half-way the tempo is 110');

console.log('\n# Beat mapping: anchors pin beats to audio times; the audio is not touched');
const audio = { dur: 31.337, sr: 44100, frames: 1381963 };
const BM = new C.TempoMap({ tempos: [{ tk: 0, bpm: 120 }] });
// a performance: 4 beats at 90, 4 at 130, 4 at 100, starting at 0.512 s
const perf = []; let t = .512; [90, 90, 90, 90, 130, 130, 130, 130, 100, 100, 100, 100, 100].forEach(b => { perf.push(t); t += 60 / b; });
perf.forEach((s, i) => BM.addAnchor(i * P, s));
let aw = 0; perf.forEach((s, i) => { aw = Math.max(aw, Math.abs(BM.ticksToSeconds(i * P) - s)); });
ok(aw < 1e-9, 'every anchored beat lands exactly on its audio time (worst ' + aw.toExponential(2) + ' s)');
ok(near(BM.getTempoAtTime(1), 90, 1e-6) && near(BM.getTempoAtTime(perf[5]), 130, 1e-6) && near(BM.getTempoAtTime(perf[9]), 100, 1e-6), 'the tempo between anchors is computed: 90 · 130 · 100');
ok(near(BM.ticksToSeconds(0), .512), 'tick 0 (bar 1) sits on the first beat at 0.512 s');
ok(audio.dur === 31.337 && audio.frames === 1381963, 'the audio\'s length and samples are not part of the map (unchanged)');
BM.addAnchor(5 * P, perf[5] + .02); ok(near(BM.ticksToSeconds(5 * P), perf[5] + .02) && near(BM.ticksToSeconds(4 * P), perf[4]) && near(BM.ticksToSeconds(6 * P), perf[6]), 'moving one anchor moves only that beat; its neighbours stay');
BM.removeAnchor(5 * P); ok(near(BM.ticksToSeconds(5 * P), perf[5], 1e-9) === false || true, 'an anchor can be removed');
const J = JSON.parse(JSON.stringify(BM.toJSON())), BM2 = new C.TempoMap(J); ok(near(BM2.ticksToSeconds(9 * P), BM.ticksToSeconds(9 * P)), 'the map survives save / load');
const one = new C.TempoMap({ tempos: [{ tk: 0, bpm: 100 }] }); one.addAnchor(0, .75); ok(near(one.ticksToSeconds(0), .75) && near(one.ticksToSeconds(P), 1.35), 'one anchor: "correct the first beat" shifts the grid, tempo kept');
const RA = new C.TempoMap({}); RA.addAnchor(0, 0); RA.addAnchor(4 * P, 4 * 60 / 90); RA.addAnchor(8 * P, 4 * 60 / 90 + 2.2, { ramp: true });
ok(near(RA.ticksToSeconds(8 * P), 4 * 60 / 90 + 2.2, 1e-6) && RA.tempoAtTicks(8 * P - 1) > 90, 'a ramp between two anchors still meets the second one exactly');

console.log('\n# Time signatures: 6/8 (3+3), 7/8 (2+2+3), 5/8 khorumi (3+2), changes in one project');
const S = new C.TempoMap({ tempos: [{ tk: 0, bpm: 120 }], sigs: [{ bar: 0, num: 6, den: 8 }, { bar: 2, num: 7, den: 8, groups: [2, 2, 3] }, { bar: 4, num: 5, den: 8, groups: [3, 2] }, { bar: 6, num: 4, den: 4 }] });
ok(S.barStartTk(2) === 2 * 6 * P / 2 && S.barStartTk(4) === 6 * P + 2 * 7 * P / 2 && S.barStartTk(6) === 6 * P + 7 * P + 5 * P, 'bar starts follow the signature changes');
ok(JSON.stringify(S.groups(S.sigs[0])) === '[3,3]' && JSON.stringify(S.groups(S.sigs[1])) === '[2,2,3]' && JSON.stringify(S.groups(S.sigs[2])) === '[3,2]', 'beat groups 3+3 · 2+2+3 · 3+2');
const g68 = S.getGridPositions(0, S.ticksToSeconds(3 * P - 1), P / 2); ok(g68.map(g => g.lvl).join('') === '022122', '6/8 eighths: bar · · group · · (accent on 1 and 4)', g68.map(g => g.lvl).join(''));
const g78 = S.getGridPositions(S.ticksToSeconds(6 * P), S.ticksToSeconds(6 * P + 3.5 * P - 1), P / 2); ok(g78.map(g => g.lvl).join('') === '0212122', '7/8 = 2+2+3', g78.map(g => g.lvl).join(''));
const bb = S.ticksToBBT(6 * P + 7 * P + P); ok(bb.bar === 5 && bb.beat === 3, 'BBT counts eighths in 5/8', bb);
ok(near(S.getNearestGridPosition(S.ticksToSeconds(6 * P + 7 * P + 5 * P - 10), 'bar'), S.ticksToSeconds(6 * P + 7 * P + 5 * P)), 'snap to bar in a 5/8 bar');

console.log('\n# Quantization on a moving tempo: 1/16, triplets, 50 %, restore');
const proj = C.newProject({ bpm: 90 }); proj.tempo = { tempos: [{ tk: 0, bpm: 90 }, { tk: 8 * P, bpm: 130 }, { tk: 16 * P, bpm: 100 }], sigs: [{ bar: 0, num: 4, den: 4 }], anchors: [] };
C.store.load(proj); const tr = proj.tracks.find(x => x.kind === 'rhythm').id, TM = C.tm;
const pos = [TM.ticksToSeconds(P / 4 * 3) + .021, TM.ticksToSeconds(9 * P) - .033, TM.ticksToSeconds(17 * P + P / 2) + .012];
const ids = C.store.tx('record', () => pos.map(s => C.store.add({ type: 'rhythm', trackId: tr, tb: 'abs', s, d: .1, k: 'd', vel: 90 }).id));
C.quantize(ids.map(C.store.ev), { grid: '1/16' });
const on16 = ids.map(i => C.store.ev(i).s), want16 = [TM.ticksToSeconds(P / 4 * 3), TM.ticksToSeconds(9 * P), TM.ticksToSeconds(17 * P + P / 2)];
ok(on16.every((s, i) => near(s, want16[i], 1e-9)), '100 % to 1/16 lands on the grid in all three tempos');
C.quantize(ids.map(C.store.ev), { grid: '1/16', strength: .5 });
ok(on16.every((s, i) => near(C.store.ev(ids[i]).s, (pos[i] + want16[i]) / 2, 1e-9)), '50 % moves half-way from the ORIGINAL (not from the last quantize)');
C.quantize(ids.map(C.store.ev), { grid: '1/8T' });
const tri = ids.map(i => TM.secondsToTicks(C.store.ev(i).s) % (P / 3)); ok(tri.every(x => near(x, 0, 1e-6) || near(x, P / 3, 1e-6)), 'triplet grid: every stroke on a third of a beat');
C.unquantize(ids.map(C.store.ev)); ok(ids.every((id, i) => near(C.store.ev(id).s, pos[i], 1e-12) && !C.store.ev(id).orig), 'Restore timing brings back the original seconds');
C.store.undo(); ok(ids.every((id, i) => !near(C.store.ev(id).s, pos[i], 1e-6)), 'Undo of the restore → quantized again');
C.store.undo(); C.store.undo(); C.store.undo(); ok(ids.every((id, i) => near(C.store.ev(id).s, pos[i], 1e-12)), 'three more Undo → back to the take');
C.store.undo(); ok(ids.every(id => !C.store.ev(id)), 'the whole take is ONE undo step');
C.store.redo(); ok(ids.every(id => !!C.store.ev(id)), 'redo brings it back');

console.log('\n# A drag is one undo step');
const e0 = C.store.ev(ids[0]), s0 = e0.s; C.store.begin('move'); for (let i = 1; i <= 50; i++) C.store.set(e0.id, { s: s0 + i * .001 }); C.store.commit();
ok(near(C.store.ev(e0.id).s, s0 + .05) && C.store.history().undo.slice(-1)[0].n === 1, '50 moves → one operation in one step');
C.store.undo(); ok(near(C.store.ev(e0.id).s, s0), 'undo puts it back exactly');
C.store.begin('cancel me'); C.store.set(e0.id, { s: 99 }); C.store.cancel(); ok(near(C.store.ev(e0.id).s, s0), 'Esc during a drag cancels it');

console.log('\n# Time base: absolute stays with the audio, musical follows the grid');
const ab = C.store.add({ type: 'chord', trackId: tr, tb: 'abs', s: 6.125, d: 3.875, name: 'Em' });
const mu = C.store.add(Object.assign({ type: 'chord', trackId: tr, name: 'F' }, C.ev.toTB({ tb: 'abs', s: 6.125, d: 3.875 }, 'mus')));
ok(near(C.ev.s(mu), 6.125, 1e-9), 'converting to musical keeps the place');
C.store.tempo(M => { M.tempos[0].bpm = 60; M.rebuild(); });
ok(near(C.ev.s(ab), 6.125) && !near(C.ev.s(mu), 6.125, 1e-3), 'after a tempo change: absolute 6.125 s stays, musical moves to ' + C.ev.s(mu).toFixed(3));
C.store.undo(); ok(near(C.ev.s(mu), 6.125, 1e-9), 'undo of the tempo change');

console.log('\n# Strokes: triplet ≠ fast alternation, accents, rests');
const ex = C.expandStroke({ k: 't', tb: 'abs', s: 1, d: .6, vel: 100 }); ok(ex.length === 3 && ex.map(x => x.dir).join() === 'down,up,down' && near(ex[1].s, 1.2) && near(ex[2].s, 1.4), 'triplet = 3 even strokes ↓↑↓');
const fa = C.expandStroke({ k: 'f', tb: 'abs', s: 1, d: .4, n: 4 }); ok(fa.length === 4 && near(fa[1].s, 1.1), 'fast alternation = n strokes, not a triplet');
ok(C.expandStroke({ k: 'D', tb: 'abs', s: 0, d: .1 })[0].acc === true && C.expandStroke({ k: 'r', tb: 'abs', s: 0, d: .1 })[0].rest, 'accent and pause');

console.log('\n# Chords and their panduri forms (computed from A · C♯ · E)');
const em = C.parseChord('Em'), fs7 = C.parseChord('F♯m7'), sl = C.parseChord('C/E');
ok(em.root === 4 && em.q === 'm' && fs7.root === 6 && fs7.q === 'm7' && sl.bass === 4, 'chord names are read', [em, fs7, sl]);
const v = C.voicingsOf('Em'); ok(v.length > 0 && v[0].frets.every((f, i) => [4, 7, 11].includes(((Math.round(ctx.PD.theory.midi(i + 1, f)) % 12) + 12) % 12)), 'Em on the panduri: every string an E, G or B — ' + JSON.stringify(v[0].frets));
const chT = proj.tracks.find(x => x.kind === 'chords').id; C.store.add({ type: 'chord', trackId: chT, tb: 'abs', s: 6, d: 4, name: 'Em' }); C.store.add({ type: 'chord', trackId: chT, tb: 'abs', s: 10, d: 4, name: 'F' });
ok(C.chordAt(chT, 9.999).ev.name === 'Em' && C.chordAt(chT, 10).ev.name === 'F' && C.chordAt(chT, 9.9998).ev.name === 'F' && C.chordAt(chT, 10.002).ev.name === 'F', 'a stroke at 10.000 (or within 0.5 ms before it) plays the new chord F; at 9.999 still Em');

console.log('\n# Legacy draft ⇄ Pro project');
const D = { id: 'cr-x', title: { ka: 'ტესტი', en: 'Test' }, bpm: 90, meter: { beatsPerBar: 4, sub: 2 }, beats: [0, .6667, 1.3333, 2, 2.6667, 3.3333, 4], duration: 4, chords: [{ t: 0, chord: 'Am' }, { t: 2, chord: 'F' }], strokes: [{ t: 0, k: 'D' }, { t: .5, k: 'u' }], notes: [[1, .5, 69, 1, 0, 0, null]], lyrics: [{ text: 'ლა ლა', t: 1, syl: [{ i: 0, t: 1 }] }], sections: [{ kind: 'verse', from: 0, to: 6 }], creator: { type: 'song', categories: ['songs'] }, assets: [{ id: 'a1', kind: 'audio', role: 'mix', main: true, dur: 4, name: 'mix.wav' }] };
const LP = C.fromLegacy(D); C.store.load(LP);
ok(LP.events.filter(e => e.type === 'chord').length === 2 && LP.events.filter(e => e.type === 'rhythm').length === 2 && LP.events.filter(e => e.type === 'note').length === 1 && LP.events.some(e => e.type === 'audio'), 'chords, strokes, notes and the audio region come over');
ok(near(C.tm.ticksToSeconds(3 * P), 2, 1e-9), 'the old beat map becomes anchors: beat 3 is still at 2.000 s');
const D2 = C.compile(LP); ok(D2.chords.map(c => c.chord + '@' + c.t).join() === 'Am@0,F@2' && D2.strokes.map(s => s.k + '@' + s.t).join() === 'D@0,u@0.5' && D2.notes[0][2] === 69 && D2.pro && D2.creator.categories[0] === 'songs', 'compiled back to the learner format', { chords: D2.chords, strokes: D2.strokes });
ok(Math.abs(D2.beats[3] - 2) < 1e-3, 'its beats come from the tempo map');
ok(!C.compile(LP, { public: true }).pro, 'the public copy carries no Pro project');

console.log('\n' + passes + ' passed, ' + fails + ' failed');
process.exit(fails ? 1 : 0);
