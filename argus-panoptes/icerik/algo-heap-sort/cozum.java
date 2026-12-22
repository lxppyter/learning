void swap(int[] a, int i, int j) {
  int tmp = a[i];
  a[i] = a[j];
  a[j] = tmp;
}

// a[i]'yi, ilk size elemandan oluşan max-heap içinde yerine indirir. O(log n)
void siftDown(int[] a, int i, int size) {
  while (true) {
    int largest = i;
    for (int c = 2 * i + 1; c <= 2 * i + 2; c++) if (c < size && a[c] > a[largest]) largest = c;
    if (largest == i) return;
    swap(a, i, largest);
    i = largest;
  }
}

void buildMaxHeap(int[] a) {
  for (int i = a.length / 2 - 1; i >= 0; i--) siftDown(a, i, a.length); // O(n)
}

// Yerinde sıralar. En kötü durumda da O(n log n), ek alan O(1).
void heapSort(int[] a) {
  buildMaxHeap(a);
  for (int end = a.length - 1; end > 0; end--) {
    swap(a, 0, end); // en büyük yerine oturdu
    siftDown(a, 0, end); // heap'in güncel boyutu: end
  }
}

// En büyük k eleman, büyükten küçüğe. O(n + k log n)
int[] largestK(int[] items, int k) {
  int[] a = items.clone();
  buildMaxHeap(a);
  var out = new int[Math.min(k, a.length)];
  for (int i = 0, end = a.length - 1; i < out.length; i++, end--) {
    out[i] = a[0];
    swap(a, 0, end);
    siftDown(a, 0, end);
  }
  return out;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] h = {4, 10, 3, 5, 1};
  buildMaxHeap(h);
  check(Arrays.equals(h, new int[] {10, 5, 3, 4, 1})); // dersteki heap
  heapSort(h);
  check(Arrays.equals(h, new int[] {1, 3, 4, 5, 10}));

  for (int[] input : new int[][] {{}, {1}, {2, 1}, {3, 3, 3}, {5, -2, 0, 9, -7, 5}}) {
    int[] want = input.clone();
    Arrays.sort(want);
    heapSort(input);
    check(Arrays.equals(input, want));
  }
  var big = new int[10_007];
  for (int i = 0; i < big.length; i++) big[i] = i * 7919 % big.length;
  heapSort(big);
  for (int i = 0; i < big.length; i++) check(big[i] == i);

  check(Arrays.equals(largestK(new int[] {4, 10, 3, 5, 1}, 2), new int[] {10, 5}));
  check(Arrays.equals(largestK(new int[] {1}, 3), new int[] {1}));
  IO.println("tamam");
}
