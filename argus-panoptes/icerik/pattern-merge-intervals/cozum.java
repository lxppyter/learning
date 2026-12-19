record Interval(int start, int end) {
  Interval union(Interval o) { // ikisini de kapsayan en küçük interval
    return new Interval(Math.min(start, o.start), Math.max(end, o.end));
  }
}

// Uç uca değenler de birleşir. O(n log n)
List<Interval> merge(List<Interval> intervals) {
  var out = new ArrayList<Interval>();
  for (Interval x : intervals.stream().sorted(Comparator.comparingInt(Interval::start)).toList()) {
    if (!out.isEmpty() && x.start() <= out.getLast().end()) {
      out.add(out.removeLast().union(x)); // içteki interval kısaltmasın: union büyük bitişi alır
    } else {
      out.add(x);
    }
  }
  return out;
}

// Sıralı ve çakışmayan listeye ekleme. O(n)
List<Interval> insert(List<Interval> sorted, Interval added) {
  var before = new ArrayList<Interval>();
  var after = new ArrayList<Interval>();
  for (Interval x : sorted) {
    if (x.end() < added.start()) before.add(x);
    else if (x.start() > added.end()) after.add(x);
    else added = added.union(x); // çakışıyor: yut
  }
  before.add(added);
  before.addAll(after);
  return before;
}

// Aynı anda en fazla kaç interval açık? (kaç oda gerekir) O(n log n)
int maxOverlap(List<Interval> intervals) {
  int[] starts = intervals.stream().mapToInt(Interval::start).sorted().toArray();
  int[] ends = intervals.stream().mapToInt(Interval::end).sorted().toArray();
  int best = 0, ended = 0;
  for (int i = 0; i < starts.length; i++) {
    while (ends[ended] <= starts[i]) ended++; // aynı saatte önce bitiş
    best = Math.max(best, i + 1 - ended);
  }
  return best;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

List<Interval> intervals(int... ends) { // baş, son, baş, son …
  return IntStream.range(0, ends.length / 2).mapToObj(i -> new Interval(ends[2 * i], ends[2 * i + 1])).toList();
}

void main() {
  var meetings = intervals(9, 10, 13, 15, 9, 11, 14, 16);
  check(merge(meetings).equals(intervals(9, 11, 13, 16)));
  check(merge(intervals(1, 4, 2, 3, 5, 7, 6, 8, 8, 9)).equals(intervals(1, 4, 5, 9)));
  check(merge(List.of()).isEmpty());

  check(insert(intervals(1, 2, 3, 5, 6, 7, 8, 10, 12, 16), new Interval(4, 8))
      .equals(intervals(1, 2, 3, 10, 12, 16)));
  check(insert(List.of(), new Interval(4, 8)).equals(intervals(4, 8)));
  check(insert(intervals(5, 6), new Interval(1, 2)).equals(intervals(1, 2, 5, 6)));

  check(maxOverlap(meetings) == 2);
  check(maxOverlap(intervals(9, 10, 10, 11)) == 1); // oda boşaldı
  check(maxOverlap(List.of()) == 0);
  IO.println("tamam");
}
