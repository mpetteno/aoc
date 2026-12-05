# Daily checkpoints

Solver owns the run keyed by registered `YEAR` and puzzle `DAY`. Use `runs/daily/YEAR/dayN/` for local records. Inspect existing artifacts and user changes before writing. Run one workflow per target at a time and use an external lock when configured. Suspend on conflicting work.

| File | Owner and purpose |
| --- | --- |
| `run.md` | Solver, checkpoint, prerequisite and next action |
| `puzzle.md`, `fetch.json` | Retrieval helper, requirements and provenance |
| `solution-report.md` | Solver, implementation and validation |
| `engineering-review.md` | Reviewer, independent engineering verdict |
| `editorial-decision.md` | Writer, coverage and rendering evidence |
| `content-review.md` | Reviewer, independent editorial verdict |
| `publication-manifest.md` | Solver, exact scope for the human handoff |

## Transitions

| State | Entry criteria |
| --- | --- |
| INITIALIZED | Identity, profiles, solver contract, paths and worktree checked |
| FETCHED | Release, available requirements, exact input and provenance verified |
| SOLVED | Both parts implemented, documented in source and successfully validated, with required tests |
| ENGINEERING_APPROVED | Reviewer approved the current technical basis and validation covers any review test changes |
| CONTENT_WRITTEN | Writer completed the assignment and recorded current paths and rendering evidence |
| CONTENT_APPROVED | Reviewer approved the current content against the approved technical basis |
| AWAITING_APPROVAL | Final validation succeeded and the exact manifest is ready for human review |
| APPROVED | Explicit operator authorization for the verified manifest recorded by the authorized publication process |
| PUBLISHED | Authorized publication operations verified by that process. Track deployment separately |

Advance in order after verifying evidence. Artifact existence alone proves nothing. See [publication readiness](publication-readiness.md) for the limit of the daily workflow.

`SUSPENDED` means an external prerequisite or decision is missing. `FAILED` means the failure is unrecoverable or retries are exhausted. `REVISION_REQUESTED` records an operator-directed change and the affected paths and stages. Keep the last valid normal checkpoint for all three.

## Checkpoint contents

Record identity, language, timestamps, state, last valid checkpoint, active stage, artifact and report paths, fingerprints, validation and review status, retry counters, pending decisions and next action. Include publication status only when supported by evidence. Reference reports instead of copying them.

For each part record availability (`UNKNOWN`, `AVAILABLE`, `LOCKED`), implementation (`NOT_STARTED`, `IN_PROGRESS`, `IMPLEMENTED`), local validation (`NOT_RUN`, `PASSED`, `FAILED`), submission (`UNKNOWN`, `NOT_SUBMITTED`, `SUBMITTED`) and acceptance (`UNKNOWN`, `NOT_ACCEPTED`, `ACCEPTED`). Acceptance requires server evidence. For locked Part 2, persist available Part 1 work, suspend with the unlock prerequisite and use the [part availability procedure](../../aoc-fetch/references/part-availability.md) on resume.

Persist after initialization and state transitions, before and after delegation and validation, at verdicts, and before stopping. Use atomic updates where practical. Treat interrupted work as incomplete until reconciled with artifacts. Release any lock at exit. Keep all records local and redact secrets and full personalized input.

## Resume and revision

Use SHA-256 or the configured deterministic equivalent to compare actual requirements, input, solution, tests, solver, relevant configuration and dependencies, content and manifest. Check identity, current prerequisites and earlier evidence. Reuse the latest valid checkpoint and preserve unrelated user changes. Route daily code corrections to Solver and portfolio corrections to Writer. Use [recovery](recovery.md) for interruption and counters.

- Changes to relevant input, requirements, solution, tests, solver or execution configuration invalidate affected validation. Changes to the reviewed technical basis also invalidate engineering approval. Revalidate and obtain independent re-review.
- Changes to content, assets, rendering or the approved technical basis invalidate affected editorial approval. Obtain fresh editorial review. Preserve engineering approval on a portfolio-only revision when its technical basis still matches.
- Changes to artifacts, manifest, scope, required evidence or publication prerequisites invalidate publication approval. Require an updated manifest and fresh explicit authorization.
