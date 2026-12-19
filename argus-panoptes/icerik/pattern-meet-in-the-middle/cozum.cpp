#include <algorithm>
#include <cassert>
#include <print>
#include <unordered_map>
#include <utility>
#include <vector>

using Nums = std::vector<long long>;

// Bütün seçimlerin toplamları (boş seçim dahil). O(2ⁿ)
Nums subsetSums(const Nums& items) {
  Nums sums{0};
  for (long long x : items) {
    size_t count = sums.size();
    for (size_t i = 0; i < count; i++) sums.push_back(sums[i] + x); // x'siz ve x'li
  }
  return sums;
}

std::pair<Nums, Nums> halves(const Nums& items) {
  auto mid = items.begin() + items.size() / 2;
  return {subsetSums({items.begin(), mid}), subsetSums({mid, items.end()})};
}

// Kapasiteyi aşmayan en büyük toplam. O(2^(n/2) · n)
long long bestFit(const Nums& sizes, long long capacity) {
  auto [left, right] = halves(sizes);
  std::ranges::sort(left);
  std::ranges::sort(right);
  long long best = 0;
  for (long long sum : left) {
    // Sol büyüdükçe sağ küçülür: sığmayanlar bir daha gerekmez
    while (!right.empty() && sum + right.back() > capacity) right.pop_back();
    if (right.empty()) break;
    best = std::max(best, sum + right.back());
  }
  return best;
}

// Toplamı tam hedef olan kaç seçim var? Ortalama O(2^(n/2))
long long countSubsets(const Nums& nums, long long target) {
  auto [left, right] = halves(nums);
  std::unordered_map<long long, long long> seen;
  for (long long sum : right) seen[sum]++;
  long long total = 0;
  for (long long sum : left) {
    if (auto it = seen.find(target - sum); it != seen.end()) total += it->second;
  }
  return total;
}

// --- deneme ---
int main() {
  assert(bestFit({8, 15, 21, 34}, 50) == 49); // 15 + 34
  assert(bestFit({60, 70}, 50) == 0); // hiçbiri sığmıyor
  assert(bestFit({}, 50) == 0);
  assert(countSubsets({1, 2, 3, 4}, 5) == 2);
  assert(countSubsets({1, -1, 2}, 2) == 2); // {2} ve {1, -1, 2}
  assert(countSubsets({}, 0) == 1);

  // 40 eleman: 1, 2, 4, 8… ile kapasiteye kadar her toplam kurulabilir
  Nums powers;
  for (int i = 0; i < 40; i++) powers.push_back(1LL << i);
  assert(bestFit(powers, 123'456'789'012) == 123'456'789'012);

  Nums items;
  for (int i = 0; i < 14; i++) items.push_back(i * 7919 % 211 + 1);
  for (long long cap = 0; cap < 1500; cap += 37) {
    long long slow = 0;
    for (long long sum : subsetSums(items)) {
      if (sum <= cap) slow = std::max(slow, sum);
    }
    assert(bestFit(items, cap) == slow); // hepsini denemekle aynı
  }
  std::println("tamam");
}
