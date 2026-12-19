// Suffix'lerin başlangıç yerleri, alfabetik sırada. O(n log² n)
List<Integer> suffixArray(String text) {
  int n = text.length();
  var order = new ArrayList<>(IntStream.range(0, n).boxed().toList());
  int[] rank = text.chars().toArray();
  for (int k = 1; ; k *= 2) {
    int[] now = rank;
    int step = k;
    // İlk 2k harfe göre karşılaştır: kendi numarası, sonra k ilerinin numarası
    var compare = Comparator.<Integer>comparingInt(i -> now[i])
        .thenComparingInt(i -> i + step < n ? now[i + step] : -1); // metin bittiyse en küçük
    order.sort(compare);
    int[] next = new int[n];
    for (int i = 1; i < n; i++) {
      int before = order.get(i - 1), start = order.get(i);
      next[start] = next[before] + (compare.compare(before, start) < 0 ? 1 : 0);
    }
    rank = next;
    if (n == 0 || rank[order.getLast()] == n - 1) return order; // bütün numaralar farklı
  }
}

// lcp[i]: sıradaki i'nci suffix ile bir öncekinin ortak başı. O(n)
int[] lcpArray(String text, List<Integer> order) {
  int n = text.length();
  int[] rank = new int[n], lcp = new int[n];
  for (int i = 0; i < n; i++) rank[order.get(i)] = i;
  int same = 0;
  for (int i = 0; i < n; i++) {
    if (rank[i] == 0) {
      same = 0;
      continue;
    }
    int before = order.get(rank[i] - 1);
    while (Math.max(i, before) + same < n && text.charAt(i + same) == text.charAt(before + same)) {
      same++;
    }
    lcp[rank[i]] = same;
    same = Math.max(0, same - 1); // bir sonraki suffix en az bu kadar ortak
  }
  return lcp;
}

// Koşula uyan ilk suffix'in sırası
int first(List<Integer> order, IntPredicate test) {
  int lo = 0, hi = order.size();
  while (lo < hi) {
    int mid = (lo + hi) / 2;
    if (test.test(order.get(mid))) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

// word metinde kaç kez geçiyor? O(m log n)
int count(String text, List<Integer> order, String word) {
  IntFunction<String> head = s -> text.substring(s, Math.min(s + word.length(), text.length()));
  int from = first(order, s -> head.apply(s).compareTo(word) >= 0);
  int to = first(order, s -> head.apply(s).compareTo(word) > 0);
  return to - from;
}

// En az iki kez geçen en uzun parça
String longestRepeat(String text) {
  var order = suffixArray(text);
  int[] lcp = lcpArray(text, order);
  String best = "";
  for (int i = 0; i < lcp.length; i++) {
    int start = order.get(i);
    if (lcp[i] > best.length()) best = text.substring(start, start + lcp[i]);
  }
  return best;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var order = suffixArray("banana");
  check(order.equals(List.of(5, 3, 1, 0, 4, 2)));
  check(Arrays.equals(lcpArray("banana", order), new int[] {0, 1, 3, 0, 0, 2}));
  check(count("banana", order, "ana") == 2);
  check(count("banana", order, "nan") == 1);
  check(count("banana", order, "x") == 0);
  check(longestRepeat("banana").equals("ana"));
  check(longestRepeat("abc").isEmpty());
  check(longestRepeat("").isEmpty());

  var sb = new StringBuilder();
  for (int i = 0; i < 400; i++) sb.append("ab".charAt(i * i * 7 % 13 % 2));
  String text = sb.toString();
  var slow = IntStream.range(0, 400).boxed().sorted(Comparator.comparing(i -> text.substring(i))).toList();
  check(suffixArray(text).equals(slow)); // doğrudan sıralamayla aynı
  IO.println("tamam");
}
