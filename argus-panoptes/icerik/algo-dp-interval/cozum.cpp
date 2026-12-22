#include <algorithm>
#include <cassert>
#include <climits>
#include <print>
#include <string>
#include <vector>

using std::vector;

// Kalası verilen noktalardan kesmenin en düşük ücreti; her kesim parçanın boyu kadar. O(n³)
int cutCost(int length, vector<int> points) {
  points.push_back(0);
  points.push_back(length);
  std::ranges::sort(points);
  int n = points.size();
  vector f(n, vector<int>(n, 0)); // f[i][j]: i ile j noktası arası
  for (int gap = 2; gap < n; gap++) { // kısa parçadan uzuna
    for (int i = 0; i + gap < n; i++) {
      int j = i + gap, best = INT_MAX;
      for (int k = i + 1; k < j; k++) best = std::min(best, f[i][k] + f[k][j]); // ilk kesim k'da
      f[i][j] = points[j] - points[i] + best;
    }
  }
  return f[0][n - 1];
}

// Harf silerek elde edilen en uzun palindrome'un boyu. O(n²)
int longestPalindrome(const std::string& s) {
  int n = s.size();
  if (n == 0) return 0;
  vector f(n, vector<int>(n, 0)); // f[i][j]: s[i..j]
  for (int i = n - 1; i >= 0; i--) { // f[i+1] hazır olsun diye sondan başa
    f[i][i] = 1;
    for (int j = i + 1; j < n; j++) {
      f[i][j] = s[i] == s[j] ? f[i + 1][j - 1] + 2 : std::max(f[i + 1][j], f[i][j - 1]);
    }
  }
  return f[0][n - 1];
}

// --- deneme ---
int main() {
  assert(cutCost(10, {2, 4, 7}) == 20);
  assert(cutCost(10, {7, 2, 4}) == 20); // sıra önemli değil
  assert(cutCost(10, {3}) == 10);
  assert(cutCost(10, {}) == 0);

  assert(longestPalindrome("KAYMAK") == 5); // KAYAK
  assert(longestPalindrome("ABC") == 1);
  assert(longestPalindrome("AA") == 2);
  assert(longestPalindrome("") == 0);
  std::println("tamam");
}
