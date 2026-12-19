#include <algorithm>
#include <cassert>
#include <print>
#include <random>
#include <utility>
#include <vector>

using std::vector;

// Sıralansaydı index k'da duracak eleman. nums kopyadır, çağıranın listesi değişmez. Ortalama O(n)
int quickselect(vector<int> nums, int k) {
  static std::mt19937 rng(std::random_device{}());
  int lo = 0, hi = nums.size() - 1;
  while (true) {
    int pivot = nums[std::uniform_int_distribution(lo, hi)(rng)];
    // Üçe ayır: [lo, lt) küçükler, [lt, gt] eşitler, (gt, hi] büyükler
    int lt = lo, gt = hi;
    for (int i = lo; i <= gt;) {
      if (nums[i] < pivot) std::swap(nums[i++], nums[lt++]);
      else if (nums[i] > pivot) std::swap(nums[i], nums[gt--]); // i ilerlemez: sağdan gelene daha bakılmadı
      else i++;
    }
    if (k < lt) hi = lt - 1;
    else if (k > gt) lo = gt + 1;
    else return pivot;
  }
}

int kthLargest(const vector<int>& nums, int k) { return quickselect(nums, nums.size() - k); }

// p: 1–100. Değerlerin en az yüzde p'si bu sayıdan küçük ya da ona eşit.
int percentile(const vector<int>& nums, int p) {
  return quickselect(nums, (nums.size() * p + 99) / 100 - 1); // yukarı yuvarla
}

// --- deneme ---
int main() {
  vector<int> times = {7, 2, 9, 4, 3, 8};
  assert(quickselect(times, 2) == 4);
  assert(kthLargest(times, 1) == 9);
  assert(quickselect({5, 5, 5, 5}, 3) == 5);
  assert(quickselect({1}, 0) == 1);

  vector<int> latencies;
  for (int i = 0; i < 1000; i++) latencies.push_back(i * 7 % 1000 + 1); // karışık 1…1000
  assert(percentile(latencies, 95) == 950);
  vector<int> sorted = latencies;
  std::ranges::sort(sorted);
  for (int k = 0; k < 1000; k += 37) assert(quickselect(latencies, k) == sorted[k]);
  std::println("tamam");
}
