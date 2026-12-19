// En sağdaki 1 bitinin değeri. (Java'da hazırı: Integer.lowestOneBit)
static int lowbit(int i) {
  return i & -i;
}

// Toplam için Fenwick tree. Index'ler 1..n.
static class Fenwick {
  private final long[] t;

  // O(n): her yuva toplamını kendisini kapsayan bir sonraki yuvaya aktarır.
  Fenwick(int... items) {
    t = new long[items.length + 1];
    for (int i = 0; i < items.length; i++) t[i + 1] = items[i];
    for (int i = 1; i < t.length; i++) {
      int up = i + lowbit(i);
      if (up < t.length) t[up] += t[i];
    }
  }

  // i'inci elemanı delta kadar artır. O(log n)
  void add(int i, long delta) {
    if (i < 1) throw new IndexOutOfBoundsException("index 1'den başlar"); // 0 sonsuz döngü olurdu
    for (; i < t.length; i += lowbit(i)) t[i] += delta;
  }

  // İlk i elemanın toplamı. O(log n)
  long prefix(int i) {
    long sum = 0;
    for (; i > 0; i -= lowbit(i)) sum += t[i];
    return sum;
  }

  // l ve r dahil.
  long range(int l, int r) {
    return prefix(r) - prefix(l - 1);
  }
}

// Ters çift sayısı: i < j ama a[i] > a[j]. O(n log n)
long countInversions(int... a) {
  int[] sorted = Arrays.stream(a).sorted().distinct().toArray();
  var seen = new Fenwick(new int[sorted.length]);
  long count = 0;
  for (int i = 0; i < a.length; i++) {
    int rank = Arrays.binarySearch(sorted, a[i]) + 1; // değerleri 1..k'ye sıkıştır
    count += i - seen.prefix(rank); // a[i]'den büyük olanlar
    seen.add(rank, 1);
  }
  return count;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(lowbit(12) == 4);
  var f = new Fenwick(2, 1, 5, 3, 4, 7, 6);
  check(f.prefix(7) == 28);
  check(f.range(3, 5) == 12);
  f.add(5, 10);
  check(f.range(3, 5) == 22);
  check(f.prefix(4) == 11); // 5'ten öncekiler değişmedi
  try {
    f.add(0, 1);
    check(false); // hata vermeliydi
  } catch (IndexOutOfBoundsException expected) {
  }

  check(countInversions(3, 1, 2) == 2);
  check(countInversions(1, 2, 3) == 0);
  check(countInversions(5, 4, 3, 2, 1) == 10);
  check(countInversions(2, 2, 1) == 2); // eşitler ters çift değil
  IO.println("tamam");
}
