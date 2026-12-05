# Test Design

## Purpose and Configuration
Establish implementation correctness without reproducing defects in expected results. Resolve framework, assertions, filename and dependency policy from edition configuration and actual solver contract. Do not introduce frameworks or dependencies without authorized infrastructure change.

## Test File Placement
Use `editions/YEAR/dayN/` and configured filename. Preserve production discovery; TypeScript uses `test.ts`, not `solution.test.ts`. No historical test files unless explicitly authorized.

## Official Examples and Expected Results
Validate all relevant official examples for available parts, preserving meaningful input formatting. Derive expectations independently through official examples, mathematical reasoning, manual calculation, independently verified small reference algorithms or invariants. Never use implementation under test to generate its own expected results or treat observed personalized answer as verified without support.

## Input Parsing
Test non-trivial parsing: structure, whitespace, separators, ordering, sections, numerical representations and boundaries. No arbitrary malformed inputs unless handling is required.

## Puzzle Part Tests
Verify correct independent results for each available part, no dependency on execution order, consistent repeated execution and absence of mutation that corrupts later execution. Follow actual solver lifecycle.

## Edge Cases
Choose relevant minimal valid inputs, boundaries, duplicates, valid empty collections, repeated states, cycles, unreachable states, negative/large values, tie-breaking and precision. Do not invent out-of-domain requirements. Meaningful coverage over arbitrary counts.

## Reference Algorithms and Property Checks
When useful compare optimized code against simple independent reference implementations on small valid inputs; keep reference code in test scope and avoid shared defective logic. Invariant/generated-input checks should be deterministic, bounded and dependency-policy compliant.

## Regression Tests
Derive minimal valid reproducer, independently determine expected behavior, add authorized regression test, verify original defect detection when practical and verify correction. Preserve meaningful regression coverage; no weakening tests to pass.

## Reviewer Independence
Independently assess expected results and coverage. Add relevant authorized cases; report incorrect expectations with evidence. Do not rely solely on Solver's reasoning.

## Quality
Deterministic, readable, relevant, independently executable, complexity-proportional, edition-compatible and free of unnecessary dependencies. No network, credentials or external services for ordinary tests. Do not modify personalized input. Document non-obvious reasoning in test source; no standalone test documentation.
