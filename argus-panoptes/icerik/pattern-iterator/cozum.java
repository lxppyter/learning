class Node {
  final int value;
  Node left, right;

  Node(int value) {
    this.value = value;
  }
}

Node insert(Node node, int value) {
  if (node == null) return new Node(value);
  if (value < node.value) node.left = insert(node.left, value);
  else if (value > node.value) node.right = insert(node.right, value);
  return node;
}

Node tree(int... values) {
  Node root = null;
  for (int value : values) root = insert(root, value);
  return root;
}

// Binary search tree'yi küçükten büyüğe, istendikçe verir.
// next ortalama O(1), bellek O(yükseklik)
class TreeIterator implements Iterator<Integer> {
  private final Deque<Node> stack = new ArrayDeque<>(); // sırasını bekleyenler, en küçüğü tepede

  TreeIterator(Node root) {
    pushLeft(root);
  }

  private void pushLeft(Node node) {
    for (; node != null; node = node.left) stack.push(node);
  }

  public boolean hasNext() {
    return !stack.isEmpty(); // yalnızca bakar, ilerletmez
  }

  public Integer next() {
    var node = stack.pop(); // bittiyse NoSuchElementException
    pushLeft(node.right);
    return node.value;
  }
}

// İki tree'de birden bulunan en küçük değer. Bulunca durur.
OptionalInt firstCommon(Node a, Node b) {
  var first = new TreeIterator(a);
  var second = new TreeIterator(b);
  if (!first.hasNext() || !second.hasNext()) return OptionalInt.empty();
  int x = first.next(), y = second.next();
  while (x != y) {
    var smaller = x < y ? first : second; // küçük olan ilerler
    if (!smaller.hasNext()) return OptionalInt.empty();
    if (x < y) x = smaller.next();
    else y = smaller.next();
  }
  return OptionalInt.of(x);
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var shop = tree(5, 2, 8, 1, 3, 9);
  var all = new ArrayList<Integer>();
  new TreeIterator(shop).forEachRemaining(all::add);
  check(all.equals(List.of(1, 2, 3, 5, 8, 9)));
  check(!new TreeIterator(null).hasNext());

  check(firstCommon(shop, tree(7, 4, 8, 10)).equals(OptionalInt.of(8)));
  check(firstCommon(shop, tree(4, 6)).isEmpty());
  check(firstCommon(shop, null).isEmpty());
  IO.println("tamam");
}
