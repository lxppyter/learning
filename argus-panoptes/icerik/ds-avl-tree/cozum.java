class Node {
  int val;
  int height = 1; // saklanmazsa her denge kontrolü O(n) olurdu
  Node left, right;

  Node(int val) {
    this.val = val;
  }
}

int h(Node n) {
  return n == null ? 0 : n.height;
}

int balance(Node n) {
  return h(n.left) - h(n.right);
}

void update(Node n) {
  n.height = 1 + Math.max(h(n.left), h(n.right));
}

// y'nin sol child'ı x yukarı çıkar. Yeni root'u döndürür.
Node rotateRight(Node y) {
  Node x = y.left;
  y.left = x.right; // arada kalan subtree
  x.right = y;
  update(y); // önce aşağı inen
  update(x); // sonra yukarı çıkan
  return x;
}

Node rotateLeft(Node x) {
  Node y = x.right;
  x.right = y.left;
  y.left = x;
  update(x);
  update(y);
  return y;
}

// Dört durumu düzeltir ve subtree'nin yeni root'unu döndürür.
Node rebalance(Node n) {
  update(n);
  if (balance(n) > 1) {
    if (balance(n.left) < 0) n.left = rotateLeft(n.left); // Sol-Sağ: önce düzleştir
    return rotateRight(n);
  }
  if (balance(n) < -1) {
    if (balance(n.right) > 0) n.right = rotateRight(n.right); // Sağ-Sol
    return rotateLeft(n);
  }
  return n;
}

// O(log n)
Node insert(Node n, int val) {
  if (n == null) return new Node(val);
  if (val < n.val) n.left = insert(n.left, val);
  else if (val > n.val) n.right = insert(n.right, val);
  return rebalance(n);
}

// O(log n)
Node remove(Node n, int val) {
  if (n == null) return null;
  if (val < n.val) {
    n.left = remove(n.left, val);
  } else if (val > n.val) {
    n.right = remove(n.right, val);
  } else {
    if (n.left == null) return n.right;
    if (n.right == null) return n.left;
    Node succ = n.right;
    while (succ.left != null) succ = succ.left;
    n.val = succ.val;
    n.right = remove(n.right, succ.val);
  }
  return rebalance(n);
}

void inorder(Node n, List<Integer> out) {
  if (n == null) return;
  inorder(n.left, out);
  out.add(n.val);
  inorder(n.right, out);
}

boolean isBalanced(Node n) {
  return n == null || (Math.abs(balance(n)) <= 1 && isBalanced(n.left) && isBalanced(n.right));
}

// --- deneme: dersteki tablo ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  Node root = null;
  for (int v : new int[] {10, 20, 30, 40, 50, 25}) root = insert(root, v);
  check(root.val == 30);
  check(root.height == 3);
  var items = new ArrayList<Integer>();
  inorder(root, items);
  check(items.equals(List.of(10, 20, 25, 30, 40, 50)));

  Node zigzag = null;
  for (int v : new int[] {30, 10, 20}) zigzag = insert(zigzag, v);
  check(zigzag.val == 20);

  Node big = null;
  for (int i = 1; i <= 1000; i++) big = insert(big, i); // sıralı girdi
  check(h(big) <= 14); // 1,44 × log2(1000)
  for (int i = 1; i <= 1000; i += 2) {
    big = remove(big, i);
    check(isBalanced(big));
  }
  items.clear();
  inorder(big, items);
  check(items.size() == 500);
  IO.println("tamam");
}
