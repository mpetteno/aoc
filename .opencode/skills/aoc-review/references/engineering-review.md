# Engineering Review Procedure

## Scope and Requirements
Verify edition/day, requirements, solution/tests, input identity, relevant configuration, solver contract and evidence; identify exact versions. Independently analyze input/output, rules, constraints, boundaries, numerical requirements and part differences. Distinguish assumptions. Do not retrieve other participants' solutions or expand to unrelated infrastructure.

## Parsing and Correctness
Inspect significant whitespace, separators, ordering, sections, conversion and valid boundaries. Verify input unchanged. No arbitrary malformed-input requirements. Assess both parts independently: invariants, state transitions, mathematical relationships, search completeness, termination, boundaries, tie-breaking and data structures. Official examples alone are insufficient; independently derived cases/reference algorithms useful for complex code.

## Part Independence
Verify neither part requires the other first, shared mutation does not affect results, repeated execution is consistent, and combined execution matches actual lifecycle. Do not assume solver reparses.

## Numerical Correctness and Efficiency
Inspect overflow, floating point, large intermediates, division, negative values and language limits. Choose sufficient representation; no unnecessary arbitrary precision. Assess time/space, preprocessing, repeated computation, search growth and memory against actual constraints. No demand for theoretically fastest or more elegant alternative. Distinguish measured performance from complexity.

## Compatibility
Inspect actual solution filename, class/base, constructor, input/parser, part methods, result representation, package/module/export, standalone/selection/output. Verify webserver discovery/execution compatibility. Check selected edition runtime, dependencies, build, tests and validation. No another edition's policies or speculative future requirements. Report shared infrastructure defects separately; do not edit infrastructure.

## Quality and Inline Documentation
Readable, maintainable, appropriately structured, consistent with edition, no needless duplication/dependencies/complexity. No personal formatting preferences. Inline docs describe actual code, non-obvious choices, assumptions, invariants and relevant accurate complexity. No redundant comments or daily README; preserve historical docs.

## Test Review and Independent Validation
Follow edition policy. Assess independently justified expected results, relevant official examples/edge cases, deterministic tests, independence, no network/credentials and correct filenames. No arbitrary coverage or count. Load aoc-testing for execution/design; independently verify mandatory evidence and repeat checks when stale/incomplete, concerns warrant, complexity creates meaningful risk, tests change or basis changes. Distinguish inspected from executed checks.

## Regression and Partial Implementations
When useful add authorized regression with valid input, independent expectation and demonstrated defect; no unauthorized historical files or production edits. Normal review requires both parts implemented and locally validated. Explicit preliminary partial review must identify limited scope, no full engineering approval.

## Revision Review
Inspect prior findings/current versions, verify corrections, new changes, regressions and updated evidence; reassess criteria. Do not trust correction claim alone, duplicate finding IDs or expand scope to prevent completion. Identify new evidence-based defects.

## Completion
Classify via findings-and-verdicts.md, record via review-report.md and return to workflow.
