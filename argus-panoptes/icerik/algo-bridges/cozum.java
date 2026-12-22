record Link(int next, int edge) {}

record Weak(List<Integer> bridges, List<Integer> cutNodes) {}

class Search {
  final List<List<Link>> graph = new ArrayList<>();
  final int[] seen; // kaçıncı sırada varıldı
  final int[] low; // ulaşılabilen en erken sıra
  final Weak out = new Weak(new ArrayList<>(), new ArrayList<>());
  int time = 0;

  Search(int n, int[][] edges) {
    seen = new int[n];
    low = new int[n];
    Arrays.fill(seen, -1);
    for (int node = 0; node < n; node++) graph.add(new ArrayList<>());
    for (int id = 0; id < edges.length; id++) {
      graph.get(edges[id][0]).add(new Link(edges[id][1], id));
      graph.get(edges[id][1]).add(new Link(edges[id][0], id));
    }
  }

  void visit(int node, int cameBy) {
    seen[node] = low[node] = time++;
    int children = 0;
    boolean cut = false;
    for (var link : graph.get(node)) {
      int next = link.next();
      if (link.edge() == cameBy) continue; // geldiğin edge yedek yol değildir
      if (seen[next] != -1) {
        low[node] = Math.min(low[node], seen[next]); // cycle
        continue;
      }
      visit(next, link.edge());
      children++;
      low[node] = Math.min(low[node], low[next]);
      if (low[next] > seen[node]) out.bridges().add(link.edge());
      if (cameBy != -1 && low[next] >= seen[node]) cut = true;
    }
    if (cameBy == -1) cut = children > 1; // root için child sayısı
    if (cut) out.cutNodes().add(node);
  }
}

// Kopunca ağı bölen edge'lerin index'leri ve node'lar. O(V + E)
Weak weakPoints(int n, int[][] edges) {
  var search = new Search(n, edges);
  for (int node = 0; node < n; node++) {
    if (search.seen[node] == -1) search.visit(node, -1);
  }
  search.out.bridges().sort(null);
  search.out.cutNodes().sort(null);
  return search.out;
}

// --- deneme ---
void check(int n, int[][] edges, List<Integer> bridges, List<Integer> cutNodes) {
  if (!weakPoints(n, edges).equals(new Weak(bridges, cutNodes))) throw new AssertionError();
}

void main() {
  int[][] office = {{0, 1}, {1, 2}, {2, 0}, {1, 3}, {3, 4}, {4, 5}, {5, 3}};
  check(6, office, List.of(3), List.of(1, 3));
  int[][] backup = Arrays.copyOf(office, 8);
  backup[7] = new int[] {2, 4}; // yedek
  check(6, backup, List.of(), List.of());

  check(3, new int[][] {{0, 1}, {1, 2}}, List.of(0, 1), List.of(1)); // zincir
  check(3, new int[][] {{1, 0}, {0, 2}}, List.of(0, 1), List.of(0)); // root
  check(2, new int[][] {{0, 1}, {0, 1}}, List.of(), List.of()); // çift kablo
  check(4, new int[][] {{0, 1}, {2, 3}}, List.of(0, 1), List.of()); // iki parça
  IO.println("tamam");
}
