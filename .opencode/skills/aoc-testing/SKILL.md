---
name: aoc-testing
description: Designs, implements, and executes Advent of Code tests and validation procedures according to edition-specific testing policies, puzzle requirements, and shared solver contracts.
---


# Advent of Code Testing and Validation

## Purpose
Establish evidence that puzzle implementations satisfy available requirements and remain compatible with selected edition infrastructure. Language-independent; reusable by Solver, Reviewer and Integrator. Invoking agent retains its responsibilities and modification scope.

## References
| Reference | When to load |
|---|---|
| `references/test-design.md` | Designing, implementing, or reviewing tests |
| `references/execution-validation.md` | Executing tests, solutions, or validation commands |
| `references/validation-evidence.md` | Recording or assessing validation results |

## Required Context
Resolve selected edition/day, edition configuration, language profile, actual shared solver, available puzzle requirements, personalized input, current solution and existing tests. For infrastructure validation inspect relevant integration requirements and affected infrastructure. Do not load unrelated editions unless necessary.

## Edition Testing Policy
Resolve runtime/version, testing requirements, framework, assertions, filename, dependencies and validation commands from `editions/YEAR/edition.json`. Do not introduce historical test suites when not required without explicit authorization. Absence of mandatory automated tests does not eliminate local validation when solving or revising.

## Validation Procedure
1. Resolve applicable validation requirements.
2. Inspect available puzzle requirements.
3. Identify official examples and relevant edge cases.
4. Implement or update tests when required.
5. Execute applicable syntax, type or build checks.
6. Execute applicable automated tests.
7. Validate available puzzle parts independently.
8. Execute available parts using personalized input.
9. Verify shared solver compatibility.
10. Record evidence and unresolved failures.

## Test Independence
Derive expected results from requirements, independent reasoning or trusted reference examples, not solely from implementation. No hardcoded personalized answers merely to pass tests; no weakened assertions to accommodate defects.

## Partial Puzzle Availability
Validate only available requirements. When Part 2 is locked, validate Part 1, record Part 2 NOT_RUN, and do not invent tests or answers.

## Independent Review
Reviewer may independently execute and add authorized tests but cannot modify production solutions. Solver owns corrections. Reflect changes in subsequent validation and review evidence.

## Infrastructure Validation
Follow language-integration requirements when invoked by Integrator. Use synthetic fixtures before official solutions exist; no fictitious permanent daily solutions or historical daily test suites.

## Failure Handling
Distinguish implementation behavior, incorrect test expectations, compilation/type/runtime errors, missing dependencies or infrastructure, invalid configuration, unavailable requirements and execution limits. Report evidence; do not silently skip mandatory checks. Workflow owns correction budgets, suspension and state.

## Evidence and Completion
Record actual commands, results, artifact versions and limitations in existing owned report, not separate permanent documentation. Return requirements, operations, modified tests, passed/failed/unexecuted checks, part status, evidence and blockers. No official acceptance claim without evidence, no self-approval, submission, commit, push, deploy or publication.
