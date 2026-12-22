import assert from "node:assert/strict";

// Kapalı aralık [lo, hi]. Bulursa index, yoksa -1. O(log n)
function binarySearch(a: number[], x: number): number {
  let lo = 0;
  let hi = a.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] === x) return mid;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

// Yarı açık aralık [lo, hi). x'ten küçük olmayan ilk konum.
function lowerBound(a: number[], x: number): number {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] < x) lo = mid + 1; // mid kesinlikle cevap değil
    else hi = mid; // mid cevap olabilir
  }
  return lo;
}

// x'ten büyük ilk konum.
function upperBound(a: number[], x: number): number {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Döndürülmüş sıralı array: iki yarıdan en az biri her zaman sıralıdır.
function searchRotated(a: number[], x: number): number {
  let lo = 0;
  let hi = a.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] === x) return mid;
    if (a[lo] <= a[mid]) {
      if (a[lo] <= x && x < a[mid]) hi = mid - 1; // sol yarı sıralı ve x içinde
      else lo = mid + 1;
    } else if (a[mid] < x && x <= a[hi]) lo = mid + 1; // sağ yarı sıralı ve x içinde
    else hi = mid - 1;
  }
  return -1;
}

// --- deneme ---
const a = [1, 3, 4, 6, 7, 8, 10, 13, 14];
a.forEach((x, i) => assert.equal(binarySearch(a, x), i));
assert.equal(binarySearch(a, 11), -1);
assert.equal(binarySearch([], 1), -1);

assert.equal(lowerBound([1, 3, 3, 3, 7], 3), 1);
assert.equal(upperBound([1, 3, 3, 3, 7], 3), 4); // 4 - 1 = 3 tane 3 var
assert.equal(lowerBound([2, 5, 5, 5, 9], 6), 4);
assert.equal(lowerBound([1, 2], 99), 2); // hepsi küçük: array'in sonu

const r = [6, 7, 9, 1, 3, 4];
r.forEach((x, i) => assert.equal(searchRotated(r, x), i));
assert.equal(searchRotated(r, 5), -1);
console.log("tamam");
