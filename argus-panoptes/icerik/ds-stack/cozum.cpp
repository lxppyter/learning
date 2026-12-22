#include <cassert>
#include <optional>
#include <print>
#include <string_view>
#include <utility>
#include <vector>

// Array'in sonunu üst kabul eden stack.
template <typename T>
class Stack {
  std::vector<T> items;

public:
  void push(T x) { items.push_back(std::move(x)); }

  // std::vector'de boşken pop_back() ve back() tanımsız davranıştır; önce bak.
  std::optional<T> pop() {
    if (items.empty()) return std::nullopt;
    T x = std::move(items.back());
    items.pop_back();
    return x;
  }

  std::optional<T> peek() const {
    if (items.empty()) return std::nullopt;
    return items.back();
  }

  size_t size() const { return items.size(); }
  bool isEmpty() const { return items.empty(); }
};

// Her kapanan parantez en son açılanla eşleşmeli. O(n) zaman, O(n) alan.
bool isBalanced(std::string_view text) {
  Stack<char> stack;
  for (char ch : text) {
    switch (ch) {
      case '(': stack.push(')'); break; // beklenen kapanışı sakla
      case '[': stack.push(']'); break;
      case '{': stack.push('}'); break;
      case ')': case ']': case '}':
        if (stack.pop() != ch) return false; // boş stack de burada yakalanır
    }
  }
  return stack.isEmpty(); // açık kalan parantez olmamalı
}

// --- deneme ---
int main() {
  Stack<int> s;
  s.push(1);
  s.push(2);
  assert(s.pop() == 2);
  s.push(3);
  s.push(4);
  assert(s.pop() == 4);
  assert(s.pop() == 3);
  assert(s.peek() == 1);
  assert(s.size() == 1);

  assert(isBalanced("{[()]}"));
  assert(isBalanced("if (a[i] > 0) { f(x); }"));
  assert(!isBalanced("([)]"));
  assert(!isBalanced("(("));
  assert(!isBalanced(")("));
  assert(isBalanced(""));
  std::println("tamam");
}
