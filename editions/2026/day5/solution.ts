import {Solver} from "../../../solvers/ts_solver.mts";

type FnN<Args extends unknown[], R> = (...args: Args) => R;

export class Solution extends Solver {

    private static readonly MAX_DIGITS = 4;

    constructor(inputData?: string) {
        super(inputData);
    }

    parseInput(rawInput: string): Map<string, FnN<number[], number>> {
        const buttons = rawInput.trim().split(/\s+/).filter(Boolean);
        const buttonsFn = new Map<string, FnN<number[], number>>();
        for (const button of buttons) {
            const content = button.slice(1, -1);
            let rawFn: ((curr: number) => number) | undefined;
            if (content === "oct") {
                rawFn = (curr) => Number(curr.toString(8));
            } else if (content === "bksp") {
                rawFn = (curr) => Math.trunc(curr / 10) || 0;
            } else if (content.includes("->")) {
                const [from, to] = content.split("->");
                rawFn = (curr) => Number(String(curr).replaceAll(from, to));
            } else if (content.startsWith("*")) {
                const factor = Number(content.slice(1));
                rawFn = (curr) => curr * factor;
            } else if (content.startsWith("/")) {
                const divisor = Number(content.slice(1));
                rawFn = (curr) => Math.floor(curr / divisor);
            } else {
                const digit = Number(content);
                rawFn = (curr) => (curr === 0 ? digit : curr * 10 + digit);
            }
            buttonsFn.set(content, this.withDigitLimit(rawFn));
        }
        return buttonsFn;
    }

    solveFirstPart(handlers: Map<string, FnN<number[], number>>): string {
        return this.reachable(handlers, 3);
    }

    solveSecondPart(handlers: Map<string, FnN<number[], number>>): string {
        return this.reachable(handlers);
    }

    private digitCount(n: number): number {
        return Math.trunc(Math.abs(n)).toString().length;
    }

    private withDigitLimit(fn: (curr: number) => number): FnN<number[], number> {
        return (curr: number) => {
            const next = fn(curr);
            if (!Number.isFinite(next) || this.digitCount(next) > Solution.MAX_DIGITS) {
                return curr;
            }
            return next;
        };
    }

    private reachable(handlers: Map<string, FnN<number[], number>>, maxPresses: number = Infinity, initialValue = 0): string {
        if (maxPresses < 0) {
            return "0";
        }
        const visited = new Set<number>([initialValue]);
        let frontier = new Set<number>([initialValue]);
        const fns = Array.from(handlers.values());
        let steps = 0;
        while (frontier.size > 0 && steps < maxPresses) {
            const nextFrontier = new Set<number>();
            for (const val of frontier) {
                for (const fn of fns) {
                    const nextVal = fn(val);
                    if (!visited.has(nextVal)) {
                        visited.add(nextVal);
                        nextFrontier.add(nextVal);
                    }
                }
            }
            frontier = nextFrontier;
            steps++;
        }
        let total = 0;
        for (const val of visited) {
            total += val;
        }
        return String(total);
    }

}

function main(): void {
    const solution = new Solution();
    solution.run();
}
