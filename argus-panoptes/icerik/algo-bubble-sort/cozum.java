// Yerinde sıralar, yer değiştirme sayısını döndürür. O(n²), sıralı array'de O(n).
<T> int bubbleSort(T[] a, Comparator<T> order) {
  int swaps = 0;
  for (int end = a.length - 1; end > 0; end--) {
    boolean swapped = false; // her turun başında sıfırla
    for (int j = 0; j < end; j++) {
      if (order.compare(a[j + 1], a[j]) < 0) {
        T tmp = a[j];
        a[j] = a[j + 1];
        a[j + 1] = tmp;
        swapped = true;
        swaps++;
      }
    }
    if (!swapped) break; // değişiklik yok: array sıralı
  }
  return swaps;
}

// --- deneme ---
record Person(String name, int age) {}

void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  Comparator<Integer> natural = Comparator.naturalOrder();
  Integer[] a = {5, 1, 4, 2};
  bubbleSort(a, natural);
  check(Arrays.equals(a, new Integer[] {1, 2, 4, 5}));

  check(bubbleSort(new Integer[] {3, 2, 1}, natural) == 3); // ters çift sayısı
  check(bubbleSort(new Integer[] {1, 2, 3}, natural) == 0);
  check(bubbleSort(new Integer[] {}, natural) == 0);

  // Stability: yaşı eşit olanların sırası korunur.
  Person[] people = {new Person("Ali", 30), new Person("Ece", 25), new Person("Can", 30), new Person("Su", 25)};
  bubbleSort(people, Comparator.comparingInt(Person::age));
  check(Arrays.stream(people).map(Person::name).toList().equals(List.of("Ece", "Su", "Ali", "Can")));
  IO.println("tamam");
}
