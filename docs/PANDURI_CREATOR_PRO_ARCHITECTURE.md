# PANDURI Creator Pro — architecture

Creator Pro is the owner's desktop workspace for building panduri lessons: a multitrack DAW (arrangement,
rhythm, piano roll + tablature, chords, beat mapping, mixer, AI studio, virtual panduri, lesson builder,
export, settings) on **one** project model, **one** tempo map and **one** audio engine.

## Where it lives

| Module (`panduri/source/src/`) | Responsibility (prompt §57 name) |
|---|---|
| `cprocore.js` | MusicEngine: `TempoMap` (PPQ 960, ramps, signatures, anchors), event model, `store` (transactions, undo/redo), selection, non-destructive quantization, chord parsing, legacy draft ⇄ project, `compile()` to the learner format |
| `cproaudio.js` | AudioEngine: own `AudioContext`, transport/clock, look-ahead scheduler, mixer graph, FX, meters + LUFS, peak cache worker, recording (AudioWorklet), offline render, WAV encoder, latency calibration |
| `cprovi.js` | VirtualPanduri: sampler (owner samples → built-in bank), voices, ADSR, choke, strumming engine, coverage / missing list, manifest |
| `cpromidi.js` | MIDI: devices (Web MIDI), timestamp → audio clock, mapping, MIDI Learn, recorder (overdub / replace / punch / loop / count-in / auto-quantize / step / capture), chord recognition, computer keyboard, SMF export/import |
| `cproui.js` | Creator/Workspace: shell, menus, transport bar, tabs, panels, command registry, Command Palette, Shortcut Manager, context menu, tooltips, dialogs, status |
| `cproproj.js` | Project: browser, storage, autosave, crash recovery, versions, `.panduri` ZIP package, relink, Export Center (WAV, stems, MIDI, PDF) |
| `cproarr.js` | Arrangement / Timeline / TrackManager (canvas rendering, tools, editing operations) |
| `cproed.js` | Inspector, Event List (virtualized), editor dock, browser |
| `cprowsmus.js` | RhythmEngine UI (step sequencer, rhythm roll, live recording, pattern library), Piano Roll + Tablature + PlayabilityValidator, Chord Editor |
| `cprows.js` | Beat Mapping, Mixer + FX editors, Sampler / Sample Library Manager, Settings |
| `cprolesson.js` | AIStudio (job manager, engines, suggestions, manual-edit protection), Lessons (builder, validator, student preview, publishing, lyrics tools) |
| `cprocmds.js` | every command + the app entrance (`#creatorpro`) |

All twelve modules are `APP_ONLY` in `build.py`: they ship in the installable app (desktop and web), never
in the 16 MiB single file. Hooks added to core modules: `samples.js` (`update()`), `app.js` (route).

## Access

* UI gate: `PD.cpro.allowed()` = `PD.cloud.isOwner` **and** a desktop platform (Electron, or a desktop
  browser on macOS/Windows/Linux). iOS, Android and TV never show it; learners see only published lessons.
* The protection is on the server, not the button: drafts live in `song_lesson_drafts` (owner-only RLS,
  writes only through security-definer functions that check `lesson_owner()` = owner user id **and**
  confirmed owner email), audio in the private `creator-audio` bucket. Migration `202611280001_creator_pro.sql`
  adds the server-side audit log (triggers; no client can skip or forge a row) and keeps the Creator Pro
  project out of the published copy. **Neither migration is applied to production by this work.**

## Data model

```
Project { schema:'panduri-pro', v, id, meta{title{ka,en}, artist, author, desc, cats, level, key, cover, goals, type,
          rights, lyricsText}, tempo{offset, tempos[], sigs[], anchors[]}, tracks[], events[], assets[],
          master{vol, fx[], auto{}}, lesson{status, stages, exercises, publishedRev}, ai{jobs, suggestions, runs}, prefs{} }
Track   { id, kind: audio|chords|rhythm|melody|solo|lyrics|midi|bus|aux, role, name, color, mute, solo, arm, mon,
          vol, pan, trim, phase, mono, out, sends[], fx[], auto{vol,pan,mute}, autoMode, tb, chords?, group, lock }
Event   { id, trackId, type: audio|chord|rhythm|note|lyric|section|marker|key,
          tb: 'abs' (s, d seconds) | 'mus' (tk, dk ticks), orig{s,d,vel}?, q?, src: ai|manual|midi|mic|import|preset,
          conf (null = unknown), lock, edited, …type fields }
```

* **One event list.** The step sequencer, rhythm roll, piano roll, tablature, chord editor, event list,
  inspector and arrangement are views of the same events; there is nothing to synchronise.
* **Time base.** Absolute events stay with the audio when the tempo map changes (AI results, recordings,
  audio regions); musical events (ticks) follow the grid (patterns, step-sequenced strokes). Converting keeps
  the place (`C.ev.toTB`).
* **Tablature is not a second copy**: a note stores `m` (pitch) and `str`/`fret`/`fi`/`art`; changing the
  pitch re-tabs it, changing the fret changes the pitch.
* **Chords and strokes** are separate tracks; the strumming engine looks up the chord sounding at each stroke
  (`C.chordAt`, a chord starting ≤ 0.5 ms after a stroke wins, tested), with a configurable no-chord mode
  (silence / keep last / default voicing).

## State separation (prompt §59)

| State | Where | In undo history |
|---|---|---|
| Project data | `C.store.P` | yes — transactions of reversible ops (`add`, `del`, `set`, track ops, tempo, path) |
| UI state (selection, layout, zoom, tool) | `C.sel`, `C.ui.layout`, `C.arr` | no |
| Transport | `C.eng.T` | no |
| Runtime audio | `C.eng` graph, buffers, peaks | no |
| MIDI input | `C.midi` | no |
| AI jobs (runtime) | `C.ai.jobs` (summaries persisted in `P.ai.jobs`) | no |

A drag, a whole MIDI take, a quantize or an AI acceptance is **one** undo step (`store.begin/commit`,
`store.tx`). Faders while playing update the engine without filling the history (`setTrack(..., {noUndo})`);
the final value is committed once. The playhead is read from the audio clock every frame and never written
into the store.

## Audio engine

* Own `AudioContext` (`latencyHint` and sample rate from Settings; output device via `setSinkId`).
* **Clock:** transport anchor (context time ⇄ timeline second); `position()` subtracts the output latency so
  the playhead shows what is heard. MIDI timestamps go through `getOutputTimestamp()` to the same clock.
* **Scheduler:** one 25 ms timer, 150 ms look-ahead; a loop splits the window into segments so the next cycle
  is scheduled before the seam (gapless, 3 ms edge fades). Audio regions start sample-exact with offset and
  fades; strokes/notes go to PANDURI VI; metronome (pulse or all subdivisions, count-in); automation (read).
* **Mixer:** per strip `trim → phase → mono/stereo → inserts → fader → pan → mute/solo → out` (master or bus),
  sends pre/post, meters from AnalyserNodes (peak, RMS, clip hold), master K-weighted loudness (BS.1770
  momentary, gated integrated).
* **FX (real nodes):** EQ (HP, LS, 3 bells, HS, LP, frequency-response graph), compressor (+ makeup, GR
  meter), reverb (generated IR: decay, size, damping, pre-delay, cuts, mix), delay (ms or tempo sync,
  ping-pong), noise gate (AudioWorklet), limiter (fast 20:1 compressor — labelled *not true-peak*),
  saturation (tanh, 4× oversampling), stereo width (M/S), gain. Bypass is a crossfade; presets per type.
* **Offline render** builds the same graph in an `OfflineAudioContext` → export equals the mix.

## AI integration

The AI Studio runs the app's existing on-device engines (nothing uploaded): `crdsp.tempo` (tempogram +
Viterbi tempo path + beat DP), `PD.ai.analyse` (chords + key, Studio 3.0), `PD.aimus.metre`,
`crdsp.strokes`, `PD.aimus.notesBP` (Basic Pitch ONNX), `crdsp.tabulate`, `crdsp.alignLyrics`,
`PD.ai.separateExcerpt` (Spleeter 4 stems). Results become **suggestions**; accepting never replaces an
event that is locked, edited or recorded by the owner (protection can be switched off per project).
Blocked (said in the UI): instrument detection, lyrics recognition, Georgian-instrument separation.

## Desktop

`panduri/desktop/main.js`: the `midi` permission is granted to the app's own origin (Chromium's Web MIDI =
CoreMIDI on macOS, the Windows MIDI API on Windows); IPC `print-pdf` renders the lesson sheet with
`printToPDF` in a script-less hidden window; `preload.js` exposes `window.panduriDesktop.pdf()`.
