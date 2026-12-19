#include <algorithm>
#include <cassert>
#include <functional>
#include <map>
#include <print>
#include <queue>
#include <string>
#include <utility>
#include <vector>

using std::string, std::vector;

// En yüksek puanlı k eleman, büyükten küçüğe. O(n log k) süre, O(k) alan
template <typename T, typename Score = std::identity>
vector<T> topK(const vector<T>& items, int k, Score score = {}) {
  if (k < 1) return {};
  auto better = [&](const T& a, const T& b) { return score(a) > score(b); };
  // "better" ile kurulan priority_queue bir min-heap'tir. root: en zayıf finalist
  std::priority_queue<T, vector<T>, decltype(better)> heap(better);
  for (const T& x : items) {
    if (static_cast<int>(heap.size()) < k) {
      heap.push(x);
    } else if (better(x, heap.top())) {
      heap.pop();
      heap.push(x);
    }
  }
  vector<T> out;
  for (; !heap.empty(); heap.pop()) out.push_back(heap.top());
  std::ranges::reverse(out);
  return out;
}

using Count = std::pair<string, int>;

vector<Count> countAll(const vector<string>& items) {
  std::map<string, int> counts;
  for (const string& x : items) counts[x]++;
  return {counts.begin(), counts.end()};
}

// En sık geçen k eleman.
vector<string> topFrequent(const vector<string>& items, int k) {
  vector<string> out;
  for (const Count& c : topK(countAll(items), k, std::mem_fn(&Count::second))) out.push_back(c.first);
  return out;
}

// Aynı soru bucket'larla, O(n): buckets[s] = s kez geçenler.
vector<string> topFrequentBuckets(const vector<string>& items, int k) {
  vector<vector<string>> buckets(items.size() + 1);
  for (const auto& [x, n] : countAll(items)) buckets[n].push_back(x);
  vector<string> out;
  for (int n = items.size(); n > 0; n--)
    for (const string& x : buckets[n]) if (std::ssize(out) < k) out.push_back(x);
  return out;
}

using Point = std::pair<int, int>;

// Merkeze en yakın k nokta: puanı eksi uzaklık yapınca "en büyük" "en yakın" olur.
vector<Point> closest(const vector<Point>& points, int k) {
  auto score = [](const Point& p) { return -(p.first * p.first + p.second * p.second); }; // karekök gerekmez
  return topK(points, k, score);
}

// --- deneme ---
int main() {
  assert((topK(vector{5, 1, 9, 3, 7, 6}, 3) == vector{9, 7, 6}));
  assert((topK(vector{5, 1, 9, 3, 7, 6}, 3).back() == 6)); // 3. en büyük
  assert((topK(vector{2, 1}, 5) == vector{2, 1}));
  assert(topK(vector{1}, 0).empty());

  vector<string> songs{"a", "b", "a", "c", "b", "a", "d"};
  assert((topFrequent(songs, 2) == vector<string>{"a", "b"}));
  assert((topFrequentBuckets(songs, 2) == vector<string>{"a", "b"}));

  assert((closest({{1, 3}, {-2, 2}, {5, 0}, {0, 1}}, 2) == vector<Point>{{0, 1}, {-2, 2}}));

  vector<int> many(100'003);
  for (long long i = 0; i < std::ssize(many); i++) many[i] = i * 7919 % 100'003;
  assert((topK(many, 3) == vector{100'002, 100'001, 100'000}));
  std::println("tamam");
}
