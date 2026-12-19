record Item(int index, int value) {}

// Kayan pencerenin en büyüğünü hep başta tutar. İşlemler ortalama O(1)
class MaxQueue {
  private final Deque<Item> items = new ArrayDeque<>(); // değerler büyükten küçüğe

  void push(int index, int value) {
    while (!items.isEmpty() && items.peekLast().value() <= value) items.pollLast();
    items.addLast(new Item(index, value));
  }

  void expire(int left) {
    while (items.peekFirst().index() < left) items.pollFirst();
  }

  int max() {
    return items.peekFirst().value();
  }
}

// Boyu k olan her pencerenin en büyüğü. O(n)
List<Integer> windowMax(int[] nums, int k) {
  var queue = new MaxQueue();
  var out = new ArrayList<Integer>();
  for (int i = 0; i < nums.length; i++) {
    queue.push(i, nums[i]);
    queue.expire(i - k + 1);
    if (i >= k - 1) out.add(queue.max());
  }
  return out;
}

// En büyüğü ile en küçüğünün farkı limit'i aşmayan en uzun parça. O(n)
int longestWithin(int[] nums, int limit) {
  var highs = new MaxQueue();
  var lows = new MaxQueue(); // eksi işaretli: en büyüğü, en küçük değerdir
  int left = 0, best = 0;
  for (int right = 0; right < nums.length; right++) {
    highs.push(right, nums[right]);
    lows.push(right, -nums[right]);
    while (highs.max() + lows.max() > limit) {
      left++;
      highs.expire(left);
      lows.expire(left);
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] nums = {4, 2, 5, 3, 1, 2};
  check(windowMax(nums, 3).equals(List.of(5, 5, 5, 3)));
  check(windowMax(new int[] {4, 2, 5}, 1).equals(List.of(4, 2, 5)));
  check(windowMax(new int[] {1, 2}, 3).isEmpty()); // pencere hiç dolmadı
  check(longestWithin(nums, 2) == 3); // 3, 1, 2
  check(longestWithin(new int[] {7, 7, 7}, 0) == 3);
  check(longestWithin(new int[0], 5) == 0);

  int[] wave = IntStream.range(0, 500).map(i -> i * 7919 % 211).toArray();
  var slow = IntStream.rangeClosed(0, 500 - 25)
      .mapToObj(i -> Arrays.stream(wave, i, i + 25).max().getAsInt())
      .toList();
  check(windowMax(wave, 25).equals(slow)); // basit çözümle aynı
  IO.println("tamam");
}
