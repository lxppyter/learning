#include <algorithm>
#include <cassert>
#include <numeric>
#include <print>
#include <string>
#include <vector>

using std::string, std::vector;

// f[i][j]: a'nın ilk i, b'nin ilk j elemanının en uzun ortak kısmı. O(n · m)
vector<vector<int>> lcsTable(const vector<string>& a, const vector<string>& b) {
  vector f(a.size() + 1, vector<int>(b.size() + 1, 0));
  for (size_t i = 1; i <= a.size(); i++) {
    for (size_t j = 1; j <= b.size(); j++) {
      f[i][j] = a[i - 1] == b[j - 1] ? f[i - 1][j - 1] + 1 : std::max(f[i - 1][j], f[i][j - 1]);
    }
  }
  return f;
}

// "  x" değişmedi, "- x" silindi, "+ x" eklendi
vector<string> diff(const vector<string>& a, const vector<string>& b) {
  auto f = lcsTable(a, b);
  vector<string> out;
  size_t i = a.size(), j = b.size();
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] == b[j - 1]) {
      out.push_back("  " + a[i - 1]);
      i--;
      j--;
    } else if (j > 0 && (i == 0 || f[i][j - 1] >= f[i - 1][j])) {
      out.push_back("+ " + b[--j]);
    } else {
      out.push_back("- " + a[--i]);
    }
  }
  std::ranges::reverse(out);
  return out;
}

// a'yı b'ye çevirmek için en az silme, ekleme ve değiştirme. O(n · m) süre, O(m) alan
int editDistance(const string& a, const string& b) {
  vector<int> prev(b.size() + 1), row(b.size() + 1);
  std::iota(prev.begin(), prev.end(), 0); // boştan b'ye: j ekleme
  for (size_t i = 1; i <= a.size(); i++) {
    row[0] = i; // boşa inmek: i silme
    for (size_t j = 1; j <= b.size(); j++) {
      int replace = prev[j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1);
      row[j] = std::min({replace, prev[j] + 1, row[j - 1] + 1});
    }
    std::swap(prev, row);
  }
  return prev[b.size()];
}

// --- deneme ---
int main() {
  vector<string> kalem = {"K", "A", "L", "E", "M"}, kemal = {"K", "E", "M", "A", "L"};
  assert(lcsTable(kalem, kemal)[5][5] == 3);
  assert((lcsTable({"A", "B", "C", "B"}, {"B", "D", "C", "B"})[4][4] == 3));
  assert((lcsTable({}, kalem)[0][5] == 0));

  assert((diff(kalem, kemal) == vector<string>{"  K", "- A", "- L", "  E", "  M", "+ A", "+ L"}));
  vector<string> before = {"bir", "iki"}, after = {"sıfır", "bir", "iki"};
  assert((diff(before, after) == vector<string>{"+ sıfır", "  bir", "  iki"}));
  assert((diff(before, {}) == vector<string>{"- bir", "- iki"}));

  assert(editDistance("kitten", "sitting") == 3);
  assert(editDistance("", "abc") == 3);
  std::println("tamam");
}
