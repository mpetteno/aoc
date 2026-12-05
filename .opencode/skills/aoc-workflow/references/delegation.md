# Daily handoffs

Use OpenCode's native subagent tool. Give the delegate the assigned edition/day, scope, artifact paths and exact versions. Persist before starting and after receiving a complete result. Check the returned report, scope, fingerprints and evidence before advancing.

| Stage | Assignment | Required result |
| --- | --- | --- |
| Engineering review | Ask Reviewer to use `aoc-review`. Give requirements, fetch metadata, solution/tests, implementation report, profiles, solver and validation evidence. | `APPROVED`, `CHANGES_REQUIRED` or `BLOCKED`, report path, fingerprints, findings, independent checks and test changes |
| Portfolio writing | Ask Writer to use `portfolio-writing`, with CREATE or REVISE scope. Give approved source, engineering verdict, requirements, implementation report and operator decisions. For a missing edition index also give reviewed setup reports, or a reference to independently verified infrastructure facts for an existing edition. | `COMPLETED`, `DECISION_REQUIRED` or `BLOCKED`, editorial decision path, coverage and reason, changed paths, rendering evidence and concerns |
| Editorial review | Ask Reviewer to use `portfolio-review`. Give exact content/assets, technical basis, editorial decision and rendering evidence. This skill is pending. Suspend here if it is unavailable. | `APPROVED`, `CHANGES_REQUIRED` or `BLOCKED`, report path, fingerprints, findings and evidence |

The Reviewer may change authorized daily tests during engineering review. Revalidate changed tests and verify approval covers their final versions. Solver owns production corrections. Writer owns portfolio corrections. Request independent re-review after corrections. Follow [recovery](recovery.md) for malformed or blocked handoffs. Solver alone advances the daily checkpoint.
