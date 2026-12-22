import assert from "node:assert/strict";

// n seçenekten k tanesi, sıra önemsiz. BigInt: sonuç ne kadar büyürse büyüsün doğru. O(k)
function choose(n: number, k: number): bigint {
  if (k < 0 || k > n) return 0n;
  let result = 1n;
  for (let i = 1; i <= Math.min(k, n - k); i++) {
    result = (result * BigInt(n - i + 1)) / BigInt(i); // bölme hep tam çıkar
  }
  return result;
}

const MOD = 1_000_000_007n;

function power(base: bigint, exp: bigint): bigint {
  let result = 1n;
  for (; exp > 0n; exp >>= 1n) {
    if (exp & 1n) result = (result * base) % MOD;
    base = (base * base) % MOD;
  }
  return result;
}

// C(n, k) mod 1.000.000.007: bölmek yerine tersiyle çarpar. n < MOD olmalı. O(k)
function chooseMod(n: number, k: number): bigint {
  if (k < 0 || k > n) return 0n;
  let top = 1n;
  let bottom = 1n;
  for (let i = 1; i <= Math.min(k, n - k); i++) {
    top = (top * BigInt(n - i + 1)) % MOD;
    bottom = (bottom * BigInt(i)) % MOD;
  }
  return (top * power(bottom, MOD - 2n)) % MOD;
}

// Listeyi bir sonraki sıralamaya çevirir; son sıralamadaysa false döner. O(n)
function nextPermutation(nums: number[]): boolean {
  let i = nums.length - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--; // düşüşün bozulduğu yer
  if (i < 0) return false;
  let j = nums.length - 1;
  while (nums[j] <= nums[i]) j--; // sağdaki, nums[i]'den büyük en küçük
  [nums[i], nums[j]] = [nums[j], nums[i]];
  for (let a = i + 1, b = nums.length - 1; a < b; a++, b--) [nums[a], nums[b]] = [nums[b], nums[a]];
  return true;
}

// --- deneme ---
assert.equal(choose(10, 3), 120n);
assert.equal(choose(34, 17), 2333606220n); // 32 bit'e sığmaz
assert.equal(choose(5, 0), 1n);
assert.equal(choose(3, 5), 0n);
assert.equal(chooseMod(10, 3), 120n);
assert.equal(chooseMod(1000, 500), 159835829n);
assert.equal(chooseMod(1000, 500), choose(1000, 500) % MOD);

const order = [1, 3, 5, 4, 2];
assert.ok(nextPermutation(order));
assert.deepEqual(order, [1, 4, 2, 3, 5]);
assert.ok(!nextPermutation([3, 2, 1]));
const digits = [1, 2, 3, 4, 5];
let count = 1;
while (nextPermutation(digits)) count++;
assert.equal(count, 120); // 5!
console.log("tamam");
