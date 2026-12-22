// children[i]: i'nin child'ları; root 0.

record Best(int take, int skip) {} // node seçilirse, seçilmezse en iyi toplam

// Kimse parent'ıyla birlikte seçilmeden en büyük toplam. O(n)
int bestParty(int[] value, int[][] children) {
  var best = solve(0, value, children);
  return Math.max(best.take(), best.skip());
}

Best solve(int node, int[] value, int[][] children) {
  int take = value[node], skip = 0;
  for (int child : children[node]) {
    var best = solve(child, value, children);
    take += best.skip();
    skip += Math.max(best.take(), best.skip());
  }
  return new Best(take, skip);
}

int longestPath; // depth gezerken buraya not eder

// En uzak iki node arasındaki edge sayısı. O(n)
int diameter(int[][] children) {
  longestPath = 0;
  depth(0, children);
  return longestPath;
}

int depth(int node, int[][] children) {
  int longest = 0; // şimdiye kadarki en derin kol
  for (int child : children[node]) {
    int arm = depth(child, children) + 1;
    longestPath = Math.max(longestPath, longest + arm); // iki kolu burada birleştir
    longest = Math.max(longest, arm);
  }
  return longest; // yukarıya yalnızca tek kol
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[][] company = {{1, 2}, {3, 4}, {5}, {}, {}, {}};
  check(bestParty(new int[] {4, 4, 7, 2, 5, 1}, company) == 14); // 2, 3 ve 4
  check(bestParty(new int[] {9}, new int[][] {{}}) == 9);
  int[][] chain = {{1}, {2}, {3}, {4}, {}};
  check(bestParty(new int[] {2, 7, 9, 3, 1}, chain) == 12); // zincir: 2 + 9 + 1

  check(diameter(company) == 4); // 3 → 1 → 0 → 2 → 5
  check(diameter(new int[][] {{}}) == 0);
  // En uzun yol root'tan geçmiyor: 4 → 2 → 1 → 3 → 5
  check(diameter(new int[][] {{1}, {2, 3}, {4}, {5}, {}, {}}) == 4);
  IO.println("tamam");
}
