// Ziyaret sırası. O(V + E)
List<String> bfs(Map<String, List<String>> g, String start) {
  var seen = new LinkedHashSet<>(List.of(start)); // ekleme sırasını korur
  var queue = new ArrayDeque<>(List.of(start));
  while (!queue.isEmpty()) {
    for (String next : g.get(queue.remove())) {
      if (seen.add(next)) queue.add(next); // eklerken işaretle
    }
  }
  return List.copyOf(seen);
}

void visit(Map<String, List<String>> g, String n, Set<String> seen) {
  seen.add(n);
  for (String next : g.get(n)) if (!seen.contains(next)) visit(g, next, seen);
}

List<String> dfs(Map<String, List<String>> g, String start) {
  var seen = new LinkedHashSet<String>();
  visit(g, start, seen);
  return List.copyOf(seen);
}

// Edge sayısı en az olan yol; yoksa null.
List<String> shortestPath(Map<String, List<String>> g, String from, String to) {
  var parent = new HashMap<String, String>();
  parent.put(from, null);
  var queue = new ArrayDeque<>(List.of(from));
  while (!queue.isEmpty()) {
    String n = queue.remove();
    if (n.equals(to)) {
      var path = new ArrayList<String>();
      for (String cur = to; cur != null; cur = parent.get(cur)) path.add(cur);
      return path.reversed();
    }
    for (String next : g.get(n)) {
      if (!parent.containsKey(next)) {
        parent.put(next, n);
        queue.add(next);
      }
    }
  }
  return null;
}

boolean isLand(int[][] grid, int r, int c) {
  return r >= 0 && r < grid.length && c >= 0 && c < grid[r].length && grid[r][c] == 1;
}

// 1'ler kara. Yan yana (köşegen hariç) karalar bir adadır. O(satır · sütun)
int countIslands(int[][] input) {
  int[][] grid = Arrays.stream(input).map(int[]::clone).toArray(int[][]::new); // gezilen kara 0 yapılır
  int islands = 0;
  for (int r = 0; r < grid.length; r++) {
    for (int c = 0; c < grid[r].length; c++) {
      if (!isLand(grid, r, c)) continue;
      islands++; // yeni bir parça
      grid[r][c] = 0;
      var stack = new ArrayDeque<int[]>();
      stack.push(new int[] {r, c});
      while (!stack.isEmpty()) {
        int[] cell = stack.pop();
        for (int[] d : new int[][] {{-1, 0}, {1, 0}, {0, -1}, {0, 1}}) {
          int y = cell[0] + d[0], x = cell[1] + d[1];
          if (!isLand(grid, y, x)) continue;
          grid[y][x] = 0;
          stack.push(new int[] {y, x});
        }
      }
    }
  }
  return islands;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var g = Map.of(
      "A", List.of("B", "C"), "B", List.of("A", "D", "E"), "C", List.of("A", "E"), "D", List.of("B"),
      "E", List.of("B", "C", "F"), "F", List.of("E"), "X", List.<String>of());
  check(bfs(g, "A").equals(List.of("A", "B", "C", "D", "E", "F")));
  check(dfs(g, "A").equals(List.of("A", "B", "D", "E", "C", "F")));
  check(shortestPath(g, "A", "F").equals(List.of("A", "B", "E", "F")));
  check(shortestPath(g, "A", "A").equals(List.of("A")));
  check(shortestPath(g, "A", "X") == null); // ayrı parça

  check(countIslands(new int[][] {
      {1, 1, 0, 0, 0},
      {1, 0, 0, 1, 1},
      {0, 0, 0, 0, 1},
      {0, 1, 0, 0, 0},
  }) == 3);
  check(countIslands(new int[][] {}) == 0);
  IO.println("tamam");
}
