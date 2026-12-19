#include <algorithm>
#include <bit>
#include <cassert>
#include <climits>
#include <cstdlib>
#include <print>
#include <vector>

using std::vector;
using Table = vector<vector<int>>;
constexpr int INF = INT_MAX / 2;

// cost[kişi][iş]. Herkese bir iş: en düşük toplam. O(2ⁿ · n)
int assign(const Table& cost) {
  int n = cost.size();
  vector<int> f(1 << n, INF); // f[mask]: bu işler dağıtıldı
  f[0] = 0;
  for (int mask = 0; mask < 1 << n; mask++) {
    int person = std::popcount(static_cast<unsigned>(mask));
    for (int job = 0; job < n; job++) {
      if (mask >> job & 1) continue; // iş alınmış
      int next = mask | 1 << job;
      f[next] = std::min(f[next], f[mask] + cost[person][job]);
    }
  }
  return f.back();
}

// 0'dan çıkıp her yere bir kez uğrayan ve dönen en kısa tur. O(2ⁿ · n²)
int shortestTour(const Table& dist) {
  int n = dist.size();
  Table f(1 << n, vector<int>(n, INF)); // f[mask][last]: mask gezildi, şu an last'tayız
  f[1][0] = 0;
  for (int mask = 1; mask < 1 << n; mask++) {
    for (int last = 0; last < n; last++) {
      if (f[mask][last] == INF) continue; // ulaşılamayan durum
      for (int next = 0; next < n; next++) {
        if (mask >> next & 1) continue;
        int& to = f[mask | 1 << next][next];
        to = std::min(to, f[mask][last] + dist[last][next]);
      }
    }
  }
  int best = INF;
  for (int last = 0; last < n; last++) best = std::min(best, f.back()[last] + dist[last][0]);
  return best;
}

// --- deneme ---
int main() {
  assert(assign({{4, 1, 3}, {2, 0, 5}, {3, 2, 2}}) == 5);
  assert(assign(Table(1, vector<int>(1, 7))) == 7);

  assert(shortestTour({{0, 3, 8, 4}, {3, 0, 5, 7}, {8, 5, 0, 6}, {4, 7, 6, 0}}) == 18); // 0 → 1 → 2 → 3 → 0
  assert(shortestTour({{0, 1, 9}, {9, 0, 1}, {1, 9, 0}}) == 3); // tek yönlü ucuz yollar
  assert(shortestTour(Table(1, vector<int>(1, 0))) == 0);

  // 15 kişi: herkesin en iyi işi farklı, cevap 0 olmalı.
  Table many(15, vector<int>(15));
  for (int i = 0; i < 15; i++) for (int j = 0; j < 15; j++) many[i][j] = std::abs(i - j * 4 % 15);
  assert(assign(many) == 0);
  std::println("tamam");
}
