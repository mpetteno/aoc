---
name: aoc-workflow
description: Start, resume, or revise a daily AoC run and check its publication handoff.
---

# Daily workflow

Require an explicit four-digit registered year and a numeric day valid for that edition. Normalize the day to `dayN`. Resolve the edition, language profile and shared solver per `AGENTS.md`. Check the selected paths for user changes.

- **Daily** — Initialize only if the run has no checkpoint. Otherwise report its status and the matching `/resume` command.
- **Resume** — Verify the existing checkpoint, fingerprints and pending prerequisite. Continue at the latest valid stage. If the run is missing, report that and stop.
- **Revise** — Record the request on the existing run. Assign changes to the artifact owner and invalidate affected evidence. Repeat the affected validation and independent reviews.
- **Publish** — Follow [publication readiness](references/publication-readiness.md) in read-only mode.

Use the [state machine](references/state-machine.md) for all checkpoint and evidence rules. If a required permission is denied, stop at that step and name the permission. Persist the blocker when checkpoint writes are permitted.

For a new edition with a recorded setup in progress, suspend daily work until Integrator's validation and independent review cover the current setup.

1. Load `aoc-fetch`. Verify official requirements and input.
2. Load `aoc-solve` and `aoc-testing`. Implement and validate available parts. For locked Part 2, checkpoint the validated Part 1 work, then suspend.
3. Use native delegation and the [handoff contracts](references/delegation.md) to obtain engineering review, portfolio writing and editorial review in that order. Suspend when a required delegate, skill or permission is unavailable.
4. Recheck both repositories, reviewed versions and validation. Follow the [publication readiness reference](references/publication-readiness.md) for the operator handoff.

Use [recovery](references/recovery.md) for errors and corrections. Report the last valid checkpoint, blocker and next action.
