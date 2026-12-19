#include <cassert>
#include <optional>
#include <print>
#include <string>
#include <utility>
#include <vector>

template <typename T>
struct Node {
  T value{};
  Node* prev = nullptr;
  Node* next = nullptr;
};

// İki sentinel node'lu doubly linked list: head ve tail hiçbir değer taşımaz.
template <typename T>
class DoublyLinkedList {
  Node<T> head, tail;
  int count = 0;

  // a ile a->next arasına ekler. Önce yeni node'un okları, sonra neighbor'lar.
  Node<T>* insertAfter(Node<T>* a, T value) {
    Node<T>* b = a->next;
    auto* x = new Node<T>{std::move(value), a, b};
    a->next = x;
    b->prev = x;
    count++;
    return x;
  }

public:
  DoublyLinkedList() {
    head.next = &tail;
    tail.prev = &head;
  }
  // Liste node'ların sahibi: kopyalanırsa aynı node iki kez silinirdi.
  DoublyLinkedList(const DoublyLinkedList&) = delete;
  DoublyLinkedList& operator=(const DoublyLinkedList&) = delete;
  ~DoublyLinkedList() {
    while (popFront()) {}
  }

  int size() const { return count; }
  Node<T>* pushFront(T value) { return insertAfter(&head, std::move(value)); }
  Node<T>* pushBack(T value) { return insertAfter(tail.prev, std::move(value)); }

  // O(1): node öncekini bildiği için yürümeye gerek yok. x artık geçersizdir.
  T remove(Node<T>* x) {
    x->prev->next = x->next;
    x->next->prev = x->prev;
    T value = std::move(x->value);
    delete x;
    count--;
    return value;
  }

  std::optional<T> popFront() {
    if (count == 0) return std::nullopt;
    return remove(head.next);
  }

  std::optional<T> popBack() {
    if (count == 0) return std::nullopt;
    return remove(tail.prev);
  }

  std::vector<T> toVector() const {
    std::vector<T> out;
    for (auto* n = head.next; n != &tail; n = n->next) out.push_back(n->value);
    return out;
  }

  std::vector<T> toVectorReversed() const {
    std::vector<T> out;
    for (auto* n = tail.prev; n != &head; n = n->prev) out.push_back(n->value);
    return out;
  }
};

// --- deneme ---
int main() {
  using Strings = std::vector<std::string>;
  DoublyLinkedList<std::string> list;
  list.pushBack("B");
  auto* c = list.pushBack("C");
  list.pushFront("A");
  assert((list.toVector() == Strings{"A", "B", "C"}));
  assert((list.toVectorReversed() == Strings{"C", "B", "A"})); // geri yön de sağlam mı?

  assert(list.remove(c) == "C"); // elimizdeki node'u O(1)'de çıkar
  assert((list.toVector() == Strings{"A", "B"}));
  assert((list.toVectorReversed() == Strings{"B", "A"}));

  assert(list.popBack() == "B");
  assert(list.popFront() == "A");
  assert(!list.popFront());
  assert(list.size() == 0);
  assert(list.toVector().empty());
  std::println("tamam");
}
