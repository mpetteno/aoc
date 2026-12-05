---
name: aoc-testing
description: Design and run edition-specific AoC checks and record reproducible validation evidence.
---

# Testing and validation

1. Resolve the edition's test policy, runtime, commands and the actual shared solver. Use [test design](references/test-design.md) to derive expected results from official examples or independent reasoning. Apply `AGENTS.md` for mandatory and historical suites.
2. Follow [execution validation](references/execution-validation.md) for applicable build, type, test and CLI checks. Run each available part with the exact input and both together when supported. For locked Part 2 record `NOT_RUN`.
3. Record commands, runtime, results, versions and blocked checks in the invoking agent's report. Use [validation evidence](references/validation-evidence.md).

For infrastructure work, use the synthetic fixture and container checks in `language-integration`. Keep the invoking agent's edit scope and report actual execution evidence. A failed or unexecuted mandatory check blocks complete validation.
