#include <algorithm>
#include <cassert>
#include <print>
#include <utility>
#include <vector>

using std::pair, std::vector;

// {en çok kaç kişi, ne zaman başladı}. Kimse yoksa {0, 0}. O(n log n)
pair<int, int> busiest(const vector<pair<int, int>>& visits) {
  vector<pair<int, int>> events;
  for (auto [enter, leave] : visits) {
    events.emplace_back(enter, 1);
    events.emplace_back(leave, -1);
  }
  std::ranges::sort(events); // aynı anda önce çıkışlar (−1)

  int inside = 0;
  pair<int, int> best = {0, 0};
  for (auto [time, change] : events) {
    inside += change;
    if (inside > best.first) best = {inside, time};
  }
  return best;
}

struct Range {
  int from, to, amount;
};

// Her aralığın tamamına (uçlar dahil) amount ekler. O(n + aralık sayısı)
vector<int> applyRanges(int n, const vector<Range>& ranges) {
  vector<int> change(n + 1, 0);
  for (auto [from, to, amount] : ranges) {
    change[from] += amount;
    change[to + 1] -= amount; // aralık bitti
  }
  for (int i = 1; i < n; i++) change[i] += change[i - 1];
  change.pop_back();
  return change;
}

// --- deneme ---
int main() {
  assert((busiest({{9, 12}, {10, 11}, {11, 14}, {11, 12}, {13, 15}}) == pair{3, 11}));
  assert((busiest({{10, 11}, {11, 12}}) == pair{1, 10})); // biri çıkarken diğeri giriyor
  assert((busiest({}) == pair{0, 0}));

  assert((applyRanges(6, {{0, 2, 10}, {1, 4, 5}, {3, 5, 2}}) == vector<int>{10, 15, 15, 7, 7, 2}));
  assert((applyRanges(3, {}) == vector<int>{0, 0, 0}));
  std::println("tamam");
}
