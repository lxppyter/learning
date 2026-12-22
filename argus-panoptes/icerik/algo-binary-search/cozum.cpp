#include <cassert>
#include <print>
#include <vector>

using std::vector;

// Kapalı aralık [lo, hi]. Bulursa index, yoksa -1. O(log n)
int binarySearch(const vector<int>& a, int x) {
  int lo = 0;
  int hi = static_cast<int>(a.size()) - 1; // boş array'de -1: size() işaretsizdir, önce çevir
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2; // (lo + hi) / 2 büyük sayılarda taşar
    if (a[mid] == x) return mid;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

// Yarı açık aralık [lo, hi). x'ten küçük olmayan ilk konum. (std::lower_bound)
int lowerBound(const vector<int>& a, int x) {
  int lo = 0;
  int hi = a.size();
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < x) lo = mid + 1; // mid kesinlikle cevap değil
    else hi = mid;                // mid cevap olabilir
  }
  return lo;
}

// x'ten büyük ilk konum. (std::upper_bound)
int upperBound(const vector<int>& a, int x) {
  int lo = 0;
  int hi = a.size();
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Döndürülmüş sıralı array: iki yarıdan en az biri her zaman sıralıdır.
int searchRotated(const vector<int>& a, int x) {
  int lo = 0;
  int hi = static_cast<int>(a.size()) - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) return mid;
    if (a[lo] <= a[mid]) {
      if (a[lo] <= x && x < a[mid]) hi = mid - 1; // sol yarı sıralı ve x içinde
      else lo = mid + 1;
    } else if (a[mid] < x && x <= a[hi]) {
      lo = mid + 1; // sağ yarı sıralı ve x içinde
    } else {
      hi = mid - 1;
    }
  }
  return -1;
}

// --- deneme ---
int main() {
  vector<int> a{1, 3, 4, 6, 7, 8, 10, 13, 14};
  for (int i = 0; i < std::ssize(a); i++) assert(binarySearch(a, a[i]) == i);
  assert(binarySearch(a, 11) == -1);
  assert(binarySearch({}, 1) == -1);

  assert((lowerBound({1, 3, 3, 3, 7}, 3) == 1));
  assert((upperBound({1, 3, 3, 3, 7}, 3) == 4)); // 4 - 1 = 3 tane 3 var
  assert((lowerBound({2, 5, 5, 5, 9}, 6) == 4));
  assert((lowerBound({1, 2}, 99) == 2)); // hepsi küçük: array'in sonu

  vector<int> r{6, 7, 9, 1, 3, 4};
  for (int i = 0; i < std::ssize(r); i++) assert(searchRotated(r, r[i]) == i);
  assert(searchRotated(r, 5) == -1);
  std::println("tamam");
}
