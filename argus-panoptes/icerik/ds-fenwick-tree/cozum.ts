import assert from "node:assert/strict";

// En sağdaki 1 bitinin değeri.
const lowbit = (i: number): number => i & -i;

// Toplam için Fenwick tree. Index'ler 1..n.
class Fenwick {
  private t: number[];

  // O(n): her yuva toplamını kendisini kapsayan bir sonraki yuvaya aktarır.
  constructor(items: number[]) {
    this.t = [0, ...items];
    for (let i = 1; i < this.t.length; i++) {
      const up = i + lowbit(i);
      if (up < this.t.length) this.t[up] += this.t[i];
    }
  }

  // i'inci elemanı delta kadar artır. O(log n)
  add(i: number, delta: number): void {
    if (i < 1) throw new RangeError("index 1'den başlar"); // 0 sonsuz döngü olurdu
    for (; i < this.t.length; i += lowbit(i)) this.t[i] += delta;
  }

  // İlk i elemanın toplamı. O(log n)
  prefix(i: number): number {
    let sum = 0;
    for (; i > 0; i -= lowbit(i)) sum += this.t[i];
    return sum;
  }

  // l ve r dahil.
  range(l: number, r: number): number {
    return this.prefix(r) - this.prefix(l - 1);
  }
}

// Ters çift sayısı: i < j ama a[i] > a[j]. O(n log n)
function countInversions(a: number[]): number {
  const sorted = [...new Set(a)].sort((x, y) => x - y);
  const rank = new Map(sorted.map((v, i) => [v, i + 1])); // değerleri 1..k'ye sıkıştır
  const seen = new Fenwick(new Array<number>(sorted.length).fill(0));
  let count = 0;
  for (const [i, x] of a.entries()) {
    const r = rank.get(x)!;
    count += i - seen.prefix(r); // x'ten büyük olanlar
    seen.add(r, 1);
  }
  return count;
}

// --- deneme ---
assert.equal(lowbit(12), 4);
const f = new Fenwick([2, 1, 5, 3, 4, 7, 6]);
assert.equal(f.prefix(7), 28);
assert.equal(f.range(3, 5), 12);
f.add(5, 10);
assert.equal(f.range(3, 5), 22);
assert.equal(f.prefix(4), 11); // 5'ten öncekiler değişmedi
assert.throws(() => f.add(0, 1), RangeError);

assert.equal(countInversions([3, 1, 2]), 2);
assert.equal(countInversions([1, 2, 3]), 0);
assert.equal(countInversions([5, 4, 3, 2, 1]), 10);
assert.equal(countInversions([2, 2, 1]), 2); // eşitler ters çift değil
console.log("tamam");
