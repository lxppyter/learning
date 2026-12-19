import assert from "node:assert/strict";

const randInt = (lo: number, hi: number): number => lo + Math.floor(Math.random() * (hi - lo + 1));

// Üçe ayırma: [lo, lt) küçük, [lt, gt] eşit, (gt, hi] büyük. O(hi - lo)
function partition(a: number[], lo: number, hi: number): [number, number] {
  const pivot = a[randInt(lo, hi)]; // rastgele pivot: sıralı girdi sorun olmaz
  let lt = lo;
  let i = lo;
  let gt = hi;
  while (i <= gt) {
    if (a[i] < pivot) {
      [a[lt], a[i]] = [a[i], a[lt]];
      lt++;
      i++;
    } else if (a[i] > pivot) {
      [a[i], a[gt]] = [a[gt], a[i]];
      gt--; // i ilerlemez: gelen elemana bakılmadı
    } else i++;
  }
  return [lt, gt];
}

// Yerinde sıralar. Ortalama O(n log n).
function quickSort(a: number[], lo = 0, hi = a.length - 1): void {
  while (lo < hi) {
    const [lt, gt] = partition(a, lo, hi);
    // Küçük tarafa recursive in, büyüğüne döngüyle devam et: derinlik O(log n).
    if (lt - lo < hi - gt) {
      quickSort(a, lo, lt - 1);
      lo = gt + 1;
    } else {
      quickSort(a, gt + 1, hi);
      hi = lt - 1;
    }
  }
}

// k'ıncı en küçük eleman (k = 0 en küçük). Ortalama O(n).
function quickSelect(items: number[], k: number): number {
  if (k < 0 || k >= items.length) throw new RangeError("k dizinin dışında");
  const a = [...items];
  let lo = 0;
  let hi = a.length - 1;
  while (true) {
    const [lt, gt] = partition(a, lo, hi);
    if (k < lt) hi = lt - 1;
    else if (k > gt) lo = gt + 1;
    else return a[k]; // k eşitlerin arasında
  }
}

// --- deneme ---
const a = [7, 2, 9, 4, 5];
quickSort(a);
assert.deepEqual(a, [2, 4, 5, 7, 9]);
const empty: number[] = [];
quickSort(empty);
assert.deepEqual(empty, []);

const range = Array.from({ length: 50_000 }, (_, i) => i);
for (const input of [[...range], [...range].reverse(), range.map((i) => (i * 7919) % 50_000)]) {
  quickSort(input); // sıralı ve ters girdi de hızlı
  assert.deepEqual(input, range);
}
const same = new Array<number>(50_000).fill(7); // eşit elemanlar da
quickSort(same);
assert.ok(same.every((x) => x === 7));

assert.equal(quickSelect([7, 2, 9, 4, 5], 0), 2);
assert.equal(quickSelect([7, 2, 9, 4, 5], 2), 5); // ortanca
assert.equal(quickSelect([3, 3, 3, 1], 1), 3);
assert.throws(() => quickSelect([1], 1), RangeError);
console.log("tamam");
