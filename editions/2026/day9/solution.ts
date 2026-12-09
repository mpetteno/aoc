import { Solver } from "../../../solvers/ts_solver.mts";

type Move = [dx: number, dy: number];
type Direction = "up" | "down" | "left" | "right";
type PipeTile = "|" | "-" | "F" | "7" | "L" | "J";
type CandidateGrid = PipeTile[][][];

interface GridData {
    rows: number;
    cols: number;
    grid: string[][];
}

interface PropagationResult {
    valid: boolean;
    changed: boolean;
}

export class Solution extends Solver {

    private static readonly DIRECTIONS: Record<Direction, Move> = {
        up: [-1, 0],
        down: [1, 0],
        left: [0, -1],
        right: [0, 1],
    };

    private static readonly ALL_DIRECTIONS: readonly Direction[] = [
        "up",
        "down",
        "left",
        "right",
    ];

    private static readonly OPPOSITE: Record<Direction, Direction> = {
        up: "down",
        down: "up",
        left: "right",
        right: "left",
    };

    private static readonly PIPE_CONNECTIONS: Record<PipeTile, readonly Direction[]> = {
        "|": ["up", "down"],
        "-": ["left", "right"],
        "F": ["down", "right"],
        "7": ["down", "left"],
        "L": ["up", "right"],
        "J": ["up", "left"],
    };

    private static readonly ALL_PIPES: readonly PipeTile[] = [
        "|",
        "-",
        "F",
        "7",
        "L",
        "J",
    ];

    private static readonly BASE_TIME: Record<PipeTile, number> = {
        "|": 2,
        "-": 3,
        "F": 5,
        "7": 7,
        "L": 11,
        "J": 13,
    };

    constructor(inputData?: string) {
        super(inputData);
    }

    parseInput(rawInput: string): GridData {
        const lines = rawInput.trim().split(/\r?\n/);
        const grid = lines.map((line) => line.split(""));
        return {
            rows: grid.length,
            cols: grid[0]?.length ?? 0,
            grid,
        };
    }

    solveFirstPart(wordPassParams: GridData): string {
        const candidates = this.createCandidateGrid(wordPassParams);
        this.propagateUntilFixedPoint(candidates);
        return this.calculateTotalPrintTime(candidates).toString();
    }

    solveSecondPart(wordPassParams: GridData): string {
        const candidates = this.createCandidateGrid(wordPassParams);
        const targetLoopLength = this.countTraceCells(wordPassParams.grid);
        const solvedGrid = this.solveLoop(candidates, targetLoopLength);
        if (!solvedGrid) {
            throw new Error("No valid single-loop mainboard configuration found.");
        }
        return this.calculateTotalPrintTime(solvedGrid).toString();
    }

    // --- Grid & Domain Helpers ---
    private createCandidateGrid({ rows, cols, grid }: GridData): CandidateGrid {
        return Array.from({ length: rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => {
                const cell = grid[r][c];
                if (cell === "#") return [];
                if (cell === ".") return [...Solution.ALL_PIPES];
                return [cell as PipeTile];
            })
        );
    }

    private countTraceCells(grid: string[][]): number {
        let count = 0;
        for (const row of grid) {
            for (const cell of row) {
                if (cell !== "#") count++;
            }
        }
        return count;
    }

    private isInBounds(r: number, c: number, rows: number, cols: number): boolean {
        return r >= 0 && r < rows && c >= 0 && c < cols;
    }

    private pipeConnects(pipe: PipeTile, dir: Direction): boolean {
        return Solution.PIPE_CONNECTIONS[pipe].includes(dir);
    }

    private cloneGrid(candidates: CandidateGrid): CandidateGrid {
        return candidates.map((row) => row.map((cell) => [...cell]));
    }

    private getTilePrintTime(pipe: PipeTile, row: number, col: number): number {
        const positionFactor = 1 + row + 1000 * col;
        return Solution.BASE_TIME[pipe] * positionFactor;
    }

    private calculateTotalPrintTime(candidates: CandidateGrid): number {
        let total = 0;
        for (let r = 0; r < candidates.length; r++) {
            for (let c = 0; c < candidates[r].length; c++) {
                const cell = candidates[r][c];
                if (cell.length === 1) {
                    total += this.getTilePrintTime(cell[0], r, c);
                }
            }
        }
        return total;
    }

    // --- Constraint Propagation ---
    private propagateUntilFixedPoint(candidates: CandidateGrid): boolean {
        while (true) {
            const { valid, changed } = this.propagatePass(candidates);
            if (!valid) return false;
            if (!changed) return true;
        }
    }

    private propagatePass(candidates: CandidateGrid): PropagationResult {
        const rows = candidates.length;
        const cols = candidates[0]?.length ?? 0;
        let changed = false;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const current = candidates[r][c];
                if (current.length === 0) continue; // Obstruction '#'
                const { requiredDirs, forbiddenDirs } = this.getDirectionalConstraints(
                    candidates,
                    r,
                    c,
                    rows,
                    cols
                );
                const remaining = current.filter((pipe) => {
                    for (const req of requiredDirs) {
                        if (!this.pipeConnects(pipe, req)) return false;
                    }
                    for (const forb of forbiddenDirs) {
                        if (this.pipeConnects(pipe, forb)) return false;
                    }
                    return true;
                });
                if (remaining.length === 0) {
                    return { valid: false, changed };
                }
                if (remaining.length < current.length) {
                    candidates[r][c] = remaining;
                    changed = true;
                }
            }
        }

        return { valid: true, changed };
    }

    private getDirectionalConstraints(
        candidates: CandidateGrid,
        r: number,
        c: number,
        rows: number,
        cols: number
    ): { requiredDirs: Set<Direction>; forbiddenDirs: Set<Direction> } {
        const requiredDirs = new Set<Direction>();
        const forbiddenDirs = new Set<Direction>();
        for (const dir of Solution.ALL_DIRECTIONS) {
            const [dr, dc] = Solution.DIRECTIONS[dir];
            const nr = r + dr;
            const nc = c + dc;
            if (!this.isInBounds(nr, nc, rows, cols)) {
                forbiddenDirs.add(dir);
                continue;
            }
            const neighbor = candidates[nr][nc];
            if (neighbor.length === 0) {
                forbiddenDirs.add(dir);
                continue;
            }
            const opp = Solution.OPPOSITE[dir];
            const canConnect = neighbor.some((p) => this.pipeConnects(p, opp));
            const mustConnect = neighbor.every((p) => this.pipeConnects(p, opp));
            if (mustConnect) {
                requiredDirs.add(dir);
            } else if (!canConnect) {
                forbiddenDirs.add(dir);
            }
        }
        return { requiredDirs, forbiddenDirs };
    }

    // --- Single-Loop Search ---
    private solveLoop(candidates: CandidateGrid, targetLoopLength: number): CandidateGrid | null {
        if (!this.propagateUntilFixedPoint(candidates)) {
            return null;
        }
        if (!this.hasNoPrematureCycles(candidates, targetLoopLength)) {
            return null;
        }
        const nextCell = this.findMostConstrainedCell(candidates);
        if (!nextCell) {
            return this.isSingleCompleteLoop(candidates, targetLoopLength) ? candidates : null;
        }
        const { r, c, options } = nextCell;
        for (const option of options) {
            const branch = this.cloneGrid(candidates);
            branch[r][c] = [option];
            const solution = this.solveLoop(branch, targetLoopLength);
            if (solution) return solution;
        }
        return null;
    }

    private findMostConstrainedCell(
        candidates: CandidateGrid
    ): { r: number; c: number; options: PipeTile[] } | null {
        let best: { r: number; c: number; options: PipeTile[] } | null = null;
        for (let r = 0; r < candidates.length; r++) {
            for (let c = 0; c < candidates[r].length; c++) {
                const options = candidates[r][c];
                if (options.length > 1 && (!best || options.length < best.options.length)) {
                    best = { r, c, options };
                }
            }
        }
        return best;
    }

    private walkResolvedChain(
        candidates: CandidateGrid,
        startR: number,
        startC: number,
        visited: boolean[][]
    ): { length: number; closedLoop: boolean } {
        const rows = candidates.length;
        const cols = candidates[0]?.length ?? 0;
        let currR = startR;
        let currC = startC;
        let prevR = -1;
        let prevC = -1;
        let length = 0;
        while (true) {
            visited[currR][currC] = true;
            length++;
            const pipe = candidates[currR][currC][0];
            let nextR = -1;
            let nextC = -1;
            for (const dir of Solution.PIPE_CONNECTIONS[pipe]) {
                const [dr, dc] = Solution.DIRECTIONS[dir];
                const nr = currR + dr;
                const nc = currC + dc;
                if (nr === prevR && nc === prevC) continue;
                nextR = nr;
                nextC = nc;
                break;
            }
            if (!this.isInBounds(nextR, nextC, rows, cols)) {
                return { length, closedLoop: false };
            }
            if (candidates[nextR][nextC].length !== 1) {
                return { length, closedLoop: false };
            }
            if (nextR === startR && nextC === startC) {
                return { length, closedLoop: true };
            }
            if (visited[nextR][nextC]) {
                return { length, closedLoop: false };
            }
            prevR = currR;
            prevC = currC;
            currR = nextR;
            currC = nextC;
        }
    }

    private hasNoPrematureCycles(candidates: CandidateGrid, targetLoopLength: number): boolean {
        const rows = candidates.length;
        const cols = candidates[0]?.length ?? 0;
        const visited = Array.from({ length: rows }, () => Array<boolean>(cols).fill(false));
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (candidates[r][c].length !== 1 || visited[r][c]) continue;
                const { length, closedLoop } = this.walkResolvedChain(candidates, r, c, visited);
                if (closedLoop && length < targetLoopLength) {
                    return false;
                }
            }
        }
        return true;
    }

    private isSingleCompleteLoop(candidates: CandidateGrid, targetLoopLength: number): boolean {
        const rows = candidates.length;
        const cols = candidates[0]?.length ?? 0;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (candidates[r][c].length === 1) {
                    const visited = Array.from({ length: rows }, () => Array<boolean>(cols).fill(false));
                    const { length, closedLoop } = this.walkResolvedChain(candidates, r, c, visited);
                    return closedLoop && length === targetLoopLength;
                }
            }
        }
        return targetLoopLength === 0;
    }

}

function main(): void {
    const solution = new Solution();
    solution.run();
}
