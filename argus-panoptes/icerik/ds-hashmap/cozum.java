// Separate chaining ile hash table. Key'ler metin.
static class HashTable<V> {
  private static class Entry<V> {
    final String key;
    V value;

    Entry(String key, V value) {
      this.key = key;
      this.value = value;
    }
  }

  private List<List<Entry<V>>> buckets = emptyBuckets(4);
  int size = 0;

  private static <V> List<List<Entry<V>>> emptyBuckets(int capacity) {
    return Stream.generate(() -> (List<Entry<V>>) new ArrayList<Entry<V>>()).limit(capacity).toList();
  }

  // FNV-1a: basit ve iyi dağıtan bir metin hash'i (32 bit).
  private static int hash(String key) {
    int h = 0x811c9dc5;
    for (byte b : key.getBytes(StandardCharsets.UTF_8)) {
      h ^= b & 0xff;
      h *= 0x01000193;
    }
    return h;
  }

  private List<Entry<V>> bucketOf(String key) {
    // hash negatif olabilir; % negatif index verirdi, floorMod vermez
    return buckets.get(Math.floorMod(hash(key), buckets.size()));
  }

  private Entry<V> find(String key) {
    for (Entry<V> e : bucketOf(key)) if (e.key.equals(key)) return e;
    return null;
  }

  // Ortalama O(1)
  void set(String key, V value) {
    Entry<V> entry = find(key);
    if (entry != null) {
      entry.value = value; // key varsa değeri güncelle
      return;
    }
    bucketOf(key).add(new Entry<>(key, value));
    size++;
    if (size > 0.75 * buckets.size()) rehash();
  }

  // Ortalama O(1)
  V get(String key) {
    Entry<V> entry = find(key);
    return entry == null ? null : entry.value;
  }

  // Ortalama O(1)
  boolean delete(String key) {
    boolean removed = bucketOf(key).removeIf(e -> e.key.equals(key));
    if (removed) size--;
    return removed;
  }

  // İki katına büyü ve her key'i yeni yuva sayısına göre yeniden yerleştir.
  private void rehash() {
    var old = buckets;
    buckets = emptyBuckets(old.size() * 2);
    for (var bucket : old) for (Entry<V> e : bucket) bucketOf(e.key).add(e);
  }

  int capacity() {
    return buckets.size();
  }
}

// Hash table ile Two Sum: O(n).
int[] twoSum(int[] nums, int target) {
  var seen = new HashMap<Integer, Integer>(); // değer → index
  for (int i = 0; i < nums.length; i++) {
    Integer j = seen.get(target - nums[i]);
    if (j != null) return new int[] {j, i};
    seen.put(nums[i], i);
  }
  return null;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var t = new HashTable<Integer>();
  t.set("elma", 3);
  t.set("armut", 5);
  t.set("kiraz", 8);
  t.set("elma", 4); // güncelleme, yeni eleman değil
  check(t.size == 3);
  check(t.get("elma") == 4);
  check(t.get("muz") == null);
  check(t.capacity() == 4); // 3/4 = 0,75: eşik aşılmadı
  t.set("üzüm", 2);
  check(t.capacity() == 8); // 4/4 > 0,75: iki katına büyüdü
  check(t.delete("armut"));
  check(t.get("armut") == null);
  for (int i = 0; i < 1000; i++) t.set("k" + i, i);
  for (int i = 0; i < 1000; i++) check(t.get("k" + i) == i);
  check(t.size == 1003);

  check(Arrays.equals(twoSum(new int[] {2, 7, 11, 15}, 9), new int[] {0, 1}));
  check(Arrays.equals(twoSum(new int[] {3, 2, 4}, 6), new int[] {1, 2}));
  check(twoSum(new int[] {1, 2}, 7) == null);
  IO.println("tamam");
}
