import assert from "node:assert/strict";

// a[i]'yi, ilk size elemandan oluşan max-heap içinde yerine indirir. O(log n)
function siftDown(a: number[], i: number, size: number): void {
  while (true) {
    let largest = i;
    for (const c of [2 * i + 1, 2 * i + 2]) if (c < size && a[c] > a[largest]) largest = c;
    if (largest === i) return;
    [a[i], a[largest]] = [a[largest], a[i]];
    i = largest;
  }
}

function buildMaxHeap(a: number[]): void {
  for (let i = (a.length >> 1) - 1; i >= 0; i--) siftDown(a, i, a.length); // O(n)
}

// Yerinde sıralar. En kötü durumda da O(n log n), ek alan O(1).
function heapSort(a: number[]): void {
  buildMaxHeap(a);
  for (let end = a.length - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]]; // en büyük yerine oturdu
    siftDown(a, 0, end); // heap'in güncel boyutu: end
  }
}

// En büyük k eleman, büyükten küçüğe. O(n + k log n)
function largestK(items: number[], k: number): number[] {
  const a = [...items];
  buildMaxHeap(a);
  const out: number[] = [];
  for (let end = a.length - 1; end >= 0 && out.length < k; end--) {
    out.push(a[0]);
    [a[0], a[end]] = [a[end], a[0]];
    siftDown(a, 0, end);
  }
  return out;
}

// --- deneme ---
const h = [4, 10, 3, 5, 1];
buildMaxHeap(h);
assert.deepEqual(h, [10, 5, 3, 4, 1]); // dersteki heap
heapSort(h);
assert.deepEqual(h, [1, 3, 4, 5, 10]);

for (const input of [[], [1], [2, 1], [3, 3, 3], [5, -2, 0, 9, -7, 5]]) {
  const want = [...input].sort((x, y) => x - y);
  heapSort(input);
  assert.deepEqual(input, want);
}
const big = Array.from({ length: 10_007 }, (_, i) => (i * 7919) % 10_007);
heapSort(big);
assert.ok(big.every((x, i) => x === i));

assert.deepEqual(largestK([4, 10, 3, 5, 1], 2), [10, 5]);
assert.deepEqual(largestK([1], 3), [1]);
console.log("tamam");
