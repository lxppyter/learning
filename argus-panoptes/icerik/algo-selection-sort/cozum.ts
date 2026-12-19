import assert from "node:assert/strict";

// Yerinde sıralar, yer değiştirme sayısını döndürür. Her zaman O(n²) karşılaştırma.
function selectionSort(a: number[]): number {
  let swaps = 0;
  for (let i = 0; i < a.length - 1; i++) {
    let min = i; // değeri değil index'i tut
    for (let j = i + 1; j < a.length; j++) if (a[j] < a[min]) min = j;
    if (min !== i) {
      [a[i], a[min]] = [a[min], a[i]]; // tur başına en fazla bir yazma
      swaps++;
    }
  }
  return swaps;
}

// En büyük k eleman: k tur yeter. O(n · k)
function largestK(items: number[], k: number): number[] {
  const a = [...items];
  const count = Math.min(k, a.length);
  for (let i = 0; i < count; i++) {
    let max = i;
    for (let j = i + 1; j < a.length; j++) if (a[j] > a[max]) max = j;
    [a[i], a[max]] = [a[max], a[i]];
  }
  return a.slice(0, count);
}

// --- deneme ---
const a = [29, 10, 14, 37, 13];
assert.equal(selectionSort(a), 3); // dersteki tablo
assert.deepEqual(a, [10, 13, 14, 29, 37]);

assert.equal(selectionSort([1, 2, 3]), 0);
assert.equal(selectionSort([]), 0);

const b = Array.from({ length: 100 }, (_, i) => (i * 37) % 100);
assert.ok(selectionSort(b) <= 99);
assert.deepEqual(b, Array.from({ length: 100 }, (_, i) => i));

assert.deepEqual(largestK([4, 9, 1, 7, 8], 3), [9, 8, 7]);
assert.deepEqual(largestK([1], 5), [1]);
console.log("tamam");
