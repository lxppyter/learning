// Ring buffer queue: elemanlar yerinde kalır, baş ilerler.
static class Queue<T> {
  private Object[] buf; // Java'da T[] doğrudan oluşturulamaz
  private int head = 0;
  private int count = 0;

  Queue(int capacity) {
    buf = new Object[capacity];
  }

  int size() {
    return count;
  }

  // O(1) ortalama
  void enqueue(T x) {
    if (count == buf.length) grow();
    buf[(head + count) % buf.length] = x;
    count++;
  }

  // O(1)
  T dequeue() {
    if (count == 0) return null;
    T x = peek();
    buf[head] = null; // referansı bırak ki garbage collector toplasın
    head = (head + 1) % buf.length;
    count--;
    return x;
  }

  @SuppressWarnings("unchecked")
  T peek() {
    return count == 0 ? null : (T) buf[head];
  }

  // Elemanları head'den başlayarak sırayla yeni array'in başına kopyalar.
  private void grow() {
    var bigger = new Object[buf.length * 2];
    for (int i = 0; i < count; i++) bigger[i] = buf[(head + i) % buf.length];
    buf = bigger;
    head = 0;
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var q = new Queue<String>(4);
  q.enqueue("A");
  q.enqueue("B");
  q.enqueue("C");
  check(q.dequeue().equals("A"));
  q.enqueue("D");
  q.enqueue("E"); // halka başa döner
  check(q.dequeue().equals("B"));
  q.enqueue("F");
  q.enqueue("G"); // dolu: büyür, sıra korunmalı
  check(q.size() == 5);
  var order = new StringBuilder();
  while (q.size() > 0) order.append(q.dequeue());
  check(order.toString().equals("CDEFG"));
  check(q.dequeue() == null);

  var big = new Queue<Integer>(1);
  for (int i = 0; i < 1000; i++) big.enqueue(i);
  for (int i = 0; i < 1000; i++) check(big.dequeue() == i);
  IO.println("tamam");
}
