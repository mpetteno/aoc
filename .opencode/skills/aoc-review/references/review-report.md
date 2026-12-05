# Engineering Review Report

## Purpose and Location
Persist independent evidence for revisions, recovery and approval at `runs/daily/YEAR/dayN/engineering-review.md`. Reviewer owns it. Local only; no permanent daily review documentation or Git tracking.

## Identity and Artifacts
Record edition/day/language, timestamp, iteration, scope and prior review. Record paths and deterministic fingerprints for requirements, input, source, tests, shared solver, edition/profile, relevant dependencies and execution configuration. Identify actual technical basis, not just timestamps/names.

## Summary
Concise requirements, parsing, Part 1/2 correctness, independence, numerical correctness, suitability, solver/edition compatibility, quality, inline docs and tests. Proportional detail; do not duplicate complete solution/report.

## Validation Evidence
Distinguish Solver-reported, evidence inspected, independently executed, not executed and blocked checks. Follow aoc-testing. No independent execution claim from inspection alone.

## Findings
Use stable ENG-001, ENG-002 etc across iterations. Record severity/category/blocking/lifecycle, artifact/location, observed issue, evidence, expected behavior and correction/recommendation. Preserve previous status, current status, resolution evidence and concerns. No silent removal or retention of disproved findings.

## Test Modifications
Record changed path, finding ID, purpose, independent expectation, actual result if executed and resulting fingerprint. Never modify production. Old evidence does not cover new tests.

## Verdict and Next Action
Exactly APPROVED, CHANGES_REQUIRED or BLOCKED with justification, exact approved versions or required corrections/prerequisite. Record remaining non-blocking observations. Next action: portfolio writing, revise solution/tests, repeat validation, resolve external prerequisite or request guidance. Workflow owns transition.

## Security and Completion
No session credentials, auth headers, complete input, unfiltered environment or sensitive diagnostics. Sanitize. Persist before returning path, verdict, blockers/findings, test changes, fingerprints and next action. No state modifications or publication authorization.
