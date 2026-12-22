#include <cassert>
#include <optional>
#include <print>
#include <random>
#include <unordered_map>
#include <utility>
#include <vector>

using std::vector;
using Pair = std::pair<int, int>;

// Basit çözüm: bütün çiftler. O(n²), ama doğruluğundan emin olduğumuz ölçü
std::optional<Pair> twoSumSlow(const vector<int>& nums, int target) {
  int n = nums.size();
  for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) if (nums[i] + nums[j] == target) return Pair{i, j};
  }
  return std::nullopt;
}

// Boşa iş gitti: "eşini daha önce gördüm mü?" sorusu O(1). Toplam O(n)
std::optional<Pair> twoSum(const vector<int>& nums, int target) {
  std::unordered_map<int, int> seen; // sayı → index
  for (int j = 0; j < static_cast<int>(nums.size()); j++) {
    if (auto it = seen.find(target - nums[j]); it != seen.end()) return Pair{it->second, j};
    seen[nums[j]] = j; // önce ara, sonra not et: eleman kendisiyle eşleşmez
  }
  return std::nullopt;
}

// --- deneme ---
int main() {
  assert((twoSum({4, 9, 7, 2}, 9) == Pair{2, 3}));
  assert((twoSum({3, 3}, 6) == Pair{0, 1}));
  assert((!twoSum({3}, 6)));
  assert((!twoSum({}, 0)));

  // İki çözümü yarıştır: küçük, rastgele girdilerde ikisi de aynı şeyi söylemeli.
  std::mt19937 rng(7);
  auto random = [&](int n) { return static_cast<int>(rng() % n); };
  for (int round = 0; round < 2000; round++) {
    vector<int> nums(random(8));
    for (int& x : nums) x = random(21) - 10;
    int target = random(21) - 10;
    auto fast = twoSum(nums, target);
    assert(fast.has_value() == twoSumSlow(nums, target).has_value());
    if (fast) assert(fast->first < fast->second && nums[fast->first] + nums[fast->second] == target);
  }
  std::println("tamam");
}
