import assert from "node:assert/strict";

// Boyu k olan window'ların en büyük toplamı. O(n)
function maxSum(a: number[], k: number): number | null {
  if (k < 1 || k > a.length) return null;
  let sum = 0;
  for (let i = 0; i < k; i++) sum += a[i];
  let best = sum;
  for (let i = k; i < a.length; i++) {
    sum += a[i] - a[i - k]; // gireni ekle, çıkanı çıkar
    best = Math.max(best, sum);
  }
  return best;
}

// Tekrar eden harf içermeyen en uzun parçanın boyu. O(n)
function longestUnique(s: string): number {
  const last = new Map<string, number>(); // harf -> son görüldüğü yer
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    left = Math.max(left, (last.get(s[right]) ?? -1) + 1); // sol uç geri gitmez
    last.set(s[right], right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// Pozitif sayılarda toplamı en az target olan en kısa parça; yoksa 0. O(n)
function shortestAtLeast(a: number[], target: number): number {
  let best = Infinity;
  let sum = 0;
  let left = 0;
  for (let right = 0; right < a.length; right++) {
    sum += a[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1); // küçültmeden önce kaydet
      sum -= a[left++];
    }
  }
  return best === Infinity ? 0 : best;
}

// Her window'un en büyüğü: değerleri azalan sırada tutan index queue'su. O(n)
function windowMax(a: number[], k: number): number[] {
  const deque: number[] = [];
  let head = 0;
  const out: number[] = [];
  a.forEach((x, i) => {
    while (deque.length > head && a[deque[deque.length - 1]] <= x) deque.pop(); // artık en büyük olamaz
    deque.push(i);
    if (deque[head] <= i - k) head++; // window'dan çıktı
    if (i >= k - 1) out.push(a[deque[head]]);
  });
  return out;
}

// --- deneme ---
assert.equal(maxSum([2, 1, 5, 1, 3, 2], 3), 9);
assert.equal(maxSum([1, 2], 3), null);

assert.equal(longestUnique("abcab"), 3);
assert.equal(longestUnique("abba"), 2); // sol uç geri gitmemeli
assert.equal(longestUnique(""), 0);
assert.equal(longestUnique("aaaa"), 1);

assert.equal(shortestAtLeast([2, 3, 1, 2, 4, 3], 7), 2);
assert.equal(shortestAtLeast([1, 1, 1], 10), 0);

assert.deepEqual(windowMax([1, 3, -1, -3, 5, 3, 6, 7], 3), [3, 3, 5, 5, 6, 7]);
assert.deepEqual(windowMax([9, 8, 7], 1), [9, 8, 7]);
console.log("tamam");
