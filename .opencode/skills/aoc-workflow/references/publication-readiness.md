# Publication handoff

For `/publish YEAR DAY`, inspect only. Read the selected run and its existing `publication-manifest.md`. A missing run or manifest is a blocker. Do not generate or amend either record while checking readiness.

Verify that the run reached `AWAITING_APPROVAL` or has a later applicable state. Match the manifest's identity, repository paths, artifact paths and fingerprints against current files in both repositories. Verify current engineering and editorial approvals and final validation for that exact scope. Confirm that the proposed scope excludes unrelated changes, private input, credentials, local run records and generated outputs. Report any mismatch, unverifiable item or missing evidence. If the check succeeds, return the manifest path, its fingerprint and the recorded handoff status. A pre-existing `PUBLISHED` record is a status to report, with its recorded evidence.

On the normal daily path, final validation must establish the same scope and evidence before moving to `AWAITING_APPROVAL`. Use the publication skill when available to prepare the manifest. That skill is pending. Suspend at manifest preparation if it is unavailable.

The operator controls authorization for the exact manifest through a separate publication process. Keep this workflow read-only during readiness checks and leave commits, pushes and deployment to that process.
