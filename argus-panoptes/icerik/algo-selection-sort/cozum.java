void swap(int[] a, int i, int j) {
  int tmp = a[i];
  a[i] = a[j];
  a[j] = tmp;
}

// Yerinde sıralar, yer değiştirme sayısını döndürür. Her zaman O(n²) karşılaştırma.
int selectionSort(int[] a) {
  int swaps = 0;
  for (int i = 0; i < a.length - 1; i++) {
    int min = i; // değeri değil index'i tut
    for (int j = i + 1; j < a.length; j++) if (a[j] < a[min]) min = j;
    if (min != i) {
      swap(a, i, min); // tur başına en fazla bir yazma
      swaps++;
    }
  }
  return swaps;
}

// En büyük k eleman: k tur yeter. O(n · k)
int[] largestK(int[] items, int k) {
  int[] a = items.clone();
  int count = Math.min(k, a.length);
  for (int i = 0; i < count; i++) {
    int max = i;
    for (int j = i + 1; j < a.length; j++) if (a[j] > a[max]) max = j;
    swap(a, i, max);
  }
  return Arrays.copyOf(a, count);
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] a = {29, 10, 14, 37, 13};
  check(selectionSort(a) == 3); // dersteki tablo
  check(Arrays.equals(a, new int[] {10, 13, 14, 29, 37}));

  check(selectionSort(new int[] {1, 2, 3}) == 0);
  check(selectionSort(new int[] {}) == 0);

  int[] b = IntStream.range(0, 100).map(i -> i * 37 % 100).toArray();
  check(selectionSort(b) <= 99);
  check(Arrays.equals(b, IntStream.range(0, 100).toArray()));

  check(Arrays.equals(largestK(new int[] {4, 9, 1, 7, 8}, 3), new int[] {9, 8, 7}));
  check(Arrays.equals(largestK(new int[] {1}, 5), new int[] {1}));
  IO.println("tamam");
}
