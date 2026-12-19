record Interval(int start, int end) {
  boolean overlaps(Interval other) { // uç uca değenler çakışmaz
    return start < other.end && other.start < end;
  }
}

// Çakışmayan en çok etkinlik: en erken biteni al. O(n log n)
List<Interval> selectActivities(List<Interval> items) {
  var out = new ArrayList<Interval>();
  for (Interval x : items.stream().sorted(Comparator.comparingInt(Interval::end)).toList()) {
    if (out.isEmpty() || x.start() >= out.getLast().end()) out.add(x);
  }
  return out;
}

// Bütün seçenekleri dener. Yavaş (O(2ⁿ)) ama kesin doğru: greedy'yi sınamak için.
int bruteForce(List<Interval> items) {
  if (items.isEmpty()) return 0;
  Interval first = items.getFirst();
  var others = items.subList(1, items.size());
  var compatible = others.stream().filter(x -> !x.overlaps(first)).toList();
  return Math.max(bruteForce(others), 1 + bruteForce(compatible));
}

// a[i]: i'den en fazla kaç adım atlanabilir. Sona ulaşılır mı? O(n)
boolean canReachEnd(int... a) {
  int farthest = 0;
  for (int i = 0; i < a.length; i++) {
    if (i > farthest) return false; // buraya hiç gelinemedi
    farthest = Math.max(farthest, i + a[i]);
  }
  return true;
}

// En az isteyen çocuğa yeten en küçük kurabiye.
int contentChildren(int[] needs, int[] cookies) {
  int[] wanted = Arrays.stream(needs).sorted().toArray();
  int fed = 0;
  for (int c : Arrays.stream(cookies).sorted().toArray()) if (fed < wanted.length && c >= wanted[fed]) fed++;
  return fed;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

List<Interval> intervals(int... ends) { // baş, son, baş, son …
  return IntStream.range(0, ends.length / 2).mapToObj(i -> new Interval(ends[2 * i], ends[2 * i + 1])).toList();
}

void main() {
  var day = intervals(9, 11, 9, 10, 11, 13, 10, 12, 13, 17, 12, 14);
  check(selectActivities(day).equals(intervals(9, 10, 10, 12, 12, 14)));
  check(selectActivities(intervals(9, 18, 10, 11, 12, 13)).size() == 2);
  check(selectActivities(intervals(9, 12, 11, 13, 12, 15)).size() == 2);

  // 300 küçük rastgele günde greedy, brute force ile aynı sonucu vermeli.
  var random = new Random();
  for (int round = 0; round < 300; round++) {
    var items = new ArrayList<Interval>();
    for (int i = 0; i < 8; i++) {
      int start = random.nextInt(12);
      items.add(new Interval(start, start + 1 + random.nextInt(5)));
    }
    check(selectActivities(items).size() == bruteForce(items));
  }

  check(canReachEnd(2, 3, 1, 1, 4));
  check(!canReachEnd(3, 2, 1, 0, 4));
  check(canReachEnd(0));
  check(contentChildren(new int[] {1, 2, 5, 6, 7}, new int[] {1, 3, 4, 5, 8}) == 4);
  IO.println("tamam");
}
