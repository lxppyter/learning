static class Node<V> {
  final int key; // atarken map'ten silebilmek için
  V value;
  Node<V> prev, next;

  Node(int key, V value) {
    this.key = key;
    this.value = value;
  }
}

// Hash map (key → node) + sentinel'li doubly linked list (en yeni başta).
static class LRUCache<V> {
  private final Map<Integer, Node<V>> map = new HashMap<>();
  private final Node<V> head = new Node<>(-1, null);
  private final Node<V> tail = new Node<>(-1, null);
  private final int capacity;

  LRUCache(int capacity) {
    this.capacity = capacity;
    head.next = tail;
    tail.prev = head;
  }

  private void unlink(Node<V> n) {
    n.prev.next = n.next;
    n.next.prev = n.prev;
  }

  private void pushFront(Node<V> n) {
    n.prev = head;
    n.next = head.next;
    head.next.prev = n;
    head.next = n;
  }

  // O(1): bul ve en öne taşı. Okumak da kullanmaktır.
  V get(int key) {
    Node<V> n = map.get(key);
    if (n == null) return null;
    unlink(n);
    pushFront(n);
    return n.value;
  }

  // O(1): ekle ya da güncelle; yer yoksa sondakini at.
  void put(int key, V value) {
    if (capacity == 0) return;
    Node<V> existing = map.get(key);
    if (existing != null) {
      existing.value = value;
      unlink(existing);
      pushFront(existing);
      return;
    }
    var n = new Node<>(key, value);
    map.put(key, n);
    pushFront(n);
    if (map.size() > capacity) {
      Node<V> oldest = tail.prev;
      unlink(oldest);
      map.remove(oldest.key);
    }
  }

  List<Integer> keys() {
    var out = new ArrayList<Integer>();
    for (Node<V> n = head.next; n != tail; n = n.next) out.add(n.key);
    return out;
  }
}

// --- deneme: dersteki tablo ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var c = new LRUCache<String>(2);
  c.put(1, "A");
  c.put(2, "B");
  check(c.get(1).equals("A"));
  c.put(3, "C"); // 2 atılır
  check(c.get(2) == null);
  c.put(4, "D"); // 1 atılır
  check(c.get(1) == null);
  check(c.get(3).equals("C"));
  check(c.keys().equals(List.of(3, 4)));

  c.put(4, "D2"); // güncelleme: boyut artmaz
  check(c.keys().equals(List.of(4, 3)));
  check(c.get(4).equals("D2"));

  var zero = new LRUCache<Integer>(0);
  zero.put(1, 1);
  check(zero.get(1) == null);
  IO.println("tamam");
}
