---
name: language-integration
description: Set up a language for an AoC edition, from its development toolchain to the production webserver.
---

# Edition setup

1. Resolve LANGUAGE and YEAR using [setup and handoff](references/setup-and-handoff.md). Inspect the registry, any existing profiles and solver, relevant runners, Docker and CI. Record the setup checkpoint before making changes.
2. Follow the [solver and webserver contract](references/solver-and-webserver.md) to register the edition and integrate the shared solver, edition toolchain and production runtime. Preserve existing editions.
3. Load `aoc-testing` and use the integration checks in the contract. Record exact versions and evidence under `runs/infrastructure/`.
4. Delegate independent review to Reviewer with `infrastructure-review`. Revalidate affected checks after corrections. Record the operator handoff in the existing `run.md` and return the reviewed artifacts and facts for Writer. Follow the [handoff](references/setup-and-handoff.md).

If permissions, tools, review or an operator decision block setup, record the prerequisite and exact retry command when writes are permitted. Hand reviewed changes to the operator for publication.
