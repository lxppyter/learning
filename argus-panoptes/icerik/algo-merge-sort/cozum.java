record Sorted<T>(List<T> items, long inversions) {}

// Stable sıralama. Yeni liste döndürür ve ters çiftleri sayar. O(n log n), ek alan O(n)
<T> Sorted<T> mergeSort(List<T> items, Comparator<T> order) {
  var a = new ArrayList<>(items);
  var buf = new ArrayList<>(items); // tek yardımcı liste yeter
  long inversions = sort(a, buf, 0, a.size(), order);
  return new Sorted<>(a, inversions);
}

// [lo, hi) aralığını sıralar, ters çift sayısını döndürür.
<T> long sort(List<T> a, List<T> buf, int lo, int hi, Comparator<T> order) {
  if (hi - lo < 2) return 0; // 0 ya da 1 eleman sıralıdır
  int mid = lo + (hi - lo) / 2;
  long inversions = sort(a, buf, lo, mid, order) + sort(a, buf, mid, hi, order);
  int i = lo, j = mid;
  for (int k = lo; k < hi; k++) {
    // Eşitlikte soldakini al: stability buradan gelir.
    if (j >= hi || (i < mid && order.compare(a.get(i), a.get(j)) <= 0)) {
      buf.set(k, a.get(i++));
    } else {
      inversions += mid - i; // sağdaki, soldaki kalanların hepsinden küçük
      buf.set(k, a.get(j++));
    }
  }
  for (int k = lo; k < hi; k++) a.set(k, buf.get(k));
  return inversions;
}

// --- deneme ---
record Person(String name, int age) {}

void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

Sorted<Integer> sortInts(Integer... xs) {
  return mergeSort(List.of(xs), Comparator.naturalOrder());
}

void main() {
  check(sortInts(38, 27, 43, 3).items().equals(List.of(3, 27, 38, 43)));
  check(sortInts().items().isEmpty());
  check(sortInts(1).items().equals(List.of(1)));

  check(sortInts(3, 1, 2).inversions() == 2);
  check(sortInts(5, 4, 3, 2, 1).inversions() == 10);
  check(sortInts(2, 2, 2).inversions() == 0);

  var people = List.of(new Person("Ali", 30), new Person("Ece", 25), new Person("Can", 30), new Person("Su", 25));
  var byAge = mergeSort(people, Comparator.comparingInt(Person::age)).items();
  check(byAge.stream().map(Person::name).toList().equals(List.of("Ece", "Su", "Ali", "Can")));

  var range = IntStream.range(0, 10_007).boxed().toList();
  var big = range.stream().map(i -> i * 7919 % 10_007).toList();
  check(mergeSort(big, Comparator.naturalOrder()).items().equals(range));
  IO.println("tamam");
}
