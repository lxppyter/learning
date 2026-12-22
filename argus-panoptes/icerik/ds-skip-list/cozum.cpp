#include <algorithm>
#include <array>
#include <cassert>
#include <limits>
#include <print>
#include <random>
#include <vector>

constexpr int MAX_LEVEL = 16;

struct Node {
  int val;
  std::vector<Node*> next; // next[k]: k'inci kattaki sağ neighbor
  Node(int val, int levels) : val(val), next(levels, nullptr) {}
};

class SkipList {
  Node head{std::numeric_limits<int>::min(), MAX_LEVEL};
  int levels = 1;
  std::mt19937 gen{42}; // sabit tohum: her çalıştırmada aynı yapı
  std::bernoulli_distribution coin{0.5};

  // Her katta val'den küçük olan son node'u bulur. Ortalama O(log n).
  std::array<Node*, MAX_LEVEL> findPrev(int val) {
    std::array<Node*, MAX_LEVEL> update;
    update.fill(&head);
    Node* n = &head;
    for (int k = levels - 1; k >= 0; k--) {
      while (n->next[k] && n->next[k]->val < val) n = n->next[k];
      update[k] = n; // bu kattan aşağı iniyoruz
    }
    return update;
  }

public:
  SkipList() = default;
  SkipList(const SkipList&) = delete; // node'ların sahibi: kopyalanmaz
  SkipList& operator=(const SkipList&) = delete;
  ~SkipList() {
    for (Node* n = head.next[0]; n;) {
      Node* next = n->next[0];
      delete n;
      n = next;
    }
  }

  bool has(int val) {
    Node* n = findPrev(val)[0]->next[0];
    return n && n->val == val;
  }

  bool insert(int val) {
    auto update = findPrev(val);
    Node* after = update[0]->next[0];
    if (after && after->val == val) return false;
    int height = 1;
    while (height < MAX_LEVEL && coin(gen)) height++; // yazı gelene kadar yukarı
    levels = std::max(levels, height);
    Node* node = new Node(val, height);
    for (int k = 0; k < height; k++) {
      node->next[k] = update[k]->next[k];
      update[k]->next[k] = node;
    }
    return true;
  }

  bool remove(int val) {
    auto update = findPrev(val);
    Node* node = update[0]->next[0];
    if (!node || node->val != val) return false;
    for (int k = 0; k < std::ssize(node->next); k++) update[k]->next[k] = node->next[k];
    delete node;
    while (levels > 1 && !head.next[levels - 1]) levels--;
    return true;
  }

  // lo ≤ değer ≤ hi: başlangıcı bul, kat 0'da sağa yürü. O(log n + k)
  std::vector<int> range(int lo, int hi) {
    std::vector<int> out;
    for (Node* n = findPrev(lo)[0]->next[0]; n && n->val <= hi; n = n->next[0]) out.push_back(n->val);
    return out;
  }
};

// --- deneme ---
int main() {
  SkipList s;
  for (int v : {17, 3, 25, 9, 6, 26, 12, 19}) s.insert(v);
  assert((s.range(0, 100) == std::vector{3, 6, 9, 12, 17, 19, 25, 26}));
  assert(s.has(19));
  assert(!s.has(20));
  assert(!s.insert(19)); // tekrar yok
  assert((s.range(9, 19) == std::vector{9, 12, 17, 19}));
  assert(s.remove(17));
  assert(!s.remove(17));
  assert((s.range(9, 19) == std::vector{9, 12, 19}));

  SkipList big;
  for (int i = 0; i < 10'000; i++) big.insert(i); // sıralı girdi sorun değil
  for (int i = 0; i < 10'000; i += 2) assert(big.remove(i));
  assert(big.range(0, 10'000).size() == 5000);
  assert(big.has(4001) && !big.has(4000));
  std::println("tamam");
}
