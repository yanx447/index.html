# PANDURI Creator Pro — tempo engine

`PD.cpro.TempoMap` (`panduri/source/src/cprocore.js`) is the only place where musical time is computed.
Every workspace — timeline, rhythm editor, piano roll, beat mapping, quantize, metronome, MIDI recording,
MIDI export, the learner compile — calls it. **Principle: the grid fits the audio; the audio is never
changed** (samples, length, pitch and speed of the recordings are untouched by beat mapping).

## Model

```
{ offset,                         // seconds of tick 0 (moved by "correct first beat")
  tempos:  [{ tk, bpm, ramp?, end? }],   // tk ticks (PPQ 960), bpm = QUARTER-note tempo
  sigs:    [{ bar, num, den, groups? }], // by bar index; groups for asymmetric metres (7/8 = 2+2+3)
  anchors: [{ tk, s, ramp?, kind: beat|bar, lock?, ai? }] } // Beat Mapping pins
```

* **PPQ 960.** BPM is always quarter-note BPM; the time signature's denominator is a separate unit — in 6/8
  the UI shows ♩. (= BPM / 1.5) and ♪ (= 2 × BPM) beside it, never mixing them.
* **Constant segment:** `dt = dtk × 60 / (PPQ × bpm)`.
* **Linear ramp** from `b0` to `b1` over `T` ticks (bpm(x) = b0 + (b1 − b0)·x/T):
  `dt(x) = 60·T / (PPQ·(b1 − b0)) · ln(bpm(x) / b0)`; inverse `x = b0·(exp(ds·r·PPQ/60) − 1)/r`, `r = (b1−b0)/T`.
  Exact — tested against numerical integration (17.650789 s for 90 → 130 over 8 bars).
* **Anchors → tempos** (`_fromAnchors`): consecutive anchors `a, b` give `bpm = 60·(b.tk − a.tk)/(PPQ·(b.s − a.s))`;
  a ramp anchor solves the end tempo by bisection so the ramp still lands exactly on the next anchor;
  before the first anchor its segment's tempo continues (offset chosen so tick 0 lands right); after the last
  anchor the last measured tempo continues until a tempo point set by hand. One anchor only shifts the grid.
  Anchors out of time order are reported (`bad`) and not used.

## API

| Function | Meaning |
|---|---|
| `ticksToSeconds(tk)` / `secondsToTicks(s)` | exact both ways (round-trip error < 1e-6 tick, < 1e-9 s) |
| `samplesToSeconds(n, sr)` / `secondsToSamples(s, sr)` | sample positions |
| `positionToBarsBeatsTicks(s)` / `barsBeatsTicksToPosition({bar, beat, tick})` | 1-based bar and beat in the denominator's unit |
| `ticksToBBT`, `BBTToTicks`, `fmtBBT` ("001.2.480"), `parseBBT` | the same in ticks / text |
| `getTempoAtTime(s)`, `tempoAtTicks(tk)` | quarter-note BPM (ramps interpolated) |
| `getGridPositions(s0, s1, res)` | `{tk, s, lvl}`: lvl 0 bar, 1 beat / group start, 2 subdivision; the grid restarts every bar |
| `getNearestGridPosition(s, res)`, `snapTicks(tk, res)` | snapping (bar-relative, so 7/8 keeps its grid) |
| `groups(sig)` | 6/8 → 3+3, 9/8 → 3+3+3, 7/8 → 2+2+3 (or the owner's grouping), 4/4 → 1+1+1+1 |
| `addAnchor`, `removeAnchor`, `reset`, `anchorBeats` | beat mapping |

Grid values (`C.GRIDS`): bar, beat, 1/1 … 1/64, triplets 1/4T 1/8T 1/16T 1/32T, dotted 1/4. 1/8. 1/16.
Snap modes add off, transient (onsets of the audio), marker, playhead, region boundary.

## Time base of events

* `tb: 'abs'` — seconds. Never moves when the map changes: audio regions, AI results, recordings.
* `tb: 'mus'` — ticks. Follows the map: step-sequenced strokes, inserted patterns, pencil events on musical
  tracks. `C.ev.toTB(e, tb)` converts and keeps the current place.

## Quantization (non-destructive)

`C.quantize(events, { grid, strength 0–1, swing 0–1 (delays every 2nd grid step by ⅓ step), offsetMs,
humanizeMs, length, velocity, relative })` always starts from the event's stored original (`e.orig`), so 50 %
twice is still 50 %; `C.unquantize` restores the played time exactly. The grid point is computed in ticks
on the current map, so it is correct on moving tempos and in odd metres. "Listen: original / quantized"
switches the scheduler between `e.orig.s` and the current time.

## Metronome

Clicks on the denominator's beats; in compound/asymmetric metres either the pulse (group starts: 6/8 → 2,
7/8 → 2+2+3) or every eighth; bar = accent, group = medium, others = weak. Count-in always clicks.

## Tests

`node panduri/source/qa/cpro-core.cjs` — 55 checks: 90 → 130 → 100 BPM segments, ramp integral and inverse,
beat-mapping anchors (exact to 1e-9 s, the audio's length/samples untouched), single-anchor shift, ramp
anchors, 6/8 · 7/8 · 5/8 grids and BBT, quantize at 100 % / 50 % / triplets on a moving tempo + restore,
one undo step per take/drag, time-base behaviour, chord-at-stroke ordering, legacy round trip.
