import assert from "node:assert/strict";

// Sıralansaydı index k'da duracak eleman. Verilen listeyi değiştirmez. Ortalama O(n)
function quickselect(input: number[], k: number): number {
  const nums = [...input];
  let lo = 0;
  let hi = nums.length - 1;
  while (true) {
    const pivot = nums[lo + Math.floor(Math.random() * (hi - lo + 1))];
    // Üçe ayır: [lo, lt) küçükler, [lt, gt] eşitler, (gt, hi] büyükler
    let lt = lo;
    let gt = hi;
    for (let i = lo; i <= gt; ) {
      if (nums[i] < pivot) {
        [nums[i], nums[lt]] = [nums[lt], nums[i]];
        lt++;
        i++;
      } else if (nums[i] > pivot) {
        [nums[i], nums[gt]] = [nums[gt], nums[i]];
        gt--; // i ilerlemez: sağdan gelene daha bakılmadı
      } else i++;
    }
    if (k < lt) hi = lt - 1;
    else if (k > gt) lo = gt + 1;
    else return pivot;
  }
}

const kthLargest = (nums: number[], k: number) => quickselect(nums, nums.length - k);

// p: 1–100. Değerlerin en az yüzde p'si bu sayıdan küçük ya da ona eşit.
const percentile = (nums: number[], p: number) => quickselect(nums, Math.ceil((nums.length * p) / 100) - 1);

// --- deneme ---
const times = [7, 2, 9, 4, 3, 8];
assert.equal(quickselect(times, 2), 4);
assert.equal(kthLargest(times, 1), 9);
assert.deepEqual(times, [7, 2, 9, 4, 3, 8]); // liste değişmedi
assert.equal(quickselect([5, 5, 5, 5], 3), 5);
assert.equal(quickselect([1], 0), 1);

const latencies = Array.from({ length: 1000 }, (_, i) => ((i * 7) % 1000) + 1); // karışık 1…1000
assert.equal(percentile(latencies, 95), 950);
const sorted = latencies.toSorted((a, b) => a - b);
for (let k = 0; k < 1000; k += 37) assert.equal(quickselect(latencies, k), sorted[k]);
console.log("tamam");
