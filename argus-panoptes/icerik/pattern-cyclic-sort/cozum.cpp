#include <algorithm>
#include <cassert>
#include <print>
#include <utility>
#include <vector>

using std::vector;

// 1..n arasındaki değerleri v - 1 index'ine yerleştirir; diğerlerine dokunmaz. O(n)
void place(vector<int>& a) {
  const int n = a.size();
  for (int i = 0; i < n;) {
    // Gideceği yerde aynı değer varsa dur: tekrarlarda sonsuz döngüyü önler.
    if (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) std::swap(a[i], a[a[i] - 1]);
    else i++; // yalnızca bu index'in işi bitince ilerle
  }
}

struct Report {
  vector<int> missing, extra;
};

// 1..n değerli array'de hiç geçmeyen sayılar ve yerinde olmayan tekrarlar.
Report missingAndExtra(vector<int> a) { // değerle alındı: çağıranın array'i bozulmaz
  place(a);
  Report r;
  for (int i = 0; i < std::ssize(a); i++) {
    if (a[i] == i + 1) continue;
    r.missing.push_back(i + 1);
    r.extra.push_back(a[i]);
  }
  return r;
}

// Array'de olmayan en küçük pozitif sayı. O(n) süre, yerleştirme O(1) ek alan
int firstMissingPositive(vector<int> a) {
  place(a);
  int i = 0;
  while (i < std::ssize(a) && a[i] == i + 1) i++;
  return i + 1;
}

// --- deneme ---
int main() {
  vector<int> a{3, 1, 5, 4, 2};
  place(a);
  assert((a == vector<int>{1, 2, 3, 4, 5}));

  Report r = missingAndExtra({4, 3, 2, 7, 8, 2, 3, 1});
  std::ranges::sort(r.extra);
  assert((r.missing == vector<int>{5, 6}));
  assert((r.extra == vector<int>{2, 3}));
  assert((missingAndExtra({2, 3, 1, 8, 2, 3, 5, 1}).missing == vector<int>{4, 6, 7}));

  assert((firstMissingPositive({3, 4, -1, 1}) == 2));
  assert((firstMissingPositive({7, 8, 9}) == 1));
  assert((firstMissingPositive({1, 2, 3}) == 4));
  assert((firstMissingPositive({1, 1}) == 2)); // tekrar sonsuz döngüye sokmaz
  assert(firstMissingPositive({}) == 1);
  std::println("tamam");
}
