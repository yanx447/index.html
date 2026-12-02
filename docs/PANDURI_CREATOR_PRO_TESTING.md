# PANDURI Creator Pro — testing

All numbers below were measured on 2026-11-28 on macOS (Apple Silicon), Playwright's Chromium, on the built app
(`python3 build.py` → `panduri/source/dist/app`). Windows was **not** tested; no physical MIDI keyboard,
microphone or audio interface was used.

## How to run

```
cd panduri/source
python3 build.py
node qa/cpro-core.cjs                 # the music core without a browser
node qa/cpro-e2e.cjs [--shots DIR]    # Creator Pro end to end in Chromium (≈ 3 min)
node qa/creator.cjs                   # regression: the older PANDURI Creator flow (≈ 4 min)
```

## Results

| Suite | Result |
|---|---|
| `qa/cpro-core.cjs` | **55 passed, 0 failed** |
| `qa/cpro-e2e.cjs` | **57 passed, 0 failed** (no page errors) |
| `qa/creator.cjs` (older Creator, regression) | **40 passed, 0 failed** — incl. publish, learner restrictions, the 19 MUSIC lessons unchanged |
| Build | `dist/artifact.html` 16,766,409 B — 10,807 B under the 16 MiB limit (Creator Pro is `APP_ONLY`) |

### What the mandatory tests (brief §62) measured

| Test | Measured |
|---|---|
| Timeline | Em at exactly 00:06.125; mouse drag of 1 px at 1070 px/s = 0.935 ms, one undo step; zoom ×0.1 then ×37 leaves 6.125935 s unchanged; typed 00:06.375 in the Inspector lands exactly; typed 00:06.125 in the transport moves the playhead |
| Rhythm | ↓ ↑ ↓! — ↕3 from the step sequencer appear on the timeline (001.1.000 … 001.3.000); a second stroke on a step replaces the first; duplicate +2 / delete −2; playback through PANDURI VI (15 notes from the 54/54 recorded bank) |
| MIDI | synthetic C4 · D4 · E4 · G4 messages → ↓ ↑ — ↓! at 20.223 · 20.574 · 20.912 · 21.140 s (from the MIDI timestamps through the audio clock); every event keeps note, velocity, channel, BBT, original time; the take is one undo step |
| Chord integration | a stroke at 9.900 plays Em (2-3-3), at 10.000 plays F (3-4-5) |
| Piano roll / tablature | E4 → E string fret 0; changed to A4 in the roll → E fret 5; fret 5 on C♯ in the tab → F♯4 (66); F♯6 out of range → no tab, validator error, −9 semitones offered |
| Tempo mapping | 90 → 130 → 100 BPM: round trip error < 1e-6 tick / 1e-9 s; anchored beats exactly on the clicks; tempos computed 90.00 → 130.00 → 100.00; the audio stays 16.325646 s / 783,631 samples |
| Quantization | 1/16, triplets and 50 % on the moving map; restore returns the played seconds exactly |
| Playback | play follows the context clock (1.126 s after 1.211 s), seek 3.250 exact, loop 1–2 s holds after 2.6 s, Stop → start of play, Stop again → 0 |
| Mixer | offline render: fader −12 dB → 12.00 dB quieter; pan hard left → right channel −200 dB; mute → silence; EQ HP 2 kHz → 100 Hz tone −29.4 dB; meters read the real signal |
| AI failure | a missing file fails the job with details, the project stays editable, Retry completes; Cancel stops between engines |
| Manual-edit protection | a hand-edited C♯m7 inside the AI's chord is kept; the AI chord fills the time around it |
| Autosave / recovery | a change made after Save survives a page reload through the recovery copy; the audio reloads |
| Export | WAV RIFF 48 kHz 24-bit stereo; MIDI read back by the app (16 notes, 5 tempo events); `.panduri` ZIP with project.json, manifest.json, audio/ re-opens with its audio; PDF of the lesson sheet with an embedded Unicode font (Georgian renders) |
| Security | a learner account: Creator Pro does not open; `#creatorpro` shows only the owner notice. Server side: RLS + owner-only functions of `202611250001` (live) — not re-tested with a second real account in this session |
| UI | 11 workspaces × 1280×800, 1440×900, 1920×1080, 2560×1440: no horizontal overflow, bars full width; palette finds and runs commands; 1–0 switch workspaces; typing in a field runs no shortcut |
| Regression | the older Creator flow passes 40/40 |

### Bugs found and fixed while testing (all in the new code)

* The workspace did not open on the very first start (it waited for the project-browser dialog).
* The lanes canvas stayed 40 px high: it was measured while the rulers still had the default 150 px canvas
  height, and only the outer box was observed.
* The app's own CSS reached Creator Pro: a `.cp-menu` class already existed (renamed every class to `cpr-`),
  `.row` wrapped, checkboxes and ranges were restyled as switches — explicit overrides now.
* The sample rate of an imported file showed the context's 48 kHz instead of the file's 44.1 kHz (now read from
  the WAV / FLAC / MP3 / M4A / OGG header); the technical analysis had the same fault.
* `append(null)` wrote "null" in the mixer's master strip and two panels.
* AI jobs could not be cancelled between synchronous engines (now each engine starts after an event-loop turn).
* The recovery copy was ignored when the change came less than 0.5 s after a save.
* The palette did not find English words in the Georgian interface.
* An AI chord that touched one hand-edited chord was dropped whole; now it fills the free time around it.

## 2026-12-02 — P0 / P1 fixes (branch `claude/creator-pro-redesign`, worktree changes)

```
node qa/cpro-p4.cjs [--only=transport,save,publish,beat,undo,music]   # the fixes, with real mouse clicks (≈ 6 min)
node qa/cpro-layout.cjs [--sizes 1024x700,…] [--langs ka,en] [--shots DIR]   # clipped controls, 11 workspaces × 5 sizes × KA/EN
node qa/cpro-shots.cjs --out DIR [--sizes 1440x900] [--lang ka|en]   # the same project in every workspace, for before / after
```

| Suite | Result (build 5f8609ed5e, Creator Pro efcbe790b5) |
|---|---|
| `cpro-p4` | save 15 · publish 7 · beat 21 · undo 6 · music 12 — all passed; transport 15/15 passed before the audio device stalled (see below); the 16th check (the project browser closes when a project comes in another way) passes its browser part, its playing-clock part waits for a working output |
| `cpro-layout` | 110 of 110 workspace views clean (no control cut by a parent, none outside the window) |
| `cpro-core` 55 · `creator-dsp` 20 · `cpro-ai-protect` 14 · `cpro-phase2` 23 | passed |
| `cpro-e2e` 65 · `creator` 40 · `cpro-phase3` 17 · `cpro-melody` 24 | passed on build c4fe57b697 while audio ran; after the lid was closed only the checks that need a moving audio clock fail |

**A closed MacBook lid stops the audio clock.** With the lid closed and "MacBook Air Speakers" as the output, an
`AudioContext` reports `running` while `currentTime` does not move (measured: 0.005 s in 1 s). That is the frozen
clock seen in 1.1.1. The transport now notices it within a second: status "⚠ Audio device not responding" and a
"Reconnect audio" action. Re-run the realtime checks with the lid open (or another output device).

**Packaged app.** Copy `Panduri.app` out of `საინსტალაციო/macos/*.dmg` into a scratch folder, replace
`Contents/Resources/web` with `source/dist/app`, and change the copy's `app.asar` `main.js` line
`app.setPath('userData', …)` to read `PANDURI_TEST_USERDATA` — `--user-data-dir` is not honoured. Use a new profile
folder for every run; save and close Creator Pro before closing the app (its unsaved-changes guard keeps the window).

## Device test checklist (needs the owner's hardware)

| # | Check | Expect |
|---|---|---|
| 1 | Connect the USB MIDI keyboard after opening Creator Pro (Settings → MIDI) | it appears by name without restarting; LED blinks on keys |
| 2 | Rhythm track armed, R, play C / D with the music | ↓ / ↑ at the heard time; measure offset at 90 BPM against the click, set "Latency compensation" |
| 3 | E (pause) during an overdub | a pause is written, nothing deleted |
| 4 | MIDI Learn: a pad → ↑!, a knob → transport play | mapping saved as a preset survives restart |
| 5 | Chord mode: E G B, then G B E | Em, Em/G; the panduri form strums |
| 6 | Unplug and replug the keyboard while playing | "Reconnect" not needed; no crash |
| 7 | Studio interface: Settings → Audio, choose device and input channel 2, Open the input | meter moves on channel 2 only |
| 8 | Latency calibration with a cable output → input | round trip in ms; then record a click and check alignment ≤ 2 ms |
| 9 | Record the panduri on an audio track (monitoring off, headphones) | region exactly where played; no feedback |
| 10 | Output device selection (setSinkId) | audio moves to the chosen interface |
| 11 | Windows 10/11: the same 1–10 | Windows MIDI API through Chromium; WASAPI output |
| 12 | Desktop PDF export | a .pdf file (printToPDF), Georgian text correct |
| 13 | Owner account on the live server: Save, reload on another computer, Preview, Publish to one section, Unpublish | draft revisions; the published copy has no `pro` key; a learner sees the lesson only |
