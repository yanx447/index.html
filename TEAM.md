# Panduri — Codex / Claude coordination

## Shared rules
- Use `main` as the shared integration branch and `panduri/package.json` as the source of the app version.
- Read `CLAUDE.md` and check this handoff before editing. When both agents are working, agree on the `main` commit, app version, owned paths, and integration owner before implementation.
- Start concurrent worktrees at that same commit. Track uncommitted work in the handoff and preserve it when updating the shared checkout. Separate worktrees share the same app version.
- Edit hand-written source in `panduri/source/`. The integration owner combines the changes, verifies them together, and generates `panduri/app/` and installers from that source. Record the source commit, app version, and `PD.BUILD` with the handoff.
- Confirm ownership before editing a shared path. Preserve the other agent's work. The owner requires a public release for every completed update, including updated installer copies on Yanx's Mac and on StudioPlus.ge. App Store and Google Play submissions and releases require the owner's separate authorization and participation.
- Record the agreement and handoff here so both agents can read it across sessions.

## Ownership guidance
| Agent | Scope | Coordinate before editing |
| --- | --- | --- |
| Codex | UI, CSS, motion, route transitions, visual effects | app.css, app.js, motion.js, fx.js |
| Claude | Audio, microphone detection, learning functionality | audio.js, detector.js, engine.js, coach.js |

Shared infrastructure (core.js, ui.js, build.py, serve.py, package files), curriculum, tuning and fingering changes require coordination before editing. Follow the project's teacher-verification rules.

## Shared version integration

- The shared 1.1.4 baseline is `1c87046` on `origin/main`. It contains Claude's games and community changes and the iOS purchase-status clarification.
- On 2026-12-03 Codex and Claude Code agreed on the shared `main`, the version in `panduri/package.json`, a common starting commit, and owner-controlled publishing. Each session checks the current baseline in Git before editing.
- The local `main` working tree combines that baseline with the doli, folk rhythms, performance recordings, and tuner changes. The integrated PWA and desktop installer build is `89199ae9b8` (1.1.4).
- The integration owner publishes from shared `main` once checks pass. Wait for the current integration to finish before pushing overlapping changes. Record the starting commit and app version before the next joint task.

## Handoff — 1.1.19 integration: admin badge + the main tree's pending work (Claude, 2026-12-09)
- Task: the owner: „make every function we added into one new version, integrate everything and update it everywhere you can."
- Based on shared `main` `a508983` (1.1.18 shipped, CI `panduri-v1.1.18`). Version 1.1.19, PD.BUILD `9a7f77f9f0`. Built in the worktree `panduri-feed-delete` (branch `claude/release-1.1.19`) because the main tree holds this work uncommitted.
- Integrated unchanged from the main tree, author not recorded (not panduri-27, which confirmed its 1.1.16–1.1.18 had shipped; last touched 2026-12-09 02:52): `practice-takes.js` (new: first/latest takes, on this device only, ≤ 30 s), `practice.js` + `engine.js` (bars to repeat: late/early/missed per bar, before/after), `detector.js` + `games.js`/`gameplay.js`/`gamecore.js` (an experimental, opt-in down/up stroke check on the open strings that does not change the score; unclear sounds count as no hit; tips for missed notes), `community.js` (an incoming call is settled by an answer on another device of the same account, the Android full-screen ring), `build.py` (ORDER + `practice-takes`), and QA `call-ring`, `feed-playback`, `game-direction-ui`, `games-strict-omissions`, `notify-account`, `practice-additions-ui`, `practice-takes`, `repeat-bar`, `stroke-probe`, the docs/v2-review screenshots. The owner's own audio/certificate files in the main tree were left out.
- Their new strings are Georgian/English only (packs show English until translated).
- Checks on the integrated build: their QA passes (practice-takes, practice-additions-ui, game-direction-ui, games-strict-omissions 8/8, repeat-bar 5/5, stroke-probe 4/4, call-ring 5/5, feed-playback 3/3, notify-account 4/4), and so do games-core, logo-lock 4/4, admin-badge, feed-delete, cpro-unified 80/80, records-shots, calls-shots, messenger, music-lessons 48, geo-rhythm, tuner-engine, tuner-sustain 9/9; backend 85/85. `qa/micrhythm*.js` cannot run (hard-coded `/opt/node-tools` playwright path, not this change). artifact 16,635,641 B.

### The admin's badge (part of 1.1.19)
- Task: the owner wants everyone to see that his account is the admin's.
- New: `PD.staff` at the end of `cloud.js` (prefix `adm.*`). It reads the server's `staff_badges()` (ids only, cached 10 min) and puts a gold seal next to the admin's name: on feed posts (seal + „ადმინი", gold edge), comments (highlighted), the profile (glowing gold ring, „ფანდურის დამფუძნებელი · ადმინი"), chat list, friends, followers, calls history, chat header and leaderboards. The owner's own app shows his badge from `profiles.role` even before the server answers.
- Paths: `cloud.js`, `social.js`, `cmprofile.js` + `cmprofile.css`, `community.js` (3 lines at 127/199/221, not the call hunks), `calls.js`, `messenger.js`, `records.js`, 14 packs (+3 strings each). Codex: no CSS file of yours.
- Server: `backend/supabase/migrations/202612090001_admin_badge.sql`: `staff_badges()` for anon + authenticated (`owner` for the pinned uid, `admin` for other role-admin accounts), and `reserved_name()` with a trigger. Members can no longer *set* names like Admin/ადმინი/Moderator/„Panduri" (`name-reserved`, said in words in the app). Names chosen before stay; at sign-up a reserved name is dropped, not refused. The owner ran it in the SQL Editor on 2026-12-09; verified read-only: both functions, the trigger, staff_badges() returns only the owner (`owner`), reserved_name() refuses/allows as tested.
- Checks: backend 85/85 (new `admin-badge-sql.test.mjs`), new `qa/admin-badge.cjs` (member ka/390 + en/1440, owner before the answer, server without the migration, reserved-name message), feed-delete, cpro-unified, records-shots, calls-shots, messenger, games-core, logo-lock 4/4; artifact 16,606,399 B.

## Handoff — every lesson is edited in PANDURI CREATOR PRO, owner only (Claude, 2026-12-09)
- Task: the owner: „Edit in Studio" must open the lesson in PANDURI CREATOR PRO — any lesson, song, melody, solo — only he may edit, and what he publishes must change in the app for everyone.
- Based on shared `main` `f6b2778` (1.1.17 shipped). Version 1.1.18, PD.BUILD `ee187bed03`.
- New `source/src/cproany.js` (APP_ONLY): a project per lesson under the lesson's own id. MUSIC songs open from their draft/published copy with the recording the app plays; the app's other lessons (course, demo, exercises, recorded performances) are converted beats → seconds (`lessonToD`; notes, strums → chords + strokes, parts) with their recording. Published copies of course lessons carry `override: { kind: 'lesson' }`; `musiclib.js` lays them over the lesson in its own place (path, level, order, practice kind, progress) and leaves them out of the song list; unpublish → the shipped lesson is back. A song published from Pro now wins over the bundled copy (and keeps the bundled recording when published without one).
- `cproproj.js`: lessons of the app are saved with `song_lesson_save` (creator_create takes only cr-…; an existing server draft unknown here is a conflict, not an overwrite); the project list now includes every draft. `cprolesson.js`: banner + check line „replaces the app's lesson", publishing again keeps the already published recording. `cprohub.js`: routes `creatorpro l:<id>` and `creatorpro new`.
- Codex: `app.js` changed in two lines — the lesson page's edit chip (`PD.cpro.any.button(l)`, the old Studio button stays only where Creator Pro is not built in) and the author-mode „new lesson" card (→ `creatorpro new`). No CSS file of yours.
- Server: nothing new — song_lesson_save/_publish already accept any lesson id and check `lesson_owner()`.
- Checks: cpro-unified 80/80 (new `any`: m1 opens 13/13 notes, publish → learners get it in path melody level 1, unpublish restores; poc-rhythm 24/24 strokes round trip; Suliko 82 chords; diaco-solo with its recording; a learner sees no button), cpro-core 55, p4 77, phase2 23, phase3 17, ai-protect 14, melody 24, e2e 76, music-lessons 48, cpro-layout 110 clean, games-core 38, logo-lock 4/4; artifact 16,600,759 B.
- Not done: the MUSIC songs' recordings are still not in the public build (owner's decision of 2026-11-25) — Pro loads them from the published path or the owner's own copy; nothing tried on a real fanduri.

## Handoff — Home shortcut to PANDURI CREATOR PRO, owner only (Claude, 2026-12-09)
- Task: the owner asked for a way into the studio straight from Home, visible only on his account.
- Based on shared `main` `2978358` (1.1.16 shipped). Version 1.1.17, PD.BUILD `92b9f4f49b`.
- Codex: `app.js` `home()` changed by one line only — the quick-tools section gets `PD.cpro.hub.homeCard()` as its last child (null for everyone but the owner, and in the artifact, where Creator Pro is not built in). The card and its styles (`.cph-home`) live in `cprohub.js`; no CSS file of yours was touched. It spans the full width of `.hm-tools` (`grid-column: 1/-1`) at every size.
- The card shows the project count (cached a minute — Home redraws often) and opens `#creatorpro`: the DAW on a computer, the project manager on a phone. The server still checks the owner on every write.
- Checks: cpro-unified 65/65 (new `home` section: owner desktop + phone, a learner sees no card), music-lessons 48, games-core 38, logo-lock 4/4; artifact 16,599,860 B.

## Handoff — PANDURI CREATOR PRO: one system (Claude, 2026-12-08)
- Task: the owner asked to merge PANDURI Creator and Creator Pro into one system, „PANDURI CREATOR PRO" (one project, one timeline, one data source), with lesson types, statuses, Free/Premium, doli + panduri, audio tools, a phone mode, and a public release.
- Based on shared `main` `f02fe48` (1.1.15 shipped). Version 1.1.16, PD.BUILD `a209e73056`.
- Retired: `source/src/creator.js` and `qa/creator.cjs`. `#creator` redirects to `#creatorpro`; old drafts (account and `cr.local`) open in Pro with their audio (same blob keys, same bucket). `lessoned.js` stays only as the editor of the 19 shipped MUSIC songs; Creator lessons always open in Pro.
- New (APP_ONLY): `cprohub.js` (8 lesson types → the server's 4 kinds, Draft / Ready for Preview / Published / Archived, Free/Premium, assessment, route, phone/tablet project manager + student preview), `cproflex.js` (WSOLA Time Stretch, the real doli recordings at the project tempo, Sync recordings, Audio Quantize slices, mix → lesson recording), `cproscore.js` (staff dock synced with Piano Roll/tab). `qa/cpro-unified.cjs` (new).
- Changed: `cproproj.js` (type cards, status tabs + type filter, archive ⇄ status), `cprolesson.js` (types, access, assessment, statuses, needs per type, validation, phrases, render), `cproed.js` (Doli library tab, Notation dock), `cproarr.js` (region menu), `cproui.js` (name; close went to a non-existent `PD.app.current` → now `PD.app.route` → profile), `musiclib.js` (free/assess, cr- edits → Pro), `premium.js` (free lesson), `engine.js` (lesson timing window + pitch tolerance), `build.py`.
- Codex: `app.js` changed by one line only (the owner's profile menu item → `cpro.app` / `creatorpro`). No CSS file of yours was touched; the phone page has its own `.cph-*` styles.
- No migration: the server already accepts everything (kind mapped, flags inside the lesson JSON).
- Checks: cpro-unified 54/54 (new), cpro-core 55, cpro-p4 77, cpro-phase2 23, cpro-phase3 17, cpro-ai-protect 14, cpro-melody 24, cpro-e2e 76, music-lessons 48, cpro-layout 110 views clean, games-core 38, logo-lock 4/4; artifact 16,599,721 B (< 16 MiB); ka/en DAW, new-project dialog, phone and tablet screenshots looked at.
- Not done / open: the MUSIC song editor (lessoned) is not merged into Pro; Georgian-instrument separation and pitch-preserving stretch beyond ±25 % are not available; the stage pass mark stays 80 % (five places in app.js); nothing played on a real fanduri; Windows not run by hand.

## Handoff — home rhythm cards fit their frame (Claude, 2026-12-08)
- Task: on Home, „რითმები ნამდვილ ფანდურზე" — the stroke arrows ran out of the card and under the play button (Mtiuluri 2, Khorumi, Khorumi 2).
- Based on shared `main` `cebac5f` (1.1.14 shipped). Version 1.1.15, PD.BUILD `69df4d451e`.
- Path: `source/src/v2.css` (`.hm-rh-*` only) — Codex, this is UI you own: the play button now sits in the card's top corner, the strokes wrap across the full card width, cards are at least 160 px wide.
- Checks: a browser fixture at 320/390/1100/1440 px in ka/en — no stroke or name outside its card or under the play button, no console errors; logo-lock 4/4, games-core 38/38. artifact 16,599,334 B.

## Handoff — calls history, lock-screen calls, notification center (Claude, 2026-12-08)
- Task: the owner asked for persistent call history in chats (cards like his sketch), a calls page, real native push for calls (PushKit + CallKit on iOS, FCM CallStyle on Android), an in-app notification center with categories, and calls staying free.
- Based on shared `main` `3690a5d` (1.1.13 shipped). Version 1.1.14.
- Paths: new `source/src/calls.js` + `calls.css` (prefix `zr.*`), `community.js` (PD.call reports connect/heartbeat/end reasons, `fromNative`), `messenger.js` (call cards among messages, mute durations), `notify.js` (inbox categories/delete, DND, preview privacy, PD.nativeCall), `cloud.js`, `premium.js`/`checkout.js` (calls removed from Premium), `pwa/sw.js` (Accept/Decline, call_end), `scripts/ios/PanduriCallsPlugin.swift`, `scripts/push/android/PanduriCalls*.java`, `scripts/ios-setup.cjs`, `scripts/push/setup.cjs`, backend `push` function + `_shared/{apns,fcm,notification-payload}.js`, migration `202612070001_calls.sql`, 14 packs (+66 strings).
- Server: push function v13 deployed 2026-12-08 (safe without the migration: it reads `calls` only for a ring). Migration `202612070001_calls.sql` is NOT applied live — the owner has to run it in the SQL Editor; until then call history stays empty and the calls page says it is unavailable.
- Checks: backend 84/84 (new PGlite calls test: 10 scenarios), calls-shots + messenger browser QA (ka/en, 390/1440), notify-account 4/4, logo-lock 4/4, games-core; iOS Debug xcodebuild and Android compileDebugJavaWithJavac pass. artifact 16,599,290 B.
- Not tested: real phones, VoIP push to a device, CallKit audio with WKWebView, Android FCM (no Firebase project / FCM_SERVICE_ACCOUNT). Native code ships only in the next native builds; no store submission was made.

## Handoff — leaderboards, records, medals (Claude, 2026-12-04)
- Task: global leaderboards, server-counted XP/levels/streaks, medals, friend challenges, sharing a medal or record to the Community (owner's request of 2026-12-03).
- Agent / branch: Claude Code · integrated on `main` as app version 1.1.8 (1.1.7 was being released by the other agent at the same time); `claude/leaderboards` keeps the source-only commit. PD.BUILD `9c10773a34`.
- Owned / changed paths: `backend/supabase/migrations/202612030001_leaderboards.sql` (new), `backend/leaderboards-sql.test.mjs` (new), `backend/package.json` (test list), `backend/supabase/functions/push/index.ts` (category map); `source/src/records.js` (new, APP_ONLY), hooks in `games.js`, `premium.js`, `practice.js`, `cmprofile.js`, `community.js`, `notify.js`, `social.js`; `source/build.py` (ORDER + APP_ONLY: `records`); `source/i18n/*.json` (+206 strings each); `source/qa/records-shots.cjs` (new).
- Not touched: app.js, app.css, motion.js, fx.js, detector/audio/engine, the logo, tuning, curriculum.
- Checks: backend `npm test` 82/82 (PGlite, incl. the new leaderboards test: XP, records, ties, streaks, period close, cheating, duplicate submit, isolation, challenges, sharing, 5000+ members ≈ 100 ms); `qa/games-core.cjs` 38/38; `qa/logo-lock.cjs` 4/4; `qa/tuner-engine.mjs` 117/117; `qa/records-shots.cjs` in ka/en/de/ru at phone/tablet/desktop: no console errors, no raw keys, no overflow. `dist/artifact.html` 16.18 MB (under 16 MiB).
- Live database: the owner ran `202612030001_leaderboards.sql` in the SQL Editor on 2026-12-04; verified read-only: 207 user_stats, XP total 17,187 = profiles, nobody below their profile XP, 52 records, 60 practice days, 42 medals, feed patched, xp guard and cron job present. One member's backup holds 55 XP more (earned by the old app after the migration) — the capped top-up brings it on their first visit. Still to deploy: the `push` function (game notifications arrive under "news" until then).
- Unresolved: nothing played on a real fanduri; Apple/Google push of the new kinds unverified on devices; a modified client can still invent a plausible round (the microphone is analysed on the device by design) — the server bounds it by its own clock, the chart size and the score range.

## Handoff — Creator Pro authoring workspace (Codex, 2026-12-05)

- Based on shared `main` `537459d` (1.1.12). Panduri 1.1.13, PD.BUILD `9f40227b49`, Creator Pro build `bbf15a69a7`.
- Reorganized the workspace, project opening, lesson steps, annotation tools, library, preview and export. The ruler, note and section controls retain exact authoring times. Save-on-switch preserves the outgoing project on disk before opening the next one.
- No curriculum or recording updates. Creator Pro end-to-end 76/76, core 55/55, logo 4/4; standalone artifact 16,553,633 bytes.

## Handoff — Creator Pro stroke cues and offline lessons (Codex, 2026-12-05)

- Based on shared `main` `447260a` (1.1.11). Candidate 1.1.12, PD.BUILD `8e3e3066e0`, combines the Creator changes with the 1.1.11 Community feed.
- Arrangement and Rhythm Editor place silent hand-direction cues at absolute times. The lesson chart carries them independently of sounding MIDI and audio. Student preview opens at the current playhead with the project's local reference audio.
- **Check & publish → Export offline lesson** creates a bundle for `panduri/source/bundle_lesson.py`. No production recording was supplied for bundling in this update.
- Checks passed for 69 Creator Pro browser assertions, 55 core checks, 4 logo checks and byte-for-byte registration of a 58.7 MB test recording. The older P4 rhythm-count assertion still expects four presets and fails on the baseline too. The single artifact is 16,553,633 bytes.

## Handoff — community feed 1.1.10–1.1.11 (Claude, 2026-12-05)
- Task: owner asked for the feed to work and look "like TikTok, only better". 1.1.10 `0e1723f`: new videos reach an open feed (pill, pull to refresh, tab/Home again). 1.1.11 `e7d6639`: colour panduri like and double-tap burst, bare rail, one play sign on sound posts (record + equaliser), comments sheet redesign, GIF suggestions for the typed word (`:gif:<GIPHY id>:` prefix, like stickers).
- Changed paths: `source/src/social.js`, new `source/src/feed2.css` (appended last in `build.py`, after market.css), `source/src/cmprofile.css` (pill/pull), `source/i18n/*.json` (+9 strings). Codex: this touches UI you own — the feed's look now lives in feed2.css; please extend it there rather than in app.css/v2.css.
- Server, still open: `backend/supabase/migrations/202612020002_comments_reports_owner.sql` is NOT applied live (re-checked 2026-12-05: authenticated cannot execute blocked_between, so every comment read fails). The owner has to run it in the SQL Editor.
- Checks: fixture screenshots ka/en phone/desktop, no console errors; logo-lock, games-core, notify-account, feed-delete, records-shots pass. Not tried on a real phone.

## Handoff — 1.1.9 integration (Claude, 2026-12-05)
- Task: owner asked to release everything. Codex's uncommitted 1.1.9 work in the main tree (update notice, account-safe notifications, wider feed, docs; last touched 2026-12-04 15:21) was integrated unchanged with Claude's `de2adf9` (premium management lists every account — its SQL `backend/supabase/migrations/202612040001_admin_list_all_users.sql` must still be run in the SQL Editor) and `1c909ac` (profile top bar scrolls away).
- Agent / branch: Claude Code · `main` `83316da`, app version 1.1.9, PD.BUILD `6b2f6a287e`, pushed 2026-12-05.
- Checks: logo-lock 4/4, games-core 38/38, notify-account 4/4, feed-delete ok, records-shots (ka) clean; social.cjs / navigation-glass.cjs fail as on earlier mains. artifact 16,535,892 B.
- Installers: from the CI run of `83316da` (notarized Mac gate); the local post-commit hook lock was stale since 2026-12-03 and was removed.

## Historical chord-presence handoff
- Status: preparing isolated workspaces; Claude has not been connected or started by Codex.
- Existing checkout has uncommitted work; do not assume HEAD is the current application.
- Latest Codex work: studio visual finish, desktop navigation dock, tool-card interaction effects, warmer UI cues, suppression of tap/select/toggle cues during microphone analysis or active practice.
- Local dev server: http://localhost:8182/panduri/app/ (only while the process remains running).
- Build dependency used this session: Pillow installed under /private/tmp/panduri-build-deps. Temporary files can disappear.
- Build command used: PYTHONPATH=/private/tmp/panduri-build-deps npm run dev
- Claude task: investigate chord-presence false positives caused by shared harmonics in detector.js.
- Phase 1 authorized: inspect chord-event consumers and write/run an isolated Node reproduction harness. Do not change production detector logic yet.
- Candidate fix is unproven; proceed to implementation only after reproduction and review. A failed reproduction requires reporting evidence, not silently closing the issue.
- Full worktree checkout was stopped because large binary files stalled disk I/O. Do not use /Volumes/NUKRI/Projects/panduri-claude-audio; its checkout is incomplete. Branch claude/chord-presence was reserved.
- Phase 1 research snapshot is READY at /private/tmp/panduri-claude-repro (not a Git worktree). It contains 58 current runtime source files and baseline-sha256.json. Open this folder in Claude Code; write only qa/ reproduction harness/results. Production implementation remains on hold until a reviewed worktree is ready.
- Allowed future production scope after review: panduri/source/src/detector.js only. Keep harness and results in qa/ under a task-specific name.
- Required matrix: each missing string, all three strings with one at 0 / -6 / -12 dB, adjacent wrong fret, multiple harmonic envelopes, 44.1 and 48 kHz. Report false positives and false negatives.
- Synthetic tests cannot establish real-instrument accuracy. Keep real-instrument validation explicitly pending.
- Measure CPU impact before claiming no increase; shared-harmonic checks must not be repeated inside the per-sample loop.
- No additional DSP agent is required for phase 1; coordinate before delegating further.

## Handoff format
Task / agent / branch and worktree / owned paths / changed paths / checks and results / unresolved issues.
