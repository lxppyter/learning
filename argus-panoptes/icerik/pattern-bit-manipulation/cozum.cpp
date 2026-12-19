#include <algorithm>
#include <cassert>
#include <cstdint>
#include <functional>
#include <numeric>
#include <print>
#include <string>
#include <utility>
#include <vector>

using std::string, std::vector;

// İzin flag'leri: her özelliğe bir bit.
constexpr unsigned READ = 1u << 0;
constexpr unsigned WRITE = 1u << 1;
constexpr unsigned EXEC = 1u << 2;
bool has(unsigned perm, unsigned mask) { return (perm & mask) == mask; }

// Çiftler birbirini yok eder, tek geçen kalır. O(n) süre, O(1) alan
int singleNumber(const vector<int>& a) {
  return std::accumulate(a.begin(), a.end(), 0, std::bit_xor<>());
}

// 0..n arasından eksik olan: index'leri ve değerleri birlikte XOR'la.
int missingNumber(const vector<int>& a) {
  int acc = 0;
  for (int i = 0; i < std::ssize(a); i++) acc ^= a[i] ^ (i + 1);
  return acc;
}

// Tek kez geçen iki sayı.
std::pair<int, int> twoSingles(const vector<int>& a) {
  int both = singleNumber(a); // x ^ y
  int bit = both & -both;     // x ile y'nin farklı olduğu bir bit
  int x = 0;
  for (int v : a) if (v & bit) x ^= v;
  return {x, both ^ x};
}

// 1 olan bitlerin sayısı: her adımda en sağdaki 1'i sil. (std::popcount)
int countOnes(uint32_t x) { // işaretsiz: negatif sayıların bitleri de sayılır
  int n = 0;
  for (; x != 0; x &= x - 1) n++;
  return n;
}

// (std::has_single_bit)
bool isPowerOfTwo(int x) { return x > 0 && (x & (x - 1)) == 0; }

// Subset'ler: 0'dan 2ⁿ - 1'e her sayı bir küme. O(n · 2ⁿ)
vector<vector<string>> subsets(const vector<string>& items) {
  vector<vector<string>> out;
  for (unsigned mask = 0; mask < 1u << items.size(); mask++) {
    vector<string> set;
    for (size_t i = 0; i < items.size(); i++) if (mask >> i & 1) set.push_back(items[i]);
    out.push_back(set);
  }
  return out;
}

// --- deneme ---
int main() {
  unsigned perm = READ | WRITE;
  assert(perm == 0b011);
  assert(has(perm, READ) && !has(perm, EXEC));
  assert(!has(perm, READ | EXEC)); // ikisi birden yok
  perm &= ~WRITE;
  assert(perm == READ);
  assert((perm ^ EXEC) == (READ | EXEC));

  assert((singleNumber({4, 1, 2, 1, 2}) == 4));
  assert((missingNumber({3, 0, 1}) == 2));
  auto [x, y] = twoSingles({1, 2, 1, 3, 2, 5});
  assert(std::min(x, y) == 3 && std::max(x, y) == 5);

  assert((40 & 39) == 32);
  assert((40 & -40) == 8);
  assert(countOnes(0b1011) == 3);
  assert(countOnes(-1) == 32); // bütün bitler 1
  for (int p : {1, 2, 64}) assert(isPowerOfTwo(p));
  for (int p : {3, 0, -8}) assert(!isPowerOfTwo(p));

  assert((subsets({"A", "B"}) == vector<vector<string>>{{}, {"A"}, {"B"}, {"A", "B"}}));
  assert((subsets({"A", "B", "C"})[5] == vector<string>{"A", "C"})); // 101
  std::println("tamam");
}
