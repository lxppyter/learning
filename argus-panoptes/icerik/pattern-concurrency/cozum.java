class Seats {
  private final Map<Integer, String> owners = new HashMap<>();

  // Koltuk boşsa satar. Bakmak ve yazmak aynı lock'un içinde
  synchronized boolean book(int seat, String person) {
    if (owners.containsKey(seat)) return false;
    owners.put(seat, person);
    return true;
  }
}

// Doluyken koyanı, boşken alanı bekleten queue. Hazırı: ArrayBlockingQueue
class BoundedQueue<T> {
  private final Deque<T> items = new ArrayDeque<>();
  private final int capacity;
  private int peak = 0; // en kalabalık an

  BoundedQueue(int capacity) {
    this.capacity = capacity;
  }

  synchronized void put(T item) throws InterruptedException {
    while (items.size() == capacity) wait(); // lock'u bırakıp uyur
    items.addLast(item);
    peak = Math.max(peak, items.size());
    notifyAll();
  }

  synchronized T take() throws InterruptedException {
    while (items.isEmpty()) wait(); // uyanınca yeniden bak
    T item = items.removeFirst();
    notifyAll();
    return item;
  }

  synchronized int peak() {
    return peak;
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() throws Exception {
  // 8 kişi aynı 100 koltuğu almaya çalışıyor: her koltuk bir kez satılmalı
  var seats = new Seats();
  var sold = new AtomicInteger();
  try (var pool = Executors.newVirtualThreadPerTaskExecutor()) { // kapanırken hepsini bekler
    for (int p = 0; p < 8; p++) {
      String person = "kişi " + p;
      pool.submit(() -> {
        for (int seat = 0; seat < 100; seat++) if (seats.book(seat, person)) sold.incrementAndGet();
      });
    }
  }
  check(sold.get() == 100);

  // 3 producer 1'den 1000'e kadar koyuyor, 2 consumer alıyor
  var queue = new BoundedQueue<Integer>(5);
  var total = new AtomicInteger();
  try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {
    for (int p = 0; p < 3; p++) {
      pool.submit(() -> {
        for (int i = 1; i <= 1000; i++) queue.put(i);
        return null;
      });
    }
    for (int c = 0; c < 2; c++) {
      pool.submit(() -> {
        for (int i = 0; i < 1500; i++) total.addAndGet(queue.take());
        return null;
      });
    }
  }
  check(total.get() == 3 * 500_500);
  check(queue.peak() <= 5);
  IO.println("tamam");
}
