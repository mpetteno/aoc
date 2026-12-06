import {Solver} from "../../../solvers/ts_solver.mts";

type Coord = {x: number; y: number};
type GridPos = {r: number; c: number};
type Graph = Map<string, Set<string>>;
type Anchor = {grid: GridPos; world: Coord};

export class Solution extends Solver {

    constructor(inputData?: string) {
        super(inputData);
    }

    parseInput(rawInput: string): Graph {
        const adj: Graph = new Map();

        const addEdge = (u: string, v: string) => {
            if (!adj.has(u)) adj.set(u, new Set());
            if (!adj.has(v)) adj.set(v, new Set());
            adj.get(u)!.add(v);
            adj.get(v)!.add(u);
        };

        for (const line of rawInput.trim().split(/\r?\n/)) {
            if (!line.trim()) continue;
            const [left, right] = line.split("-");
            const src = left.trim();
            for (const dst of right.split(",")) {
                addEdge(src, dst.trim());
            }
        }
        return adj;
    }

    solveFirstPart(lightGraph: Graph): string {
        const n = this.getGridSize(lightGraph);
        const targetDist = n - 1;
        const corners = this.findCorners(lightGraph);
        const cornerDists = corners.map(
            (corner) => this.getDistancesFrom(lightGraph, corner)
        );
        for (const node of lightGraph.keys()) {
            if (cornerDists.every((dMap) => dMap.get(node) === targetDist)) {
                return node;
            }
        }
        return "Middle node not found";
    }

    solveSecondPart(lightGraph: Graph): string {
        const posMap = this.buildGrid(lightGraph);
        const anchors: [Anchor, Anchor, Anchor] = [
            {grid: this.requirePos(posMap, "1"), world: {x: 47, y: 30}},
            {grid: this.requirePos(posMap, "2"), world: {x: 29, y: 59}},
            {grid: this.requirePos(posMap, "3"), world: {x: 56, y: 35}},
        ];
        const target = this.requirePos(posMap, "2026");
        const mapped = this.mapGridToWorld(anchors, target);
        return `${Math.round(mapped.x)},${Math.round(mapped.y)}`;
    }

    private getGridSize(lightGraph: Graph): number {
        return Math.round(Math.sqrt(lightGraph.size));
    }

    private findCorners(lightGraph: Graph): string[] {
        return [...lightGraph.entries()]
            .filter(([, neighbors]) => neighbors.size === 2)
            .map(([id]) => id);
    }

    private getDistancesFrom(lightGraph: Graph, start: string): Map<string, number> {
        const dist = new Map<string, number>([[start, 0]]);
        const queue = [start];
        for (let i = 0; i < queue.length; i++) {
            const curr = queue[i];
            const nextDist = dist.get(curr)! + 1;
            for (const next of lightGraph.get(curr)!) {
                if (!dist.has(next)) {
                    dist.set(next, nextDist);
                    queue.push(next);
                }
            }
        }
        return dist;
    }

    private requirePos(posMap: Map<string, GridPos>, nodeId: string): GridPos {
        const pos = posMap.get(nodeId);
        if (!pos) {
            throw new Error(`Node "${nodeId}" not found in grid`);
        }
        return pos;
    }

    private mapGridToWorld(
        [a1, a2, a3]: [
            {grid: GridPos; world: Coord},
            {grid: GridPos; world: Coord},
            {grid: GridPos; world: Coord},
        ],
        target: GridPos,
    ): Coord {
        const dr1 = a2.grid.r - a1.grid.r;
        const dc1 = a2.grid.c - a1.grid.c;
        const dx1 = a2.world.x - a1.world.x;
        const dy1 = a2.world.y - a1.world.y;

        const dr2 = a3.grid.r - a1.grid.r;
        const dc2 = a3.grid.c - a1.grid.c;
        const dx2 = a3.world.x - a1.world.x;
        const dy2 = a3.world.y - a1.world.y;

        const det = dr1 * dc2 - dr2 * dc1;
        if (det === 0) {
            throw new Error("Anchor lights 1, 2, and 3 are collinear");
        }

        const a = (dx1 * dc2 - dx2 * dc1) / det;
        const b = (dr1 * dx2 - dr2 * dx1) / det;
        const d = (dy1 * dc2 - dy2 * dc1) / det;
        const e = (dr1 * dy2 - dr2 * dy1) / det;

        const dr = target.r - a1.grid.r;
        const dc = target.c - a1.grid.c;

        return {
            x: a1.world.x + a * dr + b * dc,
            y: a1.world.y + d * dr + e * dc,
        };
    }

    private buildGrid(lightGraph: Graph): Map<string, GridPos> {
        const n = this.getGridSize(lightGraph);
        const grid: string[][] = Array.from({length: n}, () => Array(n).fill(""));
        const visited = new Set<string>();

        const startCorner = this.findCorners(lightGraph)[0];
        if (!startCorner) {
            throw new Error("No corner node found");
        }

        const [rightNeighbor, downNeighbor] = [...lightGraph.get(startCorner)!];
        grid[0][0] = startCorner;
        grid[0][1] = rightNeighbor;
        grid[1][0] = downNeighbor;
        visited.add(startCorner);
        visited.add(rightNeighbor);
        visited.add(downNeighbor);

        for (let c = 1; c < n - 1; c++) {
            const curr = grid[0][c];
            const next = [...lightGraph.get(curr)!].find(
                (nb) => !visited.has(nb) && lightGraph.get(nb)!.size <= 3,
            )!;
            grid[0][c + 1] = next;
            visited.add(next);
        }

        for (let r = 1; r < n; r++) {
            for (let c = 0; c < n; c++) {
                if (grid[r][c]) continue;
                const above = grid[r - 1][c];
                const below = [...lightGraph.get(above)!].find((nb) => !visited.has(nb))!;
                grid[r][c] = below;
                visited.add(below);
            }
        }

        const posMap = new Map<string, GridPos>();
        for (let r = 0; r < n; r++) {
            for (let c = 0; c < n; c++) {
                posMap.set(grid[r][c], {r, c});
            }
        }
        return posMap;
    }
}

function main(): void {
    const solution = new Solution();
    solution.run();
}
