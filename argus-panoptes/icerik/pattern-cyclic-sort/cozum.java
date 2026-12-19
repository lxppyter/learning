// 1..n arasındaki değerleri v - 1 index'ine yerleştirir; diğerlerine dokunmaz. O(n)
void place(int[] a) {
  for (int i = 0; i < a.length; ) {
    int v = a[i];
    // Gideceği yerde aynı değer varsa dur: tekrarlarda sonsuz döngüyü önler.
    if (v >= 1 && v <= a.length && a[v - 1] != v) {
      a[i] = a[v - 1];
      a[v - 1] = v;
    } else {
      i++; // yalnızca bu index'in işi bitince ilerle
    }
  }
}

record Report(List<Integer> missing, List<Integer> extra) {}

// 1..n değerli array'de hiç geçmeyen sayılar ve yerinde olmayan tekrarlar.
Report missingAndExtra(int... items) {
  int[] a = items.clone();
  place(a);
  var r = new Report(new ArrayList<>(), new ArrayList<>());
  for (int i = 0; i < a.length; i++) {
    if (a[i] == i + 1) continue;
    r.missing().add(i + 1);
    r.extra().add(a[i]);
  }
  return r;
}

// Array'de olmayan en küçük pozitif sayı. O(n) süre, yerleştirme O(1) ek alan
int firstMissingPositive(int... items) {
  int[] a = items.clone();
  place(a);
  int i = 0;
  while (i < a.length && a[i] == i + 1) i++;
  return i + 1;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] a = {3, 1, 5, 4, 2};
  place(a);
  check(Arrays.equals(a, new int[] {1, 2, 3, 4, 5}));

  Report r = missingAndExtra(4, 3, 2, 7, 8, 2, 3, 1);
  check(r.missing().equals(List.of(5, 6)));
  check(r.extra().stream().sorted().toList().equals(List.of(2, 3)));
  check(missingAndExtra(2, 3, 1, 8, 2, 3, 5, 1).missing().equals(List.of(4, 6, 7)));

  check(firstMissingPositive(3, 4, -1, 1) == 2);
  check(firstMissingPositive(7, 8, 9) == 1);
  check(firstMissingPositive(1, 2, 3) == 4);
  check(firstMissingPositive(1, 1) == 2); // tekrar sonsuz döngüye sokmaz
  check(firstMissingPositive() == 1);
  IO.println("tamam");
}
