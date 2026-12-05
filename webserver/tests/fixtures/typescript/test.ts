import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const solver = fileURLToPath(new URL("../../../solvers/ts_solver.mts", import.meta.url));
const results = { 1: "7", 2: "10" } as const;
const cases = [[1], [2], [1, 2]] as const;

for (const parts of cases) {
    test(`CLI: ${parts.length === 2 ? "both parts" : `Part ${parts[0]}`}`, () => {
        const args = [solver, "--year", "2026", "--day", "25"];
        if (parts.length === 1) args.push("--part", String(parts[0]));
        const run = spawnSync(process.execPath, args, { input: "2\r\n5\r\n", encoding: "utf8" });
        assert.ifError(run.error);
        assert.equal(run.status, 0, run.stderr);
        assert.equal(run.stderr, "");

        const lines = run.stdout.split("\n");
        assert.equal(lines.pop(), "");
        assert.equal(lines.length, 3 * parts.length);
        for (const [index, part] of parts.entries()) {
            assert.equal(lines[3 * index], `------------- Part ${part} -------------`);
            assert.match(lines[3 * index + 1], /^Execution Time: \d+(?:\.\d+)? ms$/);
            assert.equal(lines[3 * index + 2], results[part]);
        }
    });
}
