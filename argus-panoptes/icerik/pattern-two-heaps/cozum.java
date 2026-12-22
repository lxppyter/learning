class MedianStream {
  // küçük yarı, root'u en büyüğü
  private final PriorityQueue<Integer> low = new PriorityQueue<>(Comparator.reverseOrder());
  // büyük yarı, root'u en küçüğü
  private final PriorityQueue<Integer> high = new PriorityQueue<>();

  // O(log n)
  void add(int x) {
    low.add(x);
    high.add(low.remove()); // her küçük <= her büyük
    if (high.size() > low.size()) low.add(high.remove()); // boyut dengesi
  }

  // O(1); henüz veri yoksa boş.
  OptionalDouble median() {
    if (low.isEmpty()) return OptionalDouble.empty();
    if (low.size() > high.size()) return OptionalDouble.of(low.element());
    return OptionalDouble.of((low.element() + high.element()) / 2.0);
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var m = new MedianStream();
  check(m.median().isEmpty());
  var seen = new ArrayList<Double>();
  for (int x : new int[] {5, 15, 1, 3}) {
    m.add(x);
    seen.add(m.median().getAsDouble());
  }
  check(seen.equals(List.of(5.0, 10.0, 5.0, 4.0))); // dersteki tablo

  // Her adımda sıralayarak bulunan median'la karşılaştır.
  var s = new MedianStream();
  var sorted = new ArrayList<Integer>();
  for (int i = 0; i < 1000; i++) {
    int x = i * 7919 % 101; // tekrarlar da var
    s.add(x);
    sorted.add(x);
    Collections.sort(sorted);
    int mid = sorted.size() / 2;
    double want = sorted.size() % 2 == 1 ? sorted.get(mid) : (sorted.get(mid - 1) + sorted.get(mid)) / 2.0;
    check(s.median().getAsDouble() == want);
  }
  IO.println("tamam");
}
