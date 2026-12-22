#include <algorithm>
#include <cassert>
#include <functional>
#include <limits>
#include <numeric>
#include <print>
#include <utility>
#include <vector>

using std::vector;

// Aşağıdan yukarı segment tree. combine birleşmeli bir işlem, identity etkisiz değeri.
class SegmentTree {
  using Combine = std::function<int(int, int)>;
  int n;
  Combine combine;
  int identity;
  vector<int> t; // leaf'ler t[n .. 2n-1], i'nin child'ları 2i ve 2i+1

public:
  // O(n)
  SegmentTree(const vector<int>& items, Combine combine, int identity)
      : n(items.size()), combine(std::move(combine)), identity(identity), t(2 * items.size(), identity) {
    std::ranges::copy(items, t.begin() + n);
    for (int i = n - 1; i > 0; i--) t[i] = this->combine(t[2 * i], t[2 * i + 1]);
  }

  // O(log n): leaf'i değiştir, root'a kadar yeniden hesapla.
  void update(int i, int value) {
    int p = i + n;
    t[p] = value;
    for (p /= 2; p > 0; p /= 2) t[p] = combine(t[2 * p], t[2 * p + 1]);
  }

  // [l, r): l dahil, r hariç. O(log n)
  int query(int l, int r) const {
    int left = identity, right = identity;
    for (int a = l + n, b = r + n; a < b; a /= 2, b /= 2) {
      if (a % 2 == 1) left = combine(left, t[a++]); // sağ child: tek başına al
      if (b % 2 == 1) right = combine(t[--b], right);
    }
    return combine(left, right);
  }
};

// --- deneme ---
int main() {
  SegmentTree sum({2, 1, 5, 3}, std::plus<int>(), 0);
  assert(sum.query(0, 4) == 11);
  assert(sum.query(1, 4) == 9); // dersteki tablo
  sum.update(2, 10);
  assert(sum.query(1, 4) == 14);
  assert(sum.query(2, 2) == 0); // boş aralık

  auto smaller = [](int a, int b) { return std::min(a, b); };
  SegmentTree min({4, 7, 2, 9, 5}, smaller, std::numeric_limits<int>::max());
  assert(min.query(0, 2) == 4);
  assert(min.query(1, 5) == 2);
  min.update(2, 8);
  assert(min.query(1, 5) == 5);

  // Düz taramayla karşılaştır: her uzunluk ve her aralık.
  for (int n = 1; n <= 17; n++) {
    vector<int> a(n);
    for (int i = 0; i < n; i++) a[i] = i * 7919 % 31;
    SegmentTree t(a, std::plus<int>(), 0);
    for (int l = 0; l <= n; l++)
      for (int r = l; r <= n; r++)
        assert(t.query(l, r) == std::accumulate(a.begin() + l, a.begin() + r, 0));
  }
  std::println("tamam");
}
