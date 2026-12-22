record Visit(int enter, int leave) {}
record Event(int time, int change) {}
record Busiest(int count, int at) {}

// Aynı anda en çok kaç kişi vardı, bu ne zaman başladı? Kimse yoksa 0, 0. O(n log n)
Busiest busiest(Visit... visits) {
  var events = new ArrayList<Event>();
  for (var v : visits) {
    events.add(new Event(v.enter(), 1));
    events.add(new Event(v.leave(), -1));
  }
  // Aynı anda önce çıkışlar (−1)
  events.sort(Comparator.comparingInt(Event::time).thenComparingInt(Event::change));

  int inside = 0;
  var best = new Busiest(0, 0);
  for (var e : events) {
    inside += e.change();
    if (inside > best.count()) best = new Busiest(inside, e.time());
  }
  return best;
}

record Range(int from, int to, int amount) {}

// Her aralığın tamamına (uçlar dahil) amount ekler. O(n + aralık sayısı)
int[] applyRanges(int n, Range... ranges) {
  var change = new int[n + 1];
  for (var r : ranges) {
    change[r.from()] += r.amount();
    change[r.to() + 1] -= r.amount(); // aralık bitti
  }
  Arrays.parallelPrefix(change, Integer::sum); // soldan sağa topla
  return Arrays.copyOf(change, n);
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var day = busiest(new Visit(9, 12), new Visit(10, 11), new Visit(11, 14), new Visit(11, 12), new Visit(13, 15));
  check(day.equals(new Busiest(3, 11)));
  check(busiest(new Visit(10, 11), new Visit(11, 12)).equals(new Busiest(1, 10))); // biri çıkarken diğeri giriyor
  check(busiest().equals(new Busiest(0, 0)));

  int[] got = applyRanges(6, new Range(0, 2, 10), new Range(1, 4, 5), new Range(3, 5, 2));
  check(Arrays.equals(got, new int[] {10, 15, 15, 7, 7, 2}));
  check(Arrays.equals(applyRanges(3), new int[] {0, 0, 0}));
  IO.println("tamam");
}
