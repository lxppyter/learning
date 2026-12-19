import assert from "node:assert/strict";

// Aynı anda en çok kaç kişi vardı, bu ne zaman başladı? Kimse yoksa [0, 0]. O(n log n)
function busiest(visits: [number, number][]): [count: number, at: number] {
  const events = visits.flatMap(([enter, leave]) => [[enter, 1], [leave, -1]]);
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]); // aynı anda önce çıkışlar (−1)

  let inside = 0;
  let best: [number, number] = [0, 0];
  for (const [time, change] of events) {
    inside += change;
    if (inside > best[0]) best = [inside, time];
  }
  return best;
}

// Her [from, to, amount] için aralığın tamamına (uçlar dahil) amount ekler. O(n + aralık sayısı)
function applyRanges(n: number, ranges: [number, number, number][]): number[] {
  const change = new Array<number>(n + 1).fill(0);
  for (const [from, to, amount] of ranges) {
    change[from] += amount;
    change[to + 1] -= amount; // aralık bitti
  }
  let sum = 0;
  return change.slice(0, n).map((c) => (sum += c));
}

// --- deneme ---
assert.deepEqual(busiest([[9, 12], [10, 11], [11, 14], [11, 12], [13, 15]]), [3, 11]);
assert.deepEqual(busiest([[10, 11], [11, 12]]), [1, 10]); // biri çıkarken diğeri giriyor
assert.deepEqual(busiest([]), [0, 0]);

assert.deepEqual(applyRanges(6, [[0, 2, 10], [1, 4, 5], [3, 5, 2]]), [10, 15, 15, 7, 7, 2]);
assert.deepEqual(applyRanges(3, []), [0, 0, 0]);
console.log("tamam");
