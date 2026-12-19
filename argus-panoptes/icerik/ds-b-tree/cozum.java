static class Node {
  final List<Integer> keys = new ArrayList<>();
  final List<Node> children = new ArrayList<>(); // leaf'te boş

  boolean isLeaf() {
    return children.isEmpty();
  }

  // Key'den küçük olmayan ilk konum (binary search).
  int position(int key) {
    int i = Collections.binarySearch(keys, key);
    return i >= 0 ? i : -i - 1; // bulamazsa -(yer) - 1 döndürür
  }
}

// Minimum degree t: her node'da (root hariç) t-1 ile 2t-1 arası key.
// Ekleme ve arama var; silme, node birleştirme gerektirdiği için burada yok.
static class BTree {
  Node root = new Node();
  private final int t;

  BTree(int t) {
    this.t = t;
  }

  // O(log n); okunan node sayısı tree'nin yüksekliği kadar.
  boolean has(int key) {
    Node n = root;
    while (true) {
      int i = n.position(key);
      if (i < n.keys.size() && n.keys.get(i) == key) return true;
      if (n.isLeaf()) return false;
      n = n.children.get(i);
    }
  }

  // Dolu olan i'inci child'ı böler: ortadaki key yukarı çıkar.
  private void splitChild(Node parent, int i) {
    Node left = parent.children.get(i);
    var right = new Node();
    moveTail(left.keys, right.keys, t); // sağ yarı
    int middle = left.keys.removeLast();
    if (!left.isLeaf()) moveTail(left.children, right.children, t);
    parent.keys.add(i, middle);
    parent.children.add(i + 1, right);
  }

  // from listesinin start'tan sonrasını to listesine taşır.
  private static <E> void moveTail(List<E> from, List<E> to, int start) {
    var tail = from.subList(start, from.size());
    to.addAll(tail);
    tail.clear(); // subList bir görünümdür: from'dan da siler
  }

  boolean insert(int key) {
    if (has(key)) return false;
    int full = 2 * t - 1;
    if (root.keys.size() == full) {
      var newRoot = new Node(); // tree yalnızca buradan uzar
      newRoot.children.add(root);
      root = newRoot;
      splitChild(newRoot, 0);
    }
    Node n = root;
    while (!n.isLeaf()) {
      int i = n.position(key);
      if (n.children.get(i).keys.size() == full) {
        splitChild(n, i); // inmeden önce yer aç
        if (key > n.keys.get(i)) i++;
      }
      n = n.children.get(i);
    }
    n.keys.add(n.position(key), key);
    return true;
  }

  // Sıralı gezinme.
  List<Integer> keys() {
    var out = new ArrayList<Integer>();
    collect(root, out);
    return out;
  }

  private void collect(Node n, List<Integer> out) {
    for (int i = 0; i <= n.keys.size(); i++) {
      if (!n.isLeaf()) collect(n.children.get(i), out);
      if (i < n.keys.size()) out.add(n.keys.get(i));
    }
  }

  int height() {
    int h = 1;
    for (Node n = root; !n.isLeaf(); n = n.children.getFirst()) h++;
    return h;
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

// Bütün leaf'ler aynı derinlikte mi ve key sayıları kurala uyuyor mu?
boolean isValid(Node n, int t, int depth, boolean isRoot) {
  if (n.keys.size() > 2 * t - 1 || (!isRoot && n.keys.size() < t - 1)) return false;
  if (n.isLeaf()) return depth == 1;
  return n.children.size() == n.keys.size() + 1
      && n.children.stream().allMatch(c -> isValid(c, t, depth - 1, false));
}

void main() {
  var b = new BTree(2);
  for (int k : new int[] {10, 20, 5, 6, 12, 30, 7, 17}) b.insert(k);
  check(b.keys().equals(List.of(5, 6, 7, 10, 12, 17, 20, 30)));
  check(b.has(12));
  check(!b.has(13));
  check(!b.insert(12)); // tekrar yok

  var range = IntStream.range(0, 5000).boxed().toList();
  for (int t : new int[] {2, 3, 50}) {
    var big = new BTree(t);
    for (int i : range) big.insert(i * 7919 % 5000); // karışık sıra
    check(isValid(big.root, t, big.height(), true));
    check(big.keys().equals(range));
  }
  var wide = new BTree(50);
  for (int i : range) wide.insert(i);
  check(wide.height() <= 3); // geniş node, alçak tree
  IO.println("tamam");
}
