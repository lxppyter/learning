// Bütün farklı subset'ler. O(n · 2ⁿ)
List<List<Integer>> subsets(int... nums) {
  int[] a = Arrays.stream(nums).sorted().toArray(); // eşitler yan yana gelsin
  var out = new ArrayList<List<Integer>>();
  subsets(a, 0, new ArrayList<>(), out);
  return out;
}

void subsets(int[] a, int start, List<Integer> path, List<List<Integer>> out) {
  out.add(List.copyOf(path)); // kopya: path değişmeye devam edecek
  for (int i = start; i < a.length; i++) {
    if (i > start && a[i] == a[i - 1]) continue; // aynı seviyede aynı değer
    path.add(a[i]); // seç
    subsets(a, i + 1, path, out); // ilerle
    path.removeLast(); // geri al
  }
}

// Bütün sıralamalar. O(n · n!)
List<List<Integer>> permutations(int... nums) {
  var out = new ArrayList<List<Integer>>();
  permute(nums, new boolean[nums.length], new ArrayList<>(), out);
  return out;
}

void permute(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> out) {
  if (path.size() == nums.length) {
    out.add(List.copyOf(path));
    return;
  }
  for (int i = 0; i < nums.length; i++) {
    if (used[i]) continue;
    used[i] = true;
    path.add(nums[i]);
    permute(nums, used, path, out);
    path.removeLast();
    used[i] = false;
  }
}

// Toplamı target olan combination'lar; her sayı istenildiği kadar kullanılabilir.
List<List<Integer>> combinationSum(int[] nums, int target) {
  int[] a = Arrays.stream(nums).sorted().toArray();
  var out = new ArrayList<List<Integer>>();
  combine(a, 0, target, new ArrayList<>(), out);
  return out;
}

void combine(int[] a, int start, int left, List<Integer> path, List<List<Integer>> out) {
  if (left == 0) out.add(List.copyOf(path));
  for (int i = start; i < a.length && a[i] <= left; i++) { // büyükse sağındakiler de büyük: buda
    path.add(a[i]);
    combine(a, i, left - a[i], path, out); // i: aynı sayı tekrar seçilebilir
    path.removeLast();
  }
}

// n vezir: her çözüm, satır satır sütun numaraları.
class Queens {
  final List<List<Integer>> solutions = new ArrayList<>();
  int placed = 0; // yerleştirilen vezir sayısı
  private final int n;
  private final Set<Integer> cols = new HashSet<>();
  private final Set<Integer> down = new HashSet<>(); // satır - sütun
  private final Set<Integer> up = new HashSet<>(); // satır + sütun
  private final List<Integer> path = new ArrayList<>();

  Queens(int n) {
    this.n = n;
    go(0);
  }

  private void go(int r) {
    if (r == n) {
      solutions.add(List.copyOf(path));
      return;
    }
    for (int c = 0; c < n; c++) {
      if (cols.contains(c) || down.contains(r - c) || up.contains(r + c)) continue; // buda
      placed++;
      path.add(c);
      cols.add(c);
      down.add(r - c);
      up.add(r + c);
      go(r + 1);
      path.removeLast();
      cols.remove(c);
      down.remove(r - c);
      up.remove(r + c);
    }
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(subsets(1, 2, 3).toString().equals("[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]"));
  check(subsets(1, 2, 2).size() == 6); // tekrarsız
  check(permutations(1, 2, 3).toString()
      .equals("[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]"));
  check(permutations(1, 2, 3, 4, 5).size() == 120);
  check(combinationSum(new int[] {7, 2, 3, 6}, 7).equals(List.of(List.of(2, 2, 3), List.of(7))));
  check(combinationSum(new int[] {2}, 3).isEmpty());

  check(new Queens(4).solutions.equals(List.of(List.of(1, 3, 0, 2), List.of(2, 0, 3, 1))));
  check(new Queens(3).solutions.isEmpty());
  var eight = new Queens(8);
  check(eight.solutions.size() == 92);
  check(eight.placed == 2056); // pruning sayesinde 16,8 milyon yerine
  IO.println("tamam");
}
