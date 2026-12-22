// En yüksek puanlı k eleman, büyükten küçüğe. O(n log k) süre, O(k) alan
<T> List<T> topK(Collection<T> items, int k, ToIntFunction<T> score) {
  if (k < 1) return List.of();
  var byScore = Comparator.comparingInt(score);
  var heap = new PriorityQueue<T>(byScore); // min-heap, root: en zayıf finalist
  for (T x : items) {
    if (heap.size() < k) {
      heap.add(x);
    } else if (byScore.compare(x, heap.peek()) > 0) {
      heap.remove();
      heap.add(x);
    }
  }
  return heap.stream().sorted(byScore.reversed()).toList();
}

<T> Map<T, Integer> countAll(List<T> items) {
  var counts = new HashMap<T, Integer>();
  for (T x : items) counts.merge(x, 1, Integer::sum);
  return counts;
}

// En sık geçen k eleman.
<T> List<T> topFrequent(List<T> items, int k) {
  var counts = countAll(items);
  return topK(counts.keySet(), k, counts::get);
}

// Aynı soru bucket'larla, O(n): buckets.get(s) = s kez geçenler.
<T> List<T> topFrequentBuckets(List<T> items, int k) {
  var buckets = new ArrayList<List<T>>();
  for (int i = 0; i <= items.size(); i++) buckets.add(new ArrayList<>());
  countAll(items).forEach((x, n) -> buckets.get(n).add(x));
  return buckets.reversed().stream().flatMap(List::stream).limit(k).toList();
}

record Point(int x, int y) {}

// Merkeze en yakın k nokta: puanı eksi uzaklık yapınca "en büyük" "en yakın" olur.
List<Point> closest(List<Point> points, int k) {
  return topK(points, k, p -> -(p.x() * p.x() + p.y() * p.y())); // karekök gerekmez
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var scores = List.of(5, 1, 9, 3, 7, 6);
  check(topK(scores, 3, x -> x).equals(List.of(9, 7, 6)));
  check(topK(scores, 3, x -> x).getLast() == 6); // 3. en büyük
  check(topK(List.of(2, 1), 5, x -> x).equals(List.of(2, 1)));
  check(topK(List.of(1), 0, x -> x).isEmpty());

  var songs = List.of("a", "b", "a", "c", "b", "a", "d");
  check(topFrequent(songs, 2).equals(List.of("a", "b")));
  check(topFrequentBuckets(songs, 2).equals(List.of("a", "b")));

  var points = List.of(new Point(1, 3), new Point(-2, 2), new Point(5, 0), new Point(0, 1));
  check(closest(points, 2).equals(List.of(new Point(0, 1), new Point(-2, 2))));

  var many = IntStream.range(0, 100_003).mapToObj(i -> (int) (i * 7919L % 100_003)).toList();
  check(topK(many, 3, x -> x).equals(List.of(100_002, 100_001, 100_000)));
  IO.println("tamam");
}
