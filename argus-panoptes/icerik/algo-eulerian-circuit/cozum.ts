import assert from "node:assert/strict";

type Edge = [from: number, to: number];

// Yönlü graph'ta her edge'i tam bir kez kullanan yol; yoksa null. O(V + E)
function eulerPath(n: number, edges: Edge[]): number[] | null {
  const out: number[][] = Array.from({ length: n }, () => []);
  const extra = new Array<number>(n).fill(0); // çıkış − giriş
  for (const [from, to] of edges) {
    out[from].push(to);
    extra[from]++;
    extra[to]--;
  }
  const starts = extra.filter((d) => d === 1).length;
  if (extra.some((d) => Math.abs(d) > 1) || starts > 1) return null;
  if (edges.length === 0) return [];

  // Çıkışı fazla olan node, yoksa çıkışı olan herhangi biri
  const start = starts === 1 ? extra.indexOf(1) : edges[0][0];
  const stack = [start];
  const path: number[] = [];
  while (stack.length > 0) {
    const next = out[stack[stack.length - 1]].pop(); // sokağı kullan
    if (next !== undefined) stack.push(next);
    else path.push(stack.pop()!); // sıkıştı: rotaya yaz
  }
  // Eksik kaldıysa graph bağlı değildir
  return path.length === edges.length + 1 ? path.reverse() : null;
}

// --- deneme ---
assert.deepEqual(eulerPath(4, [[0, 1], [1, 2], [2, 0], [0, 3]]), [0, 1, 2, 0, 3]);
assert.deepEqual(eulerPath(3, [[0, 1], [1, 2], [2, 0]]), [0, 1, 2, 0]); // circuit
assert.equal(eulerPath(3, [[0, 1], [0, 2]]), null); // 0'dan iki çıkış, giriş yok
assert.equal(eulerPath(4, [[0, 1], [1, 0], [2, 3], [3, 2]]), null); // ayrık iki halka
assert.deepEqual(eulerPath(2, []), []);

// Uzun bir gezintinin edge'leri: bir yol olduğu kesin
const walk = Array.from({ length: 501 }, (_, i) => (i * i * 31 + i) % 50);
const edges = walk.slice(1).map((to, i): Edge => [walk[i], to]);
const path = eulerPath(50, edges)!;
const used = path.slice(1).map((to, i): Edge => [path[i], to]);
assert.deepEqual(used.map(String).sort(), edges.map(String).sort()); // her edge bir kez
console.log("tamam");
