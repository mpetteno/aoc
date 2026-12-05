# Findings and Review Verdicts

## Categories
CORRECTNESS, INPUT_PARSING, NUMERICAL_CORRECTNESS, ALGORITHM, PERFORMANCE, PART_INDEPENDENCE, SOLVER_COMPATIBILITY, EDITION_COMPATIBILITY, TESTING, DOCUMENTATION, MAINTAINABILITY, INFRASTRUCTURE, SECURITY, SCOPE. Use best category; no duplicate findings.

## Severity
- CRITICAL: fundamental correctness, integrity or security failure (e.g. broad wrong behavior, unauthorized input changes, credential exposure, destructive operations). Always blocking.
- MAJOR: material defect or mandatory requirement violation (wrong valid-input results, missing behavior or required tests, failed validation, incompatible interface, precision loss, part dependency, unsupported runtime, unsuitable complexity). Always blocking.
- MINOR: limited defect or quality issue (non-essential inaccurate docs, localized maintainability, limited duplication or minor convention deviation). Blocking only if mandatory requirement violated; justify decision. Material correctness defects are not MINOR.
- SUGGESTION: optional valid alternative, readability improvement, non-essential optimization or extra optional tests. Never blocking.

## Finding Requirements
Stable ID, severity, category, blocking decision, affected artifact/location, observed issue, supporting evidence, expected behavior/violated requirement and required correction or optional recommendation. Explain blocking impact. Disclose uncertainty; no invented defects or hypothetical risks presented as confirmed failures.

## Specific Findings
Correctness: reproducible valid input and independent expected result when practical; distinguish observed output, reasoning and suspicion. Never claim executed failure without execution. Performance: blocking only if unsuitable for relevant constraints or mandatory limits; support with analysis/measurement/resource evidence. Documentation: proportional inline docs, no separate README or redundant comments; materially misleading behavior may block. Tests: missing mandatory or invalid required expectations block; no unauthorized historical suites. Infrastructure: valid contract violation by daily code is CHANGES_REQUIRED; missing prerequisite blocking assessment is BLOCKED. No unauthorized infrastructure edits by Solver.

## Verdicts
APPROVED: both required parts implemented, requirements met, mandatory local validation passed, edition tests sufficient, correctness concerns resolved, solver compatible, inline docs adequate, no blocking findings, exact versions identified. Non-blocking observations allowed; official acceptance not required unless explicitly authorized policy says so.

CHANGES_REQUIRED: blocking defects addressable through authorized implementation/test corrections or additional validation. Actionable evidence; no production edits by Reviewer.

BLOCKED: missing external prerequisite, inaccessible required artifact, unavailable runtime/permissions, integrity uncertainty, incomplete assigned scope or configuration conflict prevents reliable assessment. Identify required external action; not ordinary code correction.

## Precedence and Lifecycle
If external prerequisite prevents complete assessment, BLOCKED; otherwise blocking findings CHANGES_REQUIRED; otherwise all criteria satisfied APPROVED. Preserve findings regardless. Previous finding statuses OPEN, RESOLVED (correction evidence), WITHDRAWN (documented reason original incorrect/no longer applicable). No silent removal or duplicate identifiers.

## Proportionality
Do not require perfection, make optional improvements mandatory, repeat equivalent demands or introduce unrelated architecture requirements. Workflow owns retry budgets; never bypass criteria when budget exhausted.
