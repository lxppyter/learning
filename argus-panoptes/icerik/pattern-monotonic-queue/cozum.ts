import assert from "node:assert/strict";

// Kayan pencerenin en büyüğünü hep başta tutar. İşlemler ortalama O(1)
class MaxQueue {
  private items: { index: number; value: number }[] = []; // değerler büyükten küçüğe
  private head = 0; // shift() yerine: baştan çıkarmak O(1)

  push(index: number, value: number): void {
    while (this.items.length > this.head && this.items.at(-1)!.value <= value) this.items.pop();
    this.items.push({ index, value });
  }

  expire(left: number): void {
    while (this.items[this.head].index < left) this.head++;
  }

  max(): number {
    return this.items[this.head].value;
  }
}

// Boyu k olan her pencerenin en büyüğü. O(n)
function windowMax(nums: number[], k: number): number[] {
  const queue = new MaxQueue();
  const out: number[] = [];
  nums.forEach((x, i) => {
    queue.push(i, x);
    queue.expire(i - k + 1);
    if (i >= k - 1) out.push(queue.max());
  });
  return out;
}

// En büyüğü ile en küçüğünün farkı limit'i aşmayan en uzun parça. O(n)
function longestWithin(nums: number[], limit: number): number {
  const highs = new MaxQueue();
  const lows = new MaxQueue(); // eksi işaretli: en büyüğü, en küçük değerdir
  let left = 0;
  let best = 0;
  nums.forEach((x, right) => {
    highs.push(right, x);
    lows.push(right, -x);
    while (highs.max() + lows.max() > limit) {
      left++;
      highs.expire(left);
      lows.expire(left);
    }
    best = Math.max(best, right - left + 1);
  });
  return best;
}

// --- deneme ---
assert.deepEqual(windowMax([4, 2, 5, 3, 1, 2], 3), [5, 5, 5, 3]);
assert.deepEqual(windowMax([4, 2, 5], 1), [4, 2, 5]);
assert.deepEqual(windowMax([1, 2], 3), []); // pencere hiç dolmadı
assert.equal(longestWithin([4, 2, 5, 3, 1, 2], 2), 3); // 3, 1, 2
assert.equal(longestWithin([7, 7, 7], 0), 3);
assert.equal(longestWithin([], 5), 0);

const wave = Array.from({ length: 500 }, (_, i) => (i * 7919) % 211);
const slow = Array.from({ length: 500 - 24 }, (_, i) => Math.max(...wave.slice(i, i + 25)));
assert.deepEqual(windowMax(wave, 25), slow); // basit çözümle aynı
console.log("tamam");
