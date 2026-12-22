#include <cassert>
#include <numeric>
#include <print>
#include <unordered_map>
#include <vector>

using std::vector;

// prefix[i] = ilk i elemanın toplamı; başta 0.
class RangeSum {
  vector<long long> prefix{0};

public:
  explicit RangeSum(const vector<int>& a) {
    for (int x : a) prefix.push_back(prefix.back() + x);
  }
  // [l, r): l dahil, r hariç. O(1)
  long long sum(int l, int r) const { return prefix[r] - prefix[l]; }
};

// Toplamı k olan parça sayısı. O(n), negatif sayılarla da çalışır.
int countWithSum(const vector<int>& a, long long k) {
  std::unordered_map<long long, int> seen{{0, 1}}; // boş prefix: baştan başlayan parçalar için
  long long prefix = 0;
  int count = 0;
  for (int x : a) {
    prefix += x;
    if (auto it = seen.find(prefix - k); it != seen.end()) count += it->second; // önce ara
    seen[prefix]++; // sonra ekle
  }
  return count;
}

struct Update {
  int l, r, delta;
};

// Difference array: her güncelleme O(1), sonda tek geçiş. [l, r) aralığına delta ekler.
vector<int> applyUpdates(int n, const vector<Update>& updates) {
  vector<int> diff(n + 1, 0);
  for (auto [l, r, delta] : updates) {
    diff[l] += delta;
    diff[r] -= delta;
  }
  diff.pop_back();
  std::partial_sum(diff.begin(), diff.end(), diff.begin());
  return diff;
}

// İki boyutlu: dikdörtgen toplamı O(1). Alt ve sağ sınırlar hariç.
class MatrixSum {
  vector<vector<long long>> p;

public:
  explicit MatrixSum(const vector<vector<int>>& m) {
    const int rows = m.size(), cols = rows ? m[0].size() : 0;
    p.assign(rows + 1, vector<long long>(cols + 1, 0));
    for (int r = 0; r < rows; r++)
      for (int c = 0; c < cols; c++) p[r + 1][c + 1] = m[r][c] + p[r + 1][c] + p[r][c + 1] - p[r][c];
  }
  long long sum(int top, int left, int bottom, int right) const {
    return p[bottom][right] - p[top][right] - p[bottom][left] + p[top][left];
  }
};

// --- deneme ---
int main() {
  RangeSum s({3, 1, 4, 1, 5});
  assert(s.sum(1, 4) == 6); // dersteki örnek
  assert(s.sum(0, 5) == 14);
  assert(s.sum(2, 2) == 0);

  assert((countWithSum({1, 2, 3, -3, 3}, 3) == 5)); // dersteki tablo
  assert((countWithSum({0, 0}, 0) == 3));
  assert((countWithSum({}, 0) == 0));

  assert((applyUpdates(5, {{1, 4, 10}, {2, 5, 5}}) == vector<int>{0, 10, 15, 15, 5}));

  MatrixSum m({{1, 2, 3}, {4, 5, 6}, {7, 8, 9}});
  assert(m.sum(1, 1, 3, 3) == 28); // 5 + 6 + 8 + 9
  assert(m.sum(0, 0, 3, 3) == 45);
  std::println("tamam");
}
