# Setup identity and handoff

## Resolve the target

- Require a language name or profile ID. Resolve existing profiles by their ID or declared name and use the canonical ID. Quote multiword names in the command. Confirm the intended language if it is ambiguous.
- Use an explicit four-digit YEAR when supplied. Otherwise select the highest registered year in `config/editions.json` plus one. If the registry cannot supply a default, ask for a year.
- For an existing edition of the same language, report current reviewed status if the evidence still matches. Resume a matching incomplete setup with its explicit year. If an omitted year would skip a matching unfinished setup, report its exact retry command first. Stop for a different registered language or unexplained files in the target. Preserve unrelated work.
- Resolve edition runtime and build settings separately from the language defaults. Reuse an existing compatible profile and solver. For a new language, use its maintained toolchain and native test facilities where suitable. Confirm any unresolved choice that materially changes the edition or production runtime before editing.

## Evidence and review

Integrator owns `runs/infrastructure/YEAR-LANGUAGE/run.md` and `validation-report.md`. Record identity, target paths, current stage, completed work, exact toolchain versions, actual commands/results, fingerprints, blockers and next action. Checkpoint before edits, validation and delegation, and after each finishes. On retry, reconcile the checkpoint with actual artifacts and re-run stale checks.

Give Reviewer the integration scope, relevant profiles, solver, runner, production and CI changes, fixture and validation report. Reviewer's verdict must cover the current artifacts. Apply scoped corrections, repeat affected checks and request re-review. Suspend if permissions or external prerequisites prevent complete review. Report the exact retry command `/setup LANGUAGE YEAR` on interruption.

## Operator and Writer handoff

Put the infrastructure handoff manifest in an **Operator handoff** section of the existing `run.md`. List the exact reviewed change scope and link its fingerprints, independent verdict and validation evidence. Distinguish files proposed for publication from reused files checked during validation. A retry with matching fingerprints and sufficient recorded evidence can finish this section without repeating validation or review. Leave publication authorization pending for the operator.

Record the language name and official URL, shared solver source path, execution model, development and production runtime/build details, deployment design and testing policy. Writer uses these facts to fill `templates/portfolio/edition.md` when the first independently approved day is ready for writing and the edition page is absent. Leave portfolio edits to Writer.
