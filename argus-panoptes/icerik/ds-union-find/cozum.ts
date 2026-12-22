import assert from "node:assert/strict";

// Path compression + union by size: işlem başına pratikte sabit süre.
class UnionFind {
  private parent: number[];
  private size: number[];
  count: number; // grup sayısı

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i); // herkes kendi root'u
    this.size = new Array<number>(n).fill(1);
    this.count = n;
  }

  // Root'u bulur; yoldaki her elemanı doğrudan root'a bağlar. Döngüyle yazıldı.
  find(x: number): number {
    let root = x;
    while (this.parent[root] !== root) root = this.parent[root];
    while (this.parent[x] !== root) {
      const next = this.parent[x];
      this.parent[x] = root;
      x = next;
    }
    return root;
  }

  // Zaten aynı gruptaysa false döner (undirected graph'ta cycle sinyali).
  union(a: number, b: number): boolean {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) [ra, rb] = [rb, ra]; // küçük tree büyüğün altına
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    this.count--;
    return true;
  }

  connected(a: number, b: number): boolean {
    return this.find(a) === this.find(b);
  }
}

// Tree'ye eklenince cycle kapatan ilk edge (node'lar 1..n).
function redundantConnection(edges: [number, number][]): [number, number] | null {
  const uf = new UnionFind(edges.length + 1);
  for (const [u, v] of edges) if (!uf.union(u, v)) return [u, v];
  return null;
}

// --- deneme: dersteki tablo ---
const uf = new UnionFind(6);
uf.union(0, 1);
uf.union(2, 3);
uf.union(1, 3);
assert.equal(uf.count, 3);
assert.equal(uf.connected(0, 2), true);
assert.equal(uf.union(0, 3), false); // zaten bağlı
assert.equal(uf.count, 3);
assert.equal(uf.connected(4, 5), false);

const five = new UnionFind(5);
five.union(0, 1);
five.union(1, 2);
five.union(3, 4);
five.union(2, 4);
assert.equal(five.count, 1);

assert.deepEqual(redundantConnection([[1, 2], [1, 3], [2, 3]]), [2, 3]);
assert.deepEqual(redundantConnection([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]), [1, 4]);

// Uzun zincir: recursive olmayan find taşmaz.
const big = new UnionFind(200_000);
for (let i = 1; i < 200_000; i++) big.union(i - 1, i);
assert.equal(big.count, 1);
console.log("tamam");
