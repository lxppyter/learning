import java.util.concurrent.ThreadLocalRandom;

void swap(int[] nums, int i, int j) {
  int t = nums[i];
  nums[i] = nums[j];
  nums[j] = t;
}

// Sıralansaydı index k'da duracak eleman. Verilen listeyi değiştirmez. Ortalama O(n)
int quickselect(int[] input, int k) {
  int[] nums = input.clone();
  int lo = 0, hi = nums.length - 1;
  while (true) {
    int pivot = nums[ThreadLocalRandom.current().nextInt(lo, hi + 1)];
    // Üçe ayır: [lo, lt) küçükler, [lt, gt] eşitler, (gt, hi] büyükler
    int lt = lo, gt = hi;
    for (int i = lo; i <= gt; ) {
      if (nums[i] < pivot) swap(nums, i++, lt++);
      else if (nums[i] > pivot) swap(nums, i, gt--); // i ilerlemez: sağdan gelene daha bakılmadı
      else i++;
    }
    if (k < lt) hi = lt - 1;
    else if (k > gt) lo = gt + 1;
    else return pivot;
  }
}

int kthLargest(int[] nums, int k) {
  return quickselect(nums, nums.length - k);
}

// p: 1–100. Değerlerin en az yüzde p'si bu sayıdan küçük ya da ona eşit.
int percentile(int[] nums, int p) {
  return quickselect(nums, Math.ceilDiv(nums.length * p, 100) - 1);
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] times = {7, 2, 9, 4, 3, 8};
  check(quickselect(times, 2) == 4);
  check(kthLargest(times, 1) == 9);
  check(Arrays.equals(times, new int[] {7, 2, 9, 4, 3, 8})); // liste değişmedi
  check(quickselect(new int[] {5, 5, 5, 5}, 3) == 5);
  check(quickselect(new int[] {1}, 0) == 1);

  int[] latencies = IntStream.range(0, 1000).map(i -> i * 7 % 1000 + 1).toArray(); // karışık 1…1000
  check(percentile(latencies, 95) == 950);
  int[] sorted = Arrays.stream(latencies).sorted().toArray();
  for (int k = 0; k < 1000; k += 37) check(quickselect(latencies, k) == sorted[k]);
  IO.println("tamam");
}
