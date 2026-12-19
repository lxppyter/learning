#include <algorithm>
#include <cassert>
#include <cstdlib>
#include <optional>
#include <print>
#include <utility>
#include <vector>

using std::vector;
using Edge = std::pair<int, int>; // {nereden, nereye}

// Yönlü graph'ta her edge'i tam bir kez kullanan yol. O(V + E)
std::optional<vector<int>> eulerPath(int n, const vector<Edge>& edges) {
  vector<vector<int>> out(n);
  vector<int> extra(n); // çıkış − giriş
  for (auto [from, to] : edges) {
    out[from].push_back(to);
    extra[from]++;
    extra[to]--;
  }
  bool tooFar = std::ranges::any_of(extra, [](int d) { return std::abs(d) > 1; });
  if (tooFar || std::ranges::count(extra, 1) > 1) return std::nullopt;
  if (edges.empty()) return vector<int>{};

  // Çıkışı fazla olan node, yoksa çıkışı olan herhangi biri
  auto first = std::ranges::find(extra, 1);
  int start = first != extra.end() ? first - extra.begin() : edges[0].first;
  vector<int> stack{start}, path;
  while (!stack.empty()) {
    int node = stack.back();
    if (out[node].empty()) {
      path.push_back(node); // sıkıştı: rotaya yaz
      stack.pop_back();
    } else {
      stack.push_back(out[node].back()); // sokağı kullan
      out[node].pop_back();
    }
  }
  if (path.size() != edges.size() + 1) return std::nullopt; // graph bağlı değil
  std::ranges::reverse(path);
  return path;
}

vector<Edge> sortedPairs(const vector<int>& walk) {
  vector<Edge> pairs;
  for (size_t i = 1; i < walk.size(); i++) pairs.emplace_back(walk[i - 1], walk[i]);
  std::ranges::sort(pairs);
  return pairs;
}

// --- deneme ---
int main() {
  assert((eulerPath(4, {{0, 1}, {1, 2}, {2, 0}, {0, 3}}) == vector{0, 1, 2, 0, 3}));
  assert((eulerPath(3, {{0, 1}, {1, 2}, {2, 0}}) == vector{0, 1, 2, 0})); // circuit
  assert(!eulerPath(3, {{0, 1}, {0, 2}})); // 0'dan iki çıkış, giriş yok
  assert(!eulerPath(4, {{0, 1}, {1, 0}, {2, 3}, {3, 2}})); // ayrık iki halka
  assert(eulerPath(2, {})->empty());

  // Uzun bir gezintinin edge'leri: bir yol olduğu kesin
  vector<int> walk;
  for (int i = 0; i <= 500; i++) walk.push_back((i * i * 31 + i) % 50);
  auto edges = sortedPairs(walk);
  assert(sortedPairs(*eulerPath(50, edges)) == edges); // her edge bir kez
  std::println("tamam");
}
