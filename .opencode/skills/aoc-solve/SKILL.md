---
name: aoc-solve
description: Implements correct, maintainable and efficient Advent of Code solutions with inline technical documentation.
---


# Advent of Code Solution Implementation
## Purpose
Implement correct, maintainable, and efficient solutions for available parts. Language-independent. Solver owns implementation and inline documentation; no separate daily documentation. Writer independently produces public-facing explanations.
## References
`references/implementation.md`, `references/algorithm-design.md`, `references/documentation.md` as relevant.
## Context
Resolve selected edition/day, registry, edition and language profiles, actual shared solver, requirements/input/fetch metadata and existing artifacts. Edition settings govern runtime, dependencies, tests and validation. Report contradictions or missing infrastructure; do not change shared infrastructure.
## Procedure
1. Verify available requirements and actual solver contract.
2. Analyze input, output, constraints and edge cases.
3. Design algorithms for available parts.
4. Implement parsing and available puzzle parts.
5. Document directly in source code.
6. Record decisions and limitations in local solution-report.md.
7. Return control to coordinating workflow.
Prefer correctness, clarity, standard library and suitable efficiency; no hardcoded personalized answers or other participants' solutions. Both parts independent and deterministic. Locked Part 2 must not return fabricated answer; if interface requires placeholder, explicitly signal unsupported operation. Validate available Part 1 and suspend through workflow.
## Scope and completion
Edit selected implementation and owned report only; testing via aoc-testing. No input changes, shared infrastructure, unrelated editions, portfolio or agent policy edits. Return implemented parts, source/report paths, algorithm/complexity summary, limitations, validation prerequisites and blockers. Workflow owns testing, review, state and publication. No self-approval, submission, commit, push or deploy.
