#include <cassert>
#include <print>
#include <vector>

struct Folder {
  long long own;
  std::vector<Folder> children = {};
};

// Klasörün boyutu = kendi dosyaları + alt klasörlerinin boyutu. O(klasör sayısı)
long long size(const Folder& folder) {
  long long total = folder.own;
  for (const Folder& child : folder.children) total += size(child); // alt klasör yoksa döngü dönmez: base case
  return total;
}

// Aynı iş, recursion olmadan: bekleyen klasörleri kendi stack'imizde tutarız.
long long sizeWithStack(const Folder& root) {
  long long total = 0;
  std::vector<const Folder*> waiting = {&root};
  while (!waiting.empty()) {
    const Folder* folder = waiting.back();
    waiting.pop_back();
    total += folder->own;
    for (const Folder& child : folder->children) waiting.push_back(&child);
  }
  return total;
}

// base üzeri exp (exp ≥ 0). Üs her çağrıda yarıya iner: O(log exp)
long long power(long long base, int exp) {
  if (exp == 0) return 1; // base case
  long long half = power(base, exp / 2); // bir kez hesapla, iki kez kullan
  return exp % 2 == 0 ? half * half : half * half * base;
}

// --- deneme ---
int main() {
  Folder photos{3, {Folder{5, {Folder{8}}}, Folder{2}}};
  assert(size(photos) == 18);
  assert(sizeWithStack(photos) == 18);
  assert(size(Folder{0}) == 0);

  // Geniş bir klasör: 100.000 alt klasör
  Folder wide{0, std::vector<Folder>(100'000, Folder{1})};
  assert(sizeWithStack(wide) == 100'000);

  assert(power(2, 10) == 1024);
  assert(power(2, 13) == 8192);
  assert(power(7, 0) == 1);
  std::println("tamam");
}
