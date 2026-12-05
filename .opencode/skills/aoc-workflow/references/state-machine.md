# Daily Workflow State Machine
## Purpose and identity
Persist checkpoints independently of conversation history. Solver owns overall daily state. Identity is edition year and puzzle day; store artifacts under `runs/daily/YEAR/dayN/`. Do not run concurrent workflows modifying the same artifacts; use configured external locking.
## Persistent artifacts
| Artifact | Owner |
|---|---|
| run.md | Solver: overall state and recovery |
| puzzle.md | Retrieval utility: available requirements |
| fetch.json | Retrieval utility: machine-readable metadata |
| solution-report.md | Solver: implementation and validation |
| engineering-review.md | Reviewer |
| editorial-decision.md | Writer |
| content-review.md | Reviewer |
| publication-manifest.md | Solver: proposed exact publication scope |
All local operational records; do not commit or store secrets. Human approval originates only from authorized operator mechanism. Delegates cannot advance overall state.
## Daily artifacts
`editions/YEAR/dayN/`: solution source, personalized input and tests when required. Filenames from profiles. Technical documentation directly in source; no separate README. Preserve existing historical documentation. Portfolio content is independently written by Writer from approved implementation.
## Normal states and criteria
| State | Meaning and entry criteria |
|---|---|
| INITIALIZED | Resolve identity, registry, edition/profile, solver, paths, existing state and user changes. Do not overwrite valid runs. |
| FETCHED | Verify release, retrieve or validate cached input and available requirements, metadata, provenance and fingerprints. Locked Part 2 is not failure. |
| SOLVED | Both parts available and implemented, inline documentation, implementation report, required tests and local validation successful. Does not imply acceptance. |
| ENGINEERING_APPROVED | Independent APPROVED verdict for current solution, tests and technical basis; no blocking findings; test changes covered by validation. |
| CONTENT_WRITTEN | Valid engineering approval; Writer completed selected coverage and writing/rendering validation, changed paths recorded. |
| CONTENT_APPROVED | Independent editorial APPROVED verdict for current content and approved technical basis; no blocking findings. |
| AWAITING_APPROVAL | Final validation, scope and repository checks succeed; exact manifest prepared, unrelated changes excluded. Notify operator and terminate. |
| APPROVED | Explicit operator authorization for exact current manifest; review and validation remain valid. Does not grant unrestricted credentials. |
| PUBLISHED | All required authorized publication operations succeed and results/commit IDs recorded per repository. Deployment tracked separately. |
Normal transitions follow table order. Never skip required states or infer completion from artifact existence.
## Exceptional states
SUSPENDED: external prerequisite or human decision. FAILED: unrecoverable error or retry exhaustion. REVISION_REQUESTED: operator requests changes. Preserve last valid checkpoint and required next action.
## Part progress
For each part track availability UNKNOWN/AVAILABLE/LOCKED; implementation NOT_STARTED/IN_PROGRESS/IMPLEMENTED; local validation NOT_RUN/PASSED/FAILED; submission UNKNOWN/NOT_SUBMITTED/SUBMITTED; acceptance UNKNOWN/NOT_ACCEPTED/ACCEPTED. Official acceptance requires server evidence. Unknown submission/acceptance does not invalidate local validation. No submission unless separately authorized.
## Partial availability
When only Part 1 is available, enter FETCHED, implement and document Part 1, validate it, record progress and prerequisite, enter SUSPENDED and terminate. Do not invent Part 2, auto-submit or poll repeatedly. On resume refresh requirements while preserving input, verify Part 2 unlock, inspect Part 1, implement Part 2, update inline documentation and validate both. No SOLVED until both complete.
## Suspension
External prerequisites include unreleased puzzle, locked part, authentication/credential store failure, missing runtime/infrastructure, artifact conflict, editorial decision, blocked review, rate limit. Preserve artifacts, checkpoint, interrupted stage, reason, external action, next action and counters; notify and terminate. No repeated attempts requiring intervention.
## Authentication suspension
AUTH_REQUIRED, AUTH_INVALID, AUTH_RENEWAL_REQUIRED, CREDENTIAL_STORE_UNAVAILABLE do not consume transient retrieval budget. Do not renew credentials autonomously, access browser credential stores or bypass Keychain controls. Optional expiration metadata does not establish validity; missing metadata is not a blocker. Valid cached artifacts need no credential access.
## Failure
Record checkpoint, failed stage, category, sanitized diagnostics, attempts, counters and recovery actions; notify and terminate. Do not auto-revert user changes or bypass required checks.
## Revision
Record request, affected paths/stages/versions, last valid checkpoint and invalidated approval. Solver revises implementation; Writer revises portfolio; Reviewer independently reassesses. Preserve unrelated valid work. Revision is not publication authorization.
## Persistence
Persist after initialization/stages, before and after delegation and validation, revisions, verdicts, before suspension/failure/approval request, after approval and before/after publication. Use atomic updates where practical. Interrupted operations are not assumed successful.
## run.md contents
Identity, language, current state, last valid normal checkpoint, active stage, creation/update times, configuration/implementation/portfolio/report paths, per-part progress, validation/review status, fingerprints, retry counters, pending decisions, errors, publication approval/progress and next action. Reference artifacts rather than duplicating their contents; no secrets.
## Artifact versions
Use deterministic SHA-256 or configured equivalent for puzzle requirements, input, solution, tests, shared solver and relevant execution configuration, portfolio source/assets and exact manifest. Reviews and approval identify actual versions, not timestamps or filenames.
## Checkpoint verification and invalidation
On resume inspect persisted state, identity, artifacts, fingerprints, configuration changes, validation/reviews and prerequisites. Determine latest valid checkpoint; suspend on unresolved conflicts. Relevant source/test/input/requirements/shared solver/runtime/dependency changes invalidate affected validation. Engineering review invalidated by changes to reviewed implementation (including inline docs), tests or relevant technical basis. Revalidate and request independent re-review. Changes to portfolio text/assets/visualization/rendering or technical basis invalidate editorial approval; Writer revises and Reviewer re-reviews. Portfolio-only changes do not automatically invalidate engineering approval. Any change to approved artifacts, manifest, scope, required evidence or safe publication conditions invalidates publication approval. Regenerate manifest and obtain explicit approval again.
## Recovery and delegation
Follow `references/recovery.md` for persistent retry counters and `references/delegation.md` for assignment contracts. Do not reset budgets merely on resume. Verify delegated status, paths, evidence and blockers before transitions. Return to latest valid checkpoint, not unnecessarily to initialization. Resume does not authorize publication.
## Publication recovery
Track each repository's approved artifacts, commit status/IDs, push and deployment status and errors. Inspect actual state after partial failure, resume only incomplete authorized operations if authorization remains applicable. No duplicate commits, force-push, history rewrite or automatic revert. Changed scope requires fresh human approval.
## Termination
Persist state and next action, release lock, terminate at AWAITING_APPROVAL, SUSPENDED, FAILED, completed publication or next human revision decision. Never fabricate completion, validation, approval, acceptance or deployment evidence.
