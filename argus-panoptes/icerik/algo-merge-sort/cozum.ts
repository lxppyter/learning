import assert from "node:assert/strict";

// Stable sıralama. Yeni array döndürür ve ters çiftleri sayar. O(n log n), ek alan O(n)
function mergeSort<T>(items: T[], key: (x: T) => number): { sorted: T[]; inversions: number } {
  const a = [...items];
  const buf = new Array<T>(a.length); // tek yardımcı array yeter
  let inversions = 0;

  // [lo, hi) aralığını sıralar.
  const sort = (lo: number, hi: number): void => {
    if (hi - lo < 2) return; // 0 ya da 1 eleman sıralıdır
    const mid = (lo + hi) >> 1;
    sort(lo, mid);
    sort(mid, hi);
    let i = lo;
    let j = mid;
    for (let k = lo; k < hi; k++) {
      // Eşitlikte soldakini al: stability buradan gelir.
      if (j >= hi || (i < mid && key(a[i]) <= key(a[j]))) buf[k] = a[i++];
      else {
        inversions += mid - i; // sağdaki, soldaki kalanların hepsinden küçük
        buf[k] = a[j++];
      }
    }
    for (let k = lo; k < hi; k++) a[k] = buf[k];
  };

  sort(0, a.length);
  return { sorted: a, inversions };
}

// --- deneme ---
const id = (x: number): number => x;
assert.deepEqual(mergeSort([38, 27, 43, 3], id).sorted, [3, 27, 38, 43]);
assert.deepEqual(mergeSort([], id).sorted, []);
assert.deepEqual(mergeSort([1], id).sorted, [1]);

assert.equal(mergeSort([3, 1, 2], id).inversions, 2);
assert.equal(mergeSort([5, 4, 3, 2, 1], id).inversions, 10);
assert.equal(mergeSort([2, 2, 2], id).inversions, 0);

const people: [string, number][] = [["Ali", 30], ["Ece", 25], ["Can", 30], ["Su", 25]];
assert.deepEqual(mergeSort(people, (p) => p[1]).sorted.map((p) => p[0]), ["Ece", "Su", "Ali", "Can"]);

const big = Array.from({ length: 10_007 }, (_, i) => (i * 7919) % 10_007);
assert.deepEqual(mergeSort(big, id).sorted, Array.from({ length: 10_007 }, (_, i) => i));
console.log("tamam");
