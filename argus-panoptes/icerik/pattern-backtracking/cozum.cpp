#include <algorithm>
#include <cassert>
#include <print>
#include <vector>

using std::vector;

using Lists = vector<vector<int>>;

void subsetsFrom(const vector<int>& a, int start, vector<int>& path, Lists& out) {
  out.push_back(path); // kopya: path değişmeye devam edecek
  for (int i = start; i < std::ssize(a); i++) {
    if (i > start && a[i] == a[i - 1]) continue; // aynı seviyede aynı değer
    path.push_back(a[i]);                        // seç
    subsetsFrom(a, i + 1, path, out);            // ilerle
    path.pop_back();                             // geri al
  }
}

// Bütün farklı subset'ler. O(n · 2ⁿ)
Lists subsets(vector<int> nums) {
  std::ranges::sort(nums); // eşitler yan yana gelsin
  Lists out;
  vector<int> path;
  subsetsFrom(nums, 0, path, out);
  return out;
}

void permute(const vector<int>& nums, vector<bool>& used, vector<int>& path, Lists& out) {
  if (path.size() == nums.size()) {
    out.push_back(path);
    return;
  }
  for (size_t i = 0; i < nums.size(); i++) {
    if (used[i]) continue;
    used[i] = true;
    path.push_back(nums[i]);
    permute(nums, used, path, out);
    path.pop_back();
    used[i] = false;
  }
}

// Bütün sıralamalar. O(n · n!)
Lists permutations(const vector<int>& nums) {
  Lists out;
  vector<int> path;
  vector<bool> used(nums.size(), false);
  permute(nums, used, path, out);
  return out;
}

void combine(const vector<int>& a, int start, int left, vector<int>& path, Lists& out) {
  if (left == 0) out.push_back(path);
  // a[i] büyükse sağındakiler de büyük: buda
  for (int i = start; i < std::ssize(a) && a[i] <= left; i++) {
    path.push_back(a[i]);
    combine(a, i, left - a[i], path, out); // i: aynı sayı tekrar seçilebilir
    path.pop_back();
  }
}

// Toplamı target olan combination'lar; her sayı istenildiği kadar kullanılabilir.
Lists combinationSum(vector<int> nums, int target) {
  std::ranges::sort(nums);
  Lists out;
  vector<int> path;
  combine(nums, 0, target, path, out);
  return out;
}

// n vezir: her çözüm, satır satır sütun numaraları.
struct Queens {
  int n;
  Lists solutions;
  int placed = 0; // yerleştirilen vezir sayısı
  vector<bool> cols, down, up; // dolu sütunlar ve çaprazlar
  vector<int> path;

  explicit Queens(int n) : n(n), cols(n), down(2 * n), up(2 * n) { go(0); }

  void go(int r) {
    if (r == n) {
      solutions.push_back(path);
      return;
    }
    for (int c = 0; c < n; c++) {
      int d = r - c + n, u = r + c; // + n: index negatif olmasın
      if (cols[c] || down[d] || up[u]) continue; // buda
      placed++;
      cols[c] = down[d] = up[u] = true;
      path.push_back(c);
      go(r + 1);
      path.pop_back();
      cols[c] = down[d] = up[u] = false;
    }
  }
};

// --- deneme ---
int main() {
  assert((subsets({1, 2, 3}) == Lists{{}, {1}, {1, 2}, {1, 2, 3}, {1, 3}, {2}, {2, 3}, {3}}));
  assert((subsets({1, 2, 2}).size() == 6)); // tekrarsız
  assert((permutations({1, 2, 3}) == Lists{{1, 2, 3}, {1, 3, 2}, {2, 1, 3}, {2, 3, 1}, {3, 1, 2}, {3, 2, 1}}));
  assert((permutations({1, 2, 3, 4, 5}).size() == 120));
  assert((combinationSum({7, 2, 3, 6}, 7) == Lists{{2, 2, 3}, {7}}));
  assert((combinationSum({2}, 3).empty()));

  assert((Queens(4).solutions == Lists{{1, 3, 0, 2}, {2, 0, 3, 1}}));
  assert(Queens(3).solutions.empty());
  Queens eight(8);
  assert(eight.solutions.size() == 92);
  assert(eight.placed == 2056); // pruning sayesinde 16,8 milyon yerine
  std::println("tamam");
}
