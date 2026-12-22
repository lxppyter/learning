// Boyu k olan window'ların en büyük toplamı; window sığmıyorsa boş. O(n)
OptionalInt maxSum(int[] a, int k) {
  if (k < 1 || k > a.length) return OptionalInt.empty();
  int sum = 0;
  for (int i = 0; i < k; i++) sum += a[i];
  int best = sum;
  for (int i = k; i < a.length; i++) {
    sum += a[i] - a[i - k]; // gireni ekle, çıkanı çıkar
    best = Math.max(best, sum);
  }
  return OptionalInt.of(best);
}

// Tekrar eden harf içermeyen en uzun parçanın boyu. O(n)
int longestUnique(String s) {
  var last = new HashMap<Character, Integer>(); // harf -> son görüldüğü yer
  int left = 0, best = 0;
  for (int right = 0; right < s.length(); right++) {
    Integer seen = last.put(s.charAt(right), right); // put, önceki değeri döndürür
    if (seen != null) left = Math.max(left, seen + 1); // sol uç geri gitmez
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// Pozitif sayılarda toplamı en az target olan en kısa parça; yoksa 0. O(n)
int shortestAtLeast(int[] a, int target) {
  int best = Integer.MAX_VALUE;
  int sum = 0, left = 0;
  for (int right = 0; right < a.length; right++) {
    sum += a[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1); // küçültmeden önce kaydet
      sum -= a[left++];
    }
  }
  return best == Integer.MAX_VALUE ? 0 : best;
}

// Her window'un en büyüğü: değerleri azalan sırada tutan index deque'i. O(n)
List<Integer> windowMax(int[] a, int k) {
  var deque = new ArrayDeque<Integer>();
  var out = new ArrayList<Integer>();
  for (int i = 0; i < a.length; i++) {
    while (!deque.isEmpty() && a[deque.getLast()] <= a[i]) deque.removeLast(); // artık en büyük olamaz
    deque.addLast(i);
    if (deque.getFirst() <= i - k) deque.removeFirst(); // window'dan çıktı
    if (i >= k - 1) out.add(a[deque.getFirst()]);
  }
  return out;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(maxSum(new int[] {2, 1, 5, 1, 3, 2}, 3).getAsInt() == 9);
  check(maxSum(new int[] {1, 2}, 3).isEmpty());

  check(longestUnique("abcab") == 3);
  check(longestUnique("abba") == 2); // sol uç geri gitmemeli
  check(longestUnique("") == 0);
  check(longestUnique("aaaa") == 1);

  check(shortestAtLeast(new int[] {2, 3, 1, 2, 4, 3}, 7) == 2);
  check(shortestAtLeast(new int[] {1, 1, 1}, 10) == 0);

  check(windowMax(new int[] {1, 3, -1, -3, 5, 3, 6, 7}, 3).equals(List.of(3, 3, 5, 5, 6, 7)));
  check(windowMax(new int[] {9, 8, 7}, 1).equals(List.of(9, 8, 7)));
  IO.println("tamam");
}
