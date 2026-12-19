import assert from "node:assert/strict";

// İzin bayrakları: her özelliğe bir bit.
const READ = 1 << 0;
const WRITE = 1 << 1;
const EXEC = 1 << 2;
const has = (perm: number, mask: number): boolean => (perm & mask) === mask;

// Çiftler birbirini yok eder, tek geçen kalır. O(n) süre, O(1) alan
const singleNumber = (a: number[]): number => a.reduce((acc, x) => acc ^ x, 0);

// 0..n arasından eksik olan: index'leri ve değerleri birlikte XOR'la.
const missingNumber = (a: number[]): number => a.reduce((acc, x, i) => acc ^ x ^ (i + 1), 0);

// Tek kez geçen iki sayı.
function twoSingles(a: number[]): [number, number] {
  const both = singleNumber(a); // x ^ y
  const bit = both & -both; // x ile y'nin farklı olduğu bir bit
  const x = singleNumber(a.filter((v) => (v & bit) !== 0));
  return [x, both ^ x];
}

// 1 olan bitlerin sayısı: her adımda en sağdaki 1'i sil.
function countOnes(x: number): number {
  let n = 0;
  for (x >>>= 0; x !== 0; x = (x & (x - 1)) >>> 0) n++; // >>> 0: işaretsiz 32 bit
  return n;
}

const isPowerOfTwo = (x: number): boolean => x > 0 && (x & (x - 1)) === 0;

// Alt kümeler: 0'dan 2ⁿ - 1'e her sayı bir küme. O(n · 2ⁿ)
const subsets = <T>(items: T[]): T[][] =>
  Array.from({ length: 1 << items.length }, (_, mask) => items.filter((_x, i) => (mask >> i) & 1));

// --- deneme ---
let perm = READ | WRITE;
assert.equal(perm, 0b011);
assert.ok(has(perm, READ) && !has(perm, EXEC));
assert.equal(has(perm, READ | EXEC), false); // ikisi birden yok
perm &= ~WRITE;
assert.equal(perm, READ);
assert.equal(perm ^ EXEC, READ | EXEC);

assert.equal(singleNumber([4, 1, 2, 1, 2]), 4);
assert.equal(missingNumber([3, 0, 1]), 2);
assert.deepEqual(twoSingles([1, 2, 1, 3, 2, 5]).sort(), [3, 5]);

assert.equal(40 & 39, 32);
assert.equal(40 & -40, 8);
assert.equal(countOnes(0b1011), 3);
assert.equal(countOnes(-1), 32); // bütün bitler 1
assert.deepEqual([1, 2, 3, 64, 0, -8].map(isPowerOfTwo), [true, true, false, true, false, false]);

assert.deepEqual(subsets(["A", "B"]), [[], ["A"], ["B"], ["A", "B"]]);
assert.deepEqual(subsets(["A", "B", "C"])[5], ["A", "C"]); // 101
assert.equal((2 ** 32) | 0, 0); // 32 bite kırpılır
console.log("tamam");
