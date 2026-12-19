record Edge(int a, int b, int cost) {}

record Mst(List<Edge> tree, int total) {}

// n node'lu undirected graph. MST'nin edge'leri ve toplamı; bağlı değilse null. O(E log V)
Mst prim(int n, List<Edge> edges) {
  var adj = new ArrayList<List<Edge>>();
  for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
  for (Edge e : edges) {
    adj.get(e.a()).add(e);
    adj.get(e.b()).add(new Edge(e.b(), e.a(), e.cost()));
  }
  var inTree = new boolean[n];
  var heap = new PriorityQueue<Edge>(Comparator.comparingInt(Edge::cost)); // min-heap
  var tree = new ArrayList<Edge>();
  int total = 0;
  inTree[0] = true;
  heap.addAll(adj.get(0)); // dışarı çıkan edge'ler
  while (tree.size() < n - 1) {
    Edge e = heap.poll();
    if (e == null) return null; // edge bitti ama herkes bağlanmadı
    if (inTree[e.b()]) continue; // iki ucu da tree'de: cycle olurdu
    tree.add(e);
    total += e.cost();
    inTree[e.b()] = true;
    for (Edge out : adj.get(e.b())) if (!inTree[out.b()]) heap.add(out);
  }
  return new Mst(tree, total);
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  // A=0 B=1 C=2 D=3
  var edges = List.of(
      new Edge(0, 1, 1), new Edge(0, 2, 4), new Edge(1, 2, 2), new Edge(1, 3, 6), new Edge(2, 3, 3));
  var want = List.of(new Edge(0, 1, 1), new Edge(1, 2, 2), new Edge(2, 3, 3));
  check(prim(4, edges).equals(new Mst(want, 6))); // dersteki tablo
  check(prim(5, edges) == null); // 4 numaralı node'a hat yok
  check(prim(1, List.of()).equals(new Mst(List.of(), 0)));

  var plusTen = edges.stream().map(e -> new Edge(e.a(), e.b(), e.cost() + 10)).toList();
  check(prim(4, plusTen).total() == 6 + 3 * 10); // aynı tree
  IO.println("tamam");
}
