import Heap from "heap-js";

interface Point {
  x: number;
  y: number;
}

interface HeapNode {
  point: Point;
  fScore: number;
}

const heuristic = (a: Point, b: Point): number => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

const key = (p: Point): string => `${p.x},${p.y}`;

const aStar = (grid: string[][], start: Point, end: Point): number => {
  const openSet = new Heap<HeapNode>({ compare: (a, b) => a.fScore - b.fScore });
  openSet.push({ point: start, fScore: 0 });
  const closedSet = new Set<string>();
  const gScore = new Map<String, number>();
  gScore.set(key(start), 0);

  while (openSet.size() > 0) {
    const current = openSet.pop().point;
    if (closedSet.has(key(current))) continue;
    closedSet.add(key(current));

    if (current.x === end.x && current.y === end.y) {
      return gScore.get(key(current));
    }

    for (const n of [
      { x: current.x + 1, y: current.y },
      { x: current.x, y: current.y + 1 },
      { x: current.x - 1, y: current.y },
      { x: current.x, y: current.y - 1 },
    ]) {
      if (grid[n.y][n.x] !== "#" && !closedSet.has(key(n))) {
        const g = (gScore.get(key(current)) ?? Infinity) + 1;
        if (g < (gScore.get(key(n)) ?? Infinity)) {
          gScore.set(key(n), g);
          openSet.push({ point: n, fScore: g + heuristic(n, end) });
        }
      }
    }
  }
};

const findAllIndexes = (arr: string[], val: string): number[] =>
  arr.reduce((indexes, el, i) => {
    if (el === val) indexes.push(i);
    return indexes;
  }, []);

export const day10_1 = (input: string[]): number => {
  input.push("");
  let start = 0;
  let result = 1;
  for (let i = 0; i < input.length; i++) {
    if (input[i] === "") {
      const grid = input.slice(start, i).map((line) => line.split(""));
      const robots = findAllIndexes(grid[1], "@");
      const shelters = findAllIndexes(grid[grid.length - 2], "S");
      let regionScore = 0;
      for (let j = 0; j < robots.length; j++) {
        regionScore += aStar(grid, { x: robots[j], y: 1 }, { x: shelters[j], y: grid.length - 2 });
      }
      start = i + 1;
      result *= regionScore;
    }
  }
  return result;
};

export const day10_2 = (input: string[]): number => {
  return 0;
};
