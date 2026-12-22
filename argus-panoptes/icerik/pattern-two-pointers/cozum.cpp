#include <algorithm>
#include <cassert>
#include <optional>
#include <print>
#include <utility>
#include <vector>

using std::vector;

// Sıralı array'de toplamı target olan çiftin index'leri. O(n) süre, O(1) alan
std::optional<std::pair<int, int>> pairWithSum(const vector<int>& a, int target) {
  int lo = 0;
  int hi = static_cast<int>(a.size()) - 1;
  while (lo < hi) {
    int sum = a[lo] + a[hi];
    if (sum == target) return std::pair{lo, hi};
    if (sum < target) lo++; // a[lo], kalan en büyükle bile yetmedi
    else hi--;              // a[hi], kalan en küçükle bile fazla
  }
  return std::nullopt;
}

// Sıralı array'den tekrarları yerinde siler, yeni uzunluğu döndürür. (std::unique)
int dedupe(vector<int>& a) {
  int write = 0;
  for (int x : a) {
    if (write == 0 || x != a[write - 1]) a[write++] = x;
  }
  a.resize(write);
  return write;
}

// Toplamı 0 olan farklı üçlüler. O(n²)
vector<vector<int>> threeSum(vector<int> a) { // değerle alındı: sıralamak girdiyi bozmaz
  std::ranges::sort(a);
  const int n = a.size();
  vector<vector<int>> out;
  for (int i = 0; i < n - 2; i++) {
    if (i > 0 && a[i] == a[i - 1]) continue; // aynı ilk eleman
    int lo = i + 1, hi = n - 1;
    while (lo < hi) {
      int sum = a[i] + a[lo] + a[hi];
      if (sum < 0) {
        lo++;
      } else if (sum > 0) {
        hi--;
      } else {
        out.push_back({a[i], a[lo], a[hi]});
        lo++;
        while (lo < hi && a[lo] == a[lo - 1]) lo++; // aynı ikinci eleman
      }
    }
  }
  return out;
}

// --- deneme ---
int main() {
  using Pair = std::pair<int, int>;
  assert((pairWithSum({5, 20, 35, 45, 60, 80, 110}, 100) == Pair{1, 5})); // 20 + 80
  assert((pairWithSum({1, 4, 6, 8, 11}, 14) == Pair{2, 3}));
  assert((!pairWithSum({50}, 100))); // kendisiyle eşleşmez
  assert((!pairWithSum({1, 2, 3}, 100)));

  vector<int> a{1, 1, 2, 2, 3}, empty;
  assert(dedupe(a) == 3);
  assert((a == vector<int>{1, 2, 3}));
  assert(dedupe(empty) == 0);

  assert((threeSum({-1, 0, 1, 2, -1, -4}) == vector<vector<int>>{{-1, -1, 2}, {-1, 0, 1}}));
  assert((threeSum({0, 0, 0, 0}) == vector<vector<int>>{{0, 0, 0}}));
  assert((threeSum({1, 2, 3}).empty()));
  std::println("tamam");
}
