#include <algorithm>
#include <array>
#include <cassert>
#include <deque>
#include <numeric>
#include <optional>
#include <print>
#include <string_view>
#include <vector>

using std::vector;

// Boyu k olan window'ların en büyük toplamı. O(n)
std::optional<int> maxSum(const vector<int>& a, int k) {
  if (k < 1 || k > std::ssize(a)) return std::nullopt;
  int sum = std::accumulate(a.begin(), a.begin() + k, 0);
  int best = sum;
  for (int i = k; i < std::ssize(a); i++) {
    sum += a[i] - a[i - k]; // gireni ekle, çıkanı çıkar
    best = std::max(best, sum);
  }
  return best;
}

// Tekrar eden harf içermeyen en uzun parçanın boyu. O(n)
int longestUnique(std::string_view s) {
  std::array<int, 256> last; // harf -> son görüldüğü yer
  last.fill(-1);
  int left = 0, best = 0;
  for (int right = 0; right < std::ssize(s); right++) {
    unsigned char ch = s[right];
    left = std::max(left, last[ch] + 1); // sol uç geri gitmez
    last[ch] = right;
    best = std::max(best, right - left + 1);
  }
  return best;
}

// Pozitif sayılarda toplamı en az target olan en kısa parça; yoksa 0. O(n)
int shortestAtLeast(const vector<int>& a, int target) {
  const int n = a.size();
  int best = n + 1; // hiçbir parça bu kadar uzun olamaz
  int sum = 0, left = 0;
  for (int right = 0; right < n; right++) {
    sum += a[right];
    while (sum >= target) {
      best = std::min(best, right - left + 1); // küçültmeden önce kaydet
      sum -= a[left++];
    }
  }
  return best > n ? 0 : best;
}

// Her window'un en büyüğü: değerleri azalan sırada tutan index deque'i. O(n)
vector<int> windowMax(const vector<int>& a, int k) {
  std::deque<int> deque;
  vector<int> out;
  for (int i = 0; i < std::ssize(a); i++) {
    while (!deque.empty() && a[deque.back()] <= a[i]) deque.pop_back(); // artık en büyük olamaz
    deque.push_back(i);
    if (deque.front() <= i - k) deque.pop_front(); // window'dan çıktı
    if (i >= k - 1) out.push_back(a[deque.front()]);
  }
  return out;
}

// --- deneme ---
int main() {
  assert((maxSum({2, 1, 5, 1, 3, 2}, 3) == 9));
  assert((!maxSum({1, 2}, 3)));

  assert(longestUnique("abcab") == 3);
  assert(longestUnique("abba") == 2); // sol uç geri gitmemeli
  assert(longestUnique("") == 0);
  assert(longestUnique("aaaa") == 1);

  assert((shortestAtLeast({2, 3, 1, 2, 4, 3}, 7) == 2));
  assert((shortestAtLeast({1, 1, 1}, 10) == 0));

  assert((windowMax({1, 3, -1, -3, 5, 3, 6, 7}, 3) == vector<int>{3, 3, 5, 5, 6, 7}));
  assert((windowMax({9, 8, 7}, 1) == vector<int>{9, 8, 7}));
  std::println("tamam");
}
