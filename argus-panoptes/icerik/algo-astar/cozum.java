record Cell(int row, int col) {}

interface Heuristic {
  int estimate(Cell a, Cell goal);
}

record Result(List<Cell> path, int visited) {} // yol yoksa path null

int manhattan(Cell a, Cell b) {
  return Math.abs(a.row() - b.row()) + Math.abs(a.col() - b.col());
}

// '#' duvar. Dört yönlü ızgarada en kısa yol ve işlenen hücre sayısı.
Result aStar(String[] grid, Cell start, Cell goal, Heuristic h) {
  var g = new HashMap<Cell, Integer>(Map.of(start, 0));
  var prev = new HashMap<Cell, Cell>();
  var done = new HashSet<Cell>();
  var open = new ArrayList<>(List.of(start));
  // Önce f, eşitse hedefe yakın olan: boşuna yayılmayı azaltır.
  Comparator<Cell> byF = Comparator.comparingInt(c -> g.get(c) + h.estimate(c, goal));
  var closer = byF.thenComparingInt(c -> h.estimate(c, goal));

  while (!open.isEmpty()) {
    // Sadelik için en küçük f düz taramayla bulunuyor; büyük haritada heap kullan.
    Cell cur = Collections.min(open, closer);
    open.remove(cur);
    done.add(cur);
    if (cur.equals(goal)) { // hedef seçildiğinde dur
      var path = new ArrayList<Cell>();
      for (Cell c = cur; c != null; c = prev.get(c)) path.add(c);
      return new Result(path.reversed(), done.size());
    }
    int r = cur.row(), c = cur.col();
    for (Cell next : List.of(new Cell(r - 1, c), new Cell(r + 1, c), new Cell(r, c - 1), new Cell(r, c + 1))) {
      if (next.row() < 0 || next.row() >= grid.length) continue;
      if (next.col() < 0 || next.col() >= grid[0].length()) continue;
      if (grid[next.row()].charAt(next.col()) == '#' || done.contains(next)) continue;
      int cost = g.get(cur) + 1;
      Integer old = g.get(next);
      if (old != null && old <= cost) continue;
      if (old == null) open.add(next);
      g.put(next, cost);
      prev.put(next, cur);
    }
  }
  return new Result(null, done.size());
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  Result result = aStar(new String[] {"S..", "##.", "..H"}, new Cell(0, 0), new Cell(2, 2), this::manhattan);
  check(result.path().equals(List.of(
      new Cell(0, 0), new Cell(0, 1), new Cell(0, 2), new Cell(1, 2), new Cell(2, 2))));
  check(result.visited() == 5); // dersteki tablo

  check(aStar(new String[] {"S#H"}, new Cell(0, 0), new Cell(0, 2), this::manhattan).path() == null);
  check(aStar(new String[] {"S"}, new Cell(0, 0), new Cell(0, 0), this::manhattan).path().size() == 1);

  // Açık alanda: h = 0 (Dijkstra) ile aynı uzunluk, çok daha az hücre.
  var open = new String[21];
  Arrays.fill(open, ".".repeat(21));
  Result fast = aStar(open, new Cell(10, 10), new Cell(10, 20), this::manhattan);
  Result slow = aStar(open, new Cell(10, 10), new Cell(10, 20), (a, b) -> 0);
  check(fast.path().size() == 11);
  check(slow.path().size() == 11);
  check(fast.visited() == 11);
  check(slow.visited() > 100);
  IO.println("tamam");
}
