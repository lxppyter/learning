import assert from "node:assert/strict";

// Bütün seçimlerin toplamları (boş seçim dahil). O(2ⁿ)
function subsetSums(items: number[]): number[] {
  let sums = [0];
  for (const x of items) sums = sums.concat(sums.map((s) => s + x)); // x'siz ve x'li
  return sums;
}

function halves(items: number[]): [left: number[], right: number[]] {
  const mid = Math.floor(items.length / 2);
  return [subsetSums(items.slice(0, mid)), subsetSums(items.slice(mid))];
}

// Kapasiteyi aşmayan en büyük toplam. O(2^(n/2) · n)
function bestFit(sizes: number[], capacity: number): number {
  const [left, right] = halves(sizes).map((s) => s.sort((a, b) => a - b));
  let best = 0;
  let j = right.length - 1;
  for (const sum of left) {
    while (j >= 0 && sum + right[j] > capacity) j--; // sol büyüdükçe sağ küçülür
    if (j < 0) break;
    best = Math.max(best, sum + right[j]);
  }
  return best;
}

// Toplamı tam hedef olan kaç seçim var? Ortalama O(2^(n/2))
function countSubsets(nums: number[], target: number): number {
  const [left, right] = halves(nums);
  const seen = new Map<number, number>();
  for (const sum of right) seen.set(sum, (seen.get(sum) ?? 0) + 1);
  return left.reduce((total, sum) => total + (seen.get(target - sum) ?? 0), 0);
}

// --- deneme ---
assert.equal(bestFit([8, 15, 21, 34], 50), 49); // 15 + 34
assert.equal(bestFit([60, 70], 50), 0); // hiçbiri sığmıyor
assert.equal(bestFit([], 50), 0);
assert.equal(countSubsets([1, 2, 3, 4], 5), 2);
assert.equal(countSubsets([1, -1, 2], 2), 2); // {2} ve {1, -1, 2}
assert.equal(countSubsets([], 0), 1);

// 40 eleman: 1, 2, 4, 8… ile kapasiteye kadar her toplam kurulabilir
const powers = Array.from({ length: 40 }, (_, i) => 2 ** i);
assert.equal(bestFit(powers, 123_456_789_012), 123_456_789_012);

const items = Array.from({ length: 14 }, (_, i) => ((i * 7919) % 211) + 1);
for (let cap = 0; cap < 1500; cap += 37) {
  const slow = Math.max(...subsetSums(items).filter((s) => s <= cap));
  assert.equal(bestFit(items, cap), slow); // hepsini denemekle aynı
}
console.log("tamam");
