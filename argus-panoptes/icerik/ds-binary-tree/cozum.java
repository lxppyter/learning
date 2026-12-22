class Node {
  int val;
  Node left, right;

  Node(int val) {
    this.val = val;
  }
}

// Seviye seviye yazılmış array'den tree kurar: 1, 2, 3, null, 4.
Node fromLevelOrder(Integer... values) {
  if (values.length == 0 || values[0] == null) return null;
  var root = new Node(values[0]);
  var queue = new ArrayDeque<Node>(List.of(root));
  for (int i = 1; i < values.length; i += 2) {
    Node node = queue.remove();
    if (values[i] != null) queue.add(node.left = new Node(values[i]));
    if (i + 1 < values.length && values[i + 1] != null) queue.add(node.right = new Node(values[i + 1]));
  }
  return root;
}

// O(n): her node bir kez.
int size(Node t) {
  return t == null ? 0 : 1 + size(t.left) + size(t.right);
}

// Root'tan en uzak leaf'e kadar node sayısı. Boş tree 0.
int height(Node t) {
  return t == null ? 0 : 1 + Math.max(height(t.left), height(t.right));
}

int countLeaves(Node t) {
  if (t == null) return 0;
  if (t.left == null && t.right == null) return 1;
  return countLeaves(t.left) + countLeaves(t.right);
}

// Tree'yi yerinde aynalar: her node'da sol ve sağ yer değiştirir.
Node mirror(Node t) {
  if (t == null) return null;
  Node left = t.left;
  t.left = mirror(t.right);
  t.right = mirror(left);
  return t;
}

// Test için: tree'yi tekrar seviye seviye listeye çevirir, sondaki null'ları atar.
List<Integer> toLevelOrder(Node root) {
  var out = new ArrayList<Integer>();
  var queue = new LinkedList<Node>(); // ArrayDeque null kabul etmez
  queue.add(root);
  while (!queue.isEmpty()) {
    Node n = queue.remove();
    out.add(n == null ? null : n.val);
    if (n == null) continue;
    queue.add(n.left);
    queue.add(n.right);
  }
  while (!out.isEmpty() && out.getLast() == null) out.removeLast();
  return out;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  Node t = fromLevelOrder(1, 2, 3, 4, 5, null, 6);
  check(size(t) == 6);
  check(height(t) == 3);
  check(countLeaves(t) == 3);
  check(toLevelOrder(mirror(t)).equals(Arrays.asList(1, 3, 2, 6, null, 5, 4)));

  Node chain = fromLevelOrder(1, null, 2, null, 3);
  check(height(chain) == 3);
  check(size(null) == 0);
  check(height(null) == 0);
  IO.println("tamam");
}
