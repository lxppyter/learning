import assert from "node:assert/strict";

// Aşağıdan yukarı segment tree. combine birleşmeli bir işlem, identity etkisiz değeri.
class SegmentTree {
  private n: number;
  private t: number[]; // leaf'ler t[n .. 2n-1], i'nin child'ları 2i ve 2i+1
  private combine: (a: number, b: number) => number;
  private identity: number;

  // O(n)
  constructor(items: number[], combine: (a: number, b: number) => number, identity: number) {
    this.n = items.length;
    this.combine = combine;
    this.identity = identity;
    this.t = new Array<number>(this.n).fill(identity).concat(items);
    for (let i = this.n - 1; i > 0; i--) this.t[i] = combine(this.t[2 * i], this.t[2 * i + 1]);
  }

  // O(log n): leaf'i değiştir, root'a kadar yeniden hesapla.
  update(i: number, value: number): void {
    let p = i + this.n;
    this.t[p] = value;
    for (p >>= 1; p > 0; p >>= 1) this.t[p] = this.combine(this.t[2 * p], this.t[2 * p + 1]);
  }

  // [l, r): l dahil, r hariç. O(log n)
  query(l: number, r: number): number {
    let left = this.identity;
    let right = this.identity;
    for (let a = l + this.n, b = r + this.n; a < b; a >>= 1, b >>= 1) {
      if (a & 1) left = this.combine(left, this.t[a++]); // sağ child: tek başına al
      if (b & 1) right = this.combine(this.t[--b], right);
    }
    return this.combine(left, right);
  }
}

// --- deneme ---
const add = (a: number, b: number): number => a + b;
const sum = new SegmentTree([2, 1, 5, 3], add, 0);
assert.equal(sum.query(0, 4), 11);
assert.equal(sum.query(1, 4), 9); // dersteki tablo
sum.update(2, 10);
assert.equal(sum.query(1, 4), 14);
assert.equal(sum.query(2, 2), 0); // boş aralık

const min = new SegmentTree([4, 7, 2, 9, 5], Math.min, Infinity);
assert.equal(min.query(0, 2), 4);
assert.equal(min.query(1, 5), 2);
min.update(2, 8);
assert.equal(min.query(1, 5), 5);

// Düz taramayla karşılaştır: her uzunluk ve her aralık.
for (let n = 1; n <= 17; n++) {
  const a = Array.from({ length: n }, (_, i) => (i * 7919) % 31);
  const t = new SegmentTree(a, add, 0);
  for (let l = 0; l <= n; l++) for (let r = l; r <= n; r++) assert.equal(t.query(l, r), a.slice(l, r).reduce(add, 0));
}
console.log("tamam");
