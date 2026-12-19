import assert from "node:assert/strict";

// prefix[i] = ilk i elemanın toplamı; başta 0.
class RangeSum {
  private prefix: number[] = [0];
  constructor(a: number[]) {
    for (const x of a) this.prefix.push(this.prefix[this.prefix.length - 1] + x);
  }
  // [l, r): l dahil, r hariç. O(1)
  sum(l: number, r: number): number {
    return this.prefix[r] - this.prefix[l];
  }
}

// Toplamı k olan parça sayısı. O(n), negatif sayılarla da çalışır.
function countWithSum(a: number[], k: number): number {
  const seen = new Map([[0, 1]]); // boş prefix: baştan başlayan parçalar için
  let prefix = 0;
  let count = 0;
  for (const x of a) {
    prefix += x;
    count += seen.get(prefix - k) ?? 0; // önce ara
    seen.set(prefix, (seen.get(prefix) ?? 0) + 1); // sonra ekle
  }
  return count;
}

// Difference array: her güncelleme O(1), sonda tek geçiş. [l, r) aralığına delta ekler.
function applyUpdates(n: number, updates: [l: number, r: number, delta: number][]): number[] {
  const diff = new Array<number>(n + 1).fill(0);
  for (const [l, r, delta] of updates) {
    diff[l] += delta;
    diff[r] -= delta;
  }
  let run = 0;
  return diff.slice(0, n).map((d) => (run += d));
}

// İki boyutlu: dikdörtgen toplamı O(1). Alt ve sağ sınırlar hariç.
class MatrixSum {
  private p: number[][];
  constructor(m: number[][]) {
    const cols = m[0]?.length ?? 0;
    this.p = [new Array<number>(cols + 1).fill(0)];
    m.forEach((row, r) => {
      const line = [0];
      row.forEach((x, c) => line.push(x + line[c] + this.p[r][c + 1] - this.p[r][c]));
      this.p.push(line);
    });
  }
  sum(top: number, left: number, bottom: number, right: number): number {
    return this.p[bottom][right] - this.p[top][right] - this.p[bottom][left] + this.p[top][left];
  }
}

// --- deneme ---
const s = new RangeSum([3, 1, 4, 1, 5]);
assert.equal(s.sum(1, 4), 6); // dersteki örnek
assert.equal(s.sum(0, 5), 14);
assert.equal(s.sum(2, 2), 0);

assert.equal(countWithSum([1, 2, 3, -3, 3], 3), 5); // dersteki tablo
assert.equal(countWithSum([0, 0], 0), 3);
assert.equal(countWithSum([], 0), 0);

assert.deepEqual(applyUpdates(5, [[1, 4, 10], [2, 5, 5]]), [0, 10, 15, 15, 5]);

const m = new MatrixSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
assert.equal(m.sum(1, 1, 3, 3), 28); // 5 + 6 + 8 + 9
assert.equal(m.sum(0, 0, 3, 3), 45);
console.log("tamam");
