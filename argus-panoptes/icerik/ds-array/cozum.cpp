#include <algorithm>
#include <cassert>
#include <memory>
#include <optional>
#include <print>
#include <stdexcept>
#include <string>
#include <utility>
#include <vector>

// Kapasitesi dolunca iki katına büyüyen array.
// std::vector bunu zaten yapar; burada içini görmek için yazıyoruz.
template <typename T>
class DynamicArray {
  std::unique_ptr<T[]> data;
  int cap;
  int count = 0;

  void grow() {
    int bigger = std::max(1, cap * 2);
    auto next = std::make_unique<T[]>(bigger);
    std::move(data.get(), data.get() + count, next.get());
    data = std::move(next);
    cap = bigger;
  }

  void checkIndex(int i, int limit) const {
    if (i < 0 || i >= limit) throw std::out_of_range("index sınır dışında");
  }

public:
  explicit DynamicArray(int capacity = 2) : data(std::make_unique<T[]>(capacity)), cap(capacity) {}

  int size() const { return count; }
  int capacity() const { return cap; }

  // Okuma ve yazma: a.at(i), a.at(i) = x. O(1)
  T& at(int i) {
    checkIndex(i, count);
    return data[i];
  }

  // Ortalama O(1): çoğu zaman boş yuvaya yazar, ara sıra taşınır.
  void push(T value) {
    if (count == cap) grow();
    data[count++] = std::move(value);
  }

  // O(1): sondan siler, hiçbir şey kaydırmaz.
  std::optional<T> pop() {
    if (count == 0) return std::nullopt;
    return std::move(data[--count]);
  }

  // O(n): i'den sonraki her eleman bir sağa kayar.
  void insert(int i, T value) {
    checkIndex(i, count + 1); // sona eklemek de geçerli
    if (count == cap) grow();
    for (int j = count; j > i; j--) data[j] = std::move(data[j - 1]);
    data[i] = std::move(value);
    count++;
  }

  // O(n): i'den sonraki her eleman bir sola kayar.
  T removeAt(int i) {
    T value = std::move(at(i));
    for (int j = i; j < count - 1; j++) data[j] = std::move(data[j + 1]);
    count--;
    return value;
  }

  std::vector<T> toVector() const { return {data.get(), data.get() + count}; }
};

// --- deneme ---
int main() {
  using Strings = std::vector<std::string>;
  DynamicArray<std::string> a(2);
  a.push("A");
  a.push("B");
  assert(a.capacity() == 2);
  a.push("C"); // dolu: 4'e büyür
  assert(a.capacity() == 4);
  assert((a.toVector() == Strings{"A", "B", "C"}));

  a.insert(0, "Z");
  assert((a.toVector() == Strings{"Z", "A", "B", "C"}));
  assert(a.removeAt(1) == "A");
  assert(a.pop() == "C");
  assert((a.toVector() == Strings{"Z", "B"}));
  bool thrown = false;
  try {
    a.at(5);
  } catch (const std::out_of_range&) {
    thrown = true;
  }
  assert(thrown);

  DynamicArray<int> big(1);
  for (int i = 0; i < 17; i++) big.push(i);
  assert(big.capacity() == 32);
  assert(big.at(16) == 16);
  std::println("tamam");
}
