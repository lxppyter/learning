#include <cassert>
#include <functional>
#include <optional>
#include <print>
#include <queue>
#include <vector>

using std::vector;

struct Edge {
  int a, b, cost;
  bool operator==(const Edge&) const = default;
};
struct Costlier { // priority_queue'nun tepesinde en ucuz edge dursun diye ters
  bool operator()(const Edge& x, const Edge& y) const { return x.cost > y.cost; }
};

struct Mst {
  vector<Edge> tree;
  int total = 0;
};

// n node'lu undirected graph. MST'nin edge'leri ve toplamı; bağlı değilse boş. O(E log V)
std::optional<Mst> prim(int n, const vector<Edge>& edges) {
  vector<vector<Edge>> adj(n);
  for (auto [a, b, cost] : edges) {
    adj[a].push_back({a, b, cost});
    adj[b].push_back({b, a, cost});
  }
  vector<bool> inTree(n, false);
  std::priority_queue<Edge, vector<Edge>, Costlier> heap;
  auto add = [&](int v) {
    inTree[v] = true;
    for (const Edge& e : adj[v]) if (!inTree[e.b]) heap.push(e); // dışarı çıkan edge'ler
  };

  Mst mst;
  add(0);
  while (std::ssize(mst.tree) < n - 1) {
    if (heap.empty()) return std::nullopt; // edge bitti ama herkes bağlanmadı
    Edge e = heap.top();
    heap.pop();
    if (inTree[e.b]) continue; // iki ucu da tree'de: cycle olurdu
    mst.tree.push_back(e);
    mst.total += e.cost;
    add(e.b);
  }
  return mst;
}

// --- deneme ---
int main() {
  // A=0 B=1 C=2 D=3
  vector<Edge> edges{{0, 1, 1}, {0, 2, 4}, {1, 2, 2}, {1, 3, 6}, {2, 3, 3}};
  auto mst = prim(4, edges);
  assert((mst->tree == vector<Edge>{{0, 1, 1}, {1, 2, 2}, {2, 3, 3}})); // dersteki tablo
  assert(mst->total == 6);
  assert(!prim(5, edges)); // 4 numaralı node'a hat yok
  assert(prim(1, {})->tree.empty());

  for (Edge& e : edges) e.cost += 10;
  assert(prim(4, edges)->total == 6 + 3 * 10); // aynı tree
  std::println("tamam");
}
