#include <algorithm>
#include <cassert>
#include <print>
#include <utility>
#include <vector>

using std::vector;

// Düz dynamic programming: f[i] = i'inci elemanda biten en uzun seri. O(n²)
int lisLengthSlow(const vector<int>& nums) {
  vector<int> f(nums.size(), 1);
  int best = 0;
  for (size_t i = 0; i < nums.size(); i++) {
    for (size_t j = 0; j < i; j++) if (nums[j] < nums[i]) f[i] = std::max(f[i], f[j] + 1);
    best = std::max(best, f[i]);
  }
  return best;
}

// En uzun artan serinin kendisi. O(n log n)
vector<int> lis(const vector<int>& nums) {
  vector<int> tails;             // tails[k]: k + 1 uzunlukta, en küçük biten serinin son index'i
  vector<int> prev(nums.size()); // prev[i]: seride i'den önceki index
  for (int i = 0; i < static_cast<int>(nums.size()); i++) {
    // x'ten küçük olmayan ilk bitiş
    auto it = std::ranges::lower_bound(tails, nums[i], {}, [&](int t) { return nums[t]; });
    prev[i] = it == tails.begin() ? -1 : *(it - 1);
    if (it == tails.end()) tails.push_back(i); // seri uzadı
    else *it = i;                              // aynı uzunluk, daha küçük bitiş
  }

  vector<int> out;
  for (int i = tails.empty() ? -1 : tails.back(); i >= 0; i = prev[i]) out.push_back(nums[i]);
  std::ranges::reverse(out);
  return out;
}

// En fazla kaç zarf iç içe konur? Zarf: {en, boy}. O(n log n)
int nestedEnvelopes(vector<std::pair<int, int>> envelopes) {
  // Enler eşitse büyük boy önce: aynı enden iki zarf seride yan yana gelemez.
  std::ranges::sort(envelopes, {}, [](const auto& e) { return std::pair(e.first, -e.second); });
  vector<int> heights;
  for (auto [width, height] : envelopes) heights.push_back(height);
  return lis(heights).size();
}

// --- deneme ---
int main() {
  vector<int> runs = {3, 1, 4, 2, 5, 9, 6};
  assert((lis(runs) == vector<int>{1, 2, 5, 6}));
  assert(lisLengthSlow(runs) == 4);
  assert((lis({2, 3, 1}) == vector<int>{2, 3})); // tails'in içi 1, 3 olurdu
  assert((lis({5, 4, 3, 2, 1}) == vector<int>{1}));
  assert((lis({7, 7, 7}) == vector<int>{7})); // eşitlik artış değildir
  assert(lis({}).empty());

  vector<int> wave;
  for (int i = 0; i < 2000; i++) wave.push_back(i * 7919 % 2003);
  assert(static_cast<int>(lis(wave).size()) == lisLengthSlow(wave)); // iki yöntem aynı

  assert((nestedEnvelopes({{5, 4}, {6, 4}, {6, 7}, {2, 3}}) == 3));
  std::println("tamam");
}
