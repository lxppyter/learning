#include <algorithm>
#include <cassert>
#include <print>
#include <vector>

using std::vector;
using Tree = vector<vector<int>>; // tree[i]: i'nin child'ları; root 0

struct Best {
  int take, skip; // node seçilirse, seçilmezse en iyi toplam
};

Best solve(int node, const vector<int>& value, const Tree& tree) {
  Best best = {value[node], 0};
  for (int child : tree[node]) {
    auto [take, skip] = solve(child, value, tree);
    best.take += skip;
    best.skip += std::max(take, skip);
  }
  return best;
}

// Kimse parent'ıyla birlikte seçilmeden en büyük toplam. O(n)
int bestParty(const vector<int>& value, const Tree& tree) {
  auto [take, skip] = solve(0, value, tree);
  return std::max(take, skip);
}

int depth(int node, const Tree& tree, int& best) {
  int longest = 0; // şimdiye kadarki en derin kol
  for (int child : tree[node]) {
    int arm = depth(child, tree, best) + 1;
    best = std::max(best, longest + arm); // iki kolu burada birleştir
    longest = std::max(longest, arm);
  }
  return longest; // yukarıya yalnızca tek kol
}

// En uzak iki node arasındaki edge sayısı. O(n)
int diameter(const Tree& tree) {
  int best = 0;
  depth(0, tree, best);
  return best;
}

// --- deneme ---
int main() {
  Tree company = {{1, 2}, {3, 4}, {5}, {}, {}, {}}, single(1);
  assert(bestParty({4, 4, 7, 2, 5, 1}, company) == 14); // 2, 3 ve 4
  assert(bestParty({9}, single) == 9);
  assert(bestParty({2, 7, 9, 3, 1}, {{1}, {2}, {3}, {4}, {}}) == 12); // zincir: 2 + 9 + 1

  assert(diameter(company) == 4); // 3 → 1 → 0 → 2 → 5
  assert(diameter(single) == 0);
  // En uzun yol root'tan geçmiyor: 4 → 2 → 1 → 3 → 5
  assert(diameter({{1}, {2, 3}, {4}, {5}, {}, {}}) == 4);
  std::println("tamam");
}
