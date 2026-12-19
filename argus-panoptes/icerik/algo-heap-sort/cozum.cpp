#include <algorithm>
#include <cassert>
#include <numeric>
#include <print>
#include <utility>
#include <vector>

using std::vector;

// a[i]'yi, ilk size elemandan oluşan max-heap içinde yerine indirir. O(log n)
void siftDown(vector<int>& a, int i, int size) {
  while (true) {
    int largest = i;
    for (int c : {2 * i + 1, 2 * i + 2}) if (c < size && a[c] > a[largest]) largest = c;
    if (largest == i) return;
    std::swap(a[i], a[largest]);
    i = largest;
  }
}

void buildMaxHeap(vector<int>& a) {
  int n = a.size();
  for (int i = n / 2 - 1; i >= 0; i--) siftDown(a, i, n); // O(n)
}

// Yerinde sıralar. En kötü durumda da O(n log n), ek alan O(1).
void heapSort(vector<int>& a) {
  buildMaxHeap(a);
  for (int end = static_cast<int>(a.size()) - 1; end > 0; end--) {
    std::swap(a[0], a[end]); // en büyük yerine oturdu
    siftDown(a, 0, end);     // heap'in güncel boyutu: end
  }
}

// En büyük k eleman, büyükten küçüğe. O(n + k log n)
vector<int> largestK(vector<int> a, int k) { // değerle alındı: çağıranın array'i bozulmaz
  buildMaxHeap(a);
  vector<int> out;
  for (int end = static_cast<int>(a.size()) - 1; end >= 0 && std::ssize(out) < k; end--) {
    out.push_back(a[0]);
    std::swap(a[0], a[end]);
    siftDown(a, 0, end);
  }
  return out;
}

// --- deneme ---
int main() {
  vector<int> h{4, 10, 3, 5, 1};
  buildMaxHeap(h);
  assert((h == vector<int>{10, 5, 3, 4, 1})); // dersteki heap
  heapSort(h);
  assert((h == vector<int>{1, 3, 4, 5, 10}));

  for (vector<int> input : vector<vector<int>>{{}, {1}, {2, 1}, {3, 3, 3}, {5, -2, 0, 9, -7, 5}}) {
    vector<int> want = input;
    std::ranges::sort(want);
    heapSort(input);
    assert(input == want);
  }
  vector<int> big(10'007), range(10'007);
  std::iota(range.begin(), range.end(), 0);
  for (int i : range) big[i] = i * 7919 % 10'007;
  heapSort(big);
  assert(big == range);

  assert((largestK({4, 10, 3, 5, 1}, 2) == vector<int>{10, 5}));
  assert((largestK({1}, 3) == vector<int>{1}));
  std::println("tamam");
}
