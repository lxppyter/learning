#include <array>
#include <cassert>
#include <cstdlib>
#include <map>
#include <print>
#include <random>
#include <string>
#include <utility>
#include <vector>

using std::vector;

std::mt19937 engine(1);

// 0 ile n - 1 arasında rastgele bir tam sayı
int below(int n) {
  return std::uniform_int_distribution<>(0, n - 1)(engine);
}

// Uzunluğu bilinmeyen akıştan eşit şansla k eleman. O(n), bellek O(k)
vector<int> sample(const vector<int>& stream, int k) {
  vector<int> chosen;
  int seen = 0;
  for (int item : stream) {
    seen++;
    if (std::ssize(chosen) < k) {
      chosen.push_back(item); // yer var
      continue;
    }
    int spot = below(seen);
    if (spot < k) chosen[spot] = item; // k / seen ihtimalle girer
  }
  return chosen;
}

// Fisher-Yates: listeyi yerinde karıştırır. O(n)
void shuffle(std::string& list) {
  for (int i = std::ssize(list) - 1; i > 0; i--) {
    std::swap(list[i], list[below(i + 1)]); // henüz yerleşmeyenlerden biri
  }
}

// --- deneme ---
int main() {
  assert((sample({1, 2}, 5) == vector{1, 2})); // akış kısa: hepsi
  assert(sample({}, 3).empty());

  // 5 elemandan 2'si: her biri denemelerin 2/5'inde seçilmeli
  std::array<int, 5> picked{};
  for (int t = 0; t < 50'000; t++) {
    for (int x : sample({0, 1, 2, 3, 4}, 2)) picked[x]++;
  }
  for (int times : picked) assert(std::abs(times - 20'000) < 1'000);

  // 3 elemanın 6 sıralaması eşit sıklıkta çıkmalı
  std::map<std::string, int> orders;
  for (int t = 0; t < 60'000; t++) {
    std::string letters = "abc";
    shuffle(letters);
    orders[letters]++;
  }
  assert(orders.size() == 6);
  for (const auto& entry : orders) assert(std::abs(entry.second - 10'000) < 900);
  std::println("tamam");
}
