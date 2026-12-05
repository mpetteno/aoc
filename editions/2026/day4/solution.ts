import {Solver} from "../../../solvers/ts_solver.mts";

export class Solution extends Solver {

    constructor(inputData?: string) {
        super(inputData);
    }

    parseInput(rawInput: string): string[] {
        return rawInput.split("\n");
    }

    solveFirstPart(barcodes: string[]): string {
        let totalInstructionsCount = 0;
        barcodes.forEach((barcode) => {totalInstructionsCount += this.minInstructions(barcode);})
        return String(totalInstructionsCount);
    }

    solveSecondPart(barcodes: string[]): string {
        let singleBarcode= barcodes.join("");
        return String(this.minInstructions(singleBarcode));
    }

    private minInstructions(barcode: string): number {
        const n = barcode.length;
        for (let k = 1; k <= n; k++) {
            let valid = true;
            for (let offset = 0; offset < k; offset++) {
                let seenColor: string | null = null;
                for (let i = offset; i < n; i += k) {
                    const ch = barcode[i];
                    if (ch !== "?") {
                        if (seenColor === null) {
                            seenColor = ch;
                        } else if (seenColor !== ch) {
                            valid = false;
                            break;
                        }
                    }
                }
                if (!valid) {
                    break;
                }
            }
            if (valid) {
                return k;
            }
        }
        return n;
    }

}

function main(): void {
    const solution = new Solution();
    solution.run();
}
