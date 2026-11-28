# PANDURI Creator Pro — implementation plan

Branch: `claude/creator-pro-v3` (from `origin/main` c0d5066). No production deployment, no migration applied,
nothing merged to `main`. Status words: NOT STARTED · IN PROGRESS · IMPLEMENTED · TESTED · PARTIAL · BLOCKED
(see `PANDURI_CREATOR_PRO_STATUS.md` for every feature).

## Phase 0 — audit and architecture · TESTED

* Read the full brief (`PANDURI-Creator-Pro-V3-Design-Pack/promt.txt`), the V3 concept (HTML/CSS/JS), all 11
  screens and the transport motion GIF.
* Audited: `creator.js` (older Creator: upload, analysis sheet, builder, publish), `lessoned.js` (its timeline),
  `crdsp.js` (moving-tempo tracker, strokes, tablature, MIDI/AIFF readers), `audio.js` + `samples.js` (one
  AudioContext, the recorded bank), `theory.js` + `instrument.js` (A3 · C♯4 · E4, 17 frets, computed voicings,
  the teacher's fingering rule), `curriculum.js` (the teacher's four rhythms), `musiclib.js` (the learner's
  lesson format, preview, publish), `ai.js` / `aimus.js` (Studio 3.0 engines), migrations
  (`202611250001_song_lessons.sql`: owner-only drafts, publish functions, private bucket), desktop (Electron
  45 wrapping `dist/app`), build (`build.py`, `APP_ONLY`, 16 MiB single file).
* Problems of the older Creator found: one long page + modal sheets rather than a workspace; one beat list
  instead of a tempo map with ticks (no ramps, no signatures per bar, no musical time base); strokes and
  chords edited in the same timeline without a step sequencer; no MIDI input at all; no mixer/FX; analysis
  applied directly (with a checkbox) rather than as reviewable suggestions; no desktop gating.
* Decisions: keep the older Creator and its data (Creator Pro opens its drafts and compiles back to the same
  learner format, so publishing, the student preview and the lesson engine are reused); a new modular Pro
  core instead of growing `lessoned.js`; Web Audio + Web MIDI inside Electron (native CoreMIDI / Windows MIDI
  through Chromium) instead of new native modules; everything `APP_ONLY` (the single file is 11 KB from its
  limit).
* Tuning note: the brief's tablature example puts A on top as "upper string" and calls E the bass; this
  project defines string 1 = A = the bass (A3), E (E4) the thin string (CLAUDE.md, `instrument.js`). Creator
  Pro follows the project and draws the tab like the rest of the app (E on top, A at the bottom).

## Phase 1 — workspace foundation · TESTED (automated) / PARTIAL (visual polish)

Shell (menus, transport, 11 tabs, session bar, status), resizable + collapsible panels with persisted sizes and
layout presets, command registry + palette + shortcut manager, context menus, tooltips, dialogs, project store
with transactions and undo/redo, arrangement timeline (canvas, rows, headers, ruler, overview, tools, zoom,
scroll, selection, drag with info overlay), inspector, event list.

## Phase 2 — audio and tempo · TESTED

Audio import (WAV/FLAC/MP3/M4A/OGG via the browser, AIFF via crdsp; header metadata), peak cache in a worker,
own AudioContext, clock-anchored transport, look-ahead scheduler, gapless loop, seek, varispeed, metronome
(pulse / all), count-in, tempo map (PPQ 960, ramps, signatures, anchors), beat mapping workspace, time bases,
snap modes.

## Phase 3 — musical editing · TESTED (core paths)

Rhythm editor (step sequencer, rhythm roll, live recording, pattern library), chord editor (library, events,
fretboard, alternatives, custom builder), piano roll + tablature (one note model, panduri range, validator,
auto-tab, legato, transpose, humanize, arpeggiator, note repeat), non-destructive quantization, event list.

## Phase 4 — MIDI and microphone · IMPLEMENTED (device paths) / TESTED (synthetic MIDI, fake microphone)

Web MIDI device manager, timestamps → audio clock, mapping + MIDI Learn + presets, real-time / step / overdub /
replace / punch / loop / count-in / auto-quantize / capture, chord recognition, computer keyboard; audio
recording through an AudioWorklet with input-channel choice, monitoring off by default, latency calibration.
**Needs a physical MIDI keyboard and an audio interface to be signed off** (TESTING.md checklist).

## Phase 5 — virtual panduri · IMPLEMENTED / PARTIAL

Sampler on the real recordings, owner sample manager with manifest and missing list, strumming engine, chord ×
rhythm playback. Missing recordings (up / muted / ghost strokes, release) are listed; until they exist those
articulations are approximations made from the real notes (said in the UI).

## Phase 6 — mixer and effects · TESTED (signal changes measured)

Strips, buses, sends, routing, mute/solo, inserts (EQ, compressor, reverb, delay, gate, limiter, saturation,
width, gain), presets, automation (read / touch / latch / write for volume and pan), peak/RMS/clip meters,
master LUFS.

## Phase 7 — AI · IMPLEMENTED / TESTED (jobs, cancel, failure, retry, protection) / BLOCKED (three models)

Job manager on the app's own engines, suggestions with accept/reject, manual-edit protection, versions
comparison. BLOCKED: Georgian-instrument separation (own model not exported to ONNX; quality < 6 dB SDR on
four-instrument mixes), instrument detection, lyrics recognition.

## Phase 8 — lesson builder and export · IMPLEMENTED / TESTED (exports) / BLOCKED (live publishing)

Metadata, sections with practice options, exercises, lyrics timing and karaoke, validation report, student
preview in the real lesson page, publish / unpublish through the existing owner-only functions, WAV (16/24/32f,
44.1/48/96 kHz, normalize, dither, tail, ranges, modes incl. stems ZIP), MIDI (SMF type 1), PDF (A4, Georgian),
`.panduri`. Publishing for real needs migration `202611250001` (and `202611280001`) applied by the owner.

## Phase 9 — QA and desktop release · PARTIAL

Done: core unit tests, Chromium end-to-end test, four desktop sizes, build size check. Not done in this session:
macOS / Windows installers rebuilt with the new `main.js` (no deployment was allowed); physical-device tests;
Windows test; real-account test against Supabase.

## Next steps (in order)

1. Owner: apply `202611250001_song_lessons.sql` then `202611280001_creator_pro.sql` in the Supabase SQL Editor;
   check with `select public.lesson_owner();` as the owner and as a learner.
2. Test with the physical MIDI keyboard and the studio interface (TESTING.md checklist); set input latency.
3. Record the missing articulations (SAMPLE_LIBRARY.md) and import them.
4. Export the Georgian separator to ONNX and measure it in the app before offering it.
5. Build the desktop installers from this branch and test on macOS and Windows; then merge.
