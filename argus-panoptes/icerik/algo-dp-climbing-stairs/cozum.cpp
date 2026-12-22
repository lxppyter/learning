#include <algorithm>
#include <cassert>
#include <print>
#include <unordered_map>
#include <utility>
#include <vector>

using std::vector;

// Yukarıdan aşağı: her cevabı bir kez hesapla, sakla. O(n) süre, O(n) alan
long long climbMemo(int n, std::unordered_map<int, long long>& memo) {
  if (n <= 1) return 1;
  if (auto saved = memo.find(n); saved != memo.end()) return saved->second;
  long long ways = climbMemo(n - 1, memo) + climbMemo(n - 2, memo);
  memo[n] = ways;
  return ways;
}

// Aşağıdan yukarı: yalnızca son iki değer. O(n) süre, O(1) alan
long long climb(int n) { // int olsaydı n = 46'da taşardı
  long long prev = 1;    // f(0)
  long long cur = 1;     // f(1)
  for (int i = 2; i <= n; i++) prev = std::exchange(cur, prev + cur);
  return cur;
}

// amount'u ödemek için en az para sayısı; ödenemiyorsa -1. O(amount · para türü)
int minCoins(const vector<int>& coins, int amount) {
  const int INF = amount + 1; // ulaşılamaz: hiçbir cevap amount'u geçemez
  vector<int> f(amount + 1, INF);
  f[0] = 0;
  for (int x = 1; x <= amount; x++) {
    for (int c : coins) if (c <= x) f[x] = std::min(f[x], f[x - c] + 1);
  }
  return f[amount] == INF ? -1 : f[amount];
}

// --- deneme ---
int main() {
  vector<long long> first;
  for (int n = 1; n <= 5; n++) first.push_back(climb(n));
  assert((first == vector<long long>{1, 2, 3, 5, 8}));
  std::unordered_map<int, long long> memo;
  for (int n = 0; n <= 40; n++) assert(climbMemo(n, memo) == climb(n));
  assert(climb(50) == 20'365'011'074);

  assert((minCoins({1, 5, 6}, 10) == 2)); // greedy yöntem 5 derdi
  assert((minCoins({1, 5, 6}, 0) == 0));
  assert((minCoins({5}, 3) == -1));
  assert((minCoins({2, 5}, 11) == 4)); // 5 + 2 + 2 + 2
  std::println("tamam");
}
