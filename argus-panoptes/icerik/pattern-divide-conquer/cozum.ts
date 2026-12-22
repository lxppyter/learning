import assert from "node:assert/strict";

// Sıralı hâlini ve ters çift sayısını birlikte döndürür. O(n log n)
function sortAndCount(nums: number[]): { sorted: number[]; inversions: number } {
  if (nums.length <= 1) return { sorted: nums, inversions: 0 };
  const mid = nums.length >> 1;
  const left = sortAndCount(nums.slice(0, mid));
  const right = sortAndCount(nums.slice(mid));

  const sorted: number[] = [];
  let inversions = left.inversions + right.inversions;
  let i = 0;
  for (const x of right.sorted) {
    while (i < left.sorted.length && left.sorted[i] <= x) sorted.push(left.sorted[i++]);
    inversions += left.sorted.length - i; // solda kalan herkes x'ten büyük
    sorted.push(x);
  }
  return { sorted: sorted.concat(left.sorted.slice(i)), inversions };
}

type Part = { sum: number; prefix: number; suffix: number; best: number };

// nums[lo..hi) için: toplam, baştan ve sondan en iyi parça, en iyi parça. O(n)
function solve(nums: number[], lo: number, hi: number): Part {
  if (hi - lo === 1) return { sum: nums[lo], prefix: nums[lo], suffix: nums[lo], best: nums[lo] };
  const mid = (lo + hi) >> 1;
  const a = solve(nums, lo, mid);
  const b = solve(nums, mid, hi);
  return {
    sum: a.sum + b.sum,
    prefix: Math.max(a.prefix, a.sum + b.prefix),
    suffix: Math.max(b.suffix, b.sum + a.suffix),
    best: Math.max(a.best, b.best, a.suffix + b.prefix), // son seçenek ortayı aşar
  };
}

// Toplamı en büyük olan parça. Liste boş olmamalı.
const maxSubarray = (nums: number[]) => solve(nums, 0, nums.length).best;

// --- deneme ---
assert.deepEqual(sortAndCount([3, 1, 4, 2]), { sorted: [1, 2, 3, 4], inversions: 3 });
assert.equal(sortAndCount([2, 2, 2]).inversions, 0); // eşit çift ters değildir
assert.equal(sortAndCount([]).inversions, 0);
const reversed = Array.from({ length: 5000 }, (_, i) => 5000 - i);
assert.equal(sortAndCount(reversed).inversions, (5000 * 4999) / 2);

assert.equal(maxSubarray([2, -5, 4, -1, 3, -6]), 6);
assert.equal(maxSubarray([-3, -1, -2]), -1);
assert.equal(maxSubarray([5]), 5);
console.log("tamam");
