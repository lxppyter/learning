import assert from "node:assert/strict";

type Graph = Record<string, string[]>;

// Ziyaret sırası. O(V + E)
function bfs(g: Graph, start: string): string[] {
  const seen = new Set([start]);
  const queue = [start];
  for (let head = 0; head < queue.length; head++) { // shift() yerine baş index'i
    for (const next of g[queue[head]]) {
      if (!seen.has(next)) {
        seen.add(next); // eklerken işaretle
        queue.push(next);
      }
    }
  }
  return queue;
}

function dfs(g: Graph, start: string): string[] {
  const seen = new Set<string>(); // Set ekleme sırasını korur
  const visit = (n: string): void => {
    seen.add(n);
    for (const next of g[n]) if (!seen.has(next)) visit(next);
  };
  visit(start);
  return [...seen];
}

// Kenar sayısı en az olan yol; yoksa null.
function shortestPath(g: Graph, from: string, to: string): string[] | null {
  const parent = new Map<string, string | null>([[from, null]]);
  const queue = [from];
  for (let head = 0; head < queue.length; head++) {
    const n = queue[head];
    if (n === to) {
      const path: string[] = [];
      for (let cur: string | null = to; cur !== null; cur = parent.get(cur)!) path.push(cur);
      return path.reverse();
    }
    for (const next of g[n]) {
      if (!parent.has(next)) {
        parent.set(next, n);
        queue.push(next);
      }
    }
  }
  return null;
}

// 1'ler kara. Yan yana (köşegen hariç) karalar bir adadır. O(satır · sütun)
function countIslands(grid: number[][]): number {
  const seen = grid.map((row) => row.map(() => false));
  let islands = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === 0 || seen[r][c]) continue;
      islands++; // yeni bir parça
      seen[r][c] = true;
      const stack: [number, number][] = [[r, c]];
      while (stack.length > 0) {
        const [y, x] = stack.pop()!;
        for (const [ny, nx] of [[y - 1, x], [y + 1, x], [y, x - 1], [y, x + 1]]) {
          if (grid[ny]?.[nx] === 1 && !seen[ny][nx]) {
            seen[ny][nx] = true;
            stack.push([ny, nx]);
          }
        }
      }
    }
  }
  return islands;
}

// --- deneme ---
const g: Graph = { A: ["B", "C"], B: ["A", "D", "E"], C: ["A", "E"], D: ["B"], E: ["B", "C", "F"], F: ["E"], X: [] };
assert.deepEqual(bfs(g, "A"), ["A", "B", "C", "D", "E", "F"]);
assert.deepEqual(dfs(g, "A"), ["A", "B", "D", "E", "C", "F"]);
assert.deepEqual(shortestPath(g, "A", "F"), ["A", "B", "E", "F"]);
assert.deepEqual(shortestPath(g, "A", "A"), ["A"]);
assert.equal(shortestPath(g, "A", "X"), null); // ayrı parça

assert.equal(countIslands([
  [1, 1, 0, 0, 0],
  [1, 0, 0, 1, 1],
  [0, 0, 0, 0, 1],
  [0, 1, 0, 0, 0],
]), 3);
assert.equal(countIslands([]), 0);
console.log("tamam");
