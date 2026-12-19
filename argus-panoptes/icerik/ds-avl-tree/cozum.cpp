#include <algorithm>
#include <cassert>
#include <cstdlib>
#include <memory>
#include <print>
#include <utility>
#include <vector>

struct Node;
using Tree = std::unique_ptr<Node>; // boş tree: nullptr

struct Node {
  int val;
  int height = 1; // saklanmazsa her denge kontrolü O(n) olurdu
  Tree left, right;
};

int h(const Tree& n) { return n ? n->height : 0; }
int balance(const Tree& n) { return h(n->left) - h(n->right); }
void update(Node& n) { n.height = 1 + std::max(h(n.left), h(n.right)); }

// y'nin sol child'ı x yukarı çıkar. Yeni root'u döndürür.
Tree rotateRight(Tree y) {
  Tree x = std::move(y->left);
  y->left = std::move(x->right); // arada kalan subtree
  update(*y);                    // önce aşağı inen
  x->right = std::move(y);
  update(*x); // sonra yukarı çıkan
  return x;
}

Tree rotateLeft(Tree x) {
  Tree y = std::move(x->right);
  x->right = std::move(y->left);
  update(*x);
  y->left = std::move(x);
  update(*y);
  return y;
}

// Dört durumu düzeltir ve subtree'nin yeni root'unu döndürür.
Tree rebalance(Tree n) {
  update(*n);
  if (balance(n) > 1) {
    if (balance(n->left) < 0) n->left = rotateLeft(std::move(n->left)); // Sol-Sağ: önce düzleştir
    return rotateRight(std::move(n));
  }
  if (balance(n) < -1) {
    if (balance(n->right) > 0) n->right = rotateRight(std::move(n->right)); // Sağ-Sol
    return rotateLeft(std::move(n));
  }
  return n;
}

// O(log n)
Tree insert(Tree n, int val) {
  if (!n) return std::make_unique<Node>(val);
  if (val < n->val) n->left = insert(std::move(n->left), val);
  else if (val > n->val) n->right = insert(std::move(n->right), val);
  return rebalance(std::move(n));
}

// O(log n)
Tree remove(Tree n, int val) {
  if (!n) return nullptr;
  if (val < n->val) {
    n->left = remove(std::move(n->left), val);
  } else if (val > n->val) {
    n->right = remove(std::move(n->right), val);
  } else {
    if (!n->left) return std::move(n->right);
    if (!n->right) return std::move(n->left);
    const Node* succ = n->right.get();
    while (succ->left) succ = succ->left.get();
    n->val = succ->val;
    n->right = remove(std::move(n->right), n->val);
  }
  return rebalance(std::move(n));
}

void inorder(const Tree& n, std::vector<int>& out) {
  if (!n) return;
  inorder(n->left, out);
  out.push_back(n->val);
  inorder(n->right, out);
}

bool isBalanced(const Tree& n) {
  return !n || (std::abs(balance(n)) <= 1 && isBalanced(n->left) && isBalanced(n->right));
}

// --- deneme: dersteki tablo ---
int main() {
  Tree root;
  for (int v : {10, 20, 30, 40, 50, 25}) root = insert(std::move(root), v);
  assert(root->val == 30);
  assert(root->height == 3);
  std::vector<int> items;
  inorder(root, items);
  assert((items == std::vector<int>{10, 20, 25, 30, 40, 50}));

  Tree zigzag;
  for (int v : {30, 10, 20}) zigzag = insert(std::move(zigzag), v);
  assert(zigzag->val == 20);

  Tree big;
  for (int i = 1; i <= 1000; i++) big = insert(std::move(big), i); // sıralı girdi
  assert(h(big) <= 14); // 1,44 × log2(1000)
  for (int i = 1; i <= 1000; i += 2) {
    big = remove(std::move(big), i);
    assert(isBalanced(big));
  }
  items.clear();
  inorder(big, items);
  assert(items.size() == 500);
  std::println("tamam");
}
