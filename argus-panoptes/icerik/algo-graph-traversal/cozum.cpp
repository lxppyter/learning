#include <algorithm>
#include <cassert>
#include <map>
#include <optional>
#include <print>
#include <queue>
#include <set>
#include <stack>
#include <string>
#include <utility>
#include <vector>

using std::map, std::optional, std::string, std::vector;

using Graph = map<string, vector<string>>;

// Ziyaret sırası. O(V + E)
vector<string> bfs(const Graph& g, const string& start) {
  std::set<string> seen{start};
  std::queue<string> queue({start});
  vector<string> out;
  while (!queue.empty()) {
    string n = queue.front();
    queue.pop();
    out.push_back(n);
    for (const string& next : g.at(n)) {
      if (seen.insert(next).second) queue.push(next); // eklerken işaretle
    }
  }
  return out;
}

void visit(const Graph& g, const string& n, std::set<string>& seen, vector<string>& out) {
  seen.insert(n);
  out.push_back(n);
  for (const string& next : g.at(n)) if (!seen.contains(next)) visit(g, next, seen, out);
}

vector<string> dfs(const Graph& g, const string& start) {
  std::set<string> seen;
  vector<string> out;
  visit(g, start, seen, out);
  return out;
}

// Edge sayısı en az olan yol; yoksa boş.
optional<vector<string>> shortestPath(const Graph& g, const string& from, const string& to) {
  map<string, string> parent{{from, ""}};
  std::queue<string> queue({from});
  while (!queue.empty()) {
    string n = queue.front();
    queue.pop();
    if (n == to) {
      vector<string> path;
      for (string cur = to; !cur.empty(); cur = parent[cur]) path.push_back(cur);
      std::ranges::reverse(path);
      return path;
    }
    for (const string& next : g.at(n)) {
      if (parent.try_emplace(next, n).second) queue.push(next);
    }
  }
  return std::nullopt;
}

// 1'ler kara. Yan yana (köşegen hariç) karalar bir adadır. O(satır · sütun)
int countIslands(vector<vector<int>> grid) { // kopya: gezilen kara 0 yapılır
  auto isLand = [&](int r, int c) {
    return r >= 0 && r < std::ssize(grid) && c >= 0 && c < std::ssize(grid[r]) && grid[r][c] == 1;
  };
  int islands = 0;
  for (int r = 0; r < std::ssize(grid); r++) {
    for (int c = 0; c < std::ssize(grid[r]); c++) {
      if (!isLand(r, c)) continue;
      islands++; // yeni bir parça
      grid[r][c] = 0;
      std::stack<std::pair<int, int>> stack;
      stack.push({r, c});
      while (!stack.empty()) {
        auto [y, x] = stack.top();
        stack.pop();
        for (auto [dy, dx] : {std::pair{-1, 0}, {1, 0}, {0, -1}, {0, 1}}) {
          if (!isLand(y + dy, x + dx)) continue;
          grid[y + dy][x + dx] = 0;
          stack.push({y + dy, x + dx});
        }
      }
    }
  }
  return islands;
}

// --- deneme ---
int main() {
  Graph g{{"A", {"B", "C"}}, {"B", {"A", "D", "E"}}, {"C", {"A", "E"}}, {"D", {"B"}},
          {"E", {"B", "C", "F"}}, {"F", {"E"}}, {"X", {}}};
  assert((bfs(g, "A") == vector<string>{"A", "B", "C", "D", "E", "F"}));
  assert((dfs(g, "A") == vector<string>{"A", "B", "D", "E", "C", "F"}));
  assert((shortestPath(g, "A", "F") == vector<string>{"A", "B", "E", "F"}));
  assert((shortestPath(g, "A", "A") == vector<string>{"A"}));
  assert(!shortestPath(g, "A", "X")); // ayrı parça

  assert((countIslands({
      {1, 1, 0, 0, 0},
      {1, 0, 0, 1, 1},
      {0, 0, 0, 0, 1},
      {0, 1, 0, 0, 0},
  }) == 3));
  assert(countIslands({}) == 0);
  std::println("tamam");
}
