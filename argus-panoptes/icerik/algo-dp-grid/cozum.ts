import assert from "node:assert/strict";

// En ucuz yolun maliyeti ve adımları ("sağ" / "aşağı"). O(satır · sütun)
function cheapestPath(grid: number[][]): { cost: number; path: string[] } {
  const f = grid.map((row) => row.map(() => 0)); // f[r][c]: (r, c)'ye varmanın en düşük maliyeti
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const up = r > 0 ? f[r - 1][c] : Infinity;
      const left = c > 0 ? f[r][c - 1] : Infinity;
      f[r][c] = grid[r][c] + (r + c === 0 ? 0 : Math.min(up, left));
    }
  }

  // Köşeden geriye: her adımda ucuz olan komşuya dön.
  let [r, c] = [grid.length - 1, grid[0].length - 1];
  const cost = f[r][c];
  const path: string[] = [];
  while (r + c > 0) {
    if (c === 0 || (r > 0 && f[r - 1][c] <= f[r][c - 1])) {
      path.push("aşağı");
      r--;
    } else {
      path.push("sağ");
      c--;
    }
  }
  return { cost, path: path.reverse() };
}

// Engellere (1) basmadan kaç yol var? Tek satır bellek: O(sütun)
function countPaths(blocked: number[][]): number {
  const row = blocked[0].map(() => 0);
  row[0] = 1;
  for (const line of blocked) {
    for (let c = 0; c < row.length; c++) {
      if (line[c] === 1) row[c] = 0;
      else if (c > 0) row[c] += row[c - 1]; // üstteki (eski değer) + soldaki
    }
  }
  return row[row.length - 1];
}

// --- deneme ---
const depot = [[1, 3, 1], [1, 5, 1], [4, 2, 1]];
assert.deepEqual(cheapestPath(depot), { cost: 7, path: ["sağ", "sağ", "aşağı", "aşağı"] });
assert.deepEqual(cheapestPath([[5]]), { cost: 5, path: [] });
assert.deepEqual(cheapestPath([[1, 2, 3]]), { cost: 6, path: ["sağ", "sağ"] });

assert.equal(countPaths([[0, 0, 0], [0, 0, 0], [0, 0, 0]]), 6);
assert.equal(countPaths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]), 2); // ortası kapalı
assert.equal(countPaths([[0, 0, 0], [0, 0, 0]]), 3);
assert.equal(countPaths([[0, 1, 0]]), 0); // engelden sonrası ulaşılamaz
assert.equal(countPaths([[1]]), 0); // başlangıç kapalı
console.log("tamam");
