# ფანდური — Panduri Learning

An app that teaches the Georgian three-string panduri on a real instrument: it
listens through the microphone, waits for the learner, and shows the teacher's
own material. This file holds the rules that hold for every piece of work in
this repository. The agents in `.claude/agents/` all inherit them.

Codex and Claude share `main` and the app version in `panduri/package.json`.
Before editing or opening a worktree, read [TEAM.md](TEAM.md) and agree on the
same starting commit, version, and division of work when both agents are involved.

## Where things are

| Path | What it is |
|---|---|
| `panduri/source/` | **The project.** Hand-written source, the build script, the 3D pipeline. Work here. |
| `panduri/source/src/*.js` | Every module. Plain JS, no framework, one global namespace `PD`. |
| `panduri/source/build.py` | `python3 build.py` → `dist/app/` (the PWA) and `dist/artifact.html` (one file). |
| `panduri/source/src3d/`, `render/` | The 3D left hand: 819 solved poses, the mesh, the pose solver. |
| `panduri/app/` | **Built output, deployed.** Never edit by hand — it is overwritten by every build. |
| `panduri/app/media/` | The teacher's recordings. The one copy; the source build reads them from here. |
| `panduri/scripts/native-setup.sh` | Builds the real Android and iOS projects (Capacitor, `com.yanx.panduri`). |
| `panduri/desktop/` | The Windows and macOS app (Electron around `source/dist/app`). `npm run installers` from the root builds them; `build.py` needs Pillow. |
| `საინსტალაციო/` | The finished installers, `macos/` and `windows/`. The `.dmg` and `.exe` are never committed. |

Every app update must also update the installers. A commit that changes `panduri/app/`
rebuilds them in the background (`panduri/desktop/hooks/post-commit`, turned on per clone
with `git config core.hooksPath panduri/desktop/hooks`). `setup.exe` needs `makensis` on
the `PATH` or in `MAKENSIS`; without it only the macOS installers are updated.

Every completed app update includes a public release. Build from the shared
`main`, run checks, copy `dist/app/.` over `panduri/app/`, and push the verified
integration commit. Update the installer copies on Yanx's Mac under
`საინსტალაციო/` and verify that the matching version is publicly downloadable
on StudioPlus.ge. GitHub Pages serves the PWA. GitHub Actions publishes the
versioned Android, Windows, and macOS downloads that StudioPlus.ge reads.
Advance the app version in `panduri/package.json` once the current version has
shipped, and keep Android and desktop manifests and lockfiles in sync.

The owner authorized this public release workflow for each update on 2026-12-04.
Any App Store or Google Play submission or release needs the owner's separate
authorization and participation.

## The instrument — never change these without asking

* Three strings, **17 frets**. Tuning **A · C♯ · E**.
* Internally string `1` is **A** — the bass, the teacher's **„მე-3 სიმი"**;
  string `2` is **C♯** („მე-2 ხმა"); string `3` is **E** („1-ლი ხმა", the thin
  string, which he also calls „1-ლი სიმი"). Do not swap this mapping.
* Chord positions and fingerings are **computed from the tuning** in
  `theory.js`, not typed in. The teacher's own fingering rule (the thumb holds
  the bass, the index and its neighbours take the two voices above) lives in
  `teacherFingers()`.
* The four rhythms — **kazbeguri, mtiuluri, khorumi, acharuli** — keep their
  exact order, strokes and accents. Khorumi counts **5/8 = 3/8 + 2/8**, „1-2-3,
  1-2".

## The logo — protected, never change it

PANDURI-ის ოფიციალური ლოგო დაცული დიზაინერული რესურსია. აკრძალულია მისი შეცვლა, ხელახლა დახატვა, გამარტივება, ფერების ცვლილება ან სხვა ლოგოთი ჩანაცვლება მფლობელის პირდაპირი ნებართვის გარეშე.

ეს წესი ვრცელდება ყველა მომავალ დავალებაზე, განახლებაზე, რედიზაინზე, Build-ზე, Commit-ზე და Release-ზე.

* The one source: `panduri/assets/brand/panduri-logo-master.png` (the owner's final logo of 2026-11-28, 1254×1254) and
  the approved platform renditions in `panduri/assets/brand/renditions/`, all locked by SHA-256 in `logo-lock.json`.
* Every build copies them to where the platforms read them (`build.py`, `scripts/native-setup.sh`,
  `desktop/scripts/build-installers.js` run `python3 scripts/logo/sync_logo.py --write` and `--check` first): iOS/iPadOS
  and Android icons and splash (Capacitor, from `assets/`), PWA icons and favicon, macOS/Windows installers, Google Play.
* `node --test panduri/source/qa/logo-lock.cjs` fails on any change and on any file matching the retired
  simplified-silhouette logo (`assets/brand/retired-logo-sha256.json`). The pre-commit hook refuses such a commit.
* A change needs the owner's explicit word, then `PANDURI_LOGO_APPROVED=1 python3 scripts/logo/sync_logo.py --relock`.

## What may be said, and how it must be marked

Nothing about panduri technique may be invented. Every card, chapter and tip
carries a source in its data, and it must be true:

* `teacher` — the teacher's own words or data. **Shown** on the page.
* `general` — ordinary music theory or practice advice, true of any instrument. Not shown.
* `fact` — a fact the app can derive itself (a note on a fret, an interval). Not shown.
* `draft` — written but **not yet confirmed by him**. **Shown**: say so on the page.

The owner decided (2026-11-19): the app gives its information as it is — no
lists of sources or links to where something was read, no „general theory, not
the teacher's material" notes. Only the `teacher` and `draft` marks are visible
(`.tp-src.general` / `.tp-src.fact` are hidden in `design.css`). Theory must
still be correct: check facts before writing them, just do not cite them.

If a change would add, alter or reorder curriculum, technique or fingerings:
**ask him first**, or make it editable in Author Studio. Demo content is
labelled as demo. When something is not known, the app says so rather than
filling the gap.

## Hard rules

* **No secret ever reaches the app.** No service-role key, no API key in any
  file under `source/` or `app/`. Server-side SQL holds the owner check.
* The owner's email appears only in the server's `is_owner()`. Never in a
  header, URL or payload to any other service.
* The microphone is analysed **on the device**. Nothing is uploaded.
* No fake login, no fake recognition, no button that does nothing.
* Touch must never complete a note — only `devTouch` does, for testing.
* `dist/artifact.html` must stay **under 16 MiB**.

## Language

The app is Georgian first, English second; every string lives in
`PD.i18n.add({...})` as `['ka', 'en']`. All other languages are translation packs
in `panduri/source/i18n/<code>.json`, keyed by the **English text**: write only
Georgian and English in the code, then `node qa/i18n-extract.cjs` and
`node qa/i18n-merge.cjs --status` show what still needs translating. A string
without a translation shows in English. A translation is not the teacher's word:
in those languages source badges carry „AI translation" (`PD.ui.srcLabel`) and
`lg.ai` says so. Never hard-code `lang === 'en'`: use `PD.i18n.pick`, `.locale`,
`.translated`. Keys are namespaced per module
(`bk.*`, `gn.*`, `ins.*`) — **check a new prefix is not already taken**, because
`PD.i18n.add` silently loses a collision and the wrong Georgian appears.

The tuner (`ext/sami-simi/`) has no language switch of its own: it reads `pd2:lang`
and the same packs, so it always speaks the app's language. Its strings stay in
`js/i18n.js` as Georgian and English, keyed the same way.

Use `data-t` for plain text and `data-th` where the string carries markup.

The instrument's name in Latin script is **Fanduri** (the owner's decision, 2026-11-19):
„Fanduri", „Fanduri Studio", „the fanduri's strings" in English and in every Latin-script
pack. Cyrillic, Arabic, Devanagari, CJK keep their own names (Пандури, パンドゥリ …).
Code names stay `panduri`: ids, keys (`set.panduri`), storage, URLs (`/panduri/app/`),
the `.panduri` file format, bundle ids — renaming those would break saved data and links.

## Commits

End every commit message with:

```
Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_019Bxi4f5zMRf6rePzLrypuA
```

Write what changed and *why*, and name anything that was found broken on the
way. Do not describe unfinished work as finished.

## Reporting

Reports and replies are in **Georgian**, with technical terms left in English
(`service worker`, `grid`, `commit`). Be concrete: numbers, file names, what
was measured. If something could not be verified, say that instead of implying
it was.
