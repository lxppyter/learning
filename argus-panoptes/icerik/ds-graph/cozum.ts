import assert from "node:assert/strict";

type Edge = [number, number];

// Adjacency list: her node için neighbor listesi. O(V + E) bellek.
function adjacencyList(n: number, edges: Edge[], directed: boolean): number[][] {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    if (!directed) adj[v].push(u); // undirected edge iki kez yazılır
  }
  return adj;
}

// Adjacency matrix: V × V tablo. O(V²) bellek, "bağlı mı?" O(1).
function adjacencyMatrix(n: number, edges: Edge[], directed: boolean): number[][] {
  const m: number[][] = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  for (const [u, v] of edges) {
    m[u][v] = 1;
    if (!directed) m[v][u] = 1;
  }
  return m;
}

function edgeCount(adj: number[][], directed: boolean): number {
  const total = adj.reduce((sum, list) => sum + list.length, 0);
  return directed ? total : total / 2; // degree'lerin toplamı = 2E
}

// Kasabanın yargıcı: kimseye güvenmez (out 0), herkes ona güvenir (in n-1).
// Kişiler 1'den n'e numaralı. O(V + E).
function findJudge(n: number, trust: Edge[]): number {
  const inDeg = new Array<number>(n + 1).fill(0);
  const outDeg = new Array<number>(n + 1).fill(0);
  for (const [a, b] of trust) {
    outDeg[a]++;
    inDeg[b]++;
  }
  for (let p = 1; p <= n; p++) if (outDeg[p] === 0 && inDeg[p] === n - 1) return p;
  return -1;
}

// --- deneme ---
const edges: Edge[] = [
  [0, 1],
  [0, 2],
  [1, 2],
  [2, 3],
];
assert.deepEqual(adjacencyList(4, edges, true), [[1, 2], [2], [3], []]);
assert.deepEqual(adjacencyList(4, edges, false), [[1, 2], [0, 2], [0, 1, 3], [2]]);
assert.deepEqual(adjacencyMatrix(4, edges, true), [
  [0, 1, 1, 0],
  [0, 0, 1, 0],
  [0, 0, 0, 1],
  [0, 0, 0, 0],
]);
assert.equal(edgeCount(adjacencyList(4, edges, false), false), 4);
assert.equal(edgeCount(adjacencyList(4, edges, true), true), 4);

assert.equal(findJudge(3, [[1, 3], [2, 3]]), 3);
assert.equal(findJudge(3, [[1, 3], [2, 3], [3, 1]]), -1);
assert.equal(findJudge(1, []), 1);
console.log("tamam");
