# PANDURI VI — sample library

PANDURI VI (`panduri/source/src/cprovi.js`) plays **recordings of a real panduri only**. Nothing synthetic is
presented as the panduri.

## What exists today (built in)

| Recording | Source | Files |
|---|---|---|
| Every fret 0–17 of every string (A · C♯ · E): 54 single notes | `ფანდურის თითოელი სიმი/` (the owner's recordings), cut by `sounds/make.cjs` | `panduri/app/media/strings/s{1,2,3}-{00..17}.mp3` |
| The open chord (0-0-0), down stroke × 3 takes | same | `media/strings/chord-0-0-0-down-{1,2,3}.mp3` |

Each note is re-tuned by playback rate to the fret's exact pitch (the recordings were 0–58 cents sharp;
the A4 setting and the learner's tuning are respected — `samples.js`).

## How a stroke is made

* ↓ plays A → C♯ → E (the app's convention), ↑ the reverse; strings 14 ms (↓) / 10 ms (↑) apart (settings),
  accents louder and tighter, a down stroke leans on the bass, an up stroke on the thin string.
* A new note on a string chokes the one ringing there; a pause damps the strings.
* The open chord down stroke uses the **recorded** whole-chord sample when the shape is 0-0-0.
* Velocity: own samples with velocity ranges (or p / mf / f) are real layers; the built-in bank has one
  layer, so velocity sets level and brightness (a low-pass that opens with velocity).
* Round robin: own takes rotate (`take` / RR index); the built-in bank has one take per note.
* ADSR, polyphony (default 36), humanize (off by default — lessons must be exact), gain, brightness.

## What is approximated (and therefore listed as missing)

| Articulation | Played as | Status |
|---|---|---|
| ↑ up stroke | the same single-note recordings, reversed order and colour | **needs recordings** |
| × muted stroke | real note with a 55 ms envelope and 1.3 kHz low-pass | **needs recordings** |
| Ghost stroke | real note, quiet, short, dark | **needs recordings** |
| Tremolo | repeated real notes, alternating | per-note recordings exist; dedicated tremolo takes would sound better |
| Release samples | can be labelled in the manager; not triggered yet | **PARTIAL** |
| Whole-chord strokes other than 0-0-0 ↓ | built from the single strings | recordings optional |

Sampler → "What is still to record" lists every string × fret × articulation without a recording of its own
and exports it as CSV (`string,fret,note,articulation`).

## Recording your own (Sample Library Manager)

Sampler workspace → **Import WAV / FLAC** (several at once, or drag & drop). The file name labels the
sample automatically; everything can be edited afterwards:

```
A_05_pluck_mf_2.wav        string A, fret 5, pluck, mezzo-forte, take 2
2_7_down_f_1.flac          string 2 (C♯), fret 7, down stroke, forte, take 1
chord_0-0-0_up_mf_1.wav    whole-chord up stroke on the open strings
```

Editable per sample: string · fret · note (derived) · root MIDI · articulation (pluck, down, up, mute, ghost,
trem, chord) · velocity range (lo–hi) · round-robin index · gain dB · start (trim) · end · loop start/end ·
release flag · preview · delete. Samples are kept on this computer (IndexedDB) and travel inside a
`.panduri` "with samples" package; **Manifest (JSON)** writes the manifest below.

```json
{ "instrument": "Panduri", "tuning": "A · C♯ · E", "frets": 17,
  "samples": [ { "file": "A_04_pluck_mf_2.wav", "string": "A", "stringIndex": 1, "fret": 4, "note": "C♯4",
                 "rootMidi": 61, "articulation": "pluck", "velocityRange": [64, 95], "roundRobin": 2,
                 "gainDb": 0, "start": 0.012, "end": null, "loop": null, "release": false } ],
  "builtIn": { "notes": 54, "chords": 3, "source": "media/strings (recorded on a real panduri; re-tuned per fret)" } }
```

## Recommended next session (owner)

1. Up strokes, muted strokes and ghost strokes on open strings and frets 1–7 of each string, p / mf / f,
   2–3 takes each — the up stroke matters most (rhythm lessons).
2. Whole-chord strokes ↓ and ↑ for the teacher's most used shapes (Am, Gm, Dm, E, F, C forms in theory.js).
3. Dry recordings (no room), 48 kHz / 24-bit WAV, 50 ms of silence before the attack.
