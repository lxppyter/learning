import assert from "node:assert/strict";

type Edge = [a: number, b: number];

// Kopunca ağı bölen edge'lerin index'leri ve node'lar. O(V + E)
function weakPoints(n: number, edges: Edge[]): { bridges: number[]; cutNodes: number[] } {
  const graph: [next: number, edge: number][][] = Array.from({ length: n }, () => []);
  edges.forEach(([a, b], id) => {
    graph[a].push([b, id]);
    graph[b].push([a, id]);
  });

  const seen = new Array<number>(n).fill(-1); // kaçıncı sırada varıldı
  const low = new Array<number>(n).fill(0); // ulaşılabilen en erken sıra
  const bridges: number[] = [];
  const cut = new Set<number>();
  let time = 0;

  const visit = (node: number, cameBy: number) => {
    seen[node] = low[node] = time++;
    let children = 0;
    for (const [next, edge] of graph[node]) {
      if (edge === cameBy) continue; // geldiğin edge yedek yol değildir
      if (seen[next] !== -1) {
        low[node] = Math.min(low[node], seen[next]); // cycle
        continue;
      }
      visit(next, edge);
      children++;
      low[node] = Math.min(low[node], low[next]);
      if (low[next] > seen[node]) bridges.push(edge);
      if (cameBy !== -1 && low[next] >= seen[node]) cut.add(node);
    }
    if (cameBy === -1 && children > 1) cut.add(node); // root
  };
  for (let node = 0; node < n; node++) if (seen[node] === -1) visit(node, -1);

  const ascending = (a: number, b: number) => a - b;
  return { bridges: bridges.sort(ascending), cutNodes: [...cut].sort(ascending) };
}

// --- deneme ---
const office: Edge[] = [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4], [4, 5], [5, 3]];
assert.deepEqual(weakPoints(6, office), { bridges: [3], cutNodes: [1, 3] });
assert.deepEqual(weakPoints(6, [...office, [2, 4]]), { bridges: [], cutNodes: [] }); // yedek

assert.deepEqual(weakPoints(3, [[0, 1], [1, 2]]), { bridges: [0, 1], cutNodes: [1] }); // zincir
assert.deepEqual(weakPoints(3, [[1, 0], [0, 2]]), { bridges: [0, 1], cutNodes: [0] }); // root
assert.deepEqual(weakPoints(2, [[0, 1], [0, 1]]), { bridges: [], cutNodes: [] }); // çift kablo
assert.deepEqual(weakPoints(4, [[0, 1], [2, 3]]), { bridges: [0, 1], cutNodes: [] }); // iki parça
console.log("tamam");
