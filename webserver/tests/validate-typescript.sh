#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SANDBOX="$(mktemp -d)"
trap 'rm -rf "$SANDBOX"' EXIT

mkdir -p "$SANDBOX/solvers" "$SANDBOX/editions/2026"
cp "$ROOT/solvers/ts_solver.mts" "$SANDBOX/solvers/"
cp "$ROOT/editions/2026/"{package.json,package-lock.json,tsconfig.json} "$SANDBOX/editions/2026/"
cd "$SANDBOX/editions/2026"

npm ci
npm run typecheck

# Copy the fixture to the edition-relative path used by the normal tooling.
cp -R "$ROOT/webserver/tests/fixtures/typescript" day25
npm run typecheck
node --test day25/test.ts
npm test
