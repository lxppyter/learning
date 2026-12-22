#include <algorithm>
#include <cassert>
#include <numeric>
#include <print>
#include <vector>

using std::vector;

// [lo, hi] içinde ok(x) doğru olan ilk x. ok: hayır … hayır evet … evet; hi'da doğru olmalı.
template <typename Ok>
long long firstTrue(long long lo, long long hi, Ok ok) {
  while (lo < hi) {
    long long mid = lo + (hi - lo) / 2;
    if (ok(mid)) hi = mid; // mid cevap olabilir, tut
    else lo = mid + 1;
  }
  return lo;
}

// Verilen kapasiteyle, sırayı bozmadan kaç gün sürer? O(n)
int daysNeeded(const vector<int>& weights, long long capacity) {
  int days = 1;
  long long load = 0;
  for (int w : weights) {
    if (load + w > capacity) {
      days++; // sığmadı: yeni gün
      load = 0;
    }
    load += w;
  }
  return days;
}

// days günde taşıyan en küçük kapasite. O(n log toplam)
long long minCapacity(const vector<int>& weights, int days) {
  long long heaviest = std::ranges::max(weights);
  long long total = std::accumulate(weights.begin(), weights.end(), 0LL);
  return firstTrue(heaviest, total, [&](long long c) { return daysNeeded(weights, c) <= days; });
}

// Sıralı konumlara count istasyon: aralarındaki en küçük mesafe en fazla kaç olabilir?
int maxMinDistance(const vector<int>& sorted, int count) {
  auto fits = [&](long long d) {
    int placed = 1;
    int last = sorted[0];
    for (int x : sorted) {
      if (x - last >= d) {
        placed++;
        last = x;
      }
    }
    return placed >= count;
  };
  // "Son evet", "ilk hayır"ın bir eksiğidir.
  int span = sorted.back() - sorted.front();
  return firstTrue(1, span + 1LL, [&](long long d) { return !fits(d); }) - 1;
}

// x'in karekökünün tam kısmı. long long: r * r int'i taşırırdı.
int intSqrt(int x) {
  return firstTrue(0, x + 1LL, [&](long long r) { return r * r > x; }) - 1;
}

// --- deneme ---
int main() {
  vector<int> weights{3, 2, 2, 4, 1, 4};
  vector<int> days;
  for (int c : {4, 5, 6, 8, 9}) days.push_back(daysNeeded(weights, c));
  assert((days == vector<int>{5, 4, 3, 3, 2})); // dersteki tablo
  assert(minCapacity(weights, 3) == 6);
  assert(minCapacity(weights, 4) == 5);
  assert(minCapacity(weights, 1) == 16);
  assert(minCapacity(weights, 6) == 4);

  assert((maxMinDistance({1, 2, 4, 8, 9}, 3) == 3)); // 1, 4, 8
  assert((maxMinDistance({1, 100}, 2) == 99));

  assert(intSqrt(0) == 0);
  assert(intSqrt(1) == 1);
  assert(intSqrt(8) == 2);
  assert(intSqrt(9) == 3);
  assert(intSqrt(1'000'000) == 1000);
  std::println("tamam");
}
