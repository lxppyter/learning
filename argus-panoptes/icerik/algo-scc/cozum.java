// graph[a]: a'dan çıkan oklar

void visit(int[][] graph, int node, boolean[] seen, List<Integer> finished) {
  seen[node] = true;
  for (int next : graph[node]) {
    if (!seen[next]) visit(graph, next, seen, finished);
  }
  finished.add(node); // işi bitti
}

void collect(List<List<Integer>> reversed, int node, int id, int[] group) {
  group[node] = id;
  for (int next : reversed.get(node)) {
    if (group[next] == -1) collect(reversed, next, id, group);
  }
}

// Her node'un grup numarası. Oklar küçük numaralı gruptan büyüğe gider. O(V + E)
int[] components(int[][] graph) {
  int n = graph.length;
  var finished = new ArrayList<Integer>();
  var seen = new boolean[n];
  for (int node = 0; node < n; node++) {
    if (!seen[node]) visit(graph, node, seen, finished);
  }

  var reversed = new ArrayList<List<Integer>>();
  for (int node = 0; node < n; node++) reversed.add(new ArrayList<>());
  for (int node = 0; node < n; node++) {
    for (int next : graph[node]) reversed.get(next).add(node);
  }

  var group = new int[n];
  Arrays.fill(group, -1);
  int count = 0;
  for (int node : finished.reversed()) {
    if (group[node] == -1) collect(reversed, node, count++, group);
  }
  return group;
}

// Herkese ulaşmak için başlanması gereken en az sayıda node. O(V + E)
List<Integer> starters(int[][] graph) {
  int[] group = components(graph);
  var covered = new HashSet<Integer>(); // başka gruptan ok alanlar
  for (int node = 0; node < graph.length; node++) {
    for (int next : graph[node]) {
      if (group[next] != group[node]) covered.add(group[next]);
    }
  }
  var out = new ArrayList<Integer>();
  for (int node = 0; node < graph.length; node++) {
    // add yalnızca ilk seferde true döner: gruptan tek kişi yeter
    if (covered.add(group[node])) out.add(node);
  }
  return out;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[][] branches = {{1}, {2}, {0, 3}, {4}, {3}, {4, 6}, {5}};
  check(Arrays.equals(components(branches), new int[] {1, 1, 1, 2, 2, 0, 0}));
  check(starters(branches).equals(List.of(0, 5)));

  int[][] chain = {{1}, {2}, {}}; // cycle yok
  check(Arrays.equals(components(chain), new int[] {0, 1, 2}));
  check(starters(chain).equals(List.of(0)));
  check(Arrays.equals(components(new int[][] {{1}, {2}, {0}}), new int[3])); // tek halka
  check(starters(new int[3][0]).equals(List.of(0, 1, 2))); // kimse kimseye iletmiyor
  check(components(new int[0][]).length == 0);

  // 4 → 5 eklenince iki grup birleşir
  int[][] merged = {{1}, {2}, {0, 3}, {4}, {3, 5}, {4, 6}, {5}};
  check(starters(merged).equals(List.of(0)));
  IO.println("tamam");
}
