import assert from "node:assert/strict";

type Interval = [start: number, end: number];

// Çakışmayan en çok etkinlik: en erken biteni al. O(n log n)
function selectActivities(items: Interval[]): Interval[] {
  const out: Interval[] = [];
  let lastEnd = -Infinity;
  for (const x of [...items].sort((a, b) => a[1] - b[1])) {
    if (x[0] >= lastEnd) { // uç uca değenler çakışmaz
      out.push(x);
      lastEnd = x[1];
    }
  }
  return out;
}

// Bütün seçenekleri dener. Yavaş (O(2ⁿ)) ama kesin doğru: greedy'yi sınamak için.
function bruteForce(items: Interval[], from = 0): number {
  if (from === items.length) return 0;
  const [s, e] = items[from];
  const rest = items.slice(from + 1).filter(([s2, e2]) => s2 >= e || e2 <= s);
  return Math.max(bruteForce(items, from + 1), 1 + bruteForce(rest));
}

// a[i]: i'den en fazla kaç adım atlanabilir. Sona ulaşılır mı? O(n)
function canReachEnd(a: number[]): boolean {
  let farthest = 0;
  for (let i = 0; i < a.length; i++) {
    if (i > farthest) return false; // buraya hiç gelinemedi
    farthest = Math.max(farthest, i + a[i]);
  }
  return true;
}

// En az isteyen çocuğa yeten en küçük kurabiye.
function contentChildren(needs: number[], cookies: number[]): number {
  const wanted = [...needs].sort((a, b) => a - b);
  let fed = 0;
  for (const c of [...cookies].sort((a, b) => a - b)) if (fed < wanted.length && c >= wanted[fed]) fed++;
  return fed;
}

// --- deneme ---
const day: Interval[] = [[9, 11], [9, 10], [11, 13], [10, 12], [13, 17], [12, 14]];
assert.deepEqual(selectActivities(day), [[9, 10], [10, 12], [12, 14]]);
assert.equal(selectActivities([[9, 18], [10, 11], [12, 13]]).length, 2);
assert.equal(selectActivities([[9, 12], [11, 13], [12, 15]]).length, 2);

// 300 küçük rastgele günde greedy, brute force ile aynı sonucu vermeli.
for (let round = 0; round < 300; round++) {
  const items = Array.from({ length: 8 }, (): Interval => {
    const start = Math.floor(Math.random() * 12);
    return [start, start + 1 + Math.floor(Math.random() * 5)];
  });
  assert.equal(selectActivities(items).length, bruteForce(items));
}

assert.equal(canReachEnd([2, 3, 1, 1, 4]), true);
assert.equal(canReachEnd([3, 2, 1, 0, 4]), false);
assert.equal(canReachEnd([0]), true);
assert.equal(contentChildren([1, 2, 5, 6, 7], [1, 3, 4, 5, 8]), 4);
console.log("tamam");
