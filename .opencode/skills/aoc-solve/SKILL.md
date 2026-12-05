---
name: aoc-solve
description: Implement or revise available AoC parts against the selected edition's shared solver.
---

# Solution implementation

1. Verify official requirements, part availability, edition policy and the actual shared solver contract. Report missing infrastructure to the workflow.
2. Implement the available parts in the selected solution. Keep the parts deterministic and independently executable. Use [implementation](references/implementation.md) for loader and CLI compatibility, and [algorithm design](references/algorithm-design.md) for nontrivial design choices.
3. Document the approach in source and record implementation facts in `solution-report.md` under the daily run. Follow [documentation](references/documentation.md).

Return implemented parts, source and report paths, limitations and validation prerequisites. Testing uses `aoc-testing`. For revisions, apply the requested correction, update affected documentation and return for revalidation.
