static class Node<T> {
  final T value;
  Node<T> prev, next;

  Node(T value) {
    this.value = value;
  }
}

// İki sentinel node'lu doubly linked list: head ve tail hiçbir değer taşımaz.
static class DoublyLinkedList<T> {
  private final Node<T> head = new Node<>(null);
  private final Node<T> tail = new Node<>(null);
  int size = 0;

  DoublyLinkedList() {
    head.next = tail;
    tail.prev = head;
  }

  // a ile a.next arasına ekler. Önce yeni node'un okları, sonra neighbor'lar.
  private Node<T> insertAfter(Node<T> a, T value) {
    var x = new Node<>(value);
    Node<T> b = a.next;
    x.prev = a;
    x.next = b;
    a.next = x;
    b.prev = x;
    size++;
    return x;
  }

  Node<T> pushFront(T value) {
    return insertAfter(head, value);
  }

  Node<T> pushBack(T value) {
    return insertAfter(tail.prev, value);
  }

  // O(1): node öncekini bildiği için yürümeye gerek yok.
  T remove(Node<T> x) {
    x.prev.next = x.next;
    x.next.prev = x.prev;
    x.prev = x.next = x; // iki kez çıkarılmaya karşı bağları temizle
    size--;
    return x.value;
  }

  T popFront() {
    return size == 0 ? null : remove(head.next);
  }

  T popBack() {
    return size == 0 ? null : remove(tail.prev);
  }

  List<T> toList() {
    var out = new ArrayList<T>();
    for (Node<T> n = head.next; n != tail; n = n.next) out.add(n.value);
    return out;
  }

  List<T> toListReversed() {
    var out = new ArrayList<T>();
    for (Node<T> n = tail.prev; n != head; n = n.prev) out.add(n.value);
    return out;
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var list = new DoublyLinkedList<String>();
  list.pushBack("B");
  Node<String> c = list.pushBack("C");
  list.pushFront("A");
  check(list.toList().equals(List.of("A", "B", "C")));
  check(list.toListReversed().equals(List.of("C", "B", "A"))); // geri yön de sağlam mı?

  check(list.remove(c).equals("C")); // elimizdeki node'u O(1)'de çıkar
  check(list.toList().equals(List.of("A", "B")));
  check(list.toListReversed().equals(List.of("B", "A")));

  check(list.popBack().equals("B"));
  check(list.popFront().equals("A"));
  check(list.popFront() == null);
  check(list.size == 0);
  check(list.toList().isEmpty());
  IO.println("tamam");
}
