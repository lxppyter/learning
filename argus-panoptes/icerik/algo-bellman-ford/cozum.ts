import assert from "node:assert/strict";

type Edge = [from: number, to: number, cost: number];

// Her node'a uzaklık (ulaşılamıyorsa Infinity); negative cycle varsa null. O(V · E)
function bellmanFord(n: number, edges: Edge[], start: number): number[] | null {
  const dist = new Array<number>(n).fill(Infinity);
  dist[start] = 0;
  for (let round = 0; round < n; round++) {
    let changed = false;
    for (const [a, b, cost] of edges) {
      if (dist[a] + cost < dist[b]) { // Infinity + cost yine Infinity: ulaşılamayan node zararsız
        dist[b] = dist[a] + cost;
        changed = true;
      }
    }
    if (!changed) return dist; // iyileşme bitti
  }
  return null; // n'inci turda hâlâ iyileşiyor: negative cycle
}

// En fazla k aktarmayla en ucuz uçuş; yoksa -1.
function cheapestFlight(n: number, edges: Edge[], from: number, to: number, k: number): number {
  let dist = new Array<number>(n).fill(Infinity);
  dist[from] = 0;
  for (let round = 0; round <= k; round++) {
    const next = [...dist]; // önceki turun kopyası: tur başına en fazla bir edge
    for (const [a, b, cost] of edges) next[b] = Math.min(next[b], dist[a] + cost);
    dist = next;
  }
  return dist[to] === Infinity ? -1 : dist[to];
}

// rates[a][b] = 1 birim a kaç b eder. Çarpımı 1'i geçen bir cycle var mı?
function hasArbitrage(rates: number[][]): boolean {
  const n = rates.length;
  const edges: Edge[] = [];
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b) edges.push([a, b, -Math.log(rates[a][b])]);
  for (let b = 0; b < n; b++) edges.push([n, b, 0]); // hepsine ulaşan yapay başlangıç
  const EPS = 1e-9; // kayan nokta gürültüsünü kâr sanma
  return bellmanFord(n + 1, edges.map(([a, b, c]) => [a, b, c + EPS]), n) === null;
}

// --- deneme ---
// A=0 B=1 C=2 D=3 E=4 (E'ye yol yok)
const edges: Edge[] = [[2, 3, 2], [1, 2, -3], [0, 2, 2], [0, 1, 4]];
assert.deepEqual(bellmanFord(5, edges, 0), [0, 4, 1, 3, Infinity]);
assert.equal(bellmanFord(5, [...edges, [3, 1, -1]], 0), null); // negative cycle

const flights: Edge[] = [[0, 1, 100], [1, 2, 100], [0, 2, 500]];
assert.equal(cheapestFlight(3, flights, 0, 2, 0), 500); // aktarmasız
assert.equal(cheapestFlight(3, flights, 0, 2, 1), 200);
assert.equal(cheapestFlight(3, flights, 2, 0, 5), -1);

assert.equal(hasArbitrage([[1, 0.5], [2, 1]]), false); // 0,5 · 2 = 1: kâr yok
assert.equal(hasArbitrage([[1, 0.5, 0.2], [1.9, 1, 0.45], [4.9, 2.2, 1]]), true); // 0,5 · 0,45 · 4,9 > 1
console.log("tamam");
