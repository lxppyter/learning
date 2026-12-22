#include <algorithm>
#include <cassert>
#include <cstdint>
#include <optional>
#include <print>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

using std::string, std::vector;

// Separate chaining ile hash table. Key'ler metin.
template <typename V>
class HashTable {
  using Bucket = vector<std::pair<string, V>>;
  vector<Bucket> buckets;
  int count = 0;

  // FNV-1a: basit ve iyi dağıtan bir metin hash'i (32 bit).
  static uint32_t hash(const string& key) {
    uint32_t h = 0x811c9dc5;
    for (unsigned char byte : key) {
      h ^= byte;
      h *= 0x01000193; // işaretsiz sayıda taşma tanımlıdır
    }
    return h;
  }

  Bucket& bucketOf(const string& key) { return buckets[hash(key) % buckets.size()]; }

  static auto findIn(Bucket& bucket, const string& key) {
    return std::ranges::find(bucket, key, &std::pair<string, V>::first);
  }

  // İki katına büyü ve her key'i yeni yuva sayısına göre yeniden yerleştir.
  void rehash() {
    vector<Bucket> old(buckets.size() * 2);
    std::swap(old, buckets);
    for (Bucket& bucket : old)
      for (auto& entry : bucket) bucketOf(entry.first).push_back(std::move(entry));
  }

public:
  explicit HashTable(int capacity = 4) : buckets(capacity) {}

  int size() const { return count; }
  int capacity() const { return buckets.size(); }

  // Ortalama O(1)
  void set(const string& key, V value) {
    Bucket& bucket = bucketOf(key);
    if (auto entry = findIn(bucket, key); entry != bucket.end()) {
      entry->second = std::move(value); // key varsa değeri güncelle
      return;
    }
    bucket.emplace_back(key, std::move(value));
    count++;
    if (count > 0.75 * buckets.size()) rehash();
  }

  // Ortalama O(1)
  std::optional<V> get(const string& key) {
    Bucket& bucket = bucketOf(key);
    auto entry = findIn(bucket, key);
    if (entry == bucket.end()) return std::nullopt;
    return entry->second;
  }

  // Ortalama O(1)
  bool remove(const string& key) {
    Bucket& bucket = bucketOf(key);
    auto entry = findIn(bucket, key);
    if (entry == bucket.end()) return false;
    bucket.erase(entry);
    count--;
    return true;
  }
};

// Hash table ile Two Sum: O(n).
std::optional<std::pair<int, int>> twoSum(const vector<int>& nums, int target) {
  std::unordered_map<int, int> seen; // değer → index
  for (int i = 0; i < std::ssize(nums); i++) {
    if (auto it = seen.find(target - nums[i]); it != seen.end()) return std::pair{it->second, i};
    seen[nums[i]] = i;
  }
  return std::nullopt;
}

// --- deneme ---
int main() {
  HashTable<int> t;
  t.set("elma", 3);
  t.set("armut", 5);
  t.set("kiraz", 8);
  t.set("elma", 4); // güncelleme, yeni eleman değil
  assert(t.size() == 3);
  assert(t.get("elma") == 4);
  assert(!t.get("muz"));
  assert(t.capacity() == 4); // 3/4 = 0,75: eşik aşılmadı
  t.set("üzüm", 2);
  assert(t.capacity() == 8); // 4/4 > 0,75: iki katına büyüdü
  assert(t.remove("armut"));
  assert(!t.get("armut"));
  for (int i = 0; i < 1000; i++) t.set("k" + std::to_string(i), i);
  for (int i = 0; i < 1000; i++) assert(t.get("k" + std::to_string(i)) == i);
  assert(t.size() == 1003);

  assert((twoSum({2, 7, 11, 15}, 9) == std::pair{0, 1}));
  assert((twoSum({3, 2, 4}, 6) == std::pair{1, 2}));
  assert((!twoSum({1, 2}, 7)));
  std::println("tamam");
}
