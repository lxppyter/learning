#include <algorithm>
#include <cassert>
#include <climits>
#include <print>
#include <string>
#include <utility>
#include <vector>

using std::string, std::vector;
using Grid = vector<vector<int>>;

// En ucuz yolun maliyeti ve adımları ("sağ" / "aşağı"). O(satır · sütun)
std::pair<int, vector<string>> cheapestPath(const Grid& grid) {
  int rows = grid.size(), cols = grid[0].size();
  Grid f(rows, vector<int>(cols)); // f[r][c]: (r, c)'ye varmanın en düşük maliyeti
  for (int r = 0; r < rows; r++) {
    for (int c = 0; c < cols; c++) {
      int up = r > 0 ? f[r - 1][c] : INT_MAX;
      int left = c > 0 ? f[r][c - 1] : INT_MAX;
      f[r][c] = grid[r][c] + (r + c == 0 ? 0 : std::min(up, left));
    }
  }

  // Köşeden geriye: her adımda ucuz olan komşuya dön.
  int r = rows - 1, c = cols - 1;
  vector<string> path;
  while (r + c > 0) {
    if (c == 0 || (r > 0 && f[r - 1][c] <= f[r][c - 1])) {
      path.push_back("aşağı");
      r--;
    } else {
      path.push_back("sağ");
      c--;
    }
  }
  std::ranges::reverse(path);
  return {f[rows - 1][cols - 1], path};
}

// Engellere (1) basmadan kaç yol var? Tek satır bellek: O(sütun)
long long countPaths(const Grid& blocked) {
  vector<long long> row(blocked[0].size(), 0);
  row[0] = 1;
  for (const auto& line : blocked) {
    for (size_t c = 0; c < row.size(); c++) {
      if (line[c] == 1) row[c] = 0;
      else if (c > 0) row[c] += row[c - 1]; // üstteki (eski değer) + soldaki
    }
  }
  return row.back();
}

// --- deneme ---
int main() {
  auto [cost, path] = cheapestPath({{1, 3, 1}, {1, 5, 1}, {4, 2, 1}});
  assert(cost == 7);
  assert((path == vector<string>{"sağ", "sağ", "aşağı", "aşağı"}));
  assert((cheapestPath(Grid(1, {5})).second.empty()));
  assert((cheapestPath(Grid(1, {1, 2, 3})).first == 6));

  assert((countPaths({{0, 0, 0}, {0, 0, 0}, {0, 0, 0}}) == 6));
  assert((countPaths({{0, 0, 0}, {0, 1, 0}, {0, 0, 0}}) == 2)); // ortası kapalı
  assert((countPaths(Grid(2, {0, 0, 0})) == 3));
  assert((countPaths(Grid(1, {0, 1, 0})) == 0)); // engelden sonrası ulaşılamaz
  assert((countPaths(Grid(1, {1})) == 0));       // başlangıç kapalı
  std::println("tamam");
}
