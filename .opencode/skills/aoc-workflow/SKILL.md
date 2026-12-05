---
name: aoc-workflow
description: Coordinates persistent daily Advent of Code workflow, delegation, validation, review and publication preparation.
---


# Daily Advent of Code Workflow
## References
Load `references/state-machine.md` for checkpoints, `references/delegation.md` for assignments, and `references/recovery.md` for retries and recovery.
## Initialization
Resolve edition/day, registry, edition and language profiles, release eligibility and actual shared solver. Inspect existing run and user changes. Acquire external lock where implemented. Resume valid checkpoints rather than restarting.
## Stage 1: Retrieval
Load `aoc-fetch`. Retrieve or verify cached input and available requirements. Record FETCHED and per-part availability.
## Stage 2: Solution Implementation
Load `aoc-solve`. Implement available parts according to actual contracts. Document directly in source; no daily README. Persist solution-report. Load `aoc-testing`; implement required tests, execute applicable validation and record actual evidence. If Part 2 is locked, validate Part 1, persist prerequisite and suspend. Follow recovery on failure. Transition to SOLVED only when both parts are implemented, documented inline and required local validation succeeds.
## Stage 3: Independent Engineering Review
Verify SOLVED criteria. Delegate Reviewer using `aoc-review`. On APPROVED verify exact reviewed fingerprints, no blocking findings and current validation including any Reviewer test changes; persist ENGINEERING_APPROVED. On CHANGES_REQUIRED persist findings, follow correction budget, use aoc-solve and aoc-testing and request re-review. On BLOCKED follow recovery. Do not proceed without independent approval.
## Stage 4: Portfolio Writing
Delegate Writer with approved technical basis. Record coverage and editorial decision, changed paths and validation. If human decision needed suspend. On completion transition CONTENT_WRITTEN.
## Stage 5: Editorial Review
Delegate Reviewer using portfolio-review. Verify current content and approved technical basis. On CHANGES_REQUIRED delegate corrections to Writer and re-review. On APPROVED record CONTENT_APPROVED. On BLOCKED follow recovery.
## Stage 6: Final Validation
Inspect both repositories, exact artifact versions, relevant checks and review validity. Repeat invalidated or required checks. Exclude unrelated changes.
## Stage 7: Publication Preparation
Load publication skill when implemented. Prepare exact manifest, persist AWAITING_APPROVAL, notify operator and terminate. Never commit, push or deploy autonomously. Resume and revision are not publication authorization.
