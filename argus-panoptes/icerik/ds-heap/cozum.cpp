#include <algorithm>
#include <cassert>
#include <optional>
#include <print>
#include <utility>
#include <vector>

using std::vector;

// Array tabanlı min-heap. i'nin child'ları 2i+1 ve 2i+2, parent'ı (i-1)/2.
class MinHeap {
  vector<int> a;

  // Child'larının küçüğünden büyük olduğu sürece onunla yer değiştir.
  void siftDown(int i) {
    const int n = a.size();
    while (true) {
      int smallest = i;
      for (int c : {2 * i + 1, 2 * i + 2}) if (c < n && a[c] < a[smallest]) smallest = c;
      if (smallest == i) return;
      std::swap(a[i], a[smallest]);
      i = smallest;
    }
  }

public:
  // Verilen array'den O(n)'de heap kurar (heapify).
  explicit MinHeap(vector<int> items = {}) : a(std::move(items)) {
    for (int i = size() / 2 - 1; i >= 0; i--) siftDown(i);
  }

  int size() const { return a.size(); }
  const vector<int>& items() const { return a; }

  // O(1)
  std::optional<int> peek() const {
    if (a.empty()) return std::nullopt;
    return a[0];
  }

  // O(log n): sona koy, parent'ından küçük olduğu sürece yukarı kaydır.
  void push(int x) {
    a.push_back(x);
    for (int i = size() - 1; i > 0;) {
      int p = (i - 1) / 2;
      if (a[p] <= a[i]) break;
      std::swap(a[p], a[i]);
      i = p;
    }
  }

  // O(log n): root'u al, son elemanı root'a taşı, aşağı kaydır.
  std::optional<int> pop() {
    if (a.empty()) return std::nullopt;
    int top = a[0];
    a[0] = a.back();
    a.pop_back();
    siftDown(0);
    return top;
  }
};

// En büyük k sayı: k boyutlu min-heap, O(n log k).
vector<int> topK(const vector<int>& nums, int k) {
  MinHeap h;
  for (int x : nums) {
    h.push(x);
    if (h.size() > k) h.pop();
  }
  vector<int> out;
  while (auto x = h.pop()) out.push_back(*x);
  std::ranges::reverse(out);
  return out;
}

// --- deneme ---
int main() {
  MinHeap h;
  for (int x : {5, 3, 8, 1}) h.push(x);
  assert((h.items() == vector<int>{1, 3, 8, 5})); // dersteki soru
  assert(h.peek() == 1);

  MinHeap built({9, 4, 7, 1, 8, 2, 6});
  vector<int> drained;
  while (auto x = built.pop()) drained.push_back(*x);
  assert((drained == vector<int>{1, 2, 4, 6, 7, 8, 9}));
  assert(!built.pop());

  assert((topK({3, 1, 9, 4, 7, 2, 8}, 3) == vector<int>{9, 8, 7}));
  std::println("tamam");
}
