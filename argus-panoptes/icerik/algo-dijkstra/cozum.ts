import assert from "node:assert/strict";

type Graph = Record<string, Record<string, number>>; // g[a][b] = maliyet

// [uzaklık, node] çiftleri için küçük bir min-heap (bkz. heap dersi).
class MinHeap {
  private a: [number, string][] = [];
  get size(): number {
    return this.a.length;
  }
  push(item: [number, string]): void {
    const a = this.a;
    let i = a.push(item) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p][0] <= a[i][0]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop(): [number, string] {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
    if (a.length > 0) {
      a[0] = last;
      for (let i = 0; ; ) {
        let s = i;
        for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && a[c][0] < a[s][0]) s = c;
        if (s === i) break;
        [a[s], a[i]] = [a[i], a[s]];
        i = s;
      }
    }
    return top;
  }
}

// Başlangıçtan ulaşılabilen her node için uzaklık ve önceki node. O((V + E) log V)
function dijkstra(g: Graph, start: string): { dist: Map<string, number>; prev: Map<string, string> } {
  const dist = new Map([[start, 0]]);
  const prev = new Map<string, string>();
  const heap = new MinHeap();
  heap.push([0, start]);
  while (heap.size > 0) {
    const [d, n] = heap.pop();
    if (d > dist.get(n)!) continue; // bayat kayıt: daha iyisi bulunmuş
    for (const [next, cost] of Object.entries(g[n])) {
      const nd = d + cost;
      if (nd < (dist.get(next) ?? Infinity)) {
        dist.set(next, nd);
        prev.set(next, n);
        heap.push([nd, next]);
      }
    }
  }
  return { dist, prev };
}

function path(g: Graph, from: string, to: string): string[] | null {
  const { dist, prev } = dijkstra(g, from);
  if (!dist.has(to)) return null;
  const out = [to];
  while (out[out.length - 1] !== from) out.push(prev.get(out[out.length - 1])!);
  return out.reverse();
}

// --- deneme ---
const g: Graph = {
  A: { B: 4, C: 1 },
  B: { A: 4, C: 2, D: 5 },
  C: { A: 1, B: 2, E: 8 },
  D: { B: 5, E: 3 },
  E: { C: 8, D: 3 },
  X: {},
};
assert.deepEqual(Object.fromEntries(dijkstra(g, "A").dist), { A: 0, B: 3, C: 1, D: 8, E: 9 });
assert.deepEqual(path(g, "A", "D"), ["A", "C", "B", "D"]);
assert.deepEqual(path(g, "A", "A"), ["A"]);
assert.equal(path(g, "A", "X"), null); // ulaşılamaz

const faster: Graph = { ...g, B: { A: 4, C: 2, D: 1 }, D: { B: 1, E: 3 } };
assert.equal(dijkstra(faster, "A").dist.get("E"), 7);
console.log("tamam");
