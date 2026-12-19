// Adjacency list: her node için neighbor listesi. O(V + E) bellek.
List<List<Integer>> adjacencyList(int n, int[][] edges, boolean directed) {
  var adj = new ArrayList<List<Integer>>();
  for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
  for (int[] e : edges) {
    adj.get(e[0]).add(e[1]);
    if (!directed) adj.get(e[1]).add(e[0]); // undirected edge iki kez yazılır
  }
  return adj;
}

// Adjacency matrix: V × V tablo. O(V²) bellek, "bağlı mı?" O(1).
int[][] adjacencyMatrix(int n, int[][] edges, boolean directed) {
  var m = new int[n][n];
  for (int[] e : edges) {
    m[e[0]][e[1]] = 1;
    if (!directed) m[e[1]][e[0]] = 1;
  }
  return m;
}

int edgeCount(List<List<Integer>> adj, boolean directed) {
  int total = adj.stream().mapToInt(List::size).sum();
  return directed ? total : total / 2; // degree'lerin toplamı = 2E
}

// Kasabanın yargıcı: kimseye güvenmez (out 0), herkes ona güvenir (in n-1).
// Kişiler 1'den n'e numaralı. O(V + E).
int findJudge(int n, int[][] trust) {
  var inDeg = new int[n + 1];
  var outDeg = new int[n + 1];
  for (int[] t : trust) {
    outDeg[t[0]]++;
    inDeg[t[1]]++;
  }
  for (int p = 1; p <= n; p++) if (outDeg[p] == 0 && inDeg[p] == n - 1) return p;
  return -1;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[][] edges = {{0, 1}, {0, 2}, {1, 2}, {2, 3}};
  check(adjacencyList(4, edges, true).equals(List.of(List.of(1, 2), List.of(2), List.of(3), List.of())));
  check(adjacencyList(4, edges, false).equals(
      List.of(List.of(1, 2), List.of(0, 2), List.of(0, 1, 3), List.of(2))));
  check(Arrays.deepEquals(adjacencyMatrix(4, edges, true), new int[][] {
      {0, 1, 1, 0},
      {0, 0, 1, 0},
      {0, 0, 0, 1},
      {0, 0, 0, 0},
  }));
  check(edgeCount(adjacencyList(4, edges, false), false) == 4);
  check(edgeCount(adjacencyList(4, edges, true), true) == 4);

  check(findJudge(3, new int[][] {{1, 3}, {2, 3}}) == 3);
  check(findJudge(3, new int[][] {{1, 3}, {2, 3}, {3, 1}}) == -1);
  check(findJudge(1, new int[][] {}) == 1);
  IO.println("tamam");
}
