// Aşağıdan yukarı segment tree. combine birleşmeli bir işlem, identity etkisiz değeri.
static class SegmentTree {
  private final int n;
  private final int[] t; // leaf'ler t[n .. 2n-1], i'nin child'ları 2i ve 2i+1
  private final IntBinaryOperator combine;
  private final int identity;

  // O(n)
  SegmentTree(int[] items, IntBinaryOperator combine, int identity) {
    n = items.length;
    this.combine = combine;
    this.identity = identity;
    t = new int[2 * n];
    System.arraycopy(items, 0, t, n, n);
    for (int i = n - 1; i > 0; i--) t[i] = combine.applyAsInt(t[2 * i], t[2 * i + 1]);
  }

  // O(log n): leaf'i değiştir, root'a kadar yeniden hesapla.
  void update(int i, int value) {
    int p = i + n;
    t[p] = value;
    for (p /= 2; p > 0; p /= 2) t[p] = combine.applyAsInt(t[2 * p], t[2 * p + 1]);
  }

  // [l, r): l dahil, r hariç. O(log n)
  int query(int l, int r) {
    int left = identity, right = identity;
    for (int a = l + n, b = r + n; a < b; a /= 2, b /= 2) {
      if (a % 2 == 1) left = combine.applyAsInt(left, t[a++]); // sağ child: tek başına al
      if (b % 2 == 1) right = combine.applyAsInt(t[--b], right);
    }
    return combine.applyAsInt(left, right);
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var sum = new SegmentTree(new int[] {2, 1, 5, 3}, Integer::sum, 0);
  check(sum.query(0, 4) == 11);
  check(sum.query(1, 4) == 9); // dersteki tablo
  sum.update(2, 10);
  check(sum.query(1, 4) == 14);
  check(sum.query(2, 2) == 0); // boş aralık

  var min = new SegmentTree(new int[] {4, 7, 2, 9, 5}, Math::min, Integer.MAX_VALUE);
  check(min.query(0, 2) == 4);
  check(min.query(1, 5) == 2);
  min.update(2, 8);
  check(min.query(1, 5) == 5);

  // Düz taramayla karşılaştır: her uzunluk ve her aralık.
  for (int n = 1; n <= 17; n++) {
    int[] a = IntStream.range(0, n).map(i -> i * 7919 % 31).toArray();
    var t = new SegmentTree(a, Integer::sum, 0);
    for (int l = 0; l <= n; l++) {
      for (int r = l; r <= n; r++) check(t.query(l, r) == Arrays.stream(a, l, r).sum());
    }
  }
  IO.println("tamam");
}
