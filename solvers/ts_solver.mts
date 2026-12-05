import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { performance } from "node:perf_hooks";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export abstract class Solver {
    protected readonly inputData: string;

    protected constructor(inputData?: string) {
        this.inputData = inputData ?? readFileSync("input.txt", "utf8");
    }

    abstract parseInput(rawInput: string): any;

    abstract solveFirstPart(parsed: any): string;

    abstract solveSecondPart(parsed: any): string;

    private runPart(label: string, solve: () => string): void {
        console.log(`------------- ${label} -------------`);

        const start = performance.now();
        const result = solve();
        const elapsed = performance.now() - start;

        console.log(`Execution Time: ${elapsed.toFixed(9)} ms`);
        console.log(result);
    }

    run(part?: number): void {
        const parsed = this.parseInput(this.inputData);

        switch (part) {
            case 1:
                this.runPart("Part 1", () => this.solveFirstPart(parsed));
                break;
            case 2:
                this.runPart("Part 2", () => this.solveSecondPart(parsed));
                break;
            case undefined:
                this.runPart("Part 1", () => this.solveFirstPart(parsed));
                this.runPart("Part 2", () => this.solveSecondPart(parsed));
                break;
            default:
                throw new Error("Invalid part specified. " + "Use 1, 2, or omit for both.");
        }
    }
}

async function main(): Promise<void> {
    const { values } = parseArgs({
        options: {
            year: { type: "string" },
            day: { type: "string" },
            part: { type: "string" }
        }
    });
    const { year, day, part } = values;

    if (!year || !day) {
        throw new Error("--year and --day are required");
    }

    if (!/^\d{4}$/.test(year) || !/^\d{1,2}$/.test(day) || Number(day) < 1 || Number(day) > 25) {
        throw new Error("Invalid year/day");
    }

    if (part !== undefined && !["1", "2"].includes(part)) {
        throw new Error("Invalid part");
    }

    const inputData = readFileSync(0, "utf8");
    const solverDir = dirname(fileURLToPath(import.meta.url));
    const modulePath = resolve(solverDir, "..", "editions", year, `day${day}`, "solution.ts");
    const module = await import(pathToFileURL(modulePath).href);
    if (typeof module.Solution !== "function") {
        throw new Error(`Solution class not found: ${modulePath}`);
    }
    const solver = new module.Solution(inputData);
    if (!(solver instanceof Solver)) {
        throw new Error("Invalid Solution class");
    }

    solver.run(part === undefined ? undefined : Number(part));
}

const isMain = process.argv[1] !== undefined && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
    main().catch((error: unknown) => {
        console.error(error);
        process.exitCode = 1;
    });
}
