import assert from "node:assert/strict";

// Yerinde sıralar, yer değiştirme sayısını döndürür. O(n²), sıralı array'de O(n).
function bubbleSort<T>(a: T[], less: (x: T, y: T) => boolean): number {
  let swaps = 0;
  for (let end = a.length - 1; end > 0; end--) {
    let swapped = false; // her turun başında sıfırla
    for (let j = 0; j < end; j++) {
      if (less(a[j + 1], a[j])) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
        swaps++;
      }
    }
    if (!swapped) break; // değişiklik yok: array sıralı
  }
  return swaps;
}

// --- deneme ---
const num = (x: number, y: number): boolean => x < y;

const a = [5, 1, 4, 2];
bubbleSort(a, num);
assert.deepEqual(a, [1, 2, 4, 5]);

assert.equal(bubbleSort([3, 2, 1], num), 3); // ters çift sayısı
assert.equal(bubbleSort([1, 2, 3], num), 0);
assert.equal(bubbleSort([], num), 0);

// Stability: yaşı eşit olanların sırası korunur.
const people = [
  { name: "Ali", age: 30 },
  { name: "Ece", age: 25 },
  { name: "Can", age: 30 },
  { name: "Su", age: 25 },
];
bubbleSort(people, (x, y) => x.age < y.age);
assert.deepEqual(people.map((p) => p.name), ["Ece", "Su", "Ali", "Can"]);
console.log("tamam");
