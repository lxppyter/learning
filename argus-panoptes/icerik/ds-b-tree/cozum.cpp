#include <algorithm>
#include <cassert>
#include <memory>
#include <numeric>
#include <print>
#include <utility>
#include <vector>

using std::vector;

struct Node {
  vector<int> keys;
  vector<std::unique_ptr<Node>> children; // leaf'te boş
  bool isLeaf() const { return children.empty(); }
  // Key'den küçük olmayan ilk konum (binary search).
  int position(int key) const { return std::ranges::lower_bound(keys, key) - keys.begin(); }
};

// Minimum degree t: her node'da (root hariç) t-1 ile 2t-1 arası key.
// Ekleme ve arama var; silme, node birleştirme gerektirdiği için burada yok.
class BTree {
  size_t t;

  // Dolu olan i'inci child'ı böler: ortadaki key yukarı çıkar.
  void splitChild(Node& parent, int i) {
    Node& left = *parent.children[i];
    auto right = std::make_unique<Node>();
    right->keys.assign(left.keys.begin() + t, left.keys.end()); // sağ yarı
    int middle = left.keys[t - 1];
    left.keys.resize(t - 1);
    if (!left.isLeaf()) {
      std::move(left.children.begin() + t, left.children.end(), std::back_inserter(right->children));
      left.children.resize(t);
    }
    parent.keys.insert(parent.keys.begin() + i, middle);
    parent.children.insert(parent.children.begin() + i + 1, std::move(right));
  }

  void collect(const Node& n, vector<int>& out) const {
    for (size_t i = 0; i <= n.keys.size(); i++) {
      if (!n.isLeaf()) collect(*n.children[i], out);
      if (i < n.keys.size()) out.push_back(n.keys[i]);
    }
  }

public:
  std::unique_ptr<Node> root = std::make_unique<Node>();

  explicit BTree(int minDegree = 2) : t(minDegree) {}

  // O(log n); okunan node sayısı tree'nin yüksekliği kadar.
  bool has(int key) const {
    const Node* n = root.get();
    while (true) {
      size_t i = n->position(key);
      if (i < n->keys.size() && n->keys[i] == key) return true;
      if (n->isLeaf()) return false;
      n = n->children[i].get();
    }
  }

  bool insert(int key) {
    if (has(key)) return false;
    const size_t full = 2 * t - 1;
    if (root->keys.size() == full) {
      auto newRoot = std::make_unique<Node>(); // tree yalnızca buradan uzar
      newRoot->children.push_back(std::move(root));
      root = std::move(newRoot);
      splitChild(*root, 0);
    }
    Node* n = root.get();
    while (!n->isLeaf()) {
      int i = n->position(key);
      if (n->children[i]->keys.size() == full) {
        splitChild(*n, i); // inmeden önce yer aç
        if (key > n->keys[i]) i++;
      }
      n = n->children[i].get();
    }
    n->keys.insert(n->keys.begin() + n->position(key), key);
    return true;
  }

  // Sıralı gezinme.
  vector<int> keys() const {
    vector<int> out;
    collect(*root, out);
    return out;
  }

  int height() const {
    int h = 1;
    for (const Node* n = root.get(); !n->isLeaf(); n = n->children[0].get()) h++;
    return h;
  }
};

// --- deneme ---
// Bütün leaf'ler aynı derinlikte mi ve key sayıları kurala uyuyor mu?
bool isValid(const Node& n, size_t t, int depth, bool isRoot = true) {
  if (n.keys.size() > 2 * t - 1 || (!isRoot && n.keys.size() < t - 1)) return false;
  if (n.isLeaf()) return depth == 1;
  return n.children.size() == n.keys.size() + 1 &&
         std::ranges::all_of(n.children, [&](auto& c) { return isValid(*c, t, depth - 1, false); });
}

int main() {
  BTree b(2);
  for (int k : {10, 20, 5, 6, 12, 30, 7, 17}) b.insert(k);
  assert((b.keys() == vector<int>{5, 6, 7, 10, 12, 17, 20, 30}));
  assert(b.has(12));
  assert(!b.has(13));
  assert(!b.insert(12)); // tekrar yok

  vector<int> range(5000);
  std::iota(range.begin(), range.end(), 0);
  for (int t : {2, 3, 50}) {
    BTree big(t);
    for (int i : range) big.insert(i * 7919 % 5000); // karışık sıra
    assert(isValid(*big.root, t, big.height()));
    assert(big.keys() == range);
  }
  BTree wide(50);
  for (int i : range) wide.insert(i);
  assert(wide.height() <= 3); // geniş node, alçak tree
  std::println("tamam");
}
