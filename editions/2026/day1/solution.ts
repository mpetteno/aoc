import { Solver } from "../../../solvers/ts_solver.mts";

export class Solution extends Solver {

    constructor(inputData?: string) {
        super(inputData);
    }

    parseInput(rawInput: string): number[] {
        return rawInput
            .trim()
            .split(/\r?\n/)
            .filter((line) => line.length > 0)
            .map((line) => Number(line.trim()));
    }

    solveFirstPart(parsedIds: number[]): string {
        return this.solveByCountOrder(parsedIds, "desc");
    }

    solveSecondPart(parsedIds: number[]): string {
        return this.solveByCountOrder(parsedIds, "asc");
    }

    private solveByCountOrder(parsedIds: number[], order: "asc" | "desc"): string {
        const idsCount = new Map<number, number>();
        for (const id of parsedIds) {
            idsCount.set(id, (idsCount.get(id) ?? 0) + 1);
        }
        const direction = order === "asc" ? 1 : -1;
        const product = [...idsCount.entries()]
            .sort(([, countA], [, countB]) => direction * (countA - countB))
            .slice(0, 3)
            .map(([key]) => key)
            .reduce((acc, key) => acc * key, 1);
        return String(product);
    }
}

function main(): void {
    const solution = new Solution();
    solution.run();
}
