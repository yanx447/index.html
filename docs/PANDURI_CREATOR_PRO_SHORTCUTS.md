# PANDURI Creator Pro — keyboard shortcuts

Shortcuts use the **physical key** (`KeyboardEvent.code`), so they work with the Georgian layout too.
`⌘` on macOS = `Ctrl` on Windows. While a text field has focus, no DAW shortcut runs (Esc leaves the field).
With "musical typing" on, the note keys (`A W S E D F T G Y H U J K O L P ; '`, `Z`/`X`) go to MIDI and never
reach a shortcut. Every shortcut runs a command from the one registry (menus, palette, context menus, MIDI
Learn), so a shortcut never does anything the menus cannot.

## Default (PANDURI)

| Shortcut | Command |
|---|---|
| Space | Play / Pause |
| Enter | Return to start (loop start when cycling) |
| R | Record (MIDI into an armed chord/rhythm/melody track, audio into an armed audio track; again = stop) |
| C | Cycle / Loop |
| T | Tap tempo |
| Q / ⇧Q | Quantize / Restore original timing |
| B | Beat Mapping workspace |
| P · V · E | Pencil · Pointer · Eraser |
| ⇧S · ⇧M | Scissors · Marquee |
| S | Split at playhead |
| M | Add marker |
| I | Toggle Inspector |
| X | Mixer |
| Z | Zoom to selection |
| L | Loop the selection |
| K | Metronome |
| Delete / Backspace | Delete selection |
| ⌘Z · ⌘⇧Z (⌘Y) | Undo · Redo |
| ⌘D | Duplicate |
| ⌘S · ⌘⇧S | Save · Save as |
| ⌘A · ⌘C · ⌘V · ⌘X | Select all · Copy · Paste (at the playhead) · Cut |
| ⌘N · ⌘O | New project · Project browser |
| ⌘K | Command Palette |
| ⌘⇧E | Export |
| ⌘⇧K | Musical typing on/off |
| + / − (= / −, numpad) | Horizontal zoom (around the playhead while playing) |
| ⇧+ / ⇧− | Vertical zoom (track heights) |
| ← / → | Nudge by the chosen amount (1 ms · 10 ms · 100 ms · 1 tick · 1/16 · 1/8 · 1 beat) |
| ⇧← / ⇧→ | Larger nudge (×10, or ×4 for musical units) |
| ⌥ + drag | Duplicate while dragging |
| ⇧ + click | Add to / remove from the selection |
| ⇧Tab | Toggle the bottom editor |
| Esc | Cancel a drag / close a menu / deselect |
| 1 2 3 4 5 6 7 8 9 0 | Arrangement · Rhythm · Piano Roll · Chords · Beat Mapping · Mixer · AI Studio · Sampler · Lesson · Export |

Mouse: wheel = vertical scroll; ⇧wheel or horizontal swipe = horizontal scroll; ⌘/Ctrl + wheel = zoom at the
pointer; ⌥ while dragging = snap off (free placement); double-click an empty place = create the track's event;
right-click = context menu for exactly that object.

## Presets

Settings → Keyboard shortcuts: **PANDURI (default)**, **Logic style** (⌘T split, ⌘← / ⌘→ zoom, Home start),
**FL Studio style** (P pencil, D erase, C slice, L loop, F6 rhythm, F7 piano roll, F9 mixer),
**Pro Tools style** (B split, T / R zoom, F7–F10 tools, ⌘Space / F12 record, ⌘= mixer), and your own
overrides on top of any of them. Search · Reassign (press the new keys; a conflict asks before it moves the
key from the other command) · Clear · Reset all · Export / Import JSON.
