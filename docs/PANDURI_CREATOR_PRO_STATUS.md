# PANDURI Creator Pro — status

Branch `claude/creator-pro-v3` · 2026-11-28 · nothing deployed, nothing merged, no migration applied.
**TESTED** = an automated test exercised it and passed (qa/cpro-core.cjs, qa/cpro-e2e.cjs).
**IMPLEMENTED** = code exists and was used by hand/in screenshots, but no dedicated automated check.
**PARTIAL** = works with a stated limit. **BLOCKED** = needs something outside this repository (named).

| § | Feature | Status | Note |
|---|---|---|---|
| 4 | Owner-only access (UI) | TESTED | learner: no workspace, `#creatorpro` shows a notice |
| 4 | Server-side protection (RLS, owner functions, private bucket) | IMPLEMENTED (existing, live) | `202611250001` is applied on the live project (verified read-only); not re-tested with two real accounts in this session |
| 4 | Audit log | IMPLEMENTED, not applied | `202611280001_creator_pro.sql` (triggers + owner notes) — owner must run it |
| 4 | Desktop-only (macOS/Windows), hidden on iOS/Android/TV | IMPLEMENTED | `C.desktop()`; installers not rebuilt here |
| 5 | V3 design system, states, tooltips, shortcuts in tooltips, motion | IMPLEMENTED | screenshots at 1280/1440/1920/2560; visual polish continues |
| 6 | 11 workspaces on one project / one engine | TESTED | step sequencer ⇄ timeline, piano roll ⇄ tab, mixer mute everywhere |
| 7 | Menus (12), transport (all listed controls), typed time / BBT / BPM / meter | TESTED (time, BBT) / IMPLEMENTED (rest) | DSP load: the browser exposes none → scheduler lateness shown instead |
| 7 | Resizable / collapsible / persisted panels, presets, fullscreen, maximize | IMPLEMENTED | |
| 8 | Command palette (⌘K), real commands, category + shortcut | TESTED | 150+ commands, searches Georgian and English |
| 9 | Track types (audio roles, chords, rhythm, melody, solo, lyrics, MIDI, bus, aux), header controls, create/duplicate/delete/rename/move/group | IMPLEMENTED | tablature is a view of melody notes (one model); global tracks: tempo, signature, key, markers, sections |
| 10 | Editing: select, ⇧multi, marquee, range, copy/paste/cut, duplicate, split, trim, resize, delete, slip (offset), lock, colour, fades, crossfade, snap, nudge, zoom, loop, undo/redo | TESTED (move, zoom, undo, duplicate, delete, split in unit) / IMPLEMENTED (rest) | drag shows from → to, BBT, Δ, snap; Esc cancels |
| 10 | Zoom to selection / fit / fit loop / vertical / track height / minimap / follow / auto-scroll | IMPLEMENTED | |
| 11 | Snap modes incl. triplet, dotted, transient, marker, playhead, region; free editing | TESTED (off, 1/16, triplet in quantize) / IMPLEMENTED (others) | |
| 12 | 12 tools with cursors, context menus per object | IMPLEMENTED | |
| 13 | Inspectors (audio, chord, rhythm, note, lyric, section, track), batch editing, event list (search, filter, edit, virtualized) | TESTED (exact time input) / IMPLEMENTED | |
| 14 | Rhythm events ↓ ↑ ↓! ↑! — ↕(triplet) ↕(fast alternation) × ghost tremolo single-string custom; accents red | TESTED | triplet ≠ fast alternation |
| 14A | Step sequencer (bars, steps, metre, swing, velocity lane, loop, play, conflict rule) | TESTED | |
| 14B | Rhythm piano roll (free timing, lanes, velocity) | IMPLEMENTED | |
| 14C | Live rhythm recording | TESTED (synthetic MIDI) | physical keyboard: see TESTING checklist |
| 15 | Pattern library: teacher's 4 (order/accents kept, timing marked unconfirmed), Tushuri (draft), general; own patterns save/rename/duplicate/category/export/import; insert (tempo-aware ticks), drag to timeline, expand | IMPLEMENTED | |
| 16 | MIDI devices, hot-plug, settings (channel, curve, latency, octave, transpose, thru, enable) | IMPLEMENTED | Web MIDI in Electron = CoreMIDI / Windows MIDI; not tried with hardware |
| 17 | Default mapping, editable, MIDI Learn (notes, CC, transport), presets | TESTED (mapping) / IMPLEMENTED (learn) | pause key never deletes |
| 18 | Real-time, step, overdub, replace, punch, loop passes, count-in, arm, monitoring, auto-quantize, capture; timestamps from MIDI → audio clock; one undo step; event monitor | TESTED (real-time, timestamps, undo) / IMPLEMENTED (rest) | |
| 19 | Chord recognition, inversion, alternatives, hold/latch, window, panduri form or simplified (said) | TESTED (recognition) | |
| 20 | Chord editor: library, events, fretboard (3 strings × 17), alternatives, audition, custom builder | IMPLEMENTED | forms computed from the tuning; teacher shapes untouched |
| 21 | Chord × rhythm in the strumming engine; same-time ordering; no-chord mode | TESTED | 9.900 → Em, 10.000 → F |
| 22 | Piano roll (draw, select, drag, resize, duplicate, delete, velocity, preview, scale/chord highlight, ghosts, quantize, legato, transpose, humanize, arpeggiator, triplet grid, repeat, free), panduri range, transposition offer | TESTED (pitch ↔ tab, range) / IMPLEMENTED | |
| 23 | Tablature (string, fret, finger, techniques), one model, validator, auto-tab | TESTED | tab drawn as in the app: E top, A (bass) bottom |
| 24–26 | Tempo map (PPQ 960, ramps, anchors), all conversion functions, one map everywhere | TESTED | see TEMPO_ENGINE.md |
| 25 | Beat mapping (waveform, transients, grid-line drag to the audio, anchors, ramps, delete/reset, detect beats/downbeats (accept to apply), correct first beat, tap tempo, free-tempo range) | TESTED (anchors, audio unchanged) / IMPLEMENTED (UI drag path) | |
| 27 | Absolute / musical time base, conversion keeping place, AI events absolute | TESTED | |
| 28 | Signatures 2/4…12/8, custom, changes per bar, compound clicks, groupings | TESTED (grids) | |
| 29 | Non-destructive quantization (grid, strength, swing, offset, humanize, length, velocity, scopes, relative), before/after listening, restore | TESTED | |
| 30 | One engine & transport, audio-clock playhead, scheduler, seek, gapless loop, offline render, device selection, error recovery | TESTED (play, seek, loop, stop, render) | AudioWorklet used for recording and gate |
| 31 | Import WAV/FLAC/AIFF/MP3/M4A/OGG, MIDI import, waveform from a worker peak cache, metadata (rate/bits/channels from the header) | TESTED (WAV) | other formats rely on Chromium's decoders |
| 32 | Mixer (fader, pan, mute, solo, arm, monitor, trim, phase, mono/stereo, input/output, peak/RMS/clip, inserts, sends, buses), bus templates, master LUFS | TESTED (volume, pan, mute, EQ change the rendered signal; meters read the signal) | |
| 32 | Automation read/touch/latch/write (volume, pan, mute) | IMPLEMENTED | FX-parameter and send automation: NOT STARTED |
| 33 | EQ, compressor, reverb, delay, gate, limiter, saturation, width, gain — bypass, reset, presets, realtime, saved | TESTED (EQ) / IMPLEMENTED | limiter is compressor-based (labelled) |
| 34–36 | PANDURI VI on real recordings, voices, ADSR, choke, strumming ↓↑, accents, humanize, sample manager, manifest, missing list | TESTED (bank plays, strum order) / PARTIAL | up/muted/ghost strokes approximated until recorded |
| 37–40 | AI Studio jobs on the app's engines, stages, cancel, retry, errors, partial results, suggestions, manual-edit protection, versions | TESTED | |
| 38 | Georgian-instrument separation | BLOCKED | own model not exported to ONNX; < 6 dB SDR on 4-instrument mixes |
| 37 | Instrument detection · lyrics recognition | BLOCKED | no model in the app |
| 41 | Audio recording from a chosen input/channel, monitoring off by default, latency calibration | IMPLEMENTED | needs a microphone/interface test |
| 41 | Audio-to-MIDI / chords / rhythm / tab on a recording | IMPLEMENTED | through AI Studio with the recording as source |
| 42 | Lyrics: import, lines/words/syllables, split/merge(glue), drag, alignment (AI), karaoke, chords with lyrics | IMPLEMENTED | |
| 43–44 | Lesson metadata, sections + practice options, exercises generated from the project, stages | IMPLEMENTED | |
| 45 | Preview as student in the app's real lesson page, back to the editor at a time | IMPLEMENTED | |
| 46 | Lifecycle, validation report (errors block, warnings need a tick), publish as a snapshot (draft keeps changing), unpublish | IMPLEMENTED | not run against the live server in this session |
| 47–48 | Project browser, autosave, crash recovery, versions, save as, archive, delete, `.panduri` ZIP (project / audio / samples / full), relink, legacy Creator projects | TESTED (save, recovery, package round trip) | cloud backup = the owner's draft |
| 49 | WAV 16/24/32f, 44.1/48/96 kHz, mono/stereo, normalize, dither, tail, ranges, modes, stems | TESTED (WAV 24/48) | FLAC, MP3: BLOCKED (no encoder in the app; lamejs would need the owner's approval to bundle) |
| 50 | SMF type 1 (melody, solo, chords, rhythm map, tempo with ramps, signatures, lyrics, markers) | TESTED (reads back) | |
| 51 | PDF (A4 portrait/landscape, Georgian/English, tab, notation (simplified, said), chord diagrams, rhythm with red accents, lyrics with chords, exercises) | TESTED (PDF made, Georgian font embedded) | desktop app: `printToPDF`; browser: print → PDF |
| 52 | Shortcut manager (search, reassign, clear, reset, conflicts, import/export, 4 presets), context-aware | TESTED (typing does not trigger, 1–0) / IMPLEMENTED | |
| 53 | Undo/redo for everything, transactions, history view | TESTED | |
| 54 | Georgian/English through `PD.i18n.add`, no raw keys | IMPLEMENTED | other languages fall back to English until the packs are translated |
| 55 | Performance: canvas, virtualized rows and event list, worker peaks, no store writes per frame | IMPLEMENTED | 60 FPS not measured |
| 56 | Existing app intact | TESTED (old Creator e2e) | payments untouched |
| 63 | Physical devices, Windows | NOT TESTED | see TESTING.md checklist |
