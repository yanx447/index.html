# PANDURI Creator Pro — MIDI mapping

The mapping is stored by **MIDI note number** (octave names differ between programs: Creator Pro calls
60 = C4). Every entry can be changed in Settings → MIDI Learn and saved as a preset.

## Rhythm mode (default)

| Key | MIDI | Action | Stroke kind |
|---|---:|---|---|
| C4 | 60 | ↓ down stroke (ჩაკვრა) | `d` |
| D4 | 62 | ↑ up stroke (ამოკვრა) | `u` |
| E4 | 64 | — pause (პაუზა): writes a pause, **never deletes** recorded strokes | `r` |
| F4 | 65 | ↕ triplet (3 even strokes) — configurable to fast alternation (n strokes, not a musical triplet) | `t` / `f` |
| G4 | 67 | ↓! accented down (red) | `D` |
| A4 | 69 | ↑! accented up (red) | `U` |
| B4 | 71 | × muted stroke | `x` |
| C5 | 72 | string 1 (A, the bass) alone | `s`, str 1 |
| D5 | 74 | string 2 (C♯) alone | `s`, str 2 |
| E5 | 76 | string 3 (E, the thin string) alone | `s`, str 3 |
| C♯4 | 61 | ghost stroke *(extended)* | `g` |
| D♯4 | 63 | fast alternation *(extended)* | `f` |
| F♯4 | 66 | tremolo *(extended)* | `tr` |

String numbers follow the app (CLAUDE.md): 1 = A (bass, the teacher's „მე-3 სიმი"), 2 = C♯, 3 = E.

The same table is used for **Rhythm MIDI export** (channel 10), so a file exported and imported again keeps
its strokes. Melody/solo notes carry string · fret · finger · articulation in a text meta event before each
note (`PD:s=1,f=5,fi=2,art=slide`); the `.panduri` project keeps them natively.

## Computer keyboard ("musical typing", ⌘/Ctrl ⇧ K)

`A W S E D F T G Y H U J K O L P ; '` = C4 … F5 (Z / X: octave). While it is on, these keys never run DAW
shortcuts. The on-screen keyboards in the Rhythm, Piano Roll and Chord editors send the same notes.

## Chord mode

Notes played within the recognition window (default 90 ms) → `recognize()`: every root × every chord type of
`theory.js` whose tones contain the played notes (a missing 5th allowed in 4-note chords), ranked; the bass
gives the inversion (`Em/G`), alternatives are kept on the event. The panduri form is computed from
A · C♯ · E (`theory.voicings`); when none exists a simpler chord's form is used and marked
"simplified — not the full chord". Hold (ends when keys are released) or Latch (until the next chord).

## Melody mode

Note-on/off → note events with velocity (curve: linear / soft / hard / fixed), octave shift and transpose;
out-of-range notes are recorded and flagged by the playability validator, never given a false tab.

## MIDI Learn

Settings → MIDI Learn: press **Learn**, then a key, pad, knob, fader or button. Notes map rhythm actions;
notes or CC (value > 63) can map transport controls (play, stop, record, loop, metronome, undo, marker).
Presets: save / load / delete / export / import JSON.

## Timing

`MIDIMessageEvent.timeStamp` → `AudioContext.getOutputTimestamp()` → context time (what was being heard) →
transport anchor → timeline second, minus the latency compensation set in Settings. Each recorded event keeps
`midi { ts (original timestamp), ctx, note, vel, ch, dur, bbt, dev }`, `orig { s, d, vel }` and its
quantization state.

## Devices

Web MIDI (`requestMIDIAccess`). In the desktop app this is Chromium's native layer — CoreMIDI on macOS, the
Windows MIDI API on Windows — and `desktop/main.js` grants the `midi` permission to the app's origin only.
Hot-plug reconnects automatically (`statechange`). **Not yet tested with a physical keyboard** (see
TESTING.md); synthetic MIDI messages drive the automated tests through the same `onMsg` path.
