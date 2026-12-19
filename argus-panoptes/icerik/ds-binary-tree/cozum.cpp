#include <algorithm>
#include <cassert>
#include <memory>
#include <optional>
#include <print>
#include <queue>
#include <utility>
#include <vector>

struct Node;
using Tree = std::unique_ptr<Node>; // boş tree: nullptr

struct Node {
  int val;
  Tree left, right;
};

using Level = std::vector<std::optional<int>>;
constexpr auto null = std::nullopt;

// Seviye seviye yazılmış array'den tree kurar: {1, 2, 3, null, 4}.
Tree fromLevelOrder(const Level& values) {
  if (values.empty() || !values[0]) return nullptr;
  Tree root = std::make_unique<Node>(*values[0]);
  std::queue<Node*> queue({root.get()});
  size_t i = 1;
  auto readChild = [&](Tree& child) {
    if (i < values.size() && values[i]) {
      child = std::make_unique<Node>(*values[i]);
      queue.push(child.get());
    }
    i++;
  };
  while (i < values.size()) {
    Node* node = queue.front();
    queue.pop();
    readChild(node->left);
    readChild(node->right);
  }
  return root;
}

// O(n): her node bir kez.
int size(const Tree& t) { return t ? 1 + size(t->left) + size(t->right) : 0; }

// Root'tan en uzak leaf'e kadar node sayısı. Boş tree 0.
int height(const Tree& t) { return t ? 1 + std::max(height(t->left), height(t->right)) : 0; }

int countLeaves(const Tree& t) {
  if (!t) return 0;
  if (!t->left && !t->right) return 1;
  return countLeaves(t->left) + countLeaves(t->right);
}

// Tree'yi yerinde aynalar: her node'da sol ve sağ yer değiştirir.
void mirror(Tree& t) {
  if (!t) return;
  std::swap(t->left, t->right);
  mirror(t->left);
  mirror(t->right);
}

// Test için: tree'yi tekrar seviye seviye array'e çevirir, sondaki null'ları atar.
Level toLevelOrder(const Tree& root) {
  Level out;
  std::queue<const Node*> queue({root.get()});
  while (!queue.empty()) {
    const Node* n = queue.front();
    queue.pop();
    out.push_back(n ? std::optional(n->val) : null);
    if (!n) continue;
    queue.push(n->left.get());
    queue.push(n->right.get());
  }
  while (!out.empty() && !out.back()) out.pop_back();
  return out;
}

// --- deneme ---
int main() {
  Tree t = fromLevelOrder({1, 2, 3, 4, 5, null, 6});
  assert(size(t) == 6);
  assert(height(t) == 3);
  assert(countLeaves(t) == 3);
  mirror(t);
  assert((toLevelOrder(t) == Level{1, 3, 2, 6, null, 5, 4}));

  Tree chain = fromLevelOrder({1, null, 2, null, 3});
  assert(height(chain) == 3);
  assert(size(nullptr) == 0);
  assert(height(nullptr) == 0);
  std::println("tamam");
}
