#include <algorithm>
#include <cassert>
#include <deque>
#include <print>
#include <utility>
#include <vector>

using std::vector;

// Kayan pencerenin en büyüğünü hep başta tutar. İşlemler ortalama O(1)
class MaxQueue {
  std::deque<std::pair<int, int>> items; // {index, değer}, değerler büyükten küçüğe

 public:
  void push(int index, int value) {
    while (!items.empty() && items.back().second <= value) items.pop_back();
    items.emplace_back(index, value);
  }

  void expire(int left) {
    while (items.front().first < left) items.pop_front();
  }

  int max() const { return items.front().second; }
};

// Boyu k olan her pencerenin en büyüğü. O(n)
vector<int> windowMax(const vector<int>& nums, int k) {
  MaxQueue queue;
  vector<int> out;
  for (int i = 0; i < std::ssize(nums); i++) {
    queue.push(i, nums[i]);
    queue.expire(i - k + 1);
    if (i >= k - 1) out.push_back(queue.max());
  }
  return out;
}

// En büyüğü ile en küçüğünün farkı limit'i aşmayan en uzun parça. O(n)
int longestWithin(const vector<int>& nums, int limit) {
  MaxQueue highs, lows; // lows eksi işaretli: en büyüğü, en küçük değerdir
  int left = 0, best = 0;
  for (int right = 0; right < std::ssize(nums); right++) {
    highs.push(right, nums[right]);
    lows.push(right, -nums[right]);
    while (highs.max() + lows.max() > limit) {
      left++;
      highs.expire(left);
      lows.expire(left);
    }
    best = std::max(best, right - left + 1);
  }
  return best;
}

// --- deneme ---
int main() {
  assert((windowMax({4, 2, 5, 3, 1, 2}, 3) == vector<int>{5, 5, 5, 3}));
  assert((windowMax({4, 2, 5}, 1) == vector<int>{4, 2, 5}));
  assert(windowMax({1, 2}, 3).empty()); // pencere hiç dolmadı
  assert(longestWithin({4, 2, 5, 3, 1, 2}, 2) == 3); // 3, 1, 2
  assert(longestWithin({7, 7, 7}, 0) == 3);
  assert(longestWithin({}, 5) == 0);

  vector<int> wave, slow;
  for (int i = 0; i < 500; i++) wave.push_back(i * 7919 % 211);
  for (int i = 0; i + 25 <= 500; i++) slow.push_back(*std::max_element(&wave[i], &wave[i] + 25));
  assert(windowMax(wave, 25) == slow); // basit çözümle aynı
  std::println("tamam");
}
