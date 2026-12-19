#include <algorithm>
#include <cassert>
#include <print>
#include <span>
#include <vector>

using std::vector;

// nums'u sıralar, ters çift sayısını döndürür. O(n log n)
long long sortAndCount(std::span<int> nums) {
  if (nums.size() <= 1) return 0;
  auto left = nums.first(nums.size() / 2), right = nums.subspan(nums.size() / 2);
  long long inversions = sortAndCount(left) + sortAndCount(right);

  vector<int> sorted;
  size_t i = 0;
  for (int x : right) {
    while (i < left.size() && left[i] <= x) sorted.push_back(left[i++]);
    inversions += left.size() - i; // solda kalan herkes x'ten büyük
    sorted.push_back(x);
  }
  while (i < left.size()) sorted.push_back(left[i++]);
  std::ranges::copy(sorted, nums.begin());
  return inversions;
}

// Toplam, baştan en iyi parça, sondan en iyi parça, en iyi parça
struct Part {
  int sum, prefix, suffix, best;
};

Part solve(std::span<const int> nums) {
  if (nums.size() == 1) return {nums[0], nums[0], nums[0], nums[0]};
  Part a = solve(nums.first(nums.size() / 2)), b = solve(nums.subspan(nums.size() / 2));
  return {
      .sum = a.sum + b.sum,
      .prefix = std::max(a.prefix, a.sum + b.prefix),
      .suffix = std::max(b.suffix, b.sum + a.suffix),
      .best = std::max({a.best, b.best, a.suffix + b.prefix}), // son seçenek ortayı aşar
  };
}

// Toplamı en büyük olan parça. Liste boş olmamalı. O(n)
int maxSubarray(const vector<int>& nums) { return solve(nums).best; }

// --- deneme ---
int main() {
  vector<int> nums = {3, 1, 4, 2}, same = {2, 2, 2}, reversed;
  assert(sortAndCount(nums) == 3);
  assert((nums == vector<int>{1, 2, 3, 4}));
  assert(sortAndCount(same) == 0); // eşit çift ters değildir
  for (int i = 5000; i > 0; i--) reversed.push_back(i);
  assert(sortAndCount(reversed) == 5000 * 4999 / 2);

  assert(maxSubarray({2, -5, 4, -1, 3, -6}) == 6);
  assert(maxSubarray({-3, -1, -2}) == -1);
  assert(maxSubarray({5}) == 5);
  std::println("tamam");
}
