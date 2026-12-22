#include <cassert>
#include <print>
#include <ranges>
#include <unordered_set>
#include <vector>

using std::vector;
using Graph = vector<vector<int>>; // graph[a]: a'dan çıkan oklar

// Her node'un grup numarası. Oklar küçük numaralı gruptan büyüğe gider. O(V + E)
vector<int> components(const Graph& graph) {
  int n = std::ssize(graph);
  vector<int> finished;
  vector<bool> seen(n);
  auto visit = [&](this auto&& self, int node) -> void {
    seen[node] = true;
    for (int next : graph[node]) {
      if (!seen[next]) self(next);
    }
    finished.push_back(node); // işi bitti
  };
  for (int node = 0; node < n; node++) {
    if (!seen[node]) visit(node);
  }

  Graph reversed(n);
  for (int node = 0; node < n; node++) {
    for (int next : graph[node]) reversed[next].push_back(node);
  }

  vector<int> group(n, -1);
  auto collect = [&](this auto&& self, int node, int id) -> void {
    group[node] = id;
    for (int next : reversed[node]) {
      if (group[next] == -1) self(next, id);
    }
  };
  int count = 0;
  for (int node : finished | std::views::reverse) {
    if (group[node] == -1) collect(node, count++);
  }
  return group;
}

// Herkese ulaşmak için başlanması gereken en az sayıda node. O(V + E)
vector<int> starters(const Graph& graph) {
  auto group = components(graph);
  std::unordered_set<int> covered; // başka gruptan ok alanlar
  int n = std::ssize(graph);
  for (int node = 0; node < n; node++) {
    for (int next : graph[node]) {
      if (group[next] != group[node]) covered.insert(group[next]);
    }
  }
  vector<int> out;
  for (int node = 0; node < n; node++) {
    // insert yalnızca ilk seferde true verir: gruptan tek kişi yeter
    if (covered.insert(group[node]).second) out.push_back(node);
  }
  return out;
}

// --- deneme ---
int main() {
  Graph branches{{1}, {2}, {0, 3}, {4}, {3}, {4, 6}, {5}};
  assert((components(branches) == vector{1, 1, 1, 2, 2, 0, 0}));
  assert((starters(branches) == vector{0, 5}));

  Graph chain{{1}, {2}, {}}; // cycle yok
  assert((components(chain) == vector{0, 1, 2}));
  assert((starters(chain) == vector{0}));
  assert((components({{1}, {2}, {0}}) == vector{0, 0, 0})); // tek halka
  assert((starters(Graph(3)) == vector{0, 1, 2})); // kimse kimseye iletmiyor
  assert(components({}).empty());

  // 4 → 5 eklenince iki grup birleşir
  assert((starters({{1}, {2}, {0, 3}, {4}, {3, 5}, {4, 6}, {5}}) == vector{0}));
  std::println("tamam");
}
