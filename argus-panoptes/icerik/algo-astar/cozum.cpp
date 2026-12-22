#include <algorithm>
#include <cassert>
#include <cstdlib>
#include <functional>
#include <optional>
#include <print>
#include <string>
#include <utility>
#include <vector>

using std::optional, std::string, std::vector;

using Cell = std::pair<int, int>; // satır, sütun
using Heuristic = std::function<int(Cell, Cell)>;

int manhattan(Cell a, Cell b) {
  return std::abs(a.first - b.first) + std::abs(a.second - b.second);
}

struct Result {
  optional<vector<Cell>> path; // yol yoksa boş
  int visited;
};

// '#' duvar. Dört yönlü ızgarada en kısa yol ve işlenen hücre sayısı.
Result aStar(const vector<string>& grid, Cell start, Cell goal, const Heuristic& h) {
  const int rows = grid.size(), cols = grid[0].size();
  auto key = [&](Cell c) { return c.first * cols + c.second; };
  vector<int> g(rows * cols, -1); // -1: henüz ulaşılmadı
  vector<Cell> prev(rows * cols, {-1, -1});
  vector<bool> done(rows * cols, false);
  vector<Cell> open{start};
  g[key(start)] = 0;
  int visited = 0;

  // Önce f, eşitse hedefe yakın olan: boşuna yayılmayı azaltır.
  auto closer = [&](Cell a, Cell b) {
    int ha = h(a, goal), hb = h(b, goal);
    return std::pair(g[key(a)] + ha, ha) < std::pair(g[key(b)] + hb, hb);
  };

  while (!open.empty()) {
    // Sadelik için en küçük f düz taramayla bulunuyor; büyük haritada heap kullan.
    auto best = std::ranges::min_element(open, closer);
    Cell cur = *best;
    open.erase(best);
    done[key(cur)] = true;
    visited++;
    if (cur == goal) { // hedef seçildiğinde dur
      vector<Cell> path;
      for (Cell c = cur; c.first != -1; c = prev[key(c)]) path.push_back(c);
      std::ranges::reverse(path);
      return {path, visited};
    }
    auto [r, c] = cur;
    for (Cell next : {Cell{r - 1, c}, Cell{r + 1, c}, Cell{r, c - 1}, Cell{r, c + 1}}) {
      auto [nr, nc] = next;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (grid[nr][nc] == '#' || done[key(next)]) continue;
      int cost = g[key(cur)] + 1;
      int old = g[key(next)];
      if (old != -1 && old <= cost) continue;
      if (old == -1) open.push_back(next);
      g[key(next)] = cost;
      prev[key(next)] = cur;
    }
  }
  return {std::nullopt, visited};
}

// --- deneme ---
int main() {
  auto result = aStar({"S..", "##.", "..H"}, {0, 0}, {2, 2}, manhattan);
  assert((result.path == vector<Cell>{{0, 0}, {0, 1}, {0, 2}, {1, 2}, {2, 2}}));
  assert(result.visited == 5); // dersteki tablo

  assert((!aStar({"S#H"}, {0, 0}, {0, 2}, manhattan).path));
  assert((aStar({"S"}, {0, 0}, {0, 0}, manhattan).path == vector<Cell>{{0, 0}}));

  // Açık alanda: h = 0 (Dijkstra) ile aynı uzunluk, çok daha az hücre.
  vector<string> open(21, string(21, '.'));
  auto fast = aStar(open, {10, 10}, {10, 20}, manhattan);
  auto slow = aStar(open, {10, 10}, {10, 20}, [](Cell, Cell) { return 0; });
  assert(fast.path->size() == 11);
  assert(slow.path->size() == 11);
  assert(fast.visited == 11);
  assert(slow.visited > 100);
  std::println("tamam");
}
