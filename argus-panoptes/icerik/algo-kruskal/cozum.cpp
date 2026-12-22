#include <algorithm>
#include <cassert>
#include <map>
#include <numeric>
#include <optional>
#include <print>
#include <utility>
#include <vector>

using std::vector;

struct Edge {
  int a, b, cost;
  bool operator==(const Edge&) const = default;
};

class UnionFind {
  vector<int> parent, size;

public:
  int groups;

  explicit UnionFind(int n) : parent(n), size(n, 1), groups(n) {
    std::iota(parent.begin(), parent.end(), 0);
  }
  int find(int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
  }
  // Ayrı grupları birleştirir; zaten aynı gruptaysa false. ("union" C++'ta ayrılmış kelime)
  bool unite(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return false;
    if (size[ra] < size[rb]) std::swap(ra, rb);
    parent[rb] = ra;
    size[ra] += size[rb];
    groups--;
    return true;
  }
};

struct Mst {
  vector<Edge> tree;
  int total = 0;
};

// MST'nin edge'leri ve toplamı; graph bağlı değilse boş. O(E log E)
std::optional<Mst> kruskal(int n, vector<Edge> edges) { // değerle alındı: sıralamak girdiyi bozmaz
  std::ranges::sort(edges, {}, &Edge::cost);
  UnionFind uf(n);
  Mst mst;
  for (const Edge& e : edges) {
    if (std::ssize(mst.tree) == n - 1) break; // tree tamam
    if (!uf.unite(e.a, e.b)) continue;        // aynı grupta: cycle olurdu
    mst.tree.push_back(e);
    mst.total += e.cost;
  }
  if (std::ssize(mst.tree) != n - 1) return std::nullopt;
  return mst;
}

// Noktaları k gruba ayırır: k grup kalınca birleştirmeyi bırak.
vector<vector<int>> cluster(int n, vector<Edge> edges, int k) {
  std::ranges::sort(edges, {}, &Edge::cost);
  UnionFind uf(n);
  for (const Edge& e : edges) {
    if (uf.groups <= k) break;
    uf.unite(e.a, e.b);
  }
  std::map<int, vector<int>> groups;
  for (int i = 0; i < n; i++) groups[uf.find(i)].push_back(i);
  vector<vector<int>> out;
  for (auto& [root, members] : groups) out.push_back(members);
  std::ranges::sort(out);
  return out;
}

// --- deneme ---
int main() {
  // A=0 B=1 C=2 D=3
  vector<Edge> edges{{0, 2, 4}, {1, 3, 6}, {0, 1, 1}, {2, 3, 3}, {1, 2, 2}};
  auto mst = kruskal(4, edges);
  assert((mst->tree == vector<Edge>{{0, 1, 1}, {1, 2, 2}, {2, 3, 3}}));
  assert(mst->total == 6);
  assert((edges[0] == Edge{0, 2, 4})); // girdi bozulmadı
  assert(!kruskal(5, edges));          // bağlı değil
  assert((kruskal(5, {{0, 1, 1}, {2, 3, 1}, {0, 2, 5}, {1, 3, 2}, {3, 4, 7}})->total == 11));

  // Doğru üzerindeki noktalar: 1, 2, 3, 50, 51 ve 200
  vector<int> points{1, 2, 3, 50, 51, 200};
  vector<Edge> all;
  for (int i = 0; i < 6; i++)
    for (int j = i + 1; j < 6; j++) all.push_back({i, j, points[j] - points[i]});
  assert((cluster(6, all, 3) == vector<vector<int>>{{0, 1, 2}, {3, 4}, {5}}));
  std::println("tamam");
}
