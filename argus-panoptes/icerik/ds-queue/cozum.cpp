#include <cassert>
#include <optional>
#include <print>
#include <string>
#include <utility>
#include <vector>

// Ring buffer queue: elemanlar yerinde kalır, baş ilerler.
template <typename T>
class Queue {
  std::vector<T> buf;
  size_t head = 0;
  size_t count = 0;

  // Elemanları head'den başlayarak sırayla yeni array'in başına taşır.
  void grow() {
    std::vector<T> bigger(buf.size() * 2);
    for (size_t i = 0; i < count; i++) bigger[i] = std::move(buf[(head + i) % buf.size()]);
    buf = std::move(bigger);
    head = 0;
  }

public:
  explicit Queue(size_t capacity = 4) : buf(capacity) {}

  size_t size() const { return count; }

  // O(1) ortalama
  void enqueue(T x) {
    if (count == buf.size()) grow();
    buf[(head + count) % buf.size()] = std::move(x);
    count++;
  }

  // O(1)
  std::optional<T> dequeue() {
    if (count == 0) return std::nullopt;
    T x = std::move(buf[head]);
    head = (head + 1) % buf.size();
    count--;
    return x;
  }

  std::optional<T> peek() const {
    if (count == 0) return std::nullopt;
    return buf[head];
  }
};

// --- deneme ---
int main() {
  Queue<std::string> q(4);
  q.enqueue("A");
  q.enqueue("B");
  q.enqueue("C");
  assert(q.dequeue() == "A");
  q.enqueue("D");
  q.enqueue("E"); // halka başa döner
  assert(q.dequeue() == "B");
  assert(q.peek() == "C");
  q.enqueue("F");
  q.enqueue("G"); // dolu: büyür, sıra korunmalı
  assert(q.size() == 5);
  std::string order;
  while (auto x = q.dequeue()) order += *x;
  assert(order == "CDEFG");
  assert(!q.dequeue());

  Queue<int> big(1);
  for (int i = 0; i < 1000; i++) big.enqueue(i);
  for (int i = 0; i < 1000; i++) assert(big.dequeue() == i);
  std::println("tamam");
}
