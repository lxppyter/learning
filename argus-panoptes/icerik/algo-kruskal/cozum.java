record Edge(int a, int b, int cost) {}

record Mst(List<Edge> tree, int total) {}

class UnionFind {
  private final int[] parent;
  private final int[] size;
  int groups;

  UnionFind(int n) {
    parent = new int[n];
    size = new int[n];
    groups = n;
    for (int i = 0; i < n; i++) parent[i] = i;
    Arrays.fill(size, 1);
  }

  int find(int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
  }

  // Ayrı grupları birleştirir; zaten aynı gruptaysa false.
  boolean union(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return false;
    if (size[ra] < size[rb]) {
      int tmp = ra;
      ra = rb;
      rb = tmp;
    }
    parent[rb] = ra;
    size[ra] += size[rb];
    groups--;
    return true;
  }
}

List<Edge> byCost(List<Edge> edges) { // sıralı kopya: girdi bozulmaz
  return edges.stream().sorted(Comparator.comparingInt(Edge::cost)).toList();
}

// MST'nin edge'leri ve toplamı; graph bağlı değilse null. O(E log E)
Mst kruskal(int n, List<Edge> edges) {
  var uf = new UnionFind(n);
  var tree = new ArrayList<Edge>();
  int total = 0;
  for (Edge e : byCost(edges)) {
    if (tree.size() == n - 1) break; // tree tamam
    if (!uf.union(e.a(), e.b())) continue; // aynı grupta: cycle olurdu
    tree.add(e);
    total += e.cost();
  }
  return tree.size() == n - 1 ? new Mst(tree, total) : null;
}

// Noktaları k gruba ayırır: k grup kalınca birleştirmeyi bırak.
List<List<Integer>> cluster(int n, List<Edge> edges, int k) {
  var uf = new UnionFind(n);
  for (Edge e : byCost(edges)) {
    if (uf.groups <= k) break;
    uf.union(e.a(), e.b());
  }
  var groups = new LinkedHashMap<Integer, List<Integer>>();
  for (int i = 0; i < n; i++) groups.computeIfAbsent(uf.find(i), _ -> new ArrayList<>()).add(i);
  return List.copyOf(groups.values());
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  // A=0 B=1 C=2 D=3
  var edges = List.of(
      new Edge(0, 2, 4), new Edge(1, 3, 6), new Edge(0, 1, 1), new Edge(2, 3, 3), new Edge(1, 2, 2));
  check(kruskal(4, edges).equals(new Mst(List.of(new Edge(0, 1, 1), new Edge(1, 2, 2), new Edge(2, 3, 3)), 6)));
  check(kruskal(5, edges) == null); // bağlı değil
  check(kruskal(5, List.of(
      new Edge(0, 1, 1), new Edge(2, 3, 1), new Edge(0, 2, 5), new Edge(1, 3, 2), new Edge(3, 4, 7))).total() == 11);

  // Doğru üzerindeki noktalar: 1, 2, 3, 50, 51 ve 200
  int[] points = {1, 2, 3, 50, 51, 200};
  var all = new ArrayList<Edge>();
  for (int i = 0; i < points.length; i++) {
    for (int j = i + 1; j < points.length; j++) all.add(new Edge(i, j, points[j] - points[i]));
  }
  check(cluster(points.length, all, 3).equals(List.of(List.of(0, 1, 2), List.of(3, 4), List.of(5))));
  IO.println("tamam");
}
