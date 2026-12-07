import {Solver} from "../../../solvers/ts_solver.mts";

type Coord = [x: number, y: number];

type RawRule =
    | { kind: "at"; name: string; x: number; y: number }
    | { kind: "offset"; name: string; dx: number; dy: number; from: string }
    | { kind: "between"; name: string; a: string; b: string };

export class Solution extends Solver {

    private static AT_RE = /^([A-Z]+) is at (-?\d+),(-?\d+)$/;
    private static OFFSET_RE = /^([A-Z]+) is ([+-]?\d+),([+-]?\d+) from ([A-Z]+)$/;
    private static BETWEEN_RE = /^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$/;

    constructor(inputData?: string) {
        super(inputData);
    }

    parseInput(rawInput: string): RawRule[] {
        const rules: RawRule[] = [];
        for (const rawLine of rawInput.split(/\r?\n/)) {
            const line = rawLine.trim();
            if (!line) continue;
            let match: RegExpMatchArray | null;
            if ((match = line.match(Solution.AT_RE))) {
                const [, name, x, y] = match;
                rules.push({ kind: "at", name, x: Number(x), y: Number(y) });
            } else if ((match = line.match(Solution.OFFSET_RE))) {
                const [, name, dx, dy, from] = match;
                rules.push({kind: "offset", name, dx: Number(dx), dy: Number(dy), from});
            } else if ((match = line.match(Solution.BETWEEN_RE))) {
                const [, name, a, b] = match;
                rules.push({ kind: "between", name, a, b });
            } else {
                throw new Error(`Unrecognized instruction: "${line}"`);
            }
        }
        return rules;
    }

    solveFirstPart(rules: RawRule[]): string {
        const [x, y] = this.resolveTarget(rules, "SHOVEL");
        return `${x},${y}`;
    }

    solveSecondPart(rules: RawRule[]): string {
        const x = this.solveAxis(rules, "x", "X");
        const y = this.solveAxis(rules, "y", "X");
        return `${x},${y}`;
    }

    private resolveTarget(rules: RawRule[], targetName: string): Coord {
        const byName = new Map<string, RawRule>();
        for (const rule of rules) {
            byName.set(rule.name, rule);
        }
        const memo = new Map<string, Coord>();
        const visited = new Set<string>();
        const resolve = (name: string): Coord => {
            const cached = memo.get(name);
            if (cached) return cached;
            const rule = byName.get(name);
            if (!rule) {
                throw new Error(`Unknown location: "${name}"`);
            }
            if (rule.kind === "at") {
                const coord: Coord = [rule.x, rule.y];
                memo.set(name, coord);
                return coord;
            }
            if (visited.has(name)) {
                throw new Error(`Cycle detected while resolving "${name}"`);
            }
            visited.add(name);
            let coord: Coord;
            if (rule.kind === "offset") {
                const [px, py] = resolve(rule.from);
                coord = [px + rule.dx, py + rule.dy];
            } else {
                const [x1, y1] = resolve(rule.a);
                const [x2, y2] = resolve(rule.b);
                coord = [Math.trunc((x1 + x2) / 2), Math.trunc((y1 + y2) / 2)];
            }
            visited.delete(name);
            memo.set(name, coord);
            return coord;
        };
        return resolve(targetName);
    }

    private solveAxis(rules: RawRule[], axis: "x" | "y", targetName: string): number {
        const varIndex = new Map<string, number>();
        const getIdx = (name: string): number => {
            let idx = varIndex.get(name);
            if (idx === undefined) {
                idx = varIndex.size;
                varIndex.set(name, idx);
            }
            return idx;
        };
        const equations: Array<{ coeffs: Map<number, number>; rhs: number }> = [];
        for (const r of rules) {
            const coeffs = new Map<number, number>();
            const addTerm = (name: string, weight: number) => {
                const idx = getIdx(name);
                coeffs.set(idx, (coeffs.get(idx) ?? 0) + weight);
            };
            if (r.kind === "at") {
                addTerm(r.name, 1);
                equations.push({ coeffs, rhs: axis === "x" ? r.x : r.y });
            } else if (r.kind === "offset") {
                addTerm(r.name, 1);
                addTerm(r.from, -1);
                equations.push({ coeffs, rhs: axis === "x" ? r.dx : r.dy });
            } else {
                addTerm(r.name, 2);
                addTerm(r.a, -1);
                addTerm(r.b, -1);
                equations.push({ coeffs, rhs: 0 });
            }
        }
        const nVars = varIndex.size;
        const targetIdx = varIndex.get(targetName);
        if (targetIdx === undefined) {
            throw new Error(`Variable "${targetName}" never appears in any rule.`);
        }
        const matrix: number[][] = equations.map(({ coeffs, rhs }) => {
            const row = new Array<number>(nVars + 1).fill(0);
            for (const [col, val] of coeffs) {
                row[col] += val;
            }
            row[nVars] = rhs;
            return row;
        });
        let pivotRow = 0;
        for (let col = 0; col < nVars && pivotRow < matrix.length; col++) {
            let best = pivotRow;
            for (let r = pivotRow + 1; r < matrix.length; r++) {
                if (Math.abs(matrix[r][col]) > Math.abs(matrix[best][col])) {
                    best = r;
                }
            }
            if (Math.abs(matrix[best][col]) < 1e-9) continue;
            [matrix[pivotRow], matrix[best]] = [matrix[best], matrix[pivotRow]];
            const pivotVal = matrix[pivotRow][col];
            for (let c = col; c <= nVars; c++) {
                matrix[pivotRow][c] /= pivotVal;
            }
            for (let r = 0; r < matrix.length; r++) {
                if (r === pivotRow) continue;
                const factor = matrix[r][col];
                if (Math.abs(factor) < 1e-9) continue;
                for (let c = col; c <= nVars; c++) {
                    matrix[r][c] -= factor * matrix[pivotRow][c];
                }
            }
            pivotRow++;
        }
        for (const row of matrix) {
            if (Math.abs(row[targetIdx] - 1) < 1e-7) {
                const hasOtherNonZero = row.some(
                    (val, idx) => idx !== targetIdx && idx < nVars && Math.abs(val) > 1e-7,
                );
                if (!hasOtherNonZero) {
                    return Math.round(row[nVars]);
                }
            }
        }
        throw new Error(`Could not uniquely determine "${targetName}" on axis "${axis}".`);
    }

}

function main(): void {
    const solution = new Solution();
    solution.run();
}
