# Delegation Contracts
Solver delegates Reviewer and Writer rather than performing their roles. Pass relevant paths, scope and current versions, not entire conversation. Persist before/after each delegation; validate result completeness.
## Engineering review
Provide puzzle requirements, fetch metadata, solution source, applicable tests, implementation report, edition/language configuration and validation evidence. Reviewer loads aoc-review and aoc-testing as needed; independently derives expected behavior. May add tests within policy, never modifies production. Return verdict APPROVED/CHANGES_REQUIRED/BLOCKED, report path, fingerprints, findings, independent validation, changed test paths and blockers. Changed tests require current validation and approval.
## Portfolio writing
Provide CREATE or REVISE assignment, approved solution source, engineering report, puzzle requirements, implementation report, edition/profile, output scope and operator decisions. Writer returns COMPLETED/DECISION_REQUIRED/BLOCKED, editorial coverage and reason, changed paths, rendering evidence and unresolved concerns. No separate daily technical README as input. Solver delegates corrections to Writer.
## Editorial review
Provide current portfolio paths/assets, approved technical basis, editorial decision and rendering evidence. Reviewer returns verdict, fingerprints, findings, evidence and blockers. Do not dictate verdict. No production/portfolio modification by Reviewer.
## Result validation
Missing/malformed result is a delegation failure; follow recovery. Delegate corrections to artifact owner and request independent re-review. Delegates do not advance state or approve publication.
