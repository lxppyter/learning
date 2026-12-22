import assert from "node:assert/strict";

// Düz dynamic programming: f[i] = i'inci elemanda biten en uzun seri. O(n²)
function lisLengthSlow(nums: number[]): number {
  const f: number[] = [];
  nums.forEach((x, i) => {
    f[i] = 1;
    for (let j = 0; j < i; j++) if (nums[j] < x) f[i] = Math.max(f[i], f[j] + 1);
  });
  return Math.max(0, ...f);
}

// En uzun artan serinin kendisi. O(n log n)
function lis(nums: number[]): number[] {
  const tails: number[] = []; // tails[k]: k + 1 uzunlukta, en küçük biten serinin son index'i
  const prev: number[] = []; // prev[i]: seride i'den önceki index
  nums.forEach((x, i) => {
    let [lo, hi] = [0, tails.length]; // x'ten küçük olmayan ilk bitiş
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (nums[tails[mid]] < x) lo = mid + 1;
      else hi = mid;
    }
    prev[i] = lo > 0 ? tails[lo - 1] : -1;
    tails[lo] = i; // sona ekler ya da daha küçük bitişle değiştirir
  });

  const out: number[] = [];
  for (let i = tails.at(-1) ?? -1; i >= 0; i = prev[i]) out.push(nums[i]);
  return out.reverse();
}

// En fazla kaç zarf iç içe konur? Zarf: [en, boy]. O(n log n)
function nestedEnvelopes(envelopes: [number, number][]): number {
  // Enler eşitse büyük boy önce: aynı enden iki zarf seride yan yana gelemez.
  const sorted = [...envelopes].sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  return lis(sorted.map(([, height]) => height)).length;
}

// --- deneme ---
const runs = [3, 1, 4, 2, 5, 9, 6];
assert.deepEqual(lis(runs), [1, 2, 5, 6]);
assert.equal(lisLengthSlow(runs), 4);
assert.deepEqual(lis([2, 3, 1]), [2, 3]); // tails'in içi 1, 3 olurdu
assert.deepEqual(lis([5, 4, 3, 2, 1]), [1]);
assert.deepEqual(lis([7, 7, 7]), [7]); // eşitlik artış değildir
assert.deepEqual(lis([]), []);

const wave = Array.from({ length: 2000 }, (_, i) => (i * 7919) % 2003);
assert.equal(lis(wave).length, lisLengthSlow(wave)); // iki yöntem aynı

assert.equal(nestedEnvelopes([[5, 4], [6, 4], [6, 7], [2, 3]]), 3);
console.log("tamam");
