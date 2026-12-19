import assert from "node:assert/strict";

type Cell = [row: number, col: number];
type Heuristic = (a: Cell, goal: Cell) => number;

const manhattan: Heuristic = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);

// '#' duvar. Dört yönlü ızgarada en kısa yol ve işlenen hücre sayısı; yol yoksa path null.
function aStar(grid: string[], start: Cell, goal: Cell, h: Heuristic): { path: Cell[] | null; visited: number } {
  const key = (c: Cell): number => c[0] * grid[0].length + c[1];
  const g = new Map([[key(start), 0]]);
  const prev = new Map<number, Cell>();
  const done = new Set<number>();
  const open: Cell[] = [start];
  const f = (c: Cell): number => g.get(key(c))! + h(c, goal);

  while (open.length > 0) {
    // Sadelik için en küçük f düz taramayla bulunuyor; büyük haritada heap kullan.
    let best = 0;
    for (let i = 1; i < open.length; i++) {
      const diff = f(open[i]) - f(open[best]);
      // Eşit f'de hedefe yakın olanı seç: boşuna yayılmayı azaltır.
      if (diff < 0 || (diff === 0 && h(open[i], goal) < h(open[best], goal))) best = i;
    }
    const [cur] = open.splice(best, 1);
    done.add(key(cur));
    if (key(cur) === key(goal)) { // hedef seçildiğinde dur
      const path = [cur];
      for (let c = prev.get(key(cur)); c; c = prev.get(key(c))) path.push(c);
      return { path: path.reverse(), visited: done.size };
    }
    const [r, c] = cur;
    for (const next of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]] as Cell[]) {
      const cellType = grid[next[0]]?.[next[1]];
      if (cellType === undefined || cellType === "#" || done.has(key(next))) continue;
      const cost = g.get(key(cur))! + 1;
      const old = g.get(key(next));
      if (old !== undefined && old <= cost) continue;
      if (old === undefined) open.push(next);
      g.set(key(next), cost);
      prev.set(key(next), cur);
    }
  }
  return { path: null, visited: done.size };
}

// --- deneme ---
const small = ["S..", "##.", "..H"];
const result = aStar(small, [0, 0], [2, 2], manhattan);
assert.deepEqual(result.path, [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]]);
assert.equal(result.visited, 5); // dersteki tablo

assert.equal(aStar(["S#H"], [0, 0], [0, 2], manhattan).path, null);
assert.deepEqual(aStar(["S"], [0, 0], [0, 0], manhattan).path, [[0, 0]]);

// Açık alanda: h = 0 (Dijkstra) ile aynı uzunluk, çok daha az hücre.
const open = Array.from({ length: 21 }, () => ".".repeat(21));
const fast = aStar(open, [10, 10], [10, 20], manhattan);
const slow = aStar(open, [10, 10], [10, 20], () => 0);
assert.equal(fast.path!.length, 11);
assert.equal(slow.path!.length, 11);
assert.equal(fast.visited, 11);
assert.ok(slow.visited > 100);
console.log("tamam");
