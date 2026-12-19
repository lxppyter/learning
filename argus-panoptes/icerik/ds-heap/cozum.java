// Liste tabanlı min-heap. i'nin child'ları 2i+1 ve 2i+2, parent'ı (i-1)/2.
static class MinHeap {
  private final List<Integer> a;

  // Verilen elemanlardan O(n)'de heap kurar (heapify).
  MinHeap(Integer... items) {
    a = new ArrayList<>(List.of(items));
    for (int i = a.size() / 2 - 1; i >= 0; i--) siftDown(i);
  }

  int size() {
    return a.size();
  }

  // O(1)
  Integer peek() {
    return a.isEmpty() ? null : a.getFirst();
  }

  // O(log n): sona koy, parent'ından küçük olduğu sürece yukarı kaydır.
  void push(int x) {
    a.add(x);
    for (int i = a.size() - 1; i > 0; ) {
      int p = (i - 1) / 2;
      if (a.get(p) <= a.get(i)) break;
      Collections.swap(a, p, i);
      i = p;
    }
  }

  // O(log n): root'u al, son elemanı root'a taşı, aşağı kaydır.
  Integer pop() {
    if (a.isEmpty()) return null;
    Collections.swap(a, 0, a.size() - 1);
    int top = a.removeLast();
    siftDown(0);
    return top;
  }

  // Child'larının küçüğünden büyük olduğu sürece onunla yer değiştir.
  private void siftDown(int i) {
    while (true) {
      int smallest = i;
      for (int c = 2 * i + 1; c <= 2 * i + 2; c++) {
        if (c < a.size() && a.get(c) < a.get(smallest)) smallest = c;
      }
      if (smallest == i) return;
      Collections.swap(a, i, smallest);
      i = smallest;
    }
  }

  List<Integer> toList() {
    return List.copyOf(a);
  }
}

// En büyük k sayı: k boyutlu min-heap, O(n log k).
List<Integer> topK(List<Integer> nums, int k) {
  var h = new MinHeap();
  for (int x : nums) {
    h.push(x);
    if (h.size() > k) h.pop();
  }
  var out = new ArrayList<Integer>();
  while (h.size() > 0) out.add(h.pop());
  return out.reversed();
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var h = new MinHeap();
  for (int x : new int[] {5, 3, 8, 1}) h.push(x);
  check(h.toList().equals(List.of(1, 3, 8, 5))); // dersteki soru
  check(h.peek() == 1);

  var built = new MinHeap(9, 4, 7, 1, 8, 2, 6);
  var drained = new ArrayList<Integer>();
  while (built.size() > 0) drained.add(built.pop());
  check(drained.equals(List.of(1, 2, 4, 6, 7, 8, 9)));
  check(built.pop() == null);

  check(topK(List.of(3, 1, 9, 4, 7, 2, 8), 3).equals(List.of(9, 8, 7)));
  IO.println("tamam");
}
