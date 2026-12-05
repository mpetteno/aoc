import {Solver} from "../../../solvers/ts_solver.mts";

interface TreeCoord {
    r: number;
    c: number;
}

interface ForestMap {
    rowsCount: number;
    colsCount: number;
    rowCols: number[][];
    trees: TreeCoord[];
    treeKeys: Set<string>;
}

export class Solution extends Solver {

    constructor(inputData?: string) {
        super(inputData);
    }

    private toKey(r: number, c: number): string {
        return `${r},${c}`;
    }

    private hasTree(forest: ForestMap, r: number, c: number): boolean {
        if (r < 0 || r >= forest.rowsCount || c < 0 || c >= forest.colsCount) {
            return false;
        }
        return forest.treeKeys.has(this.toKey(r, c));
    }

    parseInput(rawInput: string): ForestMap {
        const rows = rawInput
            .replace(/\r/g, "")
            .split("\n")
            .filter((line) => line.length > 0);
        const rowsCount = rows.length;
        const colsCount = rowsCount > 0 ? rows[0].length : 0;
        const rowCols: number[][] = Array.from({length: rowsCount}, () => []);
        const trees: TreeCoord[] = [];
        const treeKeys = new Set<string>();
        for (let r = 0; r < rowsCount; r++) {
            const currentRow = rows[r];
            for (let c = 0; c < currentRow.length; c++) {
                if (currentRow[c] === "#") {
                    rowCols[r].push(c);
                    trees.push({r, c});
                    treeKeys.add(this.toKey(r, c));
                }
            }
        }

        return {rowsCount, colsCount, rowCols, trees, treeKeys};
    }

    solveFirstPart(forest: ForestMap): string {
        let totalSquares = 0;
        for (let r = 0; r < forest.rowsCount; r++) {
            const cols = forest.rowCols[r];
            for (let i = 0; i < cols.length; i++) {
                for (let j = i + 1; j < cols.length; j++) {
                    const c1 = cols[i];
                    const c2 = cols[j];
                    const d = c2 - c1;
                    const nextRow = r + d;
                    if (this.hasTree(forest, nextRow, c1) && this.hasTree(forest, nextRow, c2)) {
                        totalSquares += 1;
                    }
                }
            }
        }
        return String(totalSquares);
    }

    solveSecondPart(forest: ForestMap): string {
        const {trees} = forest;
        let directedEdgeMatches = 0;
        for (let i = 0; i < trees.length; i++) {
            const a = trees[i];
            for (let j = 0; j < trees.length; j++) {
                if (i === j) continue;
                const b = trees[j];
                const dr = b.r - a.r;
                const dc = b.c - a.c;
                // 90-degree clockwise rotation of (dr, dc) is (dc, -dr)
                const c3r = b.r + dc;
                const c3c = b.c - dr;
                const c4r = a.r + dc;
                const c4c = a.c - dr;
                if (this.hasTree(forest, c3r, c3c) && this.hasTree(forest, c4r, c4c)) {
                    directedEdgeMatches += 1;
                }
            }
        }
        return String(directedEdgeMatches / 4);
    }
}


function main(): void {
    const solution = new Solution();
    solution.run();
}
