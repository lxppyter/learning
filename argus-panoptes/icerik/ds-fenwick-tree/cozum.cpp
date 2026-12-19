#include <algorithm>
#include <cassert>
#include <print>
#include <stdexcept>
#include <vector>

using std::vector;

// En sağdaki 1 bitinin değeri.
int lowbit(int i) { return i & -i; }

// Toplam için Fenwick tree. Index'ler 1..n.
class Fenwick {
  vector<long long> t;

public:
  // O(n): her yuva toplamını kendisini kapsayan bir sonraki yuvaya aktarır.
  explicit Fenwick(const vector<int>& items) : t(items.size() + 1) {
    std::ranges::copy(items, t.begin() + 1);
    for (int i = 1; i < std::ssize(t); i++) {
      int up = i + lowbit(i);
      if (up < std::ssize(t)) t[up] += t[i];
    }
  }

  // i'inci elemanı delta kadar artır. O(log n)
  void add(int i, long long delta) {
    if (i < 1) throw std::out_of_range("index 1'den başlar"); // 0 sonsuz döngü olurdu
    for (; i < std::ssize(t); i += lowbit(i)) t[i] += delta;
  }

  // İlk i elemanın toplamı. O(log n)
  long long prefix(int i) const {
    long long sum = 0;
    for (; i > 0; i -= lowbit(i)) sum += t[i];
    return sum;
  }

  // l ve r dahil.
  long long range(int l, int r) const { return prefix(r) - prefix(l - 1); }
};

// Ters çift sayısı: i < j ama a[i] > a[j]. O(n log n)
long long countInversions(const vector<int>& a) {
  vector<int> sorted = a;
  std::ranges::sort(sorted);
  auto repeated = std::ranges::unique(sorted);
  sorted.erase(repeated.begin(), repeated.end());
  Fenwick seen(vector<int>(sorted.size(), 0));
  long long count = 0;
  for (int i = 0; i < std::ssize(a); i++) {
    // Değerleri 1..k'ye sıkıştır: sıralı listedeki yeri.
    int rank = std::ranges::lower_bound(sorted, a[i]) - sorted.begin() + 1;
    count += i - seen.prefix(rank); // a[i]'den büyük olanlar
    seen.add(rank, 1);
  }
  return count;
}

// --- deneme ---
int main() {
  assert(lowbit(12) == 4);
  Fenwick f({2, 1, 5, 3, 4, 7, 6});
  assert(f.prefix(7) == 28);
  assert(f.range(3, 5) == 12);
  f.add(5, 10);
  assert(f.range(3, 5) == 22);
  assert(f.prefix(4) == 11); // 5'ten öncekiler değişmedi
  bool thrown = false;
  try {
    f.add(0, 1);
  } catch (const std::out_of_range&) {
    thrown = true;
  }
  assert(thrown);

  assert((countInversions({3, 1, 2}) == 2));
  assert((countInversions({1, 2, 3}) == 0));
  assert((countInversions({5, 4, 3, 2, 1}) == 10));
  assert((countInversions({2, 2, 1}) == 2)); // eşitler ters çift değil
  std::println("tamam");
}
