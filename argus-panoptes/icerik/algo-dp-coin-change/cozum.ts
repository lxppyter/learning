import assert from "node:assert/strict";

// En az sayıda jetonun kendisi; ödenemiyorsa null. O(tutar · jeton türü)
function fewestCoins(coins: number[], amount: number): number[] | null {
  const f = new Array<number>(amount + 1).fill(Infinity); // ulaşılamaz
  const last = new Array<number>(amount + 1).fill(0); // son verilen jeton
  f[0] = 0;
  for (let x = 1; x <= amount; x++) {
    for (const c of coins) {
      if (c <= x && f[x - c] + 1 < f[x]) {
        f[x] = f[x - c] + 1;
        last[x] = c;
      }
    }
  }
  if (f[amount] === Infinity) return null;

  const used: number[] = [];
  for (let x = amount; x > 0; x -= last[x]) used.push(last[x]);
  return used;
}

// Sıra önemsiz: 1+1+4 ile 4+1+1 aynı. Jetonlar dış döngüde.
function countCombinations(coins: number[], amount: number): number {
  const ways = new Array<number>(amount + 1).fill(0);
  ways[0] = 1; // hiç jeton vermemek
  for (const c of coins) {
    for (let x = c; x <= amount; x++) ways[x] += ways[x - c];
  }
  return ways[amount];
}

// Sıra önemli: 1+1+4 ile 4+1+1 farklı. Tutarlar dış döngüde.
function countSequences(coins: number[], amount: number): number {
  const ways = new Array<number>(amount + 1).fill(0);
  ways[0] = 1;
  for (let x = 1; x <= amount; x++) {
    for (const c of coins) if (c <= x) ways[x] += ways[x - c];
  }
  return ways[amount];
}

// --- deneme ---
assert.deepEqual(fewestCoins([1, 3, 4], 6), [3, 3]); // en büyükten başlasaydık 3 jeton
assert.deepEqual(fewestCoins([1, 3, 4], 0), []);
assert.equal(fewestCoins([5, 10], 12), null);

assert.equal(countCombinations([1, 3, 4], 6), 4);
assert.equal(countCombinations([1, 2, 5], 5), 4);
assert.equal(countCombinations([5, 10], 12), 0);
assert.equal(countSequences([1, 3, 4], 6), 9);
console.log("tamam");
