import assert from "node:assert/strict";

// Her gün için: daha sıcak bir güne kaç gün var? Yoksa 0. O(n)
function daysUntilWarmer(temps: number[]): number[] {
  const wait = new Array<number>(temps.length).fill(0);
  const stack: number[] = []; // cevabını bekleyen günlerin index'leri
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[stack.at(-1)!] < temps[i]) {
      const j = stack.pop()!;
      wait[j] = i - j;
    }
    stack.push(i);
  }
  return wait;
}

// Histograma sığan en büyük dikdörtgenin alanı. O(n)
function largestRectangle(heights: number[]): number {
  const stack: number[] = []; // boyları küçükten büyüğe giden sütunlar
  let best = 0;
  for (let i = 0; i <= heights.length; i++) {
    const current = i < heights.length ? heights[i] : 0; // sondaki 0, stack'i boşaltır
    while (stack.length && heights[stack.at(-1)!] >= current) {
      const height = heights[stack.pop()!];
      const left = stack.length ? stack.at(-1)! + 1 : 0;
      best = Math.max(best, height * (i - left));
    }
    stack.push(i);
  }
  return best;
}

// --- deneme ---
assert.deepEqual(daysUntilWarmer([21, 19, 20, 24, 22, 25]), [3, 1, 1, 2, 1, 0]);
assert.deepEqual(daysUntilWarmer([20, 20]), [0, 0]); // eşit, daha sıcak değildir
assert.equal(largestRectangle([3, 1, 4, 5, 2]), 8);
assert.equal(largestRectangle([2, 2, 2]), 6);
assert.equal(largestRectangle([]), 0);

// Basit çözümle aynı sonuç: her başlangıçtan sağa uzat.
const wave = Array.from({ length: 300 }, (_, i) => (i * 7919) % 101);
let slow = 0;
for (let i = 0; i < wave.length; i++) {
  for (let j = i, low = wave[i]; j < wave.length; j++) {
    low = Math.min(low, wave[j]);
    slow = Math.max(slow, low * (j - i + 1));
  }
}
assert.equal(largestRectangle(wave), slow);
console.log("tamam");
