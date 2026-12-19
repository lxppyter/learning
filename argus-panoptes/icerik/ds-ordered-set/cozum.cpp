#include <cassert>
#include <iterator>
#include <map>
#include <optional>
#include <print>
#include <set>

// Çakışmayan [start, end) rezervasyonları. Her işlem O(log n)
class Calendar {
  std::map<int, int> ends; // başlangıç → bitiş

 public:
  bool book(int start, int end) {
    auto next = ends.lower_bound(start); // sonraki rezervasyon
    if (next != ends.begin() && std::prev(next)->second > start) return false; // önceki daha bitmemiş
    if (next != ends.end() && next->first < end) return false; // sonraki erken başlıyor
    ends.emplace_hint(next, start, end);
    return true;
  }
};

// Kümede x'e en yakın değer; eşit uzaklıkta küçük olan. O(log n)
std::optional<int> nearest(const std::set<int>& values, int x) {
  if (values.empty()) return std::nullopt;
  auto after = values.lower_bound(x);
  if (after == values.begin()) return *after;
  int before = *std::prev(after);
  if (after == values.end() || x - before <= *after - x) return before;
  return *after;
}

// --- deneme ---
int main() {
  Calendar calendar;
  assert(calendar.book(13, 14));
  assert(calendar.book(9, 11));
  assert(calendar.book(17, 18));
  assert(calendar.book(14, 16)); // önceki tam 14'te bitiyor
  assert(!calendar.book(10, 12)); // önceki 11'de bitiyor
  assert(!calendar.book(16, 18)); // sonraki 17'de başlıyor
  assert(!calendar.book(9, 10)); // aynı anda başlıyor
  assert(calendar.book(16, 17)); // araya tam oturuyor

  assert(nearest({3, 8, 15}, 10) == 8);
  assert(nearest({3, 8, 15}, 13) == 15);
  assert(nearest({3, 9}, 6) == 3); // eşit uzaklık: küçük olan
  assert(nearest({3, 8}, 1) == 3);
  assert(nearest({3, 8}, 99) == 8);
  assert(!nearest({}, 5));
  std::println("tamam");
}
