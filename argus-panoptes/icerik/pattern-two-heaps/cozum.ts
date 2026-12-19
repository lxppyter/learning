import assert from "node:assert/strict";

// less(a, b): a root'a daha yakın (bkz. heap dersi).
class Heap {
  private a: number[] = [];
  private less: (x: number, y: number) => boolean;
  constructor(less: (x: number, y: number) => boolean) {
    this.less = less;
  }
  get size(): number {
    return this.a.length;
  }
  get top(): number {
    return this.a[0];
  }
  push(x: number): void {
    const a = this.a;
    let i = a.push(x) - 1;
    for (let p = (i - 1) >> 1; i > 0 && this.less(a[i], a[p]); i = p, p = (i - 1) >> 1) [a[i], a[p]] = [a[p], a[i]];
  }
  pop(): number {
    const a = this.a;
    const top = a[0];
    const last = a.pop()!;
    if (a.length > 0) {
      a[0] = last;
      for (let i = 0; ; ) {
        let s = i;
        for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && this.less(a[c], a[s])) s = c;
        if (s === i) break;
        [a[i], a[s]] = [a[s], a[i]];
        i = s;
      }
    }
    return top;
  }
}

class MedianStream {
  private low = new Heap((x, y) => x > y); // küçük yarı, root'u en büyüğü
  private high = new Heap((x, y) => x < y); // büyük yarı, root'u en küçüğü

  // O(log n)
  add(x: number): void {
    this.low.push(x);
    this.high.push(this.low.pop()); // her küçük <= her büyük
    if (this.high.size > this.low.size) this.low.push(this.high.pop()); // boyut dengesi
  }

  // O(1); henüz veri yoksa null.
  median(): number | null {
    if (this.low.size === 0) return null;
    return this.low.size > this.high.size ? this.low.top : (this.low.top + this.high.top) / 2;
  }
}

// --- deneme ---
const m = new MedianStream();
assert.equal(m.median(), null);
const seen = [5, 15, 1, 3].map((x) => {
  m.add(x);
  return m.median();
});
assert.deepEqual(seen, [5, 10, 5, 4]); // dersteki tablo

// Her adımda sıralayarak bulunan median'la karşılaştır.
const s = new MedianStream();
const sorted: number[] = [];
for (let i = 0; i < 1000; i++) {
  const x = (i * 7919) % 101; // tekrarlar da var
  s.add(x);
  sorted.push(x);
  sorted.sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  assert.equal(s.median(), sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2);
}
console.log("tamam");
