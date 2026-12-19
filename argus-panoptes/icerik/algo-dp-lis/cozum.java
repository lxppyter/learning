// Düz dynamic programming: f[i] = i'inci elemanda biten en uzun seri. O(n²)
int lisLengthSlow(int[] nums) {
  var f = new int[nums.length];
  int best = 0;
  for (int i = 0; i < nums.length; i++) {
    f[i] = 1;
    for (int j = 0; j < i; j++) if (nums[j] < nums[i]) f[i] = Math.max(f[i], f[j] + 1);
    best = Math.max(best, f[i]);
  }
  return best;
}

// En uzun artan serinin kendisi. O(n log n)
List<Integer> lis(int... nums) {
  var tails = new int[nums.length]; // tails[k]: k + 1 uzunlukta, en küçük biten serinin son index'i
  var prev = new int[nums.length]; // prev[i]: seride i'den önceki index
  int size = 0;
  for (int i = 0; i < nums.length; i++) {
    int lo = 0, hi = size; // x'ten küçük olmayan ilk bitiş
    while (lo < hi) {
      int mid = (lo + hi) >>> 1;
      if (nums[tails[mid]] < nums[i]) lo = mid + 1;
      else hi = mid;
    }
    prev[i] = lo > 0 ? tails[lo - 1] : -1;
    tails[lo] = i; // sona ekler ya da daha küçük bitişle değiştirir
    if (lo == size) size++;
  }

  var out = new ArrayList<Integer>();
  for (int i = size > 0 ? tails[size - 1] : -1; i >= 0; i = prev[i]) out.add(nums[i]);
  return out.reversed();
}

record Envelope(int width, int height) {}

// En fazla kaç zarf iç içe konur? O(n log n)
int nestedEnvelopes(Envelope... envelopes) {
  // Enler eşitse büyük boy önce: aynı enden iki zarf seride yan yana gelemez.
  var order = Comparator.comparingInt(Envelope::width)
      .thenComparing(Comparator.comparingInt(Envelope::height).reversed());
  return lis(Arrays.stream(envelopes).sorted(order).mapToInt(Envelope::height).toArray()).size();
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] runs = {3, 1, 4, 2, 5, 9, 6};
  check(lis(runs).equals(List.of(1, 2, 5, 6)));
  check(lisLengthSlow(runs) == 4);
  check(lis(2, 3, 1).equals(List.of(2, 3))); // tails'in içi 1, 3 olurdu
  check(lis(5, 4, 3, 2, 1).equals(List.of(1)));
  check(lis(7, 7, 7).equals(List.of(7))); // eşitlik artış değildir
  check(lis().isEmpty());

  int[] wave = IntStream.range(0, 2000).map(i -> i * 7919 % 2003).toArray();
  check(lis(wave).size() == lisLengthSlow(wave)); // iki yöntem aynı

  check(nestedEnvelopes(new Envelope(5, 4), new Envelope(6, 4), new Envelope(6, 7), new Envelope(2, 3)) == 3);
  IO.println("tamam");
}
