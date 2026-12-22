import assert from "node:assert/strict";

// Dilde hazır ordered set yok: sıralı array ve binary search.
// Arama O(log n), araya ekleme O(n) ama tek bir blok kaydırma.

// x'ten küçük olmayan ilk elemanın index'i
function lowerBound(sorted: number[], x: number): number {
  let lo = 0;
  let hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Çakışmayan [start, end) rezervasyonları
class Calendar {
  private starts: number[] = [];
  private ends: number[] = []; // ends[i], starts[i]'nin bitişi

  book(start: number, end: number): boolean {
    const i = lowerBound(this.starts, start); // sonraki rezervasyon
    if (i > 0 && this.ends[i - 1] > start) return false; // önceki daha bitmemiş
    if (i < this.starts.length && this.starts[i] < end) return false; // sonraki erken başlıyor
    this.starts.splice(i, 0, start);
    this.ends.splice(i, 0, end);
    return true;
  }
}

// Sıralı listede x'e en yakın değer; eşit uzaklıkta küçük olan. Liste boşsa null. O(log n)
function nearest(sorted: number[], x: number): number | null {
  const i = lowerBound(sorted, x);
  const before = sorted[i - 1];
  const after = sorted[i];
  if (before === undefined) return after ?? null;
  if (after === undefined) return before;
  return x - before <= after - x ? before : after;
}

// --- deneme ---
const calendar = new Calendar();
assert.ok(calendar.book(13, 14));
assert.ok(calendar.book(9, 11));
assert.ok(calendar.book(17, 18));
assert.ok(calendar.book(14, 16)); // önceki tam 14'te bitiyor
assert.ok(!calendar.book(10, 12)); // önceki 11'de bitiyor
assert.ok(!calendar.book(16, 18)); // sonraki 17'de başlıyor
assert.ok(!calendar.book(9, 10)); // aynı anda başlıyor
assert.ok(calendar.book(16, 17)); // araya tam oturuyor

assert.equal(nearest([3, 8, 15], 10), 8);
assert.equal(nearest([3, 8, 15], 13), 15);
assert.equal(nearest([3, 9], 6), 3); // eşit uzaklık: küçük olan
assert.equal(nearest([3, 8], 1), 3);
assert.equal(nearest([3, 8], 99), 8);
assert.equal(nearest([], 5), null);
console.log("tamam");
