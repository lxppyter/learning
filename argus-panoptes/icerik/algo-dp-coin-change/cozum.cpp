#include <cassert>
#include <optional>
#include <print>
#include <vector>

using std::vector;

// En az sayıda jetonun kendisi; ödenemiyorsa nullopt. O(tutar · jeton türü)
std::optional<vector<int>> fewestCoins(const vector<int>& coins, int amount) {
  const int INF = amount + 1; // ulaşılamaz: hiçbir cevap bu kadar büyük olamaz
  vector<int> f(amount + 1, INF);
  vector<int> last(amount + 1, 0); // son verilen jeton
  f[0] = 0;
  for (int x = 1; x <= amount; x++) {
    for (int c : coins) {
      if (c <= x && f[x - c] + 1 < f[x]) {
        f[x] = f[x - c] + 1;
        last[x] = c;
      }
    }
  }
  if (f[amount] == INF) return std::nullopt;

  vector<int> used;
  for (int x = amount; x > 0; x -= last[x]) used.push_back(last[x]);
  return used;
}

// Sıra önemsiz: 1+1+4 ile 4+1+1 aynı. Jetonlar dış döngüde.
long long countCombinations(const vector<int>& coins, int amount) {
  vector<long long> ways(amount + 1, 0);
  ways[0] = 1; // hiç jeton vermemek
  for (int c : coins) {
    for (int x = c; x <= amount; x++) ways[x] += ways[x - c];
  }
  return ways[amount];
}

// Sıra önemli: 1+1+4 ile 4+1+1 farklı. Tutarlar dış döngüde.
long long countSequences(const vector<int>& coins, int amount) {
  vector<long long> ways(amount + 1, 0);
  ways[0] = 1;
  for (int x = 1; x <= amount; x++) {
    for (int c : coins) if (c <= x) ways[x] += ways[x - c];
  }
  return ways[amount];
}

// --- deneme ---
int main() {
  assert((fewestCoins({1, 3, 4}, 6) == vector<int>{3, 3})); // en büyükten başlasaydık 3 jeton
  assert((fewestCoins({1, 3, 4}, 0) == vector<int>{}));
  assert((!fewestCoins({5, 10}, 12)));

  assert((countCombinations({1, 3, 4}, 6) == 4));
  assert((countCombinations({1, 2, 5}, 5) == 4));
  assert((countCombinations({5, 10}, 12) == 0));
  assert((countSequences({1, 3, 4}, 6) == 9));
  std::println("tamam");
}
