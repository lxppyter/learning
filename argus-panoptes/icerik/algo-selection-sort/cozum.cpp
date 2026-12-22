#include <algorithm>
#include <cassert>
#include <numeric>
#include <print>
#include <utility>
#include <vector>

using std::vector;

// Yerinde sıralar, yer değiştirme sayısını döndürür. Her zaman O(n²) karşılaştırma.
int selectionSort(vector<int>& a) {
  const int n = a.size();
  int swaps = 0;
  for (int i = 0; i < n - 1; i++) {
    int min = i; // değeri değil index'i tut
    for (int j = i + 1; j < n; j++) if (a[j] < a[min]) min = j;
    if (min != i) {
      std::swap(a[i], a[min]); // tur başına en fazla bir yazma
      swaps++;
    }
  }
  return swaps;
}

// En büyük k eleman: k tur yeter. O(n · k)
vector<int> largestK(vector<int> a, int k) { // değerle alındı: çağıranın array'i bozulmaz
  const int n = a.size();
  const int count = std::min(k, n);
  for (int i = 0; i < count; i++) {
    int max = i;
    for (int j = i + 1; j < n; j++) if (a[j] > a[max]) max = j;
    std::swap(a[i], a[max]);
  }
  a.resize(count);
  return a;
}

// --- deneme ---
int main() {
  vector<int> a{29, 10, 14, 37, 13};
  assert(selectionSort(a) == 3); // dersteki tablo
  assert((a == vector<int>{10, 13, 14, 29, 37}));

  vector<int> sorted{1, 2, 3}, empty;
  assert(selectionSort(sorted) == 0);
  assert(selectionSort(empty) == 0);

  vector<int> b(100), range(100);
  std::iota(range.begin(), range.end(), 0);
  for (int i : range) b[i] = i * 37 % 100;
  assert(selectionSort(b) <= 99);
  assert(b == range);

  assert((largestK({4, 9, 1, 7, 8}, 3) == vector<int>{9, 8, 7}));
  assert((largestK({1}, 5) == vector<int>{1}));
  std::println("tamam");
}
