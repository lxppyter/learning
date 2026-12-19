import assert from "node:assert/strict";

// Yukarıdan aşağı: her cevabı bir kez hesapla, sakla. O(n) süre, O(n) alan
function climbMemo(n: number, memo = new Map<number, number>()): number {
  if (n <= 1) return 1;
  const saved = memo.get(n);
  if (saved !== undefined) return saved;
  const ways = climbMemo(n - 1, memo) + climbMemo(n - 2, memo);
  memo.set(n, ways);
  return ways;
}

// Aşağıdan yukarı: yalnızca son iki değer. O(n) süre, O(1) alan
function climb(n: number): number {
  let prev = 1; // f(0)
  let cur = 1; // f(1)
  for (let i = 2; i <= n; i++) [prev, cur] = [cur, prev + cur];
  return cur;
}

// amount'u ödemek için en az para sayısı; ödenemiyorsa -1. O(amount · para türü)
function minCoins(coins: number[], amount: number): number {
  const f = new Array<number>(amount + 1).fill(Infinity); // ulaşılamaz
  f[0] = 0;
  for (let x = 1; x <= amount; x++) {
    for (const c of coins) if (c <= x) f[x] = Math.min(f[x], f[x - c] + 1);
  }
  return f[amount] === Infinity ? -1 : f[amount];
}

// --- deneme ---
assert.deepEqual([1, 2, 3, 4, 5].map((n) => climb(n)), [1, 2, 3, 5, 8]);
for (let n = 0; n <= 40; n++) assert.equal(climbMemo(n), climb(n));
assert.equal(climb(50), 20_365_011_074);

assert.equal(minCoins([1, 5, 6], 10), 2); // açgözlü yöntem 5 derdi
assert.equal(minCoins([1, 5, 6], 0), 0);
assert.equal(minCoins([5], 3), -1);
assert.equal(minCoins([2, 5], 11), 4); // 5 + 2 + 2 + 2
console.log("tamam");
