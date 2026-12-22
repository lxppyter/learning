#include <algorithm>
#include <cassert>
#include <print>
#include <utility>
#include <vector>

using std::vector;

// n seçenekten k tanesi, sıra önemsiz. O(k)
long long choose(long long n, long long k) {
  if (k < 0 || k > n) return 0;
  long long result = 1;
  for (long long i = 1; i <= std::min(k, n - k); i++) result = result * (n - i + 1) / i; // bölme hep tam çıkar
  return result;
}

constexpr long long MOD = 1'000'000'007;

long long power(long long base, long long exp) {
  long long result = 1;
  for (; exp > 0; exp >>= 1) {
    if (exp & 1) result = result * base % MOD;
    base = base * base % MOD;
  }
  return result;
}

// C(n, k) mod 1.000.000.007: bölmek yerine tersiyle çarpar. n < MOD olmalı. O(k)
long long chooseMod(long long n, long long k) {
  if (k < 0 || k > n) return 0;
  long long top = 1, bottom = 1;
  for (long long i = 1; i <= std::min(k, n - k); i++) {
    top = top * (n - i + 1) % MOD;
    bottom = bottom * i % MOD;
  }
  return top * power(bottom, MOD - 2) % MOD;
}

// Listeyi bir sonraki sıralamaya çevirir; son sıralamadaysa false döner. O(n)
// Dilde hazır: std::next_permutation. Bu, nasıl çalıştığını gösterir.
bool nextPermutation(vector<int>& nums) {
  int i = static_cast<int>(nums.size()) - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--; // düşüşün bozulduğu yer
  if (i < 0) return false;
  int j = nums.size() - 1;
  while (nums[j] <= nums[i]) j--; // sağdaki, nums[i]'den büyük en küçük
  std::swap(nums[i], nums[j]);
  std::reverse(nums.begin() + i + 1, nums.end());
  return true;
}

// --- deneme ---
int main() {
  assert(choose(10, 3) == 120);
  assert(choose(34, 17) == 2333606220); // 32 bit'e sığmaz
  assert(choose(5, 0) == 1);
  assert(choose(3, 5) == 0);
  assert(chooseMod(10, 3) == 120);
  assert(chooseMod(1000, 500) == 159835829);

  vector<int> order = {1, 3, 5, 4, 2}, last = {3, 2, 1}, digits = {1, 2, 3, 4, 5};
  assert(nextPermutation(order));
  assert((order == vector<int>{1, 4, 2, 3, 5}));
  assert(!nextPermutation(last));
  int count = 1;
  while (nextPermutation(digits)) count++;
  assert(count == 120); // 5!
  std::println("tamam");
}
