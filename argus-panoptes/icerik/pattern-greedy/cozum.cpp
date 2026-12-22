#include <algorithm>
#include <cassert>
#include <limits>
#include <print>
#include <random>
#include <vector>

using std::vector;

struct Interval {
  int start, end;
  bool operator==(const Interval&) const = default;
};

// Çakışmayan en çok etkinlik: en erken biteni al. O(n log n)
vector<Interval> selectActivities(vector<Interval> items) {
  std::ranges::stable_sort(items, {}, &Interval::end);
  vector<Interval> out;
  int lastEnd = std::numeric_limits<int>::min();
  for (const Interval& x : items) {
    if (x.start >= lastEnd) { // uç uca değenler çakışmaz
      out.push_back(x);
      lastEnd = x.end;
    }
  }
  return out;
}

// Bütün seçenekleri dener. Yavaş (O(2ⁿ)) ama kesin doğru: greedy'yi sınamak için.
int bruteForce(const vector<Interval>& items) {
  if (items.empty()) return 0;
  const Interval first = items[0];
  vector<Interval> others(items.begin() + 1, items.end());
  int without = bruteForce(others);
  std::erase_if(others, [&](const Interval& x) { return x.start < first.end && first.start < x.end; });
  return std::max(without, 1 + bruteForce(others));
}

// a[i]: i'den en fazla kaç adım atlanabilir. Sona ulaşılır mı? O(n)
bool canReachEnd(const vector<int>& a) {
  int farthest = 0;
  for (int i = 0; i < std::ssize(a); i++) {
    if (i > farthest) return false; // buraya hiç gelinemedi
    farthest = std::max(farthest, i + a[i]);
  }
  return true;
}

// En az isteyen çocuğa yeten en küçük kurabiye.
int contentChildren(vector<int> needs, vector<int> cookies) {
  std::ranges::sort(needs);
  std::ranges::sort(cookies);
  int fed = 0;
  for (int c : cookies) if (fed < std::ssize(needs) && c >= needs[fed]) fed++;
  return fed;
}

// --- deneme ---
int main() {
  vector<Interval> day{{9, 11}, {9, 10}, {11, 13}, {10, 12}, {13, 17}, {12, 14}};
  assert((selectActivities(day) == vector<Interval>{{9, 10}, {10, 12}, {12, 14}}));
  assert((selectActivities({{9, 18}, {10, 11}, {12, 13}}).size() == 2));
  assert((selectActivities({{9, 12}, {11, 13}, {12, 15}}).size() == 2));

  // 300 küçük rastgele günde greedy, brute force ile aynı sonucu vermeli.
  std::mt19937 gen{std::random_device{}()};
  std::uniform_int_distribution start(0, 11), length(1, 5);
  for (int round = 0; round < 300; round++) {
    vector<Interval> items(8);
    for (Interval& x : items) {
      x.start = start(gen);
      x.end = x.start + length(gen);
    }
    assert(std::ssize(selectActivities(items)) == bruteForce(items));
  }

  assert((canReachEnd({2, 3, 1, 1, 4})));
  assert((!canReachEnd({3, 2, 1, 0, 4})));
  assert(canReachEnd({0}));
  assert((contentChildren({1, 2, 5, 6, 7}, {1, 3, 4, 5, 8}) == 4));
  std::println("tamam");
}
