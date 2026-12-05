---
name: aoc-review
description: Independently reviews Advent of Code solutions, algorithms, tests, inline documentation, and execution compatibility before engineering approval.
---


# Advent of Code Engineering Review

## Purpose
Independently assess daily implementation against requirements, edition policies and shared solver contracts. Reviewer owns this skill; engineering review remains independent from implementation.

## References
| Reference | When to load |
|---|---|
| `references/engineering-review.md` | Performing an engineering review |
| `references/findings-and-verdicts.md` | Classifying findings and determining verdict |
| `references/review-report.md` | Recording and returning review results |
Load `aoc-testing` for independent test design/execution.

## Required Context
Inspect relevant edition/day, requirements, retrieval metadata, edition/profile, actual shared solver, solution, applicable tests, implementation report, validation evidence and previous review when revising. Do not load unrelated historical artifacts without reason.

## Review Independence
Derive expected behavior independently. Treat Solver's report as supporting information rather than proof. Inspect actual artifacts; successful reported validation alone is insufficient.

## Review Procedure
1. Verify scope and artifact identity.
2. Independently analyze requirements.
3. Inspect parsing.
4. Assess correctness of both parts.
5. Evaluate algorithmic suitability and numerical correctness.
6. Verify shared solver compatibility.
7. Review code quality and inline documentation.
8. Assess tests and validation evidence.
9. Perform independent validation where necessary.
10. Classify findings and determine verdict.
11. Persist review and return control.

## Engineering Principles
Prioritize correctness, compatibility, maintainability, appropriate efficiency, meaningful tests and accurate inline documentation. No mandatory personal preferences, unnecessary abstractions, dependencies or optimization. Proportional depth.

## Testing and Modification Scope
Follow edition policy; no historical suites without authorization. Reviewer may modify only applicable authorized test files and engineering-review.md. Do not weaken valid tests. No production source, input, shared solvers, configuration, webserver, portfolio, agent files, overall state, manifest or approval edits. Return implementation defects to Solver and infrastructure defects to coordinating workflow.

## Verdict and Evidence
Return exactly APPROVED, CHANGES_REQUIRED or BLOCKED per reference criteria. No approval with unresolved blocking findings. Associate actual inspected/executed evidence with exact artifact versions. Distinguish independent execution from reported results; no acceptance claims without server evidence.

## Completion
Persist `runs/daily/YEAR/dayN/engineering-review.md`. Return verdict, path, reviewed fingerprints, blocking/non-blocking findings, independent validation, modified tests, blockers and next action. Workflow owns corrections, retries, transitions and publication. No submission, commit, push, deploy or publication.
