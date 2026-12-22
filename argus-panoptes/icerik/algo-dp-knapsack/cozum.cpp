#include <algorithm>
#include <cassert>
#include <numeric>
#include <print>
#include <string>
#include <vector>

using std::string, std::vector;

struct Item {
  string name;
  int weight, value;
};

// En değerli seçimin eşyaları. O(n · kapasite) süre ve alan
vector<string> pack(const vector<Item>& items, int capacity) {
  int n = items.size();
  // f[i][w]: ilk i eşyayla, w kapasitede en yüksek değer
  vector f(n + 1, vector<int>(capacity + 1, 0));
  for (int i = 1; i <= n; i++) {
    const Item& item = items[i - 1];
    for (int w = 0; w <= capacity; w++) {
      f[i][w] = f[i - 1][w]; // bırak
      if (item.weight <= w) f[i][w] = std::max(f[i][w], item.value + f[i - 1][w - item.weight]); // al
    }
  }

  // Geriye: değer üst satırdan farklıysa eşya alınmıştır.
  vector<string> chosen;
  for (int i = n, w = capacity; i > 0; i--) {
    if (f[i][w] != f[i - 1][w]) {
      chosen.push_back(items[i - 1].name);
      w -= items[i - 1].weight;
    }
  }
  std::ranges::reverse(chosen);
  return chosen;
}

// Yalnızca en yüksek değer: tek satır, O(kapasite) alan
int bestValue(const vector<Item>& items, int capacity) {
  vector<int> f(capacity + 1, 0);
  for (const auto& [name, weight, value] : items) {
    // Büyükten küçüğe: f[w - weight] hâlâ bu eşyasız hâli.
    for (int w = capacity; w >= weight; w--) f[w] = std::max(f[w], value + f[w - weight]);
  }
  return f[capacity];
}

// Sayılar toplamları eşit iki gruba ayrılabilir mi?
bool canSplit(const vector<int>& nums) {
  int total = std::accumulate(nums.begin(), nums.end(), 0);
  if (total % 2 != 0) return false;
  int half = total / 2;
  vector<bool> reach(half + 1, false); // hangi toplamlar kurulabilir?
  reach[0] = true;
  for (int x : nums) {
    for (int s = half; s >= x; s--) if (reach[s - x]) reach[s] = true;
  }
  return reach[half];
}

// --- deneme ---
int main() {
  vector<Item> bag = {{"çadır", 4, 7}, {"tulum", 3, 5}, {"ocak", 3, 5}, {"lamba", 1, 1}};
  assert((pack(bag, 6) == vector<string>{"tulum", "ocak"}));
  assert(pack(bag, 0).empty());
  assert(bestValue(bag, 6) == 10); // kilosu en değerli olandan başlasaydık 8
  assert(bestValue(bag, 7) == 12);
  assert((bestValue({bag[1]}, 6) == 5)); // aynı tulum iki kez alınmaz

  assert((canSplit({1, 5, 11, 5}))); // 11 ve 1 + 5 + 5
  assert((!canSplit({1, 2, 5})));
  std::println("tamam");
}
