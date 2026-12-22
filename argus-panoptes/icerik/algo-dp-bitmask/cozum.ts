import assert from "node:assert/strict";

// cost[kişi][iş]. Herkese bir iş: en düşük toplam. O(2ⁿ · n)
function assign(cost: number[][]): number {
  const n = cost.length;
  const f = new Array<number>(1 << n).fill(Infinity); // f[mask]: bu işler dağıtıldı
  const used = new Array<number>(1 << n).fill(0); // used[mask]: mask'taki 1 sayısı
  f[0] = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    used[mask] = used[mask >> 1] + (mask & 1);
    const person = used[mask];
    for (let job = 0; job < n; job++) {
      if ((mask >> job) & 1) continue; // iş alınmış
      const next = mask | (1 << job);
      f[next] = Math.min(f[next], f[mask] + cost[person][job]);
    }
  }
  return f[(1 << n) - 1];
}

// 0'dan çıkıp her yere bir kez uğrayan ve dönen en kısa tur. O(2ⁿ · n²)
function shortestTour(dist: number[][]): number {
  const n = dist.length;
  const full = (1 << n) - 1;
  // f[mask][last]: mask gezildi, şu an last'tayız
  const f = Array.from({ length: 1 << n }, () => new Array<number>(n).fill(Infinity));
  f[1][0] = 0;
  for (let mask = 1; mask <= full; mask++) {
    for (let last = 0; last < n; last++) {
      if (f[mask][last] === Infinity) continue; // ulaşılamayan durum
      for (let next = 0; next < n; next++) {
        if ((mask >> next) & 1) continue;
        const to = mask | (1 << next);
        f[to][next] = Math.min(f[to][next], f[mask][last] + dist[last][next]);
      }
    }
  }
  return Math.min(...f[full].map((d, last) => d + dist[last][0]));
}

// --- deneme ---
assert.equal(assign([[4, 1, 3], [2, 0, 5], [3, 2, 2]]), 5);
assert.equal(assign([[7]]), 7);

assert.equal(shortestTour([[0, 3, 8, 4], [3, 0, 5, 7], [8, 5, 0, 6], [4, 7, 6, 0]]), 18); // 0 → 1 → 2 → 3 → 0
assert.equal(shortestTour([[0, 1, 9], [9, 0, 1], [1, 9, 0]]), 3); // tek yönlü ucuz yollar
assert.equal(shortestTour([[0]]), 0);

// 15 kişi: herkesin en iyi işi farklı, cevap 0 olmalı.
const many = Array.from({ length: 15 }, (_, i) => Array.from({ length: 15 }, (_, j) => Math.abs(i - ((j * 4) % 15))));
assert.equal(assign(many), 0);
console.log("tamam");
