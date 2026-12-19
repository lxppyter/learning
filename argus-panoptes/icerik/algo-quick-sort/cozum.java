record Range(int lt, int gt) {}

void swap(int[] a, int i, int j) {
  int tmp = a[i];
  a[i] = a[j];
  a[j] = tmp;
}

// Üçe ayırma: [lo, lt) küçük, [lt, gt] eşit, (gt, hi] büyük. O(hi - lo)
Range partition(int[] a, int lo, int hi) {
  int pivot = a[ThreadLocalRandom.current().nextInt(lo, hi + 1)]; // rastgele: sıralı girdi sorun olmaz
  int lt = lo, i = lo, gt = hi;
  while (i <= gt) {
    if (a[i] < pivot) swap(a, lt++, i++);
    else if (a[i] > pivot) swap(a, i, gt--); // i ilerlemez: gelen elemana bakılmadı
    else i++;
  }
  return new Range(lt, gt);
}

// Yerinde sıralar. Ortalama O(n log n).
void quickSort(int[] a) {
  quickSort(a, 0, a.length - 1);
}

void quickSort(int[] a, int lo, int hi) {
  while (lo < hi) {
    Range mid = partition(a, lo, hi);
    // Küçük tarafa recursive in, büyüğüne döngüyle devam et: derinlik O(log n).
    if (mid.lt() - lo < hi - mid.gt()) {
      quickSort(a, lo, mid.lt() - 1);
      lo = mid.gt() + 1;
    } else {
      quickSort(a, mid.gt() + 1, hi);
      hi = mid.lt() - 1;
    }
  }
}

// k'ıncı en küçük eleman (k = 0 en küçük). Ortalama O(n).
int quickSelect(int[] items, int k) {
  Objects.checkIndex(k, items.length);
  int[] a = items.clone();
  int lo = 0;
  int hi = a.length - 1;
  while (true) {
    Range mid = partition(a, lo, hi);
    if (k < mid.lt()) hi = mid.lt() - 1;
    else if (k > mid.gt()) lo = mid.gt() + 1;
    else return a[k]; // k eşitlerin arasında
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] a = {7, 2, 9, 4, 5}, empty = {};
  quickSort(a);
  check(Arrays.equals(a, new int[] {2, 4, 5, 7, 9}));
  quickSort(empty);
  check(empty.length == 0);

  int n = 50_000;
  int[] range = IntStream.range(0, n).toArray();
  int[] reversed = IntStream.range(0, n).map(i -> n - 1 - i).toArray();
  int[] mixed = IntStream.range(0, n).map(i -> (int) (i * 7919L % n)).toArray();
  for (int[] input : new int[][] {range.clone(), reversed, mixed}) {
    quickSort(input); // sıralı ve ters girdi de hızlı
    check(Arrays.equals(input, range));
  }
  var same = new int[n]; // eşit elemanlar da
  Arrays.fill(same, 7);
  quickSort(same);
  check(Arrays.stream(same).allMatch(x -> x == 7));

  check(quickSelect(new int[] {7, 2, 9, 4, 5}, 0) == 2);
  check(quickSelect(new int[] {7, 2, 9, 4, 5}, 2) == 5); // median
  check(quickSelect(new int[] {3, 3, 3, 1}, 1) == 3);
  try {
    quickSelect(new int[] {1}, 1);
    check(false); // hata vermeliydi
  } catch (IndexOutOfBoundsException expected) {
  }
  IO.println("tamam");
}
