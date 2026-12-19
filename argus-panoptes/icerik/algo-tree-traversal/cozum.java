record Node(int val, Node left, Node right) {
  Node(int val) {
    this(val, null, null);
  }
}

void preorder(Node n, List<Integer> out) {
  if (n == null) return;
  out.add(n.val());
  preorder(n.left(), out);
  preorder(n.right(), out);
}

void inorder(Node n, List<Integer> out) {
  if (n == null) return;
  inorder(n.left(), out);
  out.add(n.val());
  inorder(n.right(), out);
}

void postorder(Node n, List<Integer> out) {
  if (n == null) return;
  postorder(n.left(), out);
  postorder(n.right(), out);
  out.add(n.val());
}

// Recursion yok: çok derin tree'de de çalışır.
List<Integer> inorderIterative(Node root) {
  var out = new ArrayList<Integer>();
  var stack = new ArrayDeque<Node>();
  Node n = root;
  while (n != null || !stack.isEmpty()) {
    while (n != null) {
      stack.push(n); // gidebildiğin kadar sola
      n = n.left();
    }
    Node top = stack.pop();
    out.add(top.val());
    n = top.right();
  }
  return out;
}

// Katları ayrı ayrı döndürür.
List<List<Integer>> levelOrder(Node root) {
  var levels = new ArrayList<List<Integer>>();
  var queue = new ArrayDeque<Node>();
  if (root != null) queue.add(root);
  while (!queue.isEmpty()) {
    var level = new ArrayList<Integer>();
    for (int left = queue.size(); left > 0; left--) { // kuyruktakiler tam bir kat
      Node n = queue.remove();
      level.add(n.val());
      if (n.left() != null) queue.add(n.left());
      if (n.right() != null) queue.add(n.right());
    }
    levels.add(level);
  }
  return levels;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var root = new Node(4,
      new Node(2, new Node(1), new Node(3)),
      new Node(6, new Node(5), new Node(7)));
  List<Integer> pre = new ArrayList<>(), in = new ArrayList<>(), post = new ArrayList<>();
  preorder(root, pre);
  inorder(root, in);
  postorder(root, post);
  check(pre.equals(List.of(4, 2, 1, 3, 6, 5, 7)));
  check(in.equals(List.of(1, 2, 3, 4, 5, 6, 7)));
  check(post.equals(List.of(1, 3, 2, 5, 7, 6, 4)));
  check(inorderIterative(root).equals(in));
  check(levelOrder(root).equals(List.of(List.of(4), List.of(2, 6), List.of(1, 3, 5, 7))));
  check(levelOrder(null).isEmpty());
  check(inorderIterative(null).isEmpty());

  // 100.000 derinlikte zincir: recursion taşardı, döngü taşmaz.
  Node chain = null;
  for (int i = 100_000; i > 0; i--) chain = new Node(i, null, chain);
  check(inorderIterative(chain).size() == 100_000);
  IO.println("tamam");
}
