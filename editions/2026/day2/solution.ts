import { Solver } from "../../../solvers/ts_solver.mts";

export class Solution extends Solver {

    private static readonly WAYPOINT_PATTERN = "roygbv";
    private static readonly STARTING_POINT = "r";
    private static readonly DISTANCE_MATRIX: readonly (readonly number[])[] =
        Solution.buildDistanceMatrix(Solution.WAYPOINT_PATTERN);

    private static buildDistanceMatrix(pattern: string): number[][] {
        const len = pattern.length;
        const matrix: number[][] = Array.from(
            { length: len },
            () => Array<number>(len).fill(0)
        );
        for (let fromIdx = 0; fromIdx < len; fromIdx++) {
            for (let toIdx = 0; toIdx < len; toIdx++) {
                const rawStep = (((toIdx - fromIdx) % len) + len) % len;
                matrix[fromIdx][toIdx] = rawStep === 0 ? len : rawStep;
            }
        }
        return matrix;
    }

    constructor(inputData?: string) {
        super(inputData);
    }

    parseInput(robotProgram: string): [string, Map<string, number>] {
        const instructionCounts = new Map<string, number>();
        for (const instruction of robotProgram) {
            instructionCounts.set(instruction, (instructionCounts.get(instruction) ?? 0) + 1);
        }
        return [robotProgram, instructionCounts];
    }

    solveFirstPart(parsedInput: [string, Map<string, number>]): string {
        let robotProgram = parsedInput[0];
        let totalDistance = 0;
        let currentIdx = Solution.WAYPOINT_PATTERN.indexOf(Solution.STARTING_POINT);
        for (let i = 0; i < robotProgram.length; i++) {
            const targetIdx = Solution.WAYPOINT_PATTERN.indexOf(robotProgram[i]);
            totalDistance += Solution.DISTANCE_MATRIX[currentIdx][targetIdx];
            currentIdx = targetIdx;
        }
        return String(totalDistance);
    }

    solveSecondPart(parsedInput: [string, Map<string, number>]): string {
        let robotProgram = parsedInput[0];
        let instructionCounts = parsedInput[1];
        let totalDistance = 0;
        let currentIdx = Solution.WAYPOINT_PATTERN.indexOf(Solution.STARTING_POINT);

        for (let step = 0; step < robotProgram.length; step++) {
            let bestInstruction: string | null = null;
            let bestTargetIdx = -1;
            let bestDistance = -1;
            for (const [instruction, count] of instructionCounts) {
                if (count <= 0) {
                    continue;
                }
                const candidateIdx = Solution.WAYPOINT_PATTERN.indexOf(instruction);
                const dist = Solution.DISTANCE_MATRIX[currentIdx][candidateIdx];
                if (dist > bestDistance) {
                    bestDistance = dist;
                    bestInstruction = instruction;
                    bestTargetIdx = candidateIdx;
                }
            }
            if (bestInstruction === null) {
                break;
            }
            instructionCounts.set(bestInstruction, instructionCounts.get(bestInstruction)! - 1);
            totalDistance += bestDistance;
            currentIdx = bestTargetIdx;
        }
        return String(totalDistance);
    }

}

function main(): void {
    const solution = new Solution();
    solution.run();
}
