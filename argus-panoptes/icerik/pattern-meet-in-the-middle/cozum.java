// Bütün seçimlerin toplamları (boş seçim dahil). O(2ⁿ)
long[] subsetSums(long[] items) {
  var sums = new long[1 << items.length];
  int size = 1; // yalnızca boş seçim: 0
  for (long x : items) {
    for (int i = 0; i < size; i++) sums[size + i] = sums[i] + x; // x'siz ve x'li
    size *= 2;
  }
  return sums;
}

long[] leftSums(long[] items) {
  return subsetSums(Arrays.copyOfRange(items, 0, items.length / 2));
}

long[] rightSums(long[] items) {
  return subsetSums(Arrays.copyOfRange(items, items.length / 2, items.length));
}

// Kapasiteyi aşmayan en büyük toplam. O(2^(n/2) · n)
long bestFit(long[] sizes, long capacity) {
  long[] left = leftSums(sizes), right = rightSums(sizes);
  Arrays.sort(left);
  Arrays.sort(right);
  long best = 0;
  int j = right.length - 1;
  for (long sum : left) {
    while (j >= 0 && sum + right[j] > capacity) j--; // sol büyüdükçe sağ küçülür
    if (j < 0) break;
    best = Math.max(best, sum + right[j]);
  }
  return best;
}

// Toplamı tam hedef olan kaç seçim var? Ortalama O(2^(n/2))
int countSubsets(long[] nums, long target) {
  var seen = new HashMap<Long, Integer>();
  for (long sum : rightSums(nums)) seen.merge(sum, 1, Integer::sum);
  int total = 0;
  for (long sum : leftSums(nums)) total += seen.getOrDefault(target - sum, 0);
  return total;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(bestFit(new long[] {8, 15, 21, 34}, 50) == 49); // 15 + 34
  check(bestFit(new long[] {60, 70}, 50) == 0); // hiçbiri sığmıyor
  check(bestFit(new long[0], 50) == 0);
  check(countSubsets(new long[] {1, 2, 3, 4}, 5) == 2);
  check(countSubsets(new long[] {1, -1, 2}, 2) == 2); // {2} ve {1, -1, 2}
  check(countSubsets(new long[0], 0) == 1);

  // 40 eleman: 1, 2, 4, 8… ile kapasiteye kadar her toplam kurulabilir
  long[] powers = LongStream.range(0, 40).map(i -> 1L << i).toArray();
  check(bestFit(powers, 123_456_789_012L) == 123_456_789_012L);

  long[] items = LongStream.range(0, 14).map(i -> i * 7919 % 211 + 1).toArray();
  for (long cap = 0; cap < 1500; cap += 37) {
    long limit = cap;
    long slow = Arrays.stream(subsetSums(items)).filter(s -> s <= limit).max().getAsLong();
    check(bestFit(items, cap) == slow); // hepsini denemekle aynı
  }
  IO.println("tamam");
}
