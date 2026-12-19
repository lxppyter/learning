#include <algorithm>
#include <cassert>
#include <print>
#include <utility>
#include <vector>

using std::vector;

using Interval = std::pair<int, int>; // başlangıç, bitiş

// Uç uca değenler de birleşir. O(n log n)
vector<Interval> merge(vector<Interval> intervals) { // değerle alındı: girdi bozulmaz
  std::ranges::sort(intervals);
  vector<Interval> out;
  for (auto [start, end] : intervals) {
    if (!out.empty() && start <= out.back().second) {
      out.back().second = std::max(out.back().second, end); // içteki interval kısaltmasın
    } else {
      out.push_back({start, end});
    }
  }
  return out;
}

// Sıralı ve çakışmayan listeye ekleme. O(n)
vector<Interval> insert(const vector<Interval>& sorted, Interval added) {
  vector<Interval> before, after;
  for (const Interval& x : sorted) {
    if (x.second < added.first) before.push_back(x);
    else if (x.first > added.second) after.push_back(x);
    else added = {std::min(added.first, x.first), std::max(added.second, x.second)}; // çakışıyor: yut
  }
  before.push_back(added);
  before.insert(before.end(), after.begin(), after.end());
  return before;
}

// Aynı anda en fazla kaç interval açık? (kaç oda gerekir) O(n log n)
int maxOverlap(const vector<Interval>& intervals) {
  vector<int> starts, ends;
  for (auto [start, end] : intervals) {
    starts.push_back(start);
    ends.push_back(end);
  }
  std::ranges::sort(starts);
  std::ranges::sort(ends);
  int best = 0, ended = 0;
  for (int i = 0; i < std::ssize(starts); i++) {
    while (ends[ended] <= starts[i]) ended++; // aynı saatte önce bitiş
    best = std::max(best, i + 1 - ended);
  }
  return best;
}

// --- deneme ---
int main() {
  using List = vector<Interval>;
  const List meetings{{9, 10}, {13, 15}, {9, 11}, {14, 16}};
  assert((merge(meetings) == List{{9, 11}, {13, 16}}));
  assert((merge({{1, 4}, {2, 3}, {5, 7}, {6, 8}, {8, 9}}) == List{{1, 4}, {5, 9}}));
  assert(merge({}).empty());

  assert((insert({{1, 2}, {3, 5}, {6, 7}, {8, 10}, {12, 16}}, {4, 8}) == List{{1, 2}, {3, 10}, {12, 16}}));
  assert((insert({}, {4, 8}) == List{{4, 8}}));
  assert((insert({{5, 6}}, {1, 2}) == List{{1, 2}, {5, 6}}));

  assert(maxOverlap(meetings) == 2);
  assert((maxOverlap({{9, 10}, {10, 11}}) == 1)); // oda boşaldı
  assert(maxOverlap({}) == 0);
  std::println("tamam");
}
