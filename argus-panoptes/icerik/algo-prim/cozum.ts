import assert from "node:assert/strict";

type Edge = [a: number, b: number, cost: number];

// Edge maliyetine göre min-heap (bkz. heap dersi).
class MinHeap {
  private a: Edge[] = [];
  push(e: Edge): void {
    const a = this.a;
    let i = a.push(e) - 1;
    for (let p = (i - 1) >> 1; i > 0 && a[i][2] < a[p][2]; i = p, p = (i - 1) >> 1) [a[p], a[i]] = [a[i], a[p]];
  }
  pop(): Edge | undefined {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length === 0 || last === undefined) return top;
    a[0] = last;
    for (let i = 0; ; ) {
      let s = i;
      for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && a[c][2] < a[s][2]) s = c;
      if (s === i) return top;
      [a[s], a[i]] = [a[i], a[s]];
      i = s;
    }
  }
}

// n node'lu undirected graph. MST'nin edge'leri ve toplamı; graph bağlı değilse null. O(E log V)
function prim(n: number, edges: Edge[]): { tree: Edge[]; total: number } | null {
  const adj: Edge[][] = Array.from({ length: n }, () => []);
  for (const [a, b, cost] of edges) {
    adj[a].push([a, b, cost]);
    adj[b].push([b, a, cost]);
  }
  const inTree = new Array<boolean>(n).fill(false);
  const heap = new MinHeap();
  const add = (v: number): void => {
    inTree[v] = true;
    for (const e of adj[v]) if (!inTree[e[1]]) heap.push(e); // dışarı çıkan edge'ler
  };
  const tree: Edge[] = [];
  let total = 0;
  add(0);
  while (tree.length < n - 1) {
    const e = heap.pop();
    if (!e) return null; // edge bitti ama herkes bağlanmadı
    if (inTree[e[1]]) continue; // iki ucu da tree'de: cycle olurdu
    tree.push(e);
    total += e[2];
    add(e[1]);
  }
  return { tree, total };
}

// --- deneme ---
// A=0 B=1 C=2 D=3
const edges: Edge[] = [[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 6], [2, 3, 3]];
const mst = prim(4, edges);
assert.deepEqual(mst, { tree: [[0, 1, 1], [1, 2, 2], [2, 3, 3]], total: 6 }); // dersteki tablo
assert.equal(prim(5, edges), null); // 4 numaralı node'a hat yok
assert.deepEqual(prim(1, []), { tree: [], total: 0 });

const plusTen = edges.map(([a, b, c]): Edge => [a, b, c + 10]);
assert.equal(prim(4, plusTen)!.total, 6 + 3 * 10); // aynı tree
console.log("tamam");
