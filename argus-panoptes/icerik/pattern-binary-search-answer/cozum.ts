import assert from "node:assert/strict";

// [lo, hi] içinde ok(x) doğru olan ilk x. ok: hayır … hayır evet … evet; hi'da doğru olmalı.
function firstTrue(lo: number, hi: number, ok: (x: number) => boolean): number {
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (ok(mid)) hi = mid; // mid cevap olabilir, tut
    else lo = mid + 1;
  }
  return lo;
}

// Verilen kapasiteyle, sırayı bozmadan kaç gün sürer? O(n)
function daysNeeded(weights: number[], capacity: number): number {
  let days = 1;
  let load = 0;
  for (const w of weights) {
    if (load + w > capacity) {
      days++; // sığmadı: yeni gün
      load = 0;
    }
    load += w;
  }
  return days;
}

// days günde taşıyan en küçük kapasite. O(n log toplam)
function minCapacity(weights: number[], days: number): number {
  const heaviest = Math.max(...weights);
  const total = weights.reduce((a, b) => a + b, 0);
  return firstTrue(heaviest, total, (c) => daysNeeded(weights, c) <= days);
}

// Sıralı konumlara count istasyon: aralarındaki en küçük mesafe en fazla kaç olabilir?
function maxMinDistance(sorted: number[], count: number): number {
  const fits = (d: number): boolean => {
    let placed = 1;
    let last = sorted[0];
    for (const x of sorted) {
      if (x - last >= d) {
        placed++;
        last = x;
      }
    }
    return placed >= count;
  };
  // "Son evet", "ilk hayır"ın bir eksiğidir.
  const span = sorted[sorted.length - 1] - sorted[0];
  return firstTrue(1, span + 1, (d) => !fits(d)) - 1;
}

// x'in karekökünün tam kısmı.
const intSqrt = (x: number): number => firstTrue(0, x + 1, (r) => r * r > x) - 1;

// --- deneme ---
const weights = [3, 2, 2, 4, 1, 4];
assert.deepEqual([4, 5, 6, 8, 9].map((c) => daysNeeded(weights, c)), [5, 4, 3, 3, 2]); // dersteki tablo
assert.equal(minCapacity(weights, 3), 6);
assert.equal(minCapacity(weights, 4), 5);
assert.equal(minCapacity(weights, 1), 16);
assert.equal(minCapacity(weights, 6), 4);

assert.equal(maxMinDistance([1, 2, 4, 8, 9], 3), 3); // 1, 4, 8
assert.equal(maxMinDistance([1, 100], 2), 99);

assert.deepEqual([0, 1, 8, 9, 1_000_000].map(intSqrt), [0, 1, 2, 3, 1000]);
console.log("tamam");
