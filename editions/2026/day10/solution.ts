import { Solver } from "../../../solvers/ts_solver.mts";

interface RegionData {
    rows: number;
    cols: number;
    blocked: boolean[];
    isShelter: boolean[];
    shelters: number[];
    initialRobotsPos: number[];
}

type Direction = "U" | "D" | "L" | "R";

interface SearchNode {
    f: number;
    g: number;
    h: number;
    state: number[];
}

type ExpandStrategy = (state: number[], region: RegionData) => number[][];
type HeuristicStrategy = (
    state: number[],
    region: RegionData,
    shelterDist: number[][],
    cache: Map<string, number>
) => number;

class MinHeap<T extends { f: number; h: number; g: number }> {
    private heap: T[] = [];

    get size(): number {
        return this.heap.length;
    }

    push(item: T): void {
        this.heap.push(item);
        this.bubbleUp(this.heap.length - 1);
    }

    pop(): T | undefined {
        if (this.heap.length === 0) {
            return undefined;
        }
        const top = this.heap[0]!;
        const last = this.heap.pop()!;
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this.bubbleDown(0);
        }
        return top;
    }

    private bubbleUp(index: number): void {
        while (index > 0) {
            const parentIndex = (index - 1) >> 1;
            if (this.compare(this.heap[index]!, this.heap[parentIndex]!) < 0) {
                [this.heap[index], this.heap[parentIndex]] = [
                    this.heap[parentIndex]!,
                    this.heap[index]!,
                ];
                index = parentIndex;
            } else {
                break;
            }
        }
    }

    private bubbleDown(index: number): void {
        const length = this.heap.length;
        while (true) {
            const left = (index << 1) + 1;
            const right = left + 1;
            let smallest = index;

            if (left < length && this.compare(this.heap[left]!, this.heap[smallest]!) < 0) {
                smallest = left;
            }
            if (right < length && this.compare(this.heap[right]!, this.heap[smallest]!) < 0) {
                smallest = right;
            }
            if (smallest !== index) {
                [this.heap[index], this.heap[smallest]] = [
                    this.heap[smallest]!,
                    this.heap[index]!,
                ];
                index = smallest;
            } else {
                break;
            }
        }
    }

    private compare(a: T, b: T): number {
        if (a.f !== b.f) return a.f - b.f;
        if (a.h !== b.h) return a.h - b.h;
        return a.g - b.g;
    }
}

export class Solution extends Solver {

    private static readonly DIRECTIONS: Direction[] = ["U", "D", "L", "R"];

    constructor(inputData?: string) {
        super(inputData);
    }

    parseInput(rawInput: string): RegionData[] {
        let rawRegions = rawInput.split(/\n\s*\n/);
        let regionsData: RegionData[] = [];
        rawRegions.forEach(rawRegion => {
            let rows = rawRegion.trim().split(/\r?\n/);
            let rowsCount = rows.length;
            let colsCount = rows[0]!.length;
            let totalCells = rowsCount * colsCount;
            let regionData: RegionData = {
                rows: rowsCount,
                cols: colsCount,
                initialRobotsPos: [],
                shelters: [],
                blocked: new Array<boolean>(totalCells).fill(false),
                isShelter: new Array<boolean>(totalCells).fill(false)
            }
            for (let r = 0; r < rowsCount; r++) {
                const rowStr = rows[r]!;
                for (let c = 0; c < colsCount; c++) {
                    let currentChar = rowStr[c];
                    let flattenIdx = r * colsCount + c;
                    switch (currentChar) {
                        case "#":
                            regionData.blocked[flattenIdx] = true;
                            break;
                        case "S":
                            regionData.isShelter[flattenIdx] = true;
                            regionData.shelters.push(flattenIdx);
                            break;
                        case "@":
                            regionData.initialRobotsPos.push(flattenIdx);
                            break;
                        case "." :
                        default:
                            break;
                    }
                }
            }
            regionsData.push(regionData);
        })
        return regionsData;
    }

    solveFirstPart(regionsData: RegionData[]): string {
        return this.multiplyRegionResults(regionsData, (region) =>
            this.searchMinInstructions(region, this.expandSingleRobotMoves, this.matchingHeuristic)
        );
    }

    solveSecondPart(regionsData: RegionData[]): string {
        return this.multiplyRegionResults(regionsData, (region) =>
            this.searchMinInstructions(region, this.expandBroadcastMoves, this.broadcastHeuristic)
        );
    }

    private stateKey(state: number[]): string {
        return state.join(",");
    }

    private validNeighbors(idx: number, rows: number, cols: number): number[] {
        const neighbors: number[] = [];
        const total = rows * cols;
        if (idx >= cols) neighbors.push(idx - cols);
        if (idx + cols < total) neighbors.push(idx + cols);
        if (idx % cols > 0) neighbors.push(idx - 1);
        if (idx % cols < cols - 1) neighbors.push(idx + 1);
        return neighbors;
    }

    private computeAllShelterDistances(region: RegionData): number[][] {
        const m = region.shelters.length;
        const totalCells = region.rows * region.cols;
        const dist: number[][] = Array.from({ length: m }, () =>
            new Array<number>(totalCells).fill(Number.POSITIVE_INFINITY)
        );

        for (let sIdx = 0; sIdx < m; sIdx++) {
            const startCell = region.shelters[sIdx]!;
            dist[sIdx]![startCell] = 0;

            const queue: number[] = [startCell];
            let head = 0;

            while (head < queue.length) {
                const curr = queue[head++]!;
                const currDist = dist[sIdx]![curr]!;

                for (const nxt of this.validNeighbors(curr, region.rows, region.cols)) {
                    if (!region.blocked[nxt] && dist[sIdx]![nxt] === Number.POSITIVE_INFINITY) {
                        dist[sIdx]![nxt] = currDist + 1;
                        queue.push(nxt);
                    }
                }
            }
        }

        return dist;
    }

    private isAllOnShelters(state: number[], region: RegionData): boolean {
        for (const pos of state) {
            if (!region.isShelter[pos]) {
                return false;
            }
        }
        return true;
    }

    private popcount(x: number): number {
        let count = 0;
        let n = x;
        while (n > 0) {
            n &= n - 1;
            count++;
        }
        return count;
    }

    private searchMinInstructions(
        region: RegionData,
        expand: ExpandStrategy,
        heuristic: HeuristicStrategy
    ): number {
        const k = region.initialRobotsPos.length;
        const m = region.shelters.length;

        if (k === 0) return 0;
        if (k > m) return Number.POSITIVE_INFINITY;

        const shelterDist = this.computeAllShelterDistances(region);
        const heuristicCache = new Map<string, number>();
        const startState = region.initialRobotsPos.slice().sort((a, b) => a - b);

        if (this.isAllOnShelters(startState, region)) {
            return 0;
        }

        const h0 = heuristic(startState, region, shelterDist, heuristicCache);
        if (h0 === Number.POSITIVE_INFINITY) {
            return Number.POSITIVE_INFINITY;
        }

        const frontier = new MinHeap<SearchNode>();
        const bestG = new Map<string, number>();

        const startKey = this.stateKey(startState);
        bestG.set(startKey, 0);
        frontier.push({ f: h0, g: 0, h: h0, state: startState });

        while (frontier.size > 0) {
            const node = frontier.pop()!;
            const key = this.stateKey(node.state);
            const recordedG = bestG.get(key) ?? Number.POSITIVE_INFINITY;

            if (node.g > recordedG) {
                continue;
            }

            if (this.isAllOnShelters(node.state, region)) {
                return node.g;
            }

            for (const nextState of expand(node.state, region)) {
                const nextG = node.g + 1;
                const nextKey = this.stateKey(nextState);
                const prevBestG = bestG.get(nextKey) ?? Number.POSITIVE_INFINITY;

                if (nextG >= prevBestG) {
                    continue;
                }

                const nextH = heuristic(nextState, region, shelterDist, heuristicCache);
                if (nextH === Number.POSITIVE_INFINITY) {
                    continue;
                }

                bestG.set(nextKey, nextG);
                frontier.push({
                    f: nextG + nextH,
                    g: nextG,
                    h: nextH,
                    state: nextState,
                });
            }
        }

        return Number.POSITIVE_INFINITY;
    }

    private expandSingleRobotMoves: ExpandStrategy = (state, region) => {
        const occupied = new Set<number>(state);
        const nextStates: number[][] = [];

        for (let rIdx = 0; rIdx < state.length; rIdx++) {
            const curr = state[rIdx]!;
            for (const nxt of this.validNeighbors(curr, region.rows, region.cols)) {
                if (region.blocked[nxt] || occupied.has(nxt)) {
                    continue;
                }
                const nextState = state.slice();
                nextState[rIdx] = nxt;
                nextState.sort((a, b) => a - b);
                nextStates.push(nextState);
            }
        }

        return nextStates;
    };

    private matchingHeuristic: HeuristicStrategy = (state, region, shelterDist, cache) => {
        const k = state.length;
        const m = region.shelters.length;
        if (k === 0) return 0;
        if (k > m) return Number.POSITIVE_INFINITY;

        const cacheKey = this.stateKey(state);
        const cached = cache.get(cacheKey);
        if (cached !== undefined) {
            return cached;
        }

        const maskCount = 1 << m;
        const dp = new Array<number>(maskCount).fill(Number.POSITIVE_INFINITY);
        dp[0] = 0;

        for (let mask = 0; mask < maskCount; mask++) {
            const currCost = dp[mask]!;
            if (currCost === Number.POSITIVE_INFINITY) {
                continue;
            }
            const rIdx = this.popcount(mask);
            if (rIdx >= k) {
                continue;
            }
            const robotCell = state[rIdx]!;

            for (let sIdx = 0; sIdx < m; sIdx++) {
                const bit = 1 << sIdx;
                if ((mask & bit) === 0) {
                    const d = shelterDist[sIdx]![robotCell]!;
                    if (d !== Number.POSITIVE_INFINITY) {
                        const nextMask = mask | bit;
                        const candidate = currCost + d;
                        if (candidate < dp[nextMask]!) {
                            dp[nextMask] = candidate;
                        }
                    }
                }
            }
        }

        let best = Number.POSITIVE_INFINITY;
        for (let mask = 0; mask < maskCount; mask++) {
            if (this.popcount(mask) === k && dp[mask]! < best) {
                best = dp[mask]!;
            }
        }

        cache.set(cacheKey, best);
        return best;
    };

    private stepInDirection(pos: number, dir: Direction, rows: number, cols: number): number {
        const r = Math.floor(pos / cols);
        const c = pos % cols;
        if (dir === "U" && r > 0) return pos - cols;
        if (dir === "D" && r + 1 < rows) return pos + cols;
        if (dir === "L" && c > 0) return pos - 1;
        if (dir === "R" && c + 1 < cols) return pos + 1;
        return -1;
    }

    private broadcastMove(state: number[], dir: Direction, region: RegionData): number[] {
        const { rows, cols, blocked } = region;
        const total = rows * cols;
        const occupied = new Set<number>(state);
        const nextPositions = new Map<number, number>();

        const order = state
            .map((pos, idx) => ({ pos, idx }))
            .sort((a, b) => {
                const rA = Math.floor(a.pos / cols);
                const cA = a.pos % cols;
                const rB = Math.floor(b.pos / cols);
                const cB = b.pos % cols;

                switch (dir) {
                    case "R":
                        return cB - cA;
                    case "L":
                        return cA - cB;
                    case "D":
                        return rB - rA;
                    case "U":
                        return rA - rB;
                }
            });

        for (const { pos, idx } of order) {
            const target = this.stepInDirection(pos, dir, rows, cols);
            if (target >= 0 && target < total && !blocked[target] && !occupied.has(target)) {
                occupied.delete(pos);
                occupied.add(target);
                nextPositions.set(idx, target);
            } else {
                nextPositions.set(idx, pos);
            }
        }

        const nextState: number[] = [];
        for (let idx = 0; idx < state.length; idx++) {
            nextState.push(nextPositions.get(idx)!);
        }
        nextState.sort((a, b) => a - b);
        return nextState;
    }

    private expandBroadcastMoves: ExpandStrategy = (state, region) =>
        Solution.DIRECTIONS.map((dir) => this.broadcastMove(state, dir, region));

    private broadcastHeuristic: HeuristicStrategy = (state, region, shelterDist, cache) => {
        const cacheKey = this.stateKey(state);
        const cached = cache.get(cacheKey);
        if (cached !== undefined) {
            return cached;
        }

        const shelterCount = region.shelters.length;
        let maxMinDist = 0;

        for (const pos of state) {
            let bestForRobot = Number.POSITIVE_INFINITY;
            for (let sIdx = 0; sIdx < shelterCount; sIdx++) {
                const d = shelterDist[sIdx]![pos]!;
                if (d < bestForRobot) {
                    bestForRobot = d;
                }
            }
            if (bestForRobot === Number.POSITIVE_INFINITY) {
                cache.set(cacheKey, Number.POSITIVE_INFINITY);
                return Number.POSITIVE_INFINITY;
            }
            if (bestForRobot > maxMinDist) {
                maxMinDist = bestForRobot;
            }
        }

        cache.set(cacheKey, maxMinDist);
        return maxMinDist;
    };

    private multiplyRegionResults(
        regionsData: RegionData[],
        regionSolver: (region: RegionData) => number
    ): string {
        if (regionsData.length === 0) {
            return "0";
        }

        let product = 1n;
        for (const region of regionsData) {
            const moves = regionSolver(region);
            if (moves === Number.POSITIVE_INFINITY) {
                return "";
            }
            product *= BigInt(moves);
        }

        return product.toString();
    }
}

function main(): void {
    const solution = new Solution();
    solution.run();
}
