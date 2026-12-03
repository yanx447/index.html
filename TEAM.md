# Panduri — Codex / Claude coordination

## Shared rules
- Use `main` as the shared integration branch and `panduri/package.json` as the source of the app version.
- Read `CLAUDE.md` and check this handoff before editing. When both agents are working, agree on the `main` commit, app version, owned paths, and integration owner before implementation.
- Start concurrent worktrees at that same commit. Track uncommitted work in the handoff and preserve it when updating the shared checkout. Separate worktrees share the same app version.
- Edit hand-written source in `panduri/source/`. The integration owner combines the changes, verifies them together, and generates `panduri/app/` and installers from that source. Record the source commit, app version, and `PD.BUILD` with the handoff.
- Confirm ownership before editing a shared path. Preserve the other agent's work. The owner authorized publishing verified Panduri updates to the existing GitHub and StudioPlus.ge channels on 2026-12-03.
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
