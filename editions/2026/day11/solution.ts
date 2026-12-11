import { Solver } from "../../../solvers/ts_solver.mts";

type Operator = "add" | "sub_from";
type ConditionOp = "<" | ">";
type Interval = [number, number];

interface Condition {
    op: ConditionOp;
    threshold: number;
}

interface Instruction {
    operator: Operator;
    operand: number;
    condition?: Condition;
}

export class Solution extends Solver {

    private static PI_ITEM_NUMBER: number = 2026;

    constructor(inputData?: string) {
        super(inputData);
    }

    parseInput(rawInput: string): Instruction[] {
        return rawInput
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter((line) => line.length > 0)
            .map((line): Instruction => {
                const [instructionPart, conditionPart] = line.split(" if ");
                let operator: Operator;
                let operand: number;
                if (instructionPart.startsWith("acc = acc + ")) {
                    operator = "add";
                    operand = Number(instructionPart.slice("acc = acc + ".length).trim());
                } else if (instructionPart.startsWith("acc = ")) {
                    const rest = instructionPart.slice("acc = ".length).trim();
                    const suffix = " - acc";
                    if (!rest.endsWith(suffix)) {
                        throw new Error(`Unsupported instruction format: "${line}"`);
                    }
                    operator = "sub_from";
                    operand = Number(rest.slice(0, -suffix.length).trim());
                } else {
                    throw new Error(`Unsupported instruction format: "${line}"`);
                }
                if (Number.isNaN(operand)) {
                    throw new Error(`Invalid operand in instruction: "${line}"`);
                }
                let condition: Condition | undefined;
                if (conditionPart !== undefined) {
                    const match = conditionPart.trim().match(/^acc\s*([<>])\s*(-?\d+)$/);
                    if (!match) {
                        throw new Error(`Unsupported condition format: "${line}"`);
                    }
                    condition = {
                        op: match[1] as ConditionOp,
                        threshold: Number(match[2]),
                    };
                }
                return { operator, operand, condition };
            });
    }

    solveFirstPart(instructions: Instruction[]): string {
        let acc = Solution.PI_ITEM_NUMBER;
        for (const instruction of instructions) {
            acc = this.applyInstruction(acc, instruction);
        }
        return String(acc);
    }

    solveSecondPart(instructions: Instruction[]): string {
        let intervals: Interval[] = [[Solution.PI_ITEM_NUMBER, Solution.PI_ITEM_NUMBER]];
        for (let i = instructions.length - 1; i >= 0; i--) {
            const instruction = instructions[i];
            const nextIntervals: Interval[] = [];
            for (const interval of intervals) {
                if (instruction.condition === undefined) {
                    nextIntervals.push(this.invertOperation(interval, instruction));
                    continue;
                }
                const { trueRange, falseRange } = this.conditionBounds(instruction.condition);
                const executedPreImage = this.intersectIntervals(
                    this.invertOperation(interval, instruction),
                    trueRange,
                );
                if (executedPreImage !== null) {
                    nextIntervals.push(executedPreImage);
                }
                const skippedPreImage = this.intersectIntervals(interval, falseRange);
                if (skippedPreImage !== null) {
                    nextIntervals.push(skippedPreImage);
                }
            }
            intervals = this.mergeIntervals(nextIntervals);
        }
        let totalCount = 0n;
        for (const [lo, hi] of intervals) {
            if (!Number.isSafeInteger(lo) || !Number.isSafeInteger(hi)) {
                throw new Error(`Encountered unsafe or unbounded interval bounds: [${lo}, ${hi}]`);
            }
            totalCount += BigInt(hi) - BigInt(lo) + 1n;
        }
        return totalCount.toString();
    }

    private matchesCondition(value: number, condition: Condition): boolean {
        return condition.op === "<"
            ? value < condition.threshold
            : value > condition.threshold;
    }

    private applyInstruction(acc: number, instruction: Instruction): number {
        if (instruction.condition !== undefined && !this.matchesCondition(acc, instruction.condition)) {
            return acc;
        }

        return instruction.operator === "add"
            ? acc + instruction.operand
            : instruction.operand - acc;
    }

    private intersectIntervals(a: Interval, b: Interval): Interval | null {
        const lo = Math.max(a[0], b[0]);
        const hi = Math.min(a[1], b[1]);
        return lo <= hi ? [lo, hi] : null;
    }

    private mergeIntervals(intervals: Interval[]): Interval[] {
        if (intervals.length === 0) return [];

        const sorted = [...intervals].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        const merged: Interval[] = [sorted[0]];

        for (let i = 1; i < sorted.length; i++) {
            const prev = merged[merged.length - 1];
            const curr = sorted[i];
            if (curr[0] <= prev[1] + 1) {
                prev[1] = Math.max(prev[1], curr[1]);
            } else {
                merged.push([...curr]);
            }
        }

        return merged;
    }

    private invertOperation([lo, hi]: Interval, instruction: Instruction): Interval {
        return instruction.operator === "add"
            ? [lo - instruction.operand, hi - instruction.operand]
            : [instruction.operand - hi, instruction.operand - lo];
    }

    private conditionBounds(condition: Condition): { trueRange: Interval; falseRange: Interval } {
        if (condition.op === "<") {
            return {
                trueRange: [-Infinity, condition.threshold - 1],
                falseRange: [condition.threshold, Infinity],
            };
        }
        return {
            trueRange: [condition.threshold + 1, Infinity],
            falseRange: [-Infinity, condition.threshold],
        };
    }
}

function main(): void {
    const solution = new Solution();
    solution.run();
}
