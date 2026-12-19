#include <algorithm>
#include <cassert>
#include <print>
#include <utility>
#include <vector>

using std::vector;
using Edge = std::pair<int, int>;

struct Weak {
  vector<int> bridges, cutNodes;
  bool operator==(const Weak&) const = default;
};

// Kopunca ağı bölen edge'lerin index'leri ve node'lar. O(V + E)
Weak weakPoints(int n, const vector<Edge>& edges) {
  vector<vector<Edge>> graph(n); // {komşu, edge numarası}
  for (int id = 0; id < std::ssize(edges); id++) {
    auto [a, b] = edges[id];
    graph[a].emplace_back(b, id);
    graph[b].emplace_back(a, id);
  }

  vector<int> seen(n, -1); // kaçıncı sırada varıldı
  vector<int> low(n); // ulaşılabilen en erken sıra
  int time = 0;
  Weak out;

  auto visit = [&](this auto&& self, int node, int cameBy) -> void {
    seen[node] = low[node] = time++;
    int children = 0;
    bool cut = false;
    for (auto [next, edge] : graph[node]) {
      if (edge == cameBy) continue; // geldiğin edge yedek yol değildir
      if (seen[next] != -1) {
        low[node] = std::min(low[node], seen[next]); // cycle
        continue;
      }
      self(next, edge);
      children++;
      low[node] = std::min(low[node], low[next]);
      if (low[next] > seen[node]) out.bridges.push_back(edge);
      if (cameBy != -1 && low[next] >= seen[node]) cut = true;
    }
    if (cameBy == -1) cut = children > 1; // root için child sayısı
    if (cut) out.cutNodes.push_back(node);
  };
  for (int node = 0; node < n; node++) {
    if (seen[node] == -1) visit(node, -1);
  }
  std::ranges::sort(out.bridges);
  std::ranges::sort(out.cutNodes);
  return out;
}

// --- deneme ---
int main() {
  vector<Edge> office{{0, 1}, {1, 2}, {2, 0}, {1, 3}, {3, 4}, {4, 5}, {5, 3}};
  assert((weakPoints(6, office) == Weak{{3}, {1, 3}}));
  office.emplace_back(2, 4); // yedek
  assert((weakPoints(6, office) == Weak{}));

  assert((weakPoints(3, {{0, 1}, {1, 2}}) == Weak{{0, 1}, {1}})); // zincir
  assert((weakPoints(3, {{1, 0}, {0, 2}}) == Weak{{0, 1}, {0}})); // root
  assert((weakPoints(2, {{0, 1}, {0, 1}}) == Weak{})); // çift kablo
  assert((weakPoints(4, {{0, 1}, {2, 3}}) == Weak{{0, 1}, {}})); // iki parça
  std::println("tamam");
}
