// Kapalı aralık [lo, hi]. Bulursa index, yoksa -1. O(log n)
int binarySearch(int[] a, int x) {
  int lo = 0;
  int hi = a.length - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2; // (lo + hi) / 2 büyük sayılarda taşar
    if (a[mid] == x) return mid;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

// Yarı açık aralık [lo, hi). x'ten küçük olmayan ilk konum.
int lowerBound(int[] a, int x) {
  int lo = 0;
  int hi = a.length;
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < x) lo = mid + 1; // mid kesinlikle cevap değil
    else hi = mid; // mid cevap olabilir
  }
  return lo;
}

// x'ten büyük ilk konum.
int upperBound(int[] a, int x) {
  int lo = 0;
  int hi = a.length;
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Döndürülmüş sıralı array: iki yarıdan en az biri her zaman sıralıdır.
int searchRotated(int[] a, int x) {
  int lo = 0;
  int hi = a.length - 1;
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
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] a = {1, 3, 4, 6, 7, 8, 10, 13, 14};
  for (int i = 0; i < a.length; i++) check(binarySearch(a, a[i]) == i);
  check(binarySearch(a, 11) == -1);
  check(binarySearch(new int[] {}, 1) == -1);

  int[] threes = {1, 3, 3, 3, 7};
  check(lowerBound(threes, 3) == 1);
  check(upperBound(threes, 3) == 4); // 4 - 1 = 3 tane 3 var
  check(lowerBound(new int[] {2, 5, 5, 5, 9}, 6) == 4);
  check(lowerBound(new int[] {1, 2}, 99) == 2); // hepsi küçük: array'in sonu

  int[] r = {6, 7, 9, 1, 3, 4};
  for (int i = 0; i < r.length; i++) check(searchRotated(r, r[i]) == i);
  check(searchRotated(r, 5) == -1);
  IO.println("tamam");
}
