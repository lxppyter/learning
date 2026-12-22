import assert from "node:assert/strict";

// Değerler 0 ile max arasında tam sayı. Karşılaştırma yok, sayma var: O(n + max)
function countingSort(nums: number[], max: number): number[] {
  const counts = new Array<number>(max + 1).fill(0);
  for (const x of nums) counts[x]++;
  return counts.flatMap((count, value) => new Array<number>(count).fill(value));
}

// Negatif olmayan tam sayılar, en sağdaki basamaktan başlayarak. O(basamak · n)
function radixSort(nums: number[]): number[] {
  const max = nums.reduce((a, b) => Math.max(a, b), 0);
  for (let unit = 1; unit <= max; unit *= 10) {
    const buckets: number[][] = Array.from({ length: 10 }, () => []);
    for (const x of nums) buckets[Math.floor(x / unit) % 10].push(x); // sona ekle: stable kalır
    nums = buckets.flat();
  }
  return nums;
}

type Student = { name: string; score: number };

// Puana göre büyükten küçüğe, eşitse ada göre. O(n log n)
function ranking(students: Student[]): string[] {
  return [...students]
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "tr"))
    .map((s) => s.name);
}

// --- deneme ---
assert.deepEqual(countingSort([3, 1, 3, 0, 1, 3], 3), [0, 1, 1, 3, 3, 3]);
assert.deepEqual(countingSort([], 120), []);

assert.deepEqual(radixSort([170, 45, 75, 90, 802, 24, 2, 66]), [2, 24, 45, 66, 75, 90, 170, 802]);
assert.deepEqual(radixSort([0, 0]), [0, 0]);

const many = Array.from({ length: 50_000 }, (_, i) => (i * 7919) % 100_003);
assert.deepEqual(radixSort(many), [...many].sort((a, b) => a - b));

const students = [{ name: "Ece", score: 85 }, { name: "Can", score: 90 }, { name: "Ada", score: 85 }];
assert.deepEqual(ranking(students), ["Can", "Ada", "Ece"]);
console.log("tamam");
