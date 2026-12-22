static class Node<T> {
  final T value;
  Node<T> next;

  Node(T value, Node<T> next) {
    this.value = value;
    this.next = next;
  }
}

// Tek yönlü linked list. tail'i tuttuğumuz için sona ekleme de O(1).
static class LinkedList<T> {
  Node<T> head, tail;
  int size = 0;

  // O(1)
  void pushFront(T value) {
    head = new Node<>(value, head);
    if (tail == null) tail = head;
    size++;
  }

  // O(1)
  void pushBack(T value) {
    var node = new Node<>(value, null);
    if (tail == null) head = node;
    else tail.next = node;
    tail = node;
    size++;
  }

  // O(1)
  T popFront() {
    if (head == null) return null;
    T value = head.value;
    head = head.next;
    if (head == null) tail = null;
    size--;
    return value;
  }

  // O(n): değeri bulmak için baştan yürür.
  boolean remove(T value) {
    // Sahte başlangıç node'u: baştaki node'u ayrı ele almamak için.
    var dummy = new Node<T>(null, head);
    Node<T> prev = dummy;
    while (prev.next != null && !prev.next.value.equals(value)) prev = prev.next;
    if (prev.next == null) return false;
    if (prev.next == tail) tail = prev == dummy ? null : prev;
    prev.next = prev.next.next;
    head = dummy.next;
    size--;
    return true;
  }

  // O(n) zaman, O(1) alan: her okun yönünü çevirir.
  void reverse() {
    Node<T> prev = null;
    Node<T> cur = head;
    tail = head;
    while (cur != null) {
      Node<T> next = cur.next; // önce sakla, sonra çevir
      cur.next = prev;
      prev = cur;
      cur = next;
    }
    head = prev;
  }

  List<T> toList() {
    var out = new ArrayList<T>();
    for (Node<T> n = head; n != null; n = n.next) out.add(n.value);
    return out;
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var list = new LinkedList<Integer>();
  list.pushBack(2);
  list.pushBack(3);
  list.pushFront(1);
  check(list.toList().equals(List.of(1, 2, 3)));

  list.reverse();
  check(list.toList().equals(List.of(3, 2, 1)));
  check(list.tail.value == 1);

  check(list.remove(1)); // son node'u sil: tail güncellenmeli
  check(list.tail.value == 2);
  list.pushBack(9);
  check(list.toList().equals(List.of(3, 2, 9)));
  check(!list.remove(42));

  check(list.popFront() == 3);
  check(list.popFront() == 2);
  check(list.popFront() == 9);
  check(list.popFront() == null);
  check(list.tail == null);
  check(list.size == 0);
  IO.println("tamam");
}
