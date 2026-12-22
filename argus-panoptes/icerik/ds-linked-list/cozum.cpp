#include <cassert>
#include <memory>
#include <optional>
#include <print>
#include <utility>
#include <vector>

template <typename T>
struct Node {
  T value;
  std::unique_ptr<Node> next; // her node bir sonrakinin sahibi
};

// Tek yönlü linked list. tail'i tuttuğumuz için sona ekleme de O(1).
template <typename T>
class LinkedList {
  std::unique_ptr<Node<T>> head;
  Node<T>* tail = nullptr; // sahip değil, yalnızca gösterir
  int count = 0;

public:
  // unique_ptr zinciri recursive silinir; uzun listede stack taşmasın diye döngüyle boşalt.
  ~LinkedList() {
    while (popFront()) {}
  }

  int size() const { return count; }
  std::optional<T> last() const {
    if (!tail) return std::nullopt;
    return tail->value;
  }

  // O(1)
  void pushFront(T value) {
    head = std::make_unique<Node<T>>(std::move(value), std::move(head));
    if (!tail) tail = head.get();
    count++;
  }

  // O(1)
  void pushBack(T value) {
    auto node = std::make_unique<Node<T>>(std::move(value));
    Node<T>* added = node.get();
    if (tail) tail->next = std::move(node);
    else head = std::move(node);
    tail = added;
    count++;
  }

  // O(1)
  std::optional<T> popFront() {
    if (!head) return std::nullopt;
    T value = std::move(head->value);
    head = std::move(head->next);
    if (!head) tail = nullptr;
    count--;
    return value;
  }

  // O(n): değeri bulmak için baştan yürür.
  bool remove(const T& value) {
    Node<T>* prev = nullptr;
    auto* link = &head; // silinecek node'u gösteren ok: baştaki node ayrı ele alınmaz
    while (*link && (*link)->value != value) {
      prev = link->get();
      link = &prev->next;
    }
    if (!*link) return false;
    if (link->get() == tail) tail = prev;
    *link = std::move((*link)->next);
    count--;
    return true;
  }

  // O(n) zaman, O(1) alan: her okun yönünü çevirir.
  void reverse() {
    tail = head.get();
    std::unique_ptr<Node<T>> prev;
    while (head) {
      auto next = std::move(head->next); // önce sakla, sonra çevir
      head->next = std::move(prev);
      prev = std::move(head);
      head = std::move(next);
    }
    head = std::move(prev);
  }

  std::vector<T> toVector() const {
    std::vector<T> out;
    for (auto* n = head.get(); n; n = n->next.get()) out.push_back(n->value);
    return out;
  }
};

// --- deneme ---
int main() {
  LinkedList<int> list;
  list.pushBack(2);
  list.pushBack(3);
  list.pushFront(1);
  assert((list.toVector() == std::vector{1, 2, 3}));

  list.reverse();
  assert((list.toVector() == std::vector{3, 2, 1}));
  assert(list.last() == 1);

  assert(list.remove(1)); // son node'u sil: tail güncellenmeli
  assert(list.last() == 2);
  list.pushBack(9);
  assert((list.toVector() == std::vector{3, 2, 9}));
  assert(!list.remove(42));

  assert(list.popFront() == 3);
  assert(list.popFront() == 2);
  assert(list.popFront() == 9);
  assert(!list.popFront());
  assert(!list.last());
  assert(list.size() == 0);
  std::println("tamam");
}
