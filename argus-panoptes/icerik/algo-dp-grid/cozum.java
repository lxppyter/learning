record Route(int cost, List<String> path) {}

// En ucuz yolun maliyeti ve adımları ("sağ" / "aşağı"). O(satır · sütun)
Route cheapestPath(int[][] grid) {
  int rows = grid.length, cols = grid[0].length;
  var f = new int[rows][cols]; // f[r][c]: (r, c)'ye varmanın en düşük maliyeti
  for (int r = 0; r < rows; r++) {
    for (int c = 0; c < cols; c++) {
      int up = r > 0 ? f[r - 1][c] : Integer.MAX_VALUE;
      int left = c > 0 ? f[r][c - 1] : Integer.MAX_VALUE;
      f[r][c] = grid[r][c] + (r + c == 0 ? 0 : Math.min(up, left));
    }
  }

  // Köşeden geriye: her adımda ucuz olan komşuya dön.
  int r = rows - 1, c = cols - 1;
  var path = new ArrayList<String>();
  while (r + c > 0) {
    if (c == 0 || (r > 0 && f[r - 1][c] <= f[r][c - 1])) {
      path.add("aşağı");
      r--;
    } else {
      path.add("sağ");
      c--;
    }
  }
  return new Route(f[rows - 1][cols - 1], path.reversed());
}

// Engellere (1) basmadan kaç yol var? Tek satır bellek: O(sütun)
long countPaths(int[][] blocked) {
  var row = new long[blocked[0].length];
  row[0] = 1;
  for (int[] line : blocked) {
    for (int c = 0; c < row.length; c++) {
      if (line[c] == 1) row[c] = 0;
      else if (c > 0) row[c] += row[c - 1]; // üstteki (eski değer) + soldaki
    }
  }
  return row[row.length - 1];
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  Route depot = cheapestPath(new int[][] {{1, 3, 1}, {1, 5, 1}, {4, 2, 1}});
  check(depot.cost() == 7);
  check(depot.path().equals(List.of("sağ", "sağ", "aşağı", "aşağı")));
  check(cheapestPath(new int[][] {{5}}).path().isEmpty());
  check(cheapestPath(new int[][] {{1, 2, 3}}).cost() == 6);

  check(countPaths(new int[3][3]) == 6);
  check(countPaths(new int[][] {{0, 0, 0}, {0, 1, 0}, {0, 0, 0}}) == 2); // ortası kapalı
  check(countPaths(new int[2][3]) == 3);
  check(countPaths(new int[][] {{0, 1, 0}}) == 0); // engelden sonrası ulaşılamaz
  check(countPaths(new int[][] {{1}}) == 0); // başlangıç kapalı
  IO.println("tamam");
}
