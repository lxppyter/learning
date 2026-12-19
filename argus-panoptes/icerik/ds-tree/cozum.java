static class Node {
  int val;
  Node left, right;

  Node(int val) {
    this.val = val;
  }
}

// Tekrar eden değerleri kabul etmeyen binary search tree.
static class BST {
  Node root;

  // O(h): her adımda bir subtree elenir.
  boolean has(int val) {
    Node n = root;
    while (n != null && n.val != val) n = val < n.val ? n.left : n.right;
    return n != null;
  }

  // O(h): aramayı yap, düştüğün boş yere koy.
  void insert(int val) {
    root = insert(root, val);
  }

  private Node insert(Node n, int val) {
    if (n == null) return new Node(val);
    if (val < n.val) n.left = insert(n.left, val);
    else if (val > n.val) n.right = insert(n.right, val);
    return n;
  }

  // O(h): leaf, tek child ve iki child durumları.
  void delete(int val) {
    root = delete(root, val);
  }

  private Node delete(Node n, int val) {
    if (n == null) return null;
    if (val < n.val) {
      n.left = delete(n.left, val);
    } else if (val > n.val) {
      n.right = delete(n.right, val);
    } else {
      if (n.left == null) return n.right; // leaf ya da yalnız sağ child
      if (n.right == null) return n.left; // yalnız sol child
      Node succ = n.right; // iki child: sağ subtree'nin en küçüğü
      while (succ.left != null) succ = succ.left;
      n.val = succ.val;
      n.right = delete(n.right, succ.val);
    }
    return n;
  }

  // Inorder: sol, kendim, sağ → küçükten büyüğe.
  List<Integer> inorder() {
    var out = new ArrayList<Integer>();
    walk(root, out);
    return out;
  }

  private void walk(Node n, List<Integer> out) {
    if (n == null) return;
    walk(n.left, out);
    out.add(n.val);
    walk(n.right, out);
  }

  int height() {
    return height(root);
  }

  private int height(Node n) {
    return n == null ? 0 : 1 + Math.max(height(n.left), height(n.right));
  }
}

// Sınırları aşağı taşıyarak doğrular: her node atalarından gelen aralıkta olmalı.
// long: int'in en küçük ve en büyük değeri de geçerli birer eleman.
boolean isValidBST(Node n, long lo, long hi) {
  if (n == null) return true;
  if (n.val <= lo || n.val >= hi) return false;
  return isValidBST(n.left, lo, n.val) && isValidBST(n.right, n.val, hi);
}

boolean isValidBST(Node root) {
  return isValidBST(root, Long.MIN_VALUE, Long.MAX_VALUE);
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var t = new BST();
  for (int v : new int[] {8, 3, 10, 1, 6, 14, 4, 7, 13}) t.insert(v);
  check(t.inorder().equals(List.of(1, 3, 4, 6, 7, 8, 10, 13, 14)));
  check(t.has(7));
  check(!t.has(5));
  check(isValidBST(t.root));

  t.delete(3); // iki child: yerine 4 geçer
  check(t.root.left.val == 4);
  t.delete(14); // tek child
  t.delete(1); // leaf
  check(t.inorder().equals(List.of(4, 6, 7, 8, 10, 13)));
  check(isValidBST(t.root));

  // Yalnızca child'lara bakan doğrulama bunu kaçırır: 4, 5'in sağ subtree'sinde ama 5'ten küçük.
  var bad = new Node(5);
  bad.right = new Node(6);
  bad.right.left = new Node(4);
  check(!isValidBST(bad));

  var sorted = new BST();
  for (int i = 1; i <= 5; i++) sorted.insert(i);
  check(sorted.height() == 5); // sıralı girdi: zincir
  IO.println("tamam");
}
