---
name: infrastructure-review
description: Independently review an AoC edition's solver, toolchain, production runner and validation evidence.
---

# Infrastructure review

Use the [integration contract](../language-integration/references/solver-and-webserver.md) to review the edition profile, shared solver, runtime, runner, Docker artifact and CI smoke path. Verify that development settings and production configuration agree on the contract and that existing editions retain their runtime and behavior.

Inspect the actual versions and fixture expectations independently. Load `aoc-testing` for evidence conventions and repeat checks where evidence is stale, incomplete or in dispute. Verify CLI part selection, stdin, response and timing output, and existing-language regressions against the evidence. Report whether each check was inspected or independently executed.

Record `infrastructure-review.md` under the assigned infrastructure run with reviewed paths and hashes, findings, independent evidence and next action. Return `APPROVED` for an adequately validated integration without blocking findings, `CHANGES_REQUIRED` for actionable defects, or `BLOCKED` for missing prerequisites. Return corrections to Integrator.
