#include <algorithm>
#include <cassert>
#include <numeric>
#include <print>
#include <string>
#include <string_view>
#include <utility>
#include <vector>

using std::string;
using std::vector;

// Suffix'lerin başlangıç yerleri, alfabetik sırada. O(n log² n)
vector<int> suffixArray(const string& text) {
  int n = std::ssize(text);
  vector<int> order(n), rank(text.begin(), text.end());
  std::iota(order.begin(), order.end(), 0);
  for (int k = 1;; k *= 2) {
    // İlk 2k harfin özeti: kendi numarası, k ilerinin numarası (metin bittiyse -1)
    auto key = [&](int i) { return std::pair{rank[i], i + k < n ? rank[i + k] : -1}; };
    std::ranges::sort(order, {}, key);
    vector<int> next(n);
    for (int i = 1; i < n; i++) {
      next[order[i]] = next[order[i - 1]] + (key(order[i - 1]) < key(order[i]));
    }
    rank = std::move(next);
    if (n == 0 || rank[order[n - 1]] == n - 1) return order; // bütün numaralar farklı
  }
}

// lcp[i]: sıradaki i'nci suffix ile bir öncekinin ortak başı. O(n)
vector<int> lcpArray(const string& text, const vector<int>& order) {
  int n = std::ssize(text);
  vector<int> rank(n), lcp(n);
  for (int i = 0; i < n; i++) rank[order[i]] = i;
  int same = 0;
  for (int i = 0; i < n; i++) {
    if (rank[i] == 0) {
      same = 0;
      continue;
    }
    int before = order[rank[i] - 1];
    while (std::max(i, before) + same < n && text[i + same] == text[before + same]) same++;
    lcp[rank[i]] = same;
    same = std::max(0, same - 1); // bir sonraki suffix en az bu kadar ortak
  }
  return lcp;
}

// word metinde kaç kez geçiyor? O(m log n)
int count(const string& text, const vector<int>& order, std::string_view word) {
  auto head = [&](int start) { return std::string_view(text).substr(start, word.size()); };
  return std::ranges::ssize(std::ranges::equal_range(order, word, {}, head));
}

// En az iki kez geçen en uzun parça
string longestRepeat(const string& text) {
  auto order = suffixArray(text);
  auto lcp = lcpArray(text, order);
  auto best = std::ranges::max_element(lcp);
  if (best == lcp.end()) return "";
  return text.substr(order[best - lcp.begin()], *best);
}

// --- deneme ---
int main() {
  auto order = suffixArray("banana");
  assert((order == vector{5, 3, 1, 0, 4, 2}));
  assert((lcpArray("banana", order) == vector{0, 1, 3, 0, 0, 2}));
  assert(count("banana", order, "ana") == 2);
  assert(count("banana", order, "nan") == 1);
  assert(count("banana", order, "x") == 0);
  assert(longestRepeat("banana") == "ana");
  assert(longestRepeat("abc").empty());
  assert(longestRepeat("").empty());

  string text;
  for (int i = 0; i < 400; i++) text += "ab"[i * i * 7 % 13 % 2];
  vector<int> slow(text.size());
  std::iota(slow.begin(), slow.end(), 0);
  std::ranges::sort(slow, {}, [&](int i) { return text.substr(i); });
  assert(suffixArray(text) == slow); // doğrudan sıralamayla aynı
  std::println("tamam");
}
