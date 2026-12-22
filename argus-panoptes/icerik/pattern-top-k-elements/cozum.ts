import assert from "node:assert/strict";

// less(a, b): a root'a daha yakın. Aynı sınıf min ve max heap olarak kullanılır.
class Heap<T> {
  readonly items: T[] = [];
  private less: (a: T, b: T) => boolean;
  constructor(less: (a: T, b: T) => boolean) {
    this.less = less;
  }
  push(x: T): void {
    const a = this.items;
    let i = a.push(x) - 1;
    for (let p = (i - 1) >> 1; i > 0 && this.less(a[i], a[p]); i = p, p = (i - 1) >> 1) [a[i], a[p]] = [a[p], a[i]];
  }
  // Root'u x ile değiştirir ve yerine indirir.
  replaceTop(x: T): void {
    const a = this.items;
    a[0] = x;
    for (let i = 0; ; ) {
      let s = i;
      for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && this.less(a[c], a[s])) s = c;
      if (s === i) return;
      [a[i], a[s]] = [a[s], a[i]];
      i = s;
    }
  }
}

// En yüksek puanlı k eleman, büyükten küçüğe. O(n log k) süre, O(k) alan
function topK<T>(items: Iterable<T>, k: number, score: (x: T) => number): T[] {
  if (k < 1) return [];
  const heap = new Heap<T>((a, b) => score(a) < score(b)); // root: en zayıf finalist
  for (const x of items) {
    if (heap.items.length < k) heap.push(x);
    else if (score(x) > score(heap.items[0])) heap.replaceTop(x);
  }
  return heap.items.sort((a, b) => score(b) - score(a));
}

// En sık geçen k eleman.
function topFrequent<T>(items: T[], k: number): T[] {
  const counts = new Map<T, number>();
  for (const x of items) counts.set(x, (counts.get(x) ?? 0) + 1);
  return topK(counts, k, ([, n]) => n).map(([x]) => x);
}

// Aynı soru bucket'larla, O(n): buckets[s] = s kez geçenler.
function topFrequentBuckets<T>(items: T[], k: number): T[] {
  const counts = new Map<T, number>();
  for (const x of items) counts.set(x, (counts.get(x) ?? 0) + 1);
  const buckets: T[][] = Array.from({ length: items.length + 1 }, () => []);
  for (const [x, n] of counts) buckets[n].push(x);
  return buckets.reverse().flat().slice(0, k);
}

// Merkeze en yakın k nokta: puanı eksi uzaklık yapınca "en büyük" "en yakın" olur.
const closest = (points: [number, number][], k: number): [number, number][] =>
  topK(points, k, ([x, y]) => -(x * x + y * y)); // karekök gerekmez

// --- deneme ---
const id = (x: number): number => x;
assert.deepEqual(topK([5, 1, 9, 3, 7, 6], 3, id), [9, 7, 6]);
assert.equal(topK([5, 1, 9, 3, 7, 6], 3, id).at(-1), 6); // 3. en büyük
assert.deepEqual(topK([2, 1], 5, id), [2, 1]);
assert.deepEqual(topK([1], 0, id), []);

const songs = ["a", "b", "a", "c", "b", "a", "d"];
assert.deepEqual(topFrequent(songs, 2), ["a", "b"]);
assert.deepEqual(topFrequentBuckets(songs, 2), ["a", "b"]);

assert.deepEqual(closest([[1, 3], [-2, 2], [5, 0], [0, 1]], 2), [[0, 1], [-2, 2]]);

const many = Array.from({ length: 100_003 }, (_, i) => (i * 7919) % 100_003);
assert.deepEqual(topK(many, 3, id), [100_002, 100_001, 100_000]);
console.log("tamam");
