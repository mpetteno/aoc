// @ts-ignore
import { Solver } from "../../../solvers/ts_solver.mts";

// Synthetic fixture, mounted or copied only into validation environments.
export class Solution extends Solver {
    constructor(inputData: string) {
        super(inputData);
    }

    parseInput(rawInput: string): number[] {
        return rawInput.trim().split(/\r?\n/).map(Number);
    }

    solveFirstPart(values: number[]): string {
        return String(values.reduce((sum, value) => sum + value, 0));
    }

    solveSecondPart(values: number[]): string {
        return String(values.reduce((product, value) => product * value, 1));
    }
}
