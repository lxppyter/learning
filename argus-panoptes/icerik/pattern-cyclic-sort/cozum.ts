import assert from "node:assert/strict";

// 1..n arasındaki değerleri v - 1 index'ine yerleştirir; diğerlerine dokunmaz. O(n)
function place(a: number[]): void {
  for (let i = 0; i < a.length; ) {
    const home = a[i] - 1;
    // Gideceği yerde aynı değer varsa dur: tekrarlarda sonsuz döngüyü önler.
    if (a[i] >= 1 && a[i] <= a.length && a[home] !== a[i]) [a[i], a[home]] = [a[home], a[i]];
    else i++; // yalnızca bu index'in işi bitince ilerle
  }
}

// 1..n değerli array'de hiç geçmeyen sayılar ve yerinde olmayan tekrarlar.
function missingAndExtra(items: number[]): { missing: number[]; extra: number[] } {
  const a = [...items];
  place(a);
  const missing: number[] = [];
  const extra: number[] = [];
  a.forEach((v, i) => {
    if (v !== i + 1) {
      missing.push(i + 1);
      extra.push(v);
    }
  });
  return { missing, extra };
}

// Array'de olmayan en küçük pozitif sayı. O(n) süre, yerleştirme O(1) ek alan
function firstMissingPositive(items: number[]): number {
  const a = [...items];
  place(a);
  const i = a.findIndex((v, k) => v !== k + 1);
  return i === -1 ? a.length + 1 : i + 1;
}

// --- deneme ---
const a = [3, 1, 5, 4, 2];
place(a);
assert.deepEqual(a, [1, 2, 3, 4, 5]);

const r = missingAndExtra([4, 3, 2, 7, 8, 2, 3, 1]);
assert.deepEqual(r.missing, [5, 6]);
assert.deepEqual(r.extra.sort(), [2, 3]);
assert.deepEqual(missingAndExtra([2, 3, 1, 8, 2, 3, 5, 1]).missing, [4, 6, 7]);

assert.equal(firstMissingPositive([3, 4, -1, 1]), 2);
assert.equal(firstMissingPositive([7, 8, 9]), 1);
assert.equal(firstMissingPositive([1, 2, 3]), 4);
assert.equal(firstMissingPositive([1, 1]), 2); // tekrar sonsuz döngüye sokmaz
assert.equal(firstMissingPositive([]), 1);
console.log("tamam");
