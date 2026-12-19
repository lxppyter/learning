import assert from "node:assert/strict";

// Bütün farklı subset'ler. O(n · 2ⁿ)
function subsets(nums: number[]): number[][] {
  const a = [...nums].sort((x, y) => x - y); // eşitler yan yana gelsin
  const out: number[][] = [];
  const path: number[] = [];
  const go = (start: number): void => {
    out.push([...path]); // kopya: path değişmeye devam edecek
    for (let i = start; i < a.length; i++) {
      if (i > start && a[i] === a[i - 1]) continue; // aynı seviyede aynı değer
      path.push(a[i]); // seç
      go(i + 1); // ilerle
      path.pop(); // geri al
    }
  };
  go(0);
  return out;
}

// Bütün sıralamalar. O(n · n!)
function permutations(nums: number[]): number[][] {
  const out: number[][] = [];
  const path: number[] = [];
  const used = nums.map(() => false);
  const go = (): void => {
    if (path.length === nums.length) {
      out.push([...path]);
      return;
    }
    nums.forEach((x, i) => {
      if (used[i]) return;
      used[i] = true;
      path.push(x);
      go();
      path.pop();
      used[i] = false;
    });
  };
  go();
  return out;
}

// Toplamı target olan combination'lar; her sayı istenildiği kadar kullanılabilir.
function combinationSum(nums: number[], target: number): number[][] {
  const a = [...nums].sort((x, y) => x - y);
  const out: number[][] = [];
  const path: number[] = [];
  const go = (start: number, left: number): void => {
    if (left === 0) out.push([...path]);
    for (let i = start; i < a.length && a[i] <= left; i++) { // büyükse sağındakiler de büyük: buda
      path.push(a[i]);
      go(i, left - a[i]); // i: aynı sayı tekrar seçilebilir
      path.pop();
    }
  };
  go(0, target);
  return out;
}

// n vezir: her çözüm, satır satır sütun numaraları. placed: yerleştirilen vezir sayısı.
function queens(n: number): { solutions: number[][]; placed: number } {
  const solutions: number[][] = [];
  const cols = new Set<number>();
  const down = new Set<number>(); // satır - sütun
  const up = new Set<number>(); // satır + sütun
  const path: number[] = [];
  let placed = 0;
  const go = (r: number): void => {
    if (r === n) solutions.push([...path]);
    for (let c = 0; r < n && c < n; c++) {
      if (cols.has(c) || down.has(r - c) || up.has(r + c)) continue; // buda
      placed++;
      path.push(c), cols.add(c), down.add(r - c), up.add(r + c);
      go(r + 1);
      path.pop(), cols.delete(c), down.delete(r - c), up.delete(r + c);
    }
  };
  go(0);
  return { solutions, placed };
}

// --- deneme ---
assert.deepEqual(subsets([1, 2, 3]), [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]);
assert.equal(subsets([1, 2, 2]).length, 6); // tekrarsız
assert.deepEqual(permutations([1, 2, 3]), [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]);
assert.equal(permutations([1, 2, 3, 4, 5]).length, 120);
assert.deepEqual(combinationSum([7, 2, 3, 6], 7), [[2, 2, 3], [7]]);
assert.deepEqual(combinationSum([2], 3), []);

assert.deepEqual(queens(4).solutions, [[1, 3, 0, 2], [2, 0, 3, 1]]);
assert.equal(queens(3).solutions.length, 0);
const eight = queens(8);
assert.equal(eight.solutions.length, 92);
assert.equal(eight.placed, 2056); // pruning sayesinde 16,8 milyon yerine
console.log("tamam");
