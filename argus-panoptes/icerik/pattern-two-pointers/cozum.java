// Sıralı array'de toplamı target olan çiftin index'leri; yoksa null. O(n) süre, O(1) alan
int[] pairWithSum(int[] a, int target) {
  int lo = 0;
  int hi = a.length - 1;
  while (lo < hi) {
    int sum = a[lo] + a[hi];
    if (sum == target) return new int[] {lo, hi};
    if (sum < target) lo++; // a[lo], kalan en büyükle bile yetmedi
    else hi--; // a[hi], kalan en küçükle bile fazla
  }
  return null;
}

// Sıralı array'den tekrarları yerinde siler, yeni uzunluğu döndürür.
int dedupe(int[] a) {
  int write = 0;
  for (int x : a) {
    if (write == 0 || x != a[write - 1]) a[write++] = x;
  }
  return write;
}

// Toplamı 0 olan farklı üçlüler. O(n²)
List<List<Integer>> threeSum(int... nums) {
  int[] a = Arrays.stream(nums).sorted().toArray();
  var out = new ArrayList<List<Integer>>();
  for (int i = 0; i < a.length - 2; i++) {
    if (i > 0 && a[i] == a[i - 1]) continue; // aynı ilk eleman
    int lo = i + 1, hi = a.length - 1;
    while (lo < hi) {
      int sum = a[i] + a[lo] + a[hi];
      if (sum < 0) {
        lo++;
      } else if (sum > 0) {
        hi--;
      } else {
        out.add(List.of(a[i], a[lo], a[hi]));
        lo++;
        while (lo < hi && a[lo] == a[lo - 1]) lo++; // aynı ikinci eleman
      }
    }
  }
  return out;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] prices = {5, 20, 35, 45, 60, 80, 110};
  check(Arrays.equals(pairWithSum(prices, 100), new int[] {1, 5})); // 20 + 80
  check(Arrays.equals(pairWithSum(new int[] {1, 4, 6, 8, 11}, 14), new int[] {2, 3}));
  check(pairWithSum(new int[] {50}, 100) == null); // kendisiyle eşleşmez
  check(pairWithSum(new int[] {1, 2, 3}, 100) == null);

  int[] a = {1, 1, 2, 2, 3};
  check(dedupe(a) == 3);
  check(Arrays.equals(Arrays.copyOf(a, 3), new int[] {1, 2, 3}));
  check(dedupe(new int[] {}) == 0);

  check(threeSum(-1, 0, 1, 2, -1, -4).equals(List.of(List.of(-1, -1, 2), List.of(-1, 0, 1))));
  check(threeSum(0, 0, 0, 0).equals(List.of(List.of(0, 0, 0))));
  check(threeSum(1, 2, 3).isEmpty());
  IO.println("tamam");
}
