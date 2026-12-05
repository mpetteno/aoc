---
name: aoc-review
description: Independently assess a daily AoC solution and return a verdict tied to reviewed versions.
---

# Daily engineering review

1. Inspect the official requirements, source, applicable tests, solver contract and evidence for the assigned edition/day. Derive expected behavior independently. Use the [review procedure](references/engineering-review.md) and load `aoc-testing` for independent checks.
2. Review both parts, parsing, algorithm suitability, numerical correctness, compatibility, inline documentation and tests. Restrict changes to authorized tests and the review report. Run affected validation if tests change.
3. Use [verdict criteria](references/findings-and-verdicts.md) and the [report format](references/review-report.md) to record actual evidence in `engineering-review.md` under the daily run.

Return `APPROVED`, `CHANGES_REQUIRED` or `BLOCKED`, with the report path, exact fingerprints, findings, test changes and next action. Identify any independently executed checks.
