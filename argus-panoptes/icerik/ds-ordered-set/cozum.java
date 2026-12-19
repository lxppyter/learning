// Çakışmayan [start, end) rezervasyonları. Her işlem O(log n)
class Calendar {
  private final TreeMap<Integer, Integer> ends = new TreeMap<>(); // başlangıç → bitiş

  boolean book(int start, int end) {
    var before = ends.floorEntry(start);
    if (before != null && before.getValue() > start) return false; // önceki daha bitmemiş
    var next = ends.higherKey(start);
    if (next != null && next < end) return false; // sonraki erken başlıyor
    ends.put(start, end);
    return true;
  }
}

// Kümede x'e en yakın değer; eşit uzaklıkta küçük olan. Küme boşsa null. O(log n)
Integer nearest(TreeSet<Integer> values, int x) {
  Integer before = values.floor(x), after = values.ceiling(x);
  if (before == null) return after;
  if (after == null) return before;
  return x - before <= after - x ? before : after;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var calendar = new Calendar();
  check(calendar.book(13, 14));
  check(calendar.book(9, 11));
  check(calendar.book(17, 18));
  check(calendar.book(14, 16)); // önceki tam 14'te bitiyor
  check(!calendar.book(10, 12)); // önceki 11'de bitiyor
  check(!calendar.book(16, 18)); // sonraki 17'de başlıyor
  check(!calendar.book(9, 10)); // aynı anda başlıyor
  check(calendar.book(16, 17)); // araya tam oturuyor

  var values = new TreeSet<>(List.of(3, 8, 15));
  check(nearest(values, 10) == 8);
  check(nearest(values, 13) == 15);
  check(nearest(new TreeSet<>(List.of(3, 9)), 6) == 3); // eşit uzaklık: küçük olan
  check(nearest(values, 1) == 3);
  check(nearest(values, 99) == 15);
  check(nearest(new TreeSet<>(), 5) == null);
  IO.println("tamam");
}
