static final int MAX_LEVEL = 16;

static class Node {
  final int val;
  final Node[] next; // next[k]: k'inci kattaki sağ neighbor

  Node(int val, int levels) {
    this.val = val;
    next = new Node[levels];
  }
}

static class SkipList {
  private final Node head = new Node(Integer.MIN_VALUE, MAX_LEVEL);
  private final Random random = new Random(42); // sabit tohum: her çalıştırmada aynı yapı
  private int levels = 1;

  // Her katta val'den küçük olan son node'u bulur. Ortalama O(log n).
  private Node[] findPrev(int val) {
    var update = new Node[MAX_LEVEL];
    Arrays.fill(update, head);
    Node n = head;
    for (int k = levels - 1; k >= 0; k--) {
      while (n.next[k] != null && n.next[k].val < val) n = n.next[k];
      update[k] = n; // bu kattan aşağı iniyoruz
    }
    return update;
  }

  boolean has(int val) {
    Node n = findPrev(val)[0].next[0];
    return n != null && n.val == val;
  }

  boolean insert(int val) {
    if (has(val)) return false;
    Node[] update = findPrev(val);
    int height = 1;
    while (height < MAX_LEVEL && random.nextBoolean()) height++; // yazı gelene kadar yukarı
    levels = Math.max(levels, height);
    var node = new Node(val, height);
    for (int k = 0; k < height; k++) {
      node.next[k] = update[k].next[k];
      update[k].next[k] = node;
    }
    return true;
  }

  boolean remove(int val) {
    Node[] update = findPrev(val);
    Node node = update[0].next[0];
    if (node == null || node.val != val) return false;
    for (int k = 0; k < node.next.length; k++) update[k].next[k] = node.next[k];
    while (levels > 1 && head.next[levels - 1] == null) levels--;
    return true;
  }

  // lo ≤ değer ≤ hi: başlangıcı bul, kat 0'da sağa yürü. O(log n + k)
  List<Integer> range(int lo, int hi) {
    var out = new ArrayList<Integer>();
    for (Node n = findPrev(lo)[0].next[0]; n != null && n.val <= hi; n = n.next[0]) out.add(n.val);
    return out;
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var s = new SkipList();
  for (int v : new int[] {17, 3, 25, 9, 6, 26, 12, 19}) s.insert(v);
  check(s.range(0, 100).equals(List.of(3, 6, 9, 12, 17, 19, 25, 26)));
  check(s.has(19));
  check(!s.has(20));
  check(!s.insert(19)); // tekrar yok
  check(s.range(9, 19).equals(List.of(9, 12, 17, 19)));
  check(s.remove(17));
  check(!s.remove(17));
  check(s.range(9, 19).equals(List.of(9, 12, 19)));

  var big = new SkipList();
  for (int i = 0; i < 10_000; i++) big.insert(i); // sıralı girdi sorun değil
  for (int i = 0; i < 10_000; i += 2) check(big.remove(i));
  check(big.range(0, 10_000).size() == 5000);
  check(big.has(4001) && !big.has(4000));
  IO.println("tamam");
}
