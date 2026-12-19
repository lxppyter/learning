#include <cassert>
#include <memory>
#include <print>
#include <stack>
#include <utility>
#include <vector>

using std::vector;

struct Node {
  int val;
  std::unique_ptr<Node> left, right; // her node çocuklarının sahibi
};

void preorder(const Node* n, vector<int>& out) {
  if (!n) return;
  out.push_back(n->val);
  preorder(n->left.get(), out);
  preorder(n->right.get(), out);
}

void inorder(const Node* n, vector<int>& out) {
  if (!n) return;
  inorder(n->left.get(), out);
  out.push_back(n->val);
  inorder(n->right.get(), out);
}

void postorder(const Node* n, vector<int>& out) {
  if (!n) return;
  postorder(n->left.get(), out);
  postorder(n->right.get(), out);
  out.push_back(n->val);
}

// Recursion yok: çok derin tree'de de çalışır.
vector<int> inorderIterative(const Node* root) {
  vector<int> out;
  std::stack<const Node*> stack;
  const Node* n = root;
  while (n || !stack.empty()) {
    while (n) {
      stack.push(n); // gidebildiğin kadar sola
      n = n->left.get();
    }
    n = stack.top();
    stack.pop();
    out.push_back(n->val);
    n = n->right.get();
  }
  return out;
}

// Katları ayrı ayrı döndürür.
vector<vector<int>> levelOrder(const Node* root) {
  vector<vector<int>> levels;
  vector<const Node*> level;
  if (root) level.push_back(root);
  while (!level.empty()) {
    vector<int> vals;
    vector<const Node*> next;
    for (const Node* n : level) {
      vals.push_back(n->val);
      if (n->left) next.push_back(n->left.get());
      if (n->right) next.push_back(n->right.get());
    }
    levels.push_back(vals);
    level = std::move(next);
  }
  return levels;
}

// --- deneme ---
std::unique_ptr<Node> node(int val, std::unique_ptr<Node> left = {}, std::unique_ptr<Node> right = {}) {
  return std::make_unique<Node>(val, std::move(left), std::move(right));
}

int main() {
  auto root = node(4, node(2, node(1), node(3)), node(6, node(5), node(7)));
  vector<int> pre, in, post;
  preorder(root.get(), pre);
  inorder(root.get(), in);
  postorder(root.get(), post);
  assert((pre == vector<int>{4, 2, 1, 3, 6, 5, 7}));
  assert((in == vector<int>{1, 2, 3, 4, 5, 6, 7}));
  assert((post == vector<int>{1, 3, 2, 5, 7, 6, 4}));
  assert(inorderIterative(root.get()) == in);
  assert((levelOrder(root.get()) == vector<vector<int>>{{4}, {2, 6}, {1, 3, 5, 7}}));
  assert(levelOrder(nullptr).empty());
  assert(inorderIterative(nullptr).empty());

  // 100.000 derinlikte zincir: recursion taşardı, döngü taşmaz.
  std::unique_ptr<Node> chain;
  for (int i = 100'000; i > 0; i--) chain = node(i, nullptr, std::move(chain));
  assert(inorderIterative(chain.get()).size() == 100'000);
  // unique_ptr zinciri de recursive siler; derin zinciri döngüyle çöz.
  while (chain) chain = std::move(chain->right);
  std::println("tamam");
}
