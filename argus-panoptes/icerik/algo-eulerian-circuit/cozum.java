record Edge(int from, int to) {}

// Yönlü graph'ta her edge'i tam bir kez kullanan yol; yoksa null. O(V + E)
List<Integer> eulerPath(int n, List<Edge> edges) {
  var out = new ArrayList<Deque<Integer>>();
  for (int node = 0; node < n; node++) out.add(new ArrayDeque<>());
  var extra = new int[n]; // çıkış − giriş
  for (var edge : edges) {
    out.get(edge.from()).push(edge.to());
    extra[edge.from()]++;
    extra[edge.to()]--;
  }
  if (edges.isEmpty()) return List.of();

  // Çıkışı fazla olan node, yoksa çıkışı olan herhangi biri
  int start = edges.getFirst().from(), starts = 0;
  for (int node = 0; node < n; node++) {
    if (Math.abs(extra[node]) > 1) return null;
    if (extra[node] == 1) {
      start = node;
      starts++;
    }
  }
  if (starts > 1) return null;

  var stack = new ArrayDeque<Integer>();
  var path = new ArrayList<Integer>();
  stack.push(start);
  while (!stack.isEmpty()) {
    var streets = out.get(stack.peek());
    if (streets.isEmpty()) path.add(stack.pop()); // sıkıştı: rotaya yaz
    else stack.push(streets.pop()); // sokağı kullan
  }
  // Eksik kaldıysa graph bağlı değildir
  return path.size() == edges.size() + 1 ? path.reversed() : null;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

// {0, 1, 2} gezintisinin edge'leri: 0 → 1, 1 → 2
List<Edge> pairs(List<Integer> walk) {
  return IntStream.range(1, walk.size()).mapToObj(i -> new Edge(walk.get(i - 1), walk.get(i))).toList();
}

Map<Edge, Long> counts(List<Edge> edges) {
  return edges.stream().collect(Collectors.groupingBy(e -> e, Collectors.counting()));
}

void main() {
  check(eulerPath(4, pairs(List.of(0, 1, 2, 0, 3))).equals(List.of(0, 1, 2, 0, 3)));
  check(eulerPath(3, pairs(List.of(0, 1, 2, 0))).equals(List.of(0, 1, 2, 0))); // circuit
  check(eulerPath(3, List.of(new Edge(0, 1), new Edge(0, 2))) == null); // iki çıkış, giriş yok
  var rings = List.of(new Edge(0, 1), new Edge(1, 0), new Edge(2, 3), new Edge(3, 2));
  check(eulerPath(4, rings) == null); // ayrık iki halka
  check(eulerPath(2, List.of()).isEmpty());

  // Uzun bir gezintinin edge'leri: bir yol olduğu kesin
  var edges = pairs(IntStream.rangeClosed(0, 500).mapToObj(i -> (i * i * 31 + i) % 50).toList());
  check(counts(pairs(eulerPath(50, edges))).equals(counts(edges))); // her edge bir kez
  IO.println("tamam");
}
