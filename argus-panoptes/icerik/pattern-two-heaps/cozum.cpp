#include <algorithm>
#include <cassert>
#include <functional>
#include <optional>
#include <print>
#include <queue>
#include <vector>

using std::vector;

class MedianStream {
  std::priority_queue<int> low; // küçük yarı, max-heap: root'u en büyüğü
  std::priority_queue<int, vector<int>, std::greater<>> high; // büyük yarı, min-heap: root'u en küçüğü

public:
  // O(log n)
  void add(int x) {
    low.push(x);
    high.push(low.top()); // her küçük <= her büyük
    low.pop();
    if (high.size() > low.size()) { // boyut dengesi
      low.push(high.top());
      high.pop();
    }
  }

  // O(1); henüz veri yoksa boş.
  std::optional<double> median() const {
    if (low.empty()) return std::nullopt;
    if (low.size() > high.size()) return low.top();
    return (low.top() + high.top()) / 2.0;
  }
};

// --- deneme ---
int main() {
  MedianStream m;
  assert(!m.median());
  vector<double> seen;
  for (int x : {5, 15, 1, 3}) {
    m.add(x);
    seen.push_back(*m.median());
  }
  assert((seen == vector<double>{5, 10, 5, 4})); // dersteki tablo

  // Her adımda sıralayarak bulunan median'la karşılaştır.
  MedianStream s;
  vector<int> sorted;
  for (int i = 0; i < 1000; i++) {
    int x = i * 7919 % 101; // tekrarlar da var
    s.add(x);
    sorted.push_back(x);
    std::ranges::sort(sorted);
    size_t mid = sorted.size() / 2;
    double want = sorted.size() % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2.0;
    assert(s.median() == want);
  }
  std::println("tamam");
}
