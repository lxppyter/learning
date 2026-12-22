// prefix[i] = ilk i elemanın toplamı; başta 0.
class RangeSum {
  private final long[] prefix;

  RangeSum(int... a) {
    prefix = new long[a.length + 1];
    for (int i = 0; i < a.length; i++) prefix[i + 1] = prefix[i] + a[i];
  }

  // [l, r): l dahil, r hariç. O(1)
  long sum(int l, int r) {
    return prefix[r] - prefix[l];
  }
}

// Toplamı k olan parça sayısı. O(n), negatif sayılarla da çalışır.
int countWithSum(int[] a, long k) {
  var seen = new HashMap<>(Map.of(0L, 1)); // boş prefix: baştan başlayan parçalar için
  long prefix = 0;
  int count = 0;
  for (int x : a) {
    prefix += x;
    count += seen.getOrDefault(prefix - k, 0); // önce ara
    seen.merge(prefix, 1, Integer::sum); // sonra ekle
  }
  return count;
}

record Update(int l, int r, int delta) {}

// Difference array: her güncelleme O(1), sonda tek geçiş. [l, r) aralığına delta ekler.
int[] applyUpdates(int n, List<Update> updates) {
  var diff = new int[n + 1];
  for (Update u : updates) {
    diff[u.l()] += u.delta();
    diff[u.r()] -= u.delta();
  }
  Arrays.parallelPrefix(diff, Integer::sum); // her yuva, kendisine kadarki toplam olur
  return Arrays.copyOf(diff, n);
}

// İki boyutlu: dikdörtgen toplamı O(1). Alt ve sağ sınırlar hariç.
class MatrixSum {
  private final long[][] p;

  MatrixSum(int[][] m) {
    int cols = m.length == 0 ? 0 : m[0].length;
    p = new long[m.length + 1][cols + 1];
    for (int r = 0; r < m.length; r++) {
      for (int c = 0; c < cols; c++) p[r + 1][c + 1] = m[r][c] + p[r + 1][c] + p[r][c + 1] - p[r][c];
    }
  }

  long sum(int top, int left, int bottom, int right) {
    return p[bottom][right] - p[top][right] - p[bottom][left] + p[top][left];
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var s = new RangeSum(3, 1, 4, 1, 5);
  check(s.sum(1, 4) == 6); // dersteki örnek
  check(s.sum(0, 5) == 14);
  check(s.sum(2, 2) == 0);

  check(countWithSum(new int[] {1, 2, 3, -3, 3}, 3) == 5); // dersteki tablo
  check(countWithSum(new int[] {0, 0}, 0) == 3);
  check(countWithSum(new int[] {}, 0) == 0);

  int[] updated = applyUpdates(5, List.of(new Update(1, 4, 10), new Update(2, 5, 5)));
  check(Arrays.equals(updated, new int[] {0, 10, 15, 15, 5}));

  var m = new MatrixSum(new int[][] {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}});
  check(m.sum(1, 1, 3, 3) == 28); // 5 + 6 + 8 + 9
  check(m.sum(0, 0, 3, 3) == 45);
  IO.println("tamam");
}
