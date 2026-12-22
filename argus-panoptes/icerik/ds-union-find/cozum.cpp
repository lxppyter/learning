#include <cassert>
#include <numeric>
#include <optional>
#include <print>
#include <utility>
#include <vector>

// Path compression + union by size: işlem başına pratikte sabit süre.
class UnionFind {
  std::vector<int> parent, size;

public:
  int count; // grup sayısı

  explicit UnionFind(int n) : parent(n), size(n, 1), count(n) {
    std::iota(parent.begin(), parent.end(), 0); // herkes kendi root'u
  }

  // Root'u bulur; yoldaki her elemanı doğrudan root'a bağlar. Döngüyle yazıldı.
  int find(int x) {
    int root = x;
    while (parent[root] != root) root = parent[root];
    while (parent[x] != root) x = std::exchange(parent[x], root);
    return root;
  }

  // Zaten aynı gruptaysa false döner (undirected graph'ta cycle sinyali).
  // Adı unite: "union" C++'ta ayrılmış kelime.
  bool unite(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return false;
    if (size[ra] < size[rb]) std::swap(ra, rb); // küçük tree büyüğün altına
    parent[rb] = ra;
    size[ra] += size[rb];
    count--;
    return true;
  }

  bool connected(int a, int b) { return find(a) == find(b); }
};

using Edge = std::pair<int, int>;

// Tree'ye eklenince cycle kapatan ilk edge (node'lar 1..n).
std::optional<Edge> redundantConnection(const std::vector<Edge>& edges) {
  UnionFind uf(edges.size() + 1);
  for (Edge e : edges) if (!uf.unite(e.first, e.second)) return e;
  return std::nullopt;
}

// --- deneme: dersteki tablo ---
int main() {
  UnionFind uf(6);
  uf.unite(0, 1);
  uf.unite(2, 3);
  uf.unite(1, 3);
  assert(uf.count == 3);
  assert(uf.connected(0, 2));
  assert(!uf.unite(0, 3)); // zaten bağlı
  assert(uf.count == 3);
  assert(!uf.connected(4, 5));

  UnionFind five(5);
  five.unite(0, 1);
  five.unite(1, 2);
  five.unite(3, 4);
  five.unite(2, 4);
  assert(five.count == 1);

  assert((redundantConnection({{1, 2}, {1, 3}, {2, 3}}) == Edge{2, 3}));
  assert((redundantConnection({{1, 2}, {2, 3}, {3, 4}, {1, 4}, {1, 5}}) == Edge{1, 4}));

  // Uzun zincir: recursive olmayan find taşmaz.
  UnionFind big(200'000);
  for (int i = 1; i < 200'000; i++) big.unite(i - 1, i);
  assert(big.count == 1);
  std::println("tamam");
}
