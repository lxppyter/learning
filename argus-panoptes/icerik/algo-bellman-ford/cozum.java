record Edge(int from, int to, double cost) {}

static final double INF = Double.POSITIVE_INFINITY;

// Her node'a uzaklık (ulaşılamıyorsa INF); negative cycle varsa null. O(V · E)
double[] bellmanFord(int n, List<Edge> edges, int start) {
  var dist = new double[n];
  Arrays.fill(dist, INF);
  dist[start] = 0;
  for (int round = 0; round < n; round++) {
    boolean changed = false;
    for (Edge e : edges) {
      double d = dist[e.from()] + e.cost(); // INF + cost yine INF: ulaşılamayan node zararsız
      if (d < dist[e.to()]) {
        dist[e.to()] = d;
        changed = true;
      }
    }
    if (!changed) return dist; // iyileşme bitti
  }
  return null; // n'inci turda hâlâ iyileşiyor: negative cycle
}

// En fazla k aktarmayla en ucuz uçuş; yoksa -1.
double cheapestFlight(int n, List<Edge> edges, int from, int to, int k) {
  var dist = new double[n];
  Arrays.fill(dist, INF);
  dist[from] = 0;
  for (int round = 0; round <= k; round++) {
    double[] next = dist.clone(); // önceki turun kopyası: tur başına en fazla bir edge
    for (Edge e : edges) next[e.to()] = Math.min(next[e.to()], dist[e.from()] + e.cost());
    dist = next;
  }
  return dist[to] == INF ? -1 : dist[to];
}

// rates[a][b] = 1 birim a kaç b eder. Çarpımı 1'i geçen bir cycle var mı?
boolean hasArbitrage(double[][] rates) {
  final double EPS = 1e-9; // kayan nokta gürültüsünü kâr sanma
  int n = rates.length;
  var edges = new ArrayList<Edge>();
  for (int a = 0; a < n; a++) {
    for (int b = 0; b < n; b++) if (a != b) edges.add(new Edge(a, b, -Math.log(rates[a][b]) + EPS));
  }
  for (int b = 0; b < n; b++) edges.add(new Edge(n, b, 0)); // hepsine ulaşan yapay başlangıç
  return bellmanFord(n + 1, edges, n) == null;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  // A=0 B=1 C=2 D=3 E=4 (E'ye yol yok)
  var edges = new ArrayList<>(List.of(new Edge(2, 3, 2), new Edge(1, 2, -3), new Edge(0, 2, 2), new Edge(0, 1, 4)));
  check(Arrays.equals(bellmanFord(5, edges, 0), new double[] {0, 4, 1, 3, INF}));
  edges.add(new Edge(3, 1, -1));
  check(bellmanFord(5, edges, 0) == null); // negative cycle

  var flights = List.of(new Edge(0, 1, 100), new Edge(1, 2, 100), new Edge(0, 2, 500));
  check(cheapestFlight(3, flights, 0, 2, 0) == 500); // aktarmasız
  check(cheapestFlight(3, flights, 0, 2, 1) == 200);
  check(cheapestFlight(3, flights, 2, 0, 5) == -1);

  check(!hasArbitrage(new double[][] {{1, 0.5}, {2, 1}})); // 0,5 · 2 = 1: kâr yok
  // 0,5 · 0,45 · 4,9 > 1
  check(hasArbitrage(new double[][] {{1, 0.5, 0.2}, {1.9, 1, 0.45}, {4.9, 2.2, 1}}));
  IO.println("tamam");
}
