#include <algorithm>
#include <cassert>
#include <cmath>
#include <limits>
#include <optional>
#include <print>
#include <vector>

using std::optional, std::vector;

struct Edge {
  int from, to;
  double cost;
};
constexpr double INF = std::numeric_limits<double>::infinity();

// Her node'a uzaklık (ulaşılamıyorsa INF); negative cycle varsa boş. O(V · E)
optional<vector<double>> bellmanFord(int n, const vector<Edge>& edges, int start) {
  vector<double> dist(n, INF);
  dist[start] = 0;
  for (int round = 0; round < n; round++) {
    bool changed = false;
    for (auto [a, b, cost] : edges) {
      if (dist[a] + cost < dist[b]) { // INF + cost yine INF: ulaşılamayan node zararsız
        dist[b] = dist[a] + cost;
        changed = true;
      }
    }
    if (!changed) return dist; // iyileşme bitti
  }
  return std::nullopt; // n'inci turda hâlâ iyileşiyor: negative cycle
}

// En fazla k aktarmayla en ucuz uçuş; yoksa -1.
double cheapestFlight(int n, const vector<Edge>& edges, int from, int to, int k) {
  vector<double> dist(n, INF);
  dist[from] = 0;
  for (int round = 0; round <= k; round++) {
    vector<double> next = dist; // önceki turun kopyası: tur başına en fazla bir edge
    for (auto [a, b, cost] : edges) next[b] = std::min(next[b], dist[a] + cost);
    dist = std::move(next);
  }
  return dist[to] == INF ? -1 : dist[to];
}

// rates[a][b] = 1 birim a kaç b eder. Çarpımı 1'i geçen bir cycle var mı?
bool hasArbitrage(const vector<vector<double>>& rates) {
  constexpr double EPS = 1e-9; // kayan nokta gürültüsünü kâr sanma
  const int n = rates.size();
  vector<Edge> edges;
  for (int a = 0; a < n; a++)
    for (int b = 0; b < n; b++)
      if (a != b) edges.push_back({a, b, -std::log(rates[a][b]) + EPS});
  for (int b = 0; b < n; b++) edges.push_back({n, b, 0}); // hepsine ulaşan yapay başlangıç
  return !bellmanFord(n + 1, edges, n);
}

// --- deneme ---
int main() {
  // A=0 B=1 C=2 D=3 E=4 (E'ye yol yok)
  vector<Edge> edges{{2, 3, 2}, {1, 2, -3}, {0, 2, 2}, {0, 1, 4}};
  assert((bellmanFord(5, edges, 0) == vector<double>{0, 4, 1, 3, INF}));
  edges.push_back({3, 1, -1});
  assert(!bellmanFord(5, edges, 0)); // negative cycle

  vector<Edge> flights{{0, 1, 100}, {1, 2, 100}, {0, 2, 500}};
  assert(cheapestFlight(3, flights, 0, 2, 0) == 500); // aktarmasız
  assert(cheapestFlight(3, flights, 0, 2, 1) == 200);
  assert(cheapestFlight(3, flights, 2, 0, 5) == -1);

  assert((!hasArbitrage({{1, 0.5}, {2, 1}}))); // 0,5 · 2 = 1: kâr yok
  // 0,5 · 0,45 · 4,9 > 1
  assert((hasArbitrage({{1, 0.5, 0.2}, {1.9, 1, 0.45}, {4.9, 2.2, 1}})));
  std::println("tamam");
}
