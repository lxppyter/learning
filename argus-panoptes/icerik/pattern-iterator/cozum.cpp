#include <cassert>
#include <initializer_list>
#include <memory>
#include <optional>
#include <print>
#include <vector>

struct Node {
  int value;
  std::unique_ptr<Node> left, right;
};
using Tree = std::unique_ptr<Node>;

void insert(Tree& node, int value) {
  if (!node) node = std::make_unique<Node>(value);
  else if (value < node->value) insert(node->left, value);
  else if (value > node->value) insert(node->right, value);
}

Tree tree(std::initializer_list<int> values) {
  Tree root;
  for (int value : values) insert(root, value);
  return root;
}

// Binary search tree'yi küçükten büyüğe, istendikçe verir.
// next ortalama O(1), bellek O(yükseklik)
class TreeIterator {
  std::vector<const Node*> stack; // sırasını bekleyenler, en küçüğü tepede

  void pushLeft(const Node* node) {
    for (; node; node = node->left.get()) stack.push_back(node);
  }

 public:
  explicit TreeIterator(const Tree& root) { pushLeft(root.get()); }

  std::optional<int> next() { // bittiyse boş döner
    if (stack.empty()) return std::nullopt;
    const Node* node = stack.back();
    stack.pop_back();
    pushLeft(node->right.get());
    return node->value;
  }
};

// İki tree'de birden bulunan en küçük değer. Bulunca durur.
std::optional<int> firstCommon(const Tree& a, const Tree& b) {
  TreeIterator first(a), second(b);
  auto x = first.next(), y = second.next();
  while (x && y) {
    if (*x == *y) return x;
    if (*x < *y) x = first.next(); // küçük olan ilerler
    else y = second.next();
  }
  return std::nullopt;
}

// --- deneme ---
int main() {
  Tree shop = tree({5, 2, 8, 1, 3, 9});
  std::vector<int> all;
  TreeIterator it(shop);
  while (auto value = it.next()) all.push_back(*value);
  assert((all == std::vector<int>{1, 2, 3, 5, 8, 9}));
  assert(!TreeIterator(nullptr).next());

  assert(firstCommon(shop, tree({7, 4, 8, 10})) == 8);
  assert(!firstCommon(shop, tree({4, 6})));
  assert(!firstCommon(shop, nullptr));
  std::println("tamam");
}
