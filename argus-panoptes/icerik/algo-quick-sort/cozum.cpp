#include <algorithm>
#include <cassert>
#include <numeric>
#include <print>
#include <random>
#include <stdexcept>
#include <utility>
#include <vector>

using std::vector;

int randInt(int lo, int hi) {
  static std::mt19937 gen{std::random_device{}()};
  return std::uniform_int_distribution<int>(lo, hi)(gen);
}

// Üçe ayırma: [lo, lt) küçük, [lt, gt] eşit, (gt, hi] büyük. O(hi - lo)
std::pair<int, int> partition(vector<int>& a, int lo, int hi) {
  const int pivot = a[randInt(lo, hi)]; // rastgele pivot: sıralı girdi sorun olmaz
  int lt = lo, i = lo, gt = hi;
  while (i <= gt) {
    if (a[i] < pivot) std::swap(a[lt++], a[i++]);
    else if (a[i] > pivot) std::swap(a[i], a[gt--]); // i ilerlemez: gelen elemana bakılmadı
    else i++;
  }
  return {lt, gt};
}

void quickSort(vector<int>& a, int lo, int hi) {
  while (lo < hi) {
    auto [lt, gt] = partition(a, lo, hi);
    // Küçük tarafa recursive in, büyüğüne döngüyle devam et: derinlik O(log n).
    if (lt - lo < hi - gt) {
      quickSort(a, lo, lt - 1);
      lo = gt + 1;
    } else {
      quickSort(a, gt + 1, hi);
      hi = lt - 1;
    }
  }
}

// Yerinde sıralar. Ortalama O(n log n).
void quickSort(vector<int>& a) { quickSort(a, 0, static_cast<int>(a.size()) - 1); }

// k'ıncı en küçük eleman (k = 0 en küçük). Ortalama O(n).
int quickSelect(vector<int> a, int k) { // değerle alındı: çağıranın array'i bozulmaz
  if (k < 0 || k >= std::ssize(a)) throw std::out_of_range("k array'in dışında");
  int lo = 0, hi = static_cast<int>(a.size()) - 1;
  while (true) {
    auto [lt, gt] = partition(a, lo, hi);
    if (k < lt) hi = lt - 1;
    else if (k > gt) lo = gt + 1;
    else return a[k]; // k eşitlerin arasında
  }
}

// --- deneme ---
int main() {
  vector<int> a{7, 2, 9, 4, 5}, empty;
  quickSort(a);
  assert((a == vector<int>{2, 4, 5, 7, 9}));
  quickSort(empty);
  assert(empty.empty());

  vector<int> range(50'000);
  std::iota(range.begin(), range.end(), 0);
  vector<int> sorted = range, reversed(range.rbegin(), range.rend()), mixed = range;
  for (int& x : mixed) x = x * 7919LL % 50'000;
  for (vector<int>* input : {&sorted, &reversed, &mixed}) {
    quickSort(*input); // sıralı ve ters girdi de hızlı
    assert(*input == range);
  }
  vector<int> same(50'000, 7); // eşit elemanlar da
  quickSort(same);
  assert(std::ranges::all_of(same, [](int x) { return x == 7; }));

  assert((quickSelect({7, 2, 9, 4, 5}, 0) == 2));
  assert((quickSelect({7, 2, 9, 4, 5}, 2) == 5)); // median
  assert((quickSelect({3, 3, 3, 1}, 1) == 3));
  bool thrown = false;
  try {
    quickSelect({1}, 1);
  } catch (const std::out_of_range&) {
    thrown = true;
  }
  assert(thrown);
  std::println("tamam");
}
