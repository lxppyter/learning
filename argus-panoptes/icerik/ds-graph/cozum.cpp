#include <cassert>
#include <print>
#include <utility>
#include <vector>

using std::vector;

using Edge = std::pair<int, int>;

// Adjacency list: her node için neighbor listesi. O(V + E) bellek.
vector<vector<int>> adjacencyList(int n, const vector<Edge>& edges, bool directed) {
  vector<vector<int>> adj(n);
  for (auto [u, v] : edges) {
    adj[u].push_back(v);
    if (!directed) adj[v].push_back(u); // undirected edge iki kez yazılır
  }
  return adj;
}

// Adjacency matrix: V × V tablo. O(V²) bellek, "bağlı mı?" O(1).
vector<vector<int>> adjacencyMatrix(int n, const vector<Edge>& edges, bool directed) {
  vector<vector<int>> m(n, vector<int>(n, 0));
  for (auto [u, v] : edges) {
    m[u][v] = 1;
    if (!directed) m[v][u] = 1;
  }
  return m;
}

int edgeCount(const vector<vector<int>>& adj, bool directed) {
  int total = 0;
  for (const auto& neighbors : adj) total += neighbors.size();
  return directed ? total : total / 2; // degree'lerin toplamı = 2E
}

// Kasabanın yargıcı: kimseye güvenmez (out 0), herkes ona güvenir (in n-1).
// Kişiler 1'den n'e numaralı. O(V + E).
int findJudge(int n, const vector<Edge>& trust) {
  vector<int> inDeg(n + 1, 0), outDeg(n + 1, 0);
  for (auto [a, b] : trust) {
    outDeg[a]++;
    inDeg[b]++;
  }
  for (int p = 1; p <= n; p++) if (outDeg[p] == 0 && inDeg[p] == n - 1) return p;
  return -1;
}

// --- deneme ---
int main() {
  using Rows = vector<vector<int>>;
  vector<Edge> edges{{0, 1}, {0, 2}, {1, 2}, {2, 3}};
  assert((adjacencyList(4, edges, true) == Rows{{1, 2}, {2}, {3}, {}}));
  assert((adjacencyList(4, edges, false) == Rows{{1, 2}, {0, 2}, {0, 1, 3}, {2}}));
  assert((adjacencyMatrix(4, edges, true) == Rows{
      {0, 1, 1, 0},
      {0, 0, 1, 0},
      {0, 0, 0, 1},
      {0, 0, 0, 0},
  }));
  assert(edgeCount(adjacencyList(4, edges, false), false) == 4);
  assert(edgeCount(adjacencyList(4, edges, true), true) == 4);

  assert((findJudge(3, {{1, 3}, {2, 3}}) == 3));
  assert((findJudge(3, {{1, 3}, {2, 3}, {3, 1}}) == -1));
  assert(findJudge(1, {}) == 1);
  std::println("tamam");
}
