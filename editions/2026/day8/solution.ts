import {Solver} from "../../../solvers/ts_solver.mts";

type WordPassParams = {
    seed: string;
    pswLength: number;
    pswStartIdx: number;
};

export class Solution extends Solver {

    constructor(inputData?: string) {
        super(inputData);
    }

    parseInput(rawInput: string): WordPassParams {
        const regex = /^(Seed|Password start|Password length):\s*(.*)/gm;
        const parsed: Record<string, string> = {};
        for (const match of rawInput.matchAll(regex)) {
            parsed[match[1]] = match[2].trim();
        }
        return {
            seed: parsed["Seed"],
            pswLength: Number(parsed["Password length"]),
            pswStartIdx: Number(parsed["Password start"]),
        };
    }

    solveFirstPart(wordPassParams: WordPassParams): string {
        let extendedPswSeed: string = wordPassParams.seed;
        let currentStep: number = 1;
        let pswStartIdx = wordPassParams.pswStartIdx - 1
        let pswEndIdx = pswStartIdx + wordPassParams.pswLength;
        while (extendedPswSeed.length < pswEndIdx) {
            let slicedSeed = extendedPswSeed.slice(currentStep - 1, currentStep * 2 - 1);
            let toAppend = [...slicedSeed].reverse().join("");
            extendedPswSeed += toAppend;
            currentStep++;
        }
        return extendedPswSeed.slice(pswStartIdx, pswEndIdx);
    }

    solveSecondPart(wordPassParams: WordPassParams): string {
        const OFFSET = 100_000_000_000_000n;
        const startIdx = BigInt(wordPassParams.pswStartIdx) + OFFSET - 1n; // 0-based
        let result = "";
        for (let i = 0n; i < BigInt(wordPassParams.pswLength); i++) {
            result += this.getCharAt(wordPassParams.seed, startIdx + i);
        }
        return result;
    }

    private getCharAt(seed: string, targetIdx: bigint): string {
        const L0 = BigInt(seed.length);
        // If already inside the initial seed, return directly
        if (targetIdx < L0) {
            return seed[Number(targetIdx)];
        }
        // Find the step N where targetIdx was appended: L0 + (N - 1)*N / 2 <= targetIdx < L0 + N*(N + 1) / 2
        const delta = targetIdx - L0; // >= 0
        // Solve N*(N - 1)/2 <= delta -> N ~ floor((1 + sqrt(1 + 8*delta)) / 2)
        let N = (1n + this.bigIntSqrt(1n + 8n * delta)) / 2n;
        // Adjust N in case of rounding
        while (L0 + ((N - 1n) * N) / 2n > targetIdx) N--;
        while (L0 + (N * (N + 1n)) / 2n <= targetIdx) N++;
        let idx = targetIdx;
        while (idx >= L0) {
            const prevLen = L0 + ((N - 1n) * N) / 2n;
            if (idx >= prevLen) {
                // Offset from start of this step's appended block
                const offsetInBlock = idx - prevLen; // 0 .. N-1
                // Map back to source slice [N-1 .. 2N-2] in reverse
                idx = (N - 1n) + (N - 1n - offsetInBlock);
            }
            N--;
        }
        return seed[Number(idx)];
    }

    private bigIntSqrt(value: bigint): bigint {
        if (value < 2n) return value;
        let x = value;
        let y = (x + 1n) / 2n;
        while (y < x) {
            x = y;
            y = (x + value / x) / 2n;
        }
        return x;
    }

}

function main(): void {
    const solution = new Solution();
    solution.run();
}
