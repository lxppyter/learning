// g.get(a).get(b) = maliyet
record Item(int dist, String node) {}

record Paths(Map<String, Integer> dist, Map<String, String> prev) {}

// Başlangıçtan ulaşılabilen her node için uzaklık ve önceki node. O((V + E) log V)
Paths dijkstra(Map<String, Map<String, Integer>> g, String start) {
  var dist = new HashMap<>(Map.of(start, 0));
  var prev = new HashMap<String, String>();
  var heap = new PriorityQueue<Item>(Comparator.comparingInt(Item::dist)); // min-heap
  heap.add(new Item(0, start));
  while (!heap.isEmpty()) {
    Item cur = heap.remove();
    if (cur.dist() > dist.get(cur.node())) continue; // bayat kayıt: daha iyisi bulunmuş
    g.get(cur.node()).forEach((next, cost) -> {
      int nd = cur.dist() + cost;
      if (nd < dist.getOrDefault(next, Integer.MAX_VALUE)) {
        dist.put(next, nd);
        prev.put(next, cur.node());
        heap.add(new Item(nd, next));
      }
    });
  }
  return new Paths(dist, prev);
}

// Yol yoksa null.
List<String> path(Map<String, Map<String, Integer>> g, String from, String to) {
  Paths p = dijkstra(g, from);
  if (!p.dist().containsKey(to)) return null;
  var out = new ArrayList<>(List.of(to));
  while (!out.getLast().equals(from)) out.add(p.prev().get(out.getLast()));
  return out.reversed();
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var g = new HashMap<String, Map<String, Integer>>(Map.of(
      "A", Map.of("B", 4, "C", 1),
      "B", Map.of("A", 4, "C", 2, "D", 5),
      "C", Map.of("A", 1, "B", 2, "E", 8),
      "D", Map.of("B", 5, "E", 3),
      "E", Map.of("C", 8, "D", 3),
      "X", Map.of()));
  check(dijkstra(g, "A").dist().equals(Map.of("A", 0, "B", 3, "C", 1, "D", 8, "E", 9)));
  check(path(g, "A", "D").equals(List.of("A", "C", "B", "D")));
  check(path(g, "A", "A").equals(List.of("A")));
  check(path(g, "A", "X") == null); // ulaşılamaz

  g.put("B", Map.of("A", 4, "C", 2, "D", 1));
  g.put("D", Map.of("B", 1, "E", 3));
  check(dijkstra(g, "A").dist().get("E") == 7);
  IO.println("tamam");
}
