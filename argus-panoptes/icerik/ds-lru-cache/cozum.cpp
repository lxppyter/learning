#include <cassert>
#include <list>
#include <optional>
#include <print>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

// Hash map (key → node) + doubly linked list (en yeni başta).
// std::list bir doubly linked list'tir; iterator'ı node'un adresi gibi davranır.
template <typename V>
class LRUCache {
  using Entry = std::pair<int, V>; // node key'ini de taşır: atarken map'ten silmek için
  std::list<Entry> items;
  std::unordered_map<int, typename std::list<Entry>::iterator> map;
  size_t capacity;

  // O(1): node'u yerinden söküp en öne bağlar, kopyalama yok.
  void moveToFront(typename std::list<Entry>::iterator it) { items.splice(items.begin(), items, it); }

public:
  explicit LRUCache(size_t capacity) : capacity(capacity) {}

  // O(1): bul ve en öne taşı. Okumak da kullanmaktır.
  std::optional<V> get(int key) {
    auto found = map.find(key);
    if (found == map.end()) return std::nullopt;
    moveToFront(found->second);
    return found->second->second;
  }

  // O(1): ekle ya da güncelle; yer yoksa sondakini at.
  void put(int key, V value) {
    if (capacity == 0) return;
    if (auto found = map.find(key); found != map.end()) {
      found->second->second = std::move(value);
      moveToFront(found->second);
      return;
    }
    items.emplace_front(key, std::move(value));
    map[key] = items.begin();
    if (map.size() > capacity) {
      map.erase(items.back().first);
      items.pop_back();
    }
  }

  std::vector<int> keys() const {
    std::vector<int> out;
    for (const Entry& e : items) out.push_back(e.first);
    return out;
  }
};

// --- deneme: dersteki tablo ---
int main() {
  LRUCache<std::string> c(2);
  c.put(1, "A");
  c.put(2, "B");
  assert(c.get(1) == "A");
  c.put(3, "C"); // 2 atılır
  assert(!c.get(2));
  c.put(4, "D"); // 1 atılır
  assert(!c.get(1));
  assert(c.get(3) == "C");
  assert((c.keys() == std::vector{3, 4}));

  c.put(4, "D2"); // güncelleme: boyut artmaz
  assert((c.keys() == std::vector{4, 3}));
  assert(c.get(4) == "D2");

  LRUCache<int> zero(0);
  zero.put(1, 1);
  assert(!zero.get(1));
  std::println("tamam");
}
