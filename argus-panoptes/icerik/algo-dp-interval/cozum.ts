import assert from "node:assert/strict";

// Kalası verilen noktalardan kesmenin en düşük ücreti; her kesim parçanın boyu kadar. O(n³)
function cutCost(length: number, cuts: number[]): number {
  const points = [0, ...cuts.toSorted((a, b) => a - b), length];
  const n = points.length;
  const f = Array.from({ length: n }, () => new Array<number>(n).fill(0)); // f[i][j]: i ile j arası
  for (let gap = 2; gap < n; gap++) { // kısa parçadan uzuna
    for (let i = 0; i + gap < n; i++) {
      const j = i + gap;
      let best = Infinity;
      for (let k = i + 1; k < j; k++) best = Math.min(best, f[i][k] + f[k][j]); // ilk kesim k'da
      f[i][j] = points[j] - points[i] + best;
    }
  }
  return f[0][n - 1];
}

// Harf silerek elde edilen en uzun palindrome'un boyu. O(n²)
function longestPalindrome(s: string): number {
  if (!s) return 0;
  const n = s.length;
  const f = Array.from({ length: n }, () => new Array<number>(n).fill(0)); // f[i][j]: s[i..j]
  for (let i = n - 1; i >= 0; i--) { // f[i+1] hazır olsun diye sondan başa
    f[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      f[i][j] = s[i] === s[j] ? f[i + 1][j - 1] + 2 : Math.max(f[i + 1][j], f[i][j - 1]);
    }
  }
  return f[0][n - 1];
}

// --- deneme ---
assert.equal(cutCost(10, [2, 4, 7]), 20);
assert.equal(cutCost(10, [7, 2, 4]), 20); // sıra önemli değil
assert.equal(cutCost(10, [3]), 10);
assert.equal(cutCost(10, []), 0);

assert.equal(longestPalindrome("KAYMAK"), 5); // KAYAK
assert.equal(longestPalindrome("ABC"), 1);
assert.equal(longestPalindrome("AA"), 2);
assert.equal(longestPalindrome(""), 0);
console.log("tamam");
