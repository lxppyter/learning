#include <algorithm>
#include <cassert>
#include <limits>
#include <memory>
#include <print>
#include <utility>
#include <vector>

struct Node {
  int val;
  std::unique_ptr<Node> left, right;
};

// Tekrar eden değerleri kabul etmeyen binary search tree.
class BST {
  using Link = std::unique_ptr<Node>;

  // val'in durduğu ya da duracağı oku bulur. O(h): her adımda bir subtree elenir.
  Link& find(Link& from, int val) {
    Link* link = &from;
    while (*link && (*link)->val != val) link = val < (*link)->val ? &(*link)->left : &(*link)->right;
    return *link;
  }

  static void walk(const Link& n, std::vector<int>& out) {
    if (!n) return;
    walk(n->left, out);
    out.push_back(n->val);
    walk(n->right, out);
  }

  static int heightOf(const Link& n) {
    return n ? 1 + std::max(heightOf(n->left), heightOf(n->right)) : 0;
  }

public:
  Link root;

  bool has(int val) { return find(root, val) != nullptr; }

  // O(h): aramayı yap, düştüğün boş yere koy.
  void insert(int val) {
    Link& place = find(root, val);
    if (!place) place = std::make_unique<Node>(val);
  }

  // O(h): leaf, tek child ve iki child durumları.
  void remove(int val) {
    Link* link = &find(root, val);
    if (!*link) return;
    if ((*link)->left && (*link)->right) { // iki child: sağ subtree'nin en küçüğü yerine geçer
      Link* succ = &(*link)->right;
      while ((*succ)->left) succ = &(*succ)->left;
      (*link)->val = (*succ)->val;
      link = succ; // artık silinecek olan o; en çok bir child'ı var
    }
    Link child = std::move((*link)->left ? (*link)->left : (*link)->right);
    *link = std::move(child);
  }

  // Inorder: sol, kendim, sağ → küçükten büyüğe.
  std::vector<int> inorder() const {
    std::vector<int> out;
    walk(root, out);
    return out;
  }

  int height() const { return heightOf(root); }
};

// Sınırları aşağı taşıyarak doğrular: her node atalarından gelen aralıkta olmalı.
// long long: int'in en küçük ve en büyük değeri de geçerli birer eleman.
bool isValidBST(const Node* n, long long lo = std::numeric_limits<long long>::min(),
                long long hi = std::numeric_limits<long long>::max()) {
  if (!n) return true;
  if (n->val <= lo || n->val >= hi) return false;
  return isValidBST(n->left.get(), lo, n->val) && isValidBST(n->right.get(), n->val, hi);
}

// --- deneme ---
int main() {
  BST t;
  for (int v : {8, 3, 10, 1, 6, 14, 4, 7, 13}) t.insert(v);
  assert((t.inorder() == std::vector{1, 3, 4, 6, 7, 8, 10, 13, 14}));
  assert(t.has(7));
  assert(!t.has(5));
  assert(isValidBST(t.root.get()));

  t.remove(3); // iki child: yerine 4 geçer
  assert(t.root->left->val == 4);
  t.remove(14); // tek child
  t.remove(1);  // leaf
  assert((t.inorder() == std::vector{4, 6, 7, 8, 10, 13}));
  assert(isValidBST(t.root.get()));

  // Yalnızca child'lara bakan doğrulama bunu kaçırır: 4, 5'in sağ subtree'sinde ama 5'ten küçük.
  Node bad{5, nullptr, std::make_unique<Node>(6, std::make_unique<Node>(4))};
  assert(!isValidBST(&bad));

  BST sorted;
  for (int i = 1; i <= 5; i++) sorted.insert(i);
  assert(sorted.height() == 5); // sıralı girdi: zincir
  std::println("tamam");
}
