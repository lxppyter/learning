import assert from "node:assert/strict";

// Sıralı array'de toplamı target olan çiftin index'leri. O(n) süre, O(1) alan
function pairWithSum(a: number[], target: number): [number, number] | null {
  let lo = 0;
  let hi = a.length - 1;
  while (lo < hi) {
    const sum = a[lo] + a[hi];
    if (sum === target) return [lo, hi];
    if (sum < target) lo++; // a[lo], kalan en büyükle bile yetmedi
    else hi--; // a[hi], kalan en küçükle bile fazla
  }
  return null;
}

// Sıralı array'den tekrarları yerinde siler, yeni uzunluğu döndürür.
function dedupe(a: number[]): number {
  let write = 0;
  for (const x of a) {
    if (write === 0 || x !== a[write - 1]) a[write++] = x;
  }
  return write;
}

// Toplamı 0 olan farklı üçlüler. O(n²)
function threeSum(nums: number[]): number[][] {
  const a = [...nums].sort((x, y) => x - y);
  const out: number[][] = [];
  for (let i = 0; i < a.length - 2; i++) {
    if (i > 0 && a[i] === a[i - 1]) continue; // aynı ilk eleman
    let lo = i + 1;
    let hi = a.length - 1;
    while (lo < hi) {
      const sum = a[i] + a[lo] + a[hi];
      if (sum < 0) lo++;
      else if (sum > 0) hi--;
      else {
        out.push([a[i], a[lo], a[hi]]);
        lo++;
        while (lo < hi && a[lo] === a[lo - 1]) lo++; // aynı ikinci eleman
      }
    }
  }
  return out;
}

// --- deneme ---
assert.deepEqual(pairWithSum([5, 20, 35, 45, 60, 80, 110], 100), [1, 5]); // 20 + 80
assert.deepEqual(pairWithSum([1, 4, 6, 8, 11], 14), [2, 3]);
assert.equal(pairWithSum([50], 100), null); // kendisiyle eşleşmez
assert.equal(pairWithSum([1, 2, 3], 100), null);

const a = [1, 1, 2, 2, 3];
assert.equal(dedupe(a), 3);
assert.deepEqual(a.slice(0, 3), [1, 2, 3]);
assert.equal(dedupe([]), 0);

assert.deepEqual(threeSum([-1, 0, 1, 2, -1, -4]), [[-1, -1, 2], [-1, 0, 1]]);
assert.deepEqual(threeSum([0, 0, 0, 0]), [[0, 0, 0]]);
assert.deepEqual(threeSum([1, 2, 3]), []);
console.log("tamam");
