// [lo, hi] içinde ok(x) doğru olan ilk x. ok: hayır … hayır evet … evet; hi'da doğru olmalı.
long firstTrue(long lo, long hi, LongPredicate ok) {
  while (lo < hi) {
    long mid = lo + (hi - lo) / 2;
    if (ok.test(mid)) hi = mid; // mid cevap olabilir, tut
    else lo = mid + 1;
  }
  return lo;
}

// Verilen kapasiteyle, sırayı bozmadan kaç gün sürer? O(n)
int daysNeeded(int[] weights, long capacity) {
  int days = 1;
  long load = 0;
  for (int w : weights) {
    if (load + w > capacity) {
      days++; // sığmadı: yeni gün
      load = 0;
    }
    load += w;
  }
  return days;
}

// days günde taşıyan en küçük kapasite. O(n log toplam)
long minCapacity(int[] weights, int days) {
  int heaviest = Arrays.stream(weights).max().orElseThrow();
  long total = Arrays.stream(weights).asLongStream().sum();
  return firstTrue(heaviest, total, c -> daysNeeded(weights, c) <= days);
}

boolean fits(int[] sorted, int count, long distance) {
  int placed = 1;
  int last = sorted[0];
  for (int x : sorted) {
    if (x - last >= distance) {
      placed++;
      last = x;
    }
  }
  return placed >= count;
}

// Sıralı konumlara count istasyon: aralarındaki en küçük mesafe en fazla kaç olabilir?
long maxMinDistance(int[] sorted, int count) {
  // "Son evet", "ilk hayır"ın bir eksiğidir.
  int span = sorted[sorted.length - 1] - sorted[0];
  return firstTrue(1, span + 1L, d -> !fits(sorted, count, d)) - 1;
}

// x'in karekökünün tam kısmı. long: r * r int'i taşırırdı.
int intSqrt(int x) {
  return (int) firstTrue(0, x + 1L, r -> r * r > x) - 1;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] weights = {3, 2, 2, 4, 1, 4};
  int[] days = IntStream.of(4, 5, 6, 8, 9).map(c -> daysNeeded(weights, c)).toArray();
  check(Arrays.equals(days, new int[] {5, 4, 3, 3, 2})); // dersteki tablo
  check(minCapacity(weights, 3) == 6);
  check(minCapacity(weights, 4) == 5);
  check(minCapacity(weights, 1) == 16);
  check(minCapacity(weights, 6) == 4);

  check(maxMinDistance(new int[] {1, 2, 4, 8, 9}, 3) == 3); // 1, 4, 8
  check(maxMinDistance(new int[] {1, 100}, 2) == 99);

  int[] roots = IntStream.of(0, 1, 8, 9, 1_000_000).map(this::intSqrt).toArray();
  check(Arrays.equals(roots, new int[] {0, 1, 2, 3, 1000}));
  IO.println("tamam");
}
