// nums'u sıralar, ters çift sayısını döndürür. O(n log n)
long sortAndCount(int[] nums) {
  if (nums.length <= 1) return 0;
  var left = Arrays.copyOfRange(nums, 0, nums.length / 2);
  var right = Arrays.copyOfRange(nums, nums.length / 2, nums.length);
  long inversions = sortAndCount(left) + sortAndCount(right);

  int i = 0, at = 0;
  for (int x : right) {
    while (i < left.length && left[i] <= x) nums[at++] = left[i++];
    inversions += left.length - i; // solda kalan herkes x'ten büyük
    nums[at++] = x;
  }
  while (i < left.length) nums[at++] = left[i++];
  return inversions;
}

// Toplam, baştan en iyi parça, sondan en iyi parça, en iyi parça
record Part(int sum, int prefix, int suffix, int best) {}

Part solve(int[] nums, int lo, int hi) {
  if (hi - lo == 1) return new Part(nums[lo], nums[lo], nums[lo], nums[lo]);
  int mid = (lo + hi) >>> 1;
  Part a = solve(nums, lo, mid), b = solve(nums, mid, hi);
  return new Part(
      a.sum + b.sum,
      Math.max(a.prefix, a.sum + b.prefix),
      Math.max(b.suffix, b.sum + a.suffix),
      Math.max(Math.max(a.best, b.best), a.suffix + b.prefix)); // son seçenek ortayı aşar
}

// Toplamı en büyük olan parça. Liste boş olmamalı. O(n)
int maxSubarray(int... nums) {
  return solve(nums, 0, nums.length).best;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] nums = {3, 1, 4, 2};
  check(sortAndCount(nums) == 3);
  check(Arrays.equals(nums, new int[] {1, 2, 3, 4}));
  check(sortAndCount(new int[] {2, 2, 2}) == 0); // eşit çift ters değildir
  check(sortAndCount(IntStream.range(0, 5000).map(i -> 5000 - i).toArray()) == 5000 * 4999 / 2);

  check(maxSubarray(2, -5, 4, -1, 3, -6) == 6);
  check(maxSubarray(-3, -1, -2) == -1);
  check(maxSubarray(5) == 5);
  IO.println("tamam");
}
