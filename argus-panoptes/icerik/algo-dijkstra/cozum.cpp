#include <algorithm>
#include <cassert>
#include <functional>
#include <map>
#include <optional>
#include <print>
#include <queue>
#include <string>
#include <utility>
#include <vector>

using std::map, std::optional, std::string, std::vector;

using Graph = map<string, map<string, int>>; // g[a][b] = maliyet

struct Paths {
  map<string, int> dist;
  map<string, string> prev;
};

// Başlangıçtan ulaşılabilen her node için uzaklık ve önceki node. O((V + E) log V)
Paths dijkstra(const Graph& g, const string& start) {
  using Item = std::pair<int, string>; // uzaklık, node
  // priority_queue normalde max-heap'tir; std::greater onu min-heap yapar.
  std::priority_queue<Item, vector<Item>, std::greater<Item>> heap;
  Paths out{{{start, 0}}, {}};
  heap.push({0, start});
  while (!heap.empty()) {
    auto [d, n] = heap.top();
    heap.pop();
    if (d > out.dist[n]) continue; // bayat kayıt: daha iyisi bulunmuş
    for (const auto& [next, cost] : g.at(n)) {
      int nd = d + cost;
      auto old = out.dist.find(next);
      if (old == out.dist.end() || nd < old->second) {
        out.dist[next] = nd;
        out.prev[next] = n;
        heap.push({nd, next});
      }
    }
  }
  return out;
}

optional<vector<string>> path(const Graph& g, const string& from, const string& to) {
  auto [dist, prev] = dijkstra(g, from);
  if (!dist.contains(to)) return std::nullopt;
  vector<string> out{to};
  while (out.back() != from) out.push_back(prev[out.back()]);
  std::ranges::reverse(out);
  return out;
}

// --- deneme ---
int main() {
  Graph g{
      {"A", {{"B", 4}, {"C", 1}}},
      {"B", {{"A", 4}, {"C", 2}, {"D", 5}}},
      {"C", {{"A", 1}, {"B", 2}, {"E", 8}}},
      {"D", {{"B", 5}, {"E", 3}}},
      {"E", {{"C", 8}, {"D", 3}}},
      {"X", {}},
  };
  assert((dijkstra(g, "A").dist == map<string, int>{{"A", 0}, {"B", 3}, {"C", 1}, {"D", 8}, {"E", 9}}));
  assert((path(g, "A", "D") == vector<string>{"A", "C", "B", "D"}));
  assert((path(g, "A", "A") == vector<string>{"A"}));
  assert(!path(g, "A", "X")); // ulaşılamaz

  g["B"]["D"] = g["D"]["B"] = 1;
  assert(dijkstra(g, "A").dist["E"] == 7);
  std::println("tamam");
}
