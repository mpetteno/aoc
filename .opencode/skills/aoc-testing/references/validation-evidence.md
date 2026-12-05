# Validation Evidence

## Purpose and Ownership
Preserve evidence for workflow, independent review, recovery and publication approval. Use owned existing reports:
- Solver: `runs/daily/YEAR/dayN/solution-report.md`.
- Reviewer daily: `runs/daily/YEAR/dayN/engineering-review.md`.
- Integrator: `runs/infrastructure/YEAR-LANGUAGE/validation-report.md`.
- Reviewer infrastructure: `runs/infrastructure/YEAR-LANGUAGE/infrastructure-review.md`.
Do not modify another owner's reports or create permanent daily documentation.

## Status Values
PASSED: successful execution evidence. FAILED: executed check failed requirement. NOT_RUN: not executed. NOT_APPLICABLE: not required. BLOCKED: prerequisite prevented execution. Never classify mandatory unavailable checks as NOT_APPLICABLE.

## Required Evidence
Scope, edition/language, actual runtime version, timestamp, working directory, command, exit status, test summary, validated part, relevant expected/actual outputs, duration when useful, fingerprints, failure details, unexecuted checks/reasons and blockers. Do not invent evidence.

## Artifact Versions
Fingerprint solution, tests, input, requirements, shared solver, edition/profile, relevant dependencies/lockfiles and execution configuration using configured deterministic mechanism. Timestamps/filenames alone insufficient.

## Test Results
Distinguish passed, failed, skipped and unexecuted tests. Mandatory missing coverage prevents complete validation.

## Personalized Answers and Partial Validation
Distinguish computed, independently verified, submitted and officially accepted answers. Successful local execution does not imply acceptance. Record answers locally when useful, never complete input. Record per-part status; locked Part 2 NOT_RUN. Partial validation does not satisfy SOLVED.

## Invalidation and Security
Relevant changes invalidate evidence; follow workflow checkpoints and repeat affected checks. No session credentials, authentication headers, unfiltered environment variables, complete personalized input, sensitive diagnostics or unnecessary account details. Sanitize evidence.

## Completion
Return summary of mandatory checks, failures, unexecuted checks and prerequisites. Workflow owns state/retries; independent approval belongs to review skill.
