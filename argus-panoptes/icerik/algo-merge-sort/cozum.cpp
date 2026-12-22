#include <algorithm>
#include <cassert>
#include <functional>
#include <numeric>
#include <print>
#include <string>
#include <utility>
#include <vector>

using std::string, std::vector;

// a'nın [lo, hi) aralığını sıralar, ters çiftleri sayar. buf: tek yardımcı array yeter.
template <typename T, typename Key>
long long sortRange(vector<T>& a, vector<T>& buf, int lo, int hi, Key key) {
  if (hi - lo < 2) return 0; // 0 ya da 1 eleman sıralıdır
  int mid = lo + (hi - lo) / 2;
  long long inversions = sortRange(a, buf, lo, mid, key) + sortRange(a, buf, mid, hi, key);
  int i = lo, j = mid;
  for (int k = lo; k < hi; k++) {
    // Eşitlikte soldakini al: stability buradan gelir.
    if (j >= hi || (i < mid && key(a[i]) <= key(a[j]))) {
      buf[k] = a[i++];
    } else {
      inversions += mid - i; // sağdaki, soldaki kalanların hepsinden küçük
      buf[k] = a[j++];
    }
  }
  std::copy(buf.begin() + lo, buf.begin() + hi, a.begin() + lo);
  return inversions;
}

// Stable sıralama. Yeni array ve ters çift sayısı. O(n log n), ek alan O(n)
template <typename T, typename Key = std::identity>
std::pair<vector<T>, long long> mergeSort(vector<T> a, Key key = {}) {
  vector<T> buf(a.size());
  long long inversions = sortRange(a, buf, 0, a.size(), key);
  return {a, inversions};
}

// --- deneme ---
int main() {
  assert((mergeSort(vector{38, 27, 43, 3}).first == vector{3, 27, 38, 43}));
  assert(mergeSort(vector<int>{}).first.empty());
  assert((mergeSort(vector{1}).first == vector{1}));

  assert((mergeSort(vector{3, 1, 2}).second == 2));
  assert((mergeSort(vector{5, 4, 3, 2, 1}).second == 10));
  assert((mergeSort(vector{2, 2, 2}).second == 0));

  vector<std::pair<string, int>> people{{"Ali", 30}, {"Ece", 25}, {"Can", 30}, {"Su", 25}};
  string names;
  for (auto& p : mergeSort(people, [](auto& x) { return x.second; }).first) names += p.first + " ";
  assert(names == "Ece Su Ali Can ");

  vector<int> big(10'007), range(10'007);
  std::iota(range.begin(), range.end(), 0);
  for (int i : range) big[i] = i * 7919 % 10'007;
  assert(mergeSort(big).first == range);
  std::println("tamam");
}
