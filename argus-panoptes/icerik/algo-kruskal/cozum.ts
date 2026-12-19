import assert from "node:assert/strict";

type Edge = [a: number, b: number, cost: number];

class UnionFind {
  private parent: number[];
  private size: number[];
  groups: number;
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array<number>(n).fill(1);
    this.groups = n;
  }
  find(x: number): number {
    while (this.parent[x] !== x) x = this.parent[x] = this.parent[this.parent[x]];
    return x;
  }
  // Ayrı grupları birleştirir; zaten aynı gruptaysa false.
  union(a: number, b: number): boolean {
    let [ra, rb] = [this.find(a), this.find(b)];
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra];
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    this.groups--;
    return true;
  }
}

const byCost = (edges: Edge[]): Edge[] => [...edges].sort((x, y) => x[2] - y[2]); // kopya

// MST'nin edge'leri ve toplamı; graph bağlı değilse null. O(E log E)
function kruskal(n: number, edges: Edge[]): { tree: Edge[]; total: number } | null {
  const uf = new UnionFind(n);
  const tree: Edge[] = [];
  let total = 0;
  for (const e of byCost(edges)) {
    if (tree.length === n - 1) break; // tree tamam
    if (!uf.union(e[0], e[1])) continue; // aynı grupta: cycle olurdu
    tree.push(e);
    total += e[2];
  }
  return tree.length === n - 1 ? { tree, total } : null;
}

// Noktaları k gruba ayırır: k grup kalınca birleştirmeyi bırak.
function cluster(n: number, edges: Edge[], k: number): number[][] {
  const uf = new UnionFind(n);
  for (const [a, b] of byCost(edges)) {
    if (uf.groups <= k) break;
    uf.union(a, b);
  }
  const groups = new Map<number, number[]>();
  for (let i = 0; i < n; i++) groups.set(uf.find(i), [...(groups.get(uf.find(i)) ?? []), i]);
  return [...groups.values()];
}

// --- deneme ---
// A=0 B=1 C=2 D=3
const edges: Edge[] = [[0, 2, 4], [1, 3, 6], [0, 1, 1], [2, 3, 3], [1, 2, 2]];
assert.deepEqual(kruskal(4, edges), { tree: [[0, 1, 1], [1, 2, 2], [2, 3, 3]], total: 6 });
assert.deepEqual(edges[0], [0, 2, 4]); // girdi bozulmadı
assert.equal(kruskal(5, edges), null); // bağlı değil
assert.equal(kruskal(5, [[0, 1, 1], [2, 3, 1], [0, 2, 5], [1, 3, 2], [3, 4, 7]])!.total, 11);

// Doğru üzerindeki noktalar: 1, 2, 3, 50, 51 ve 200
const points = [1, 2, 3, 50, 51, 200];
const all: Edge[] = points.flatMap((p, i) => points.slice(i + 1).map((q, j): Edge => [i, i + 1 + j, q - p]));
assert.deepEqual(cluster(points.length, all, 3), [[0, 1, 2], [3, 4], [5]]);
console.log("tamam");
