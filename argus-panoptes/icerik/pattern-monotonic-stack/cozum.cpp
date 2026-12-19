#include <algorithm>
#include <cassert>
#include <print>
#include <vector>

using std::vector;

// Her gün için: daha sıcak bir güne kaç gün var? Yoksa 0. O(n)
vector<int> daysUntilWarmer(const vector<int>& temps) {
  vector<int> wait(temps.size(), 0);
  vector<int> stack; // cevabını bekleyen günlerin index'leri
  for (int i = 0; i < std::ssize(temps); i++) {
    while (!stack.empty() && temps[stack.back()] < temps[i]) {
      wait[stack.back()] = i - stack.back();
      stack.pop_back();
    }
    stack.push_back(i);
  }
  return wait;
}

// Histograma sığan en büyük dikdörtgenin alanı. O(n)
int largestRectangle(const vector<int>& heights) {
  vector<int> stack; // boyları küçükten büyüğe giden sütunlar
  int n = heights.size(), best = 0;
  for (int i = 0; i <= n; i++) {
    int current = i < n ? heights[i] : 0; // sondaki 0, stack'i boşaltır
    while (!stack.empty() && heights[stack.back()] >= current) {
      int height = heights[stack.back()];
      stack.pop_back();
      int left = stack.empty() ? 0 : stack.back() + 1;
      best = std::max(best, height * (i - left));
    }
    stack.push_back(i);
  }
  return best;
}

// --- deneme ---
int main() {
  assert((daysUntilWarmer({21, 19, 20, 24, 22, 25}) == vector<int>{3, 1, 1, 2, 1, 0}));
  assert((daysUntilWarmer({20, 20}) == vector<int>{0, 0})); // eşit, daha sıcak değildir
  assert(largestRectangle({3, 1, 4, 5, 2}) == 8);
  assert(largestRectangle({2, 2, 2}) == 6);
  assert(largestRectangle({}) == 0);

  // Basit çözümle aynı sonuç: her başlangıçtan sağa uzat.
  vector<int> wave;
  for (int i = 0; i < 300; i++) wave.push_back(i * 7919 % 101);
  int slow = 0;
  for (int i = 0; i < 300; i++) {
    for (int j = i, low = wave[i]; j < 300; j++) {
      low = std::min(low, wave[j]);
      slow = std::max(slow, low * (j - i + 1));
    }
  }
  assert(largestRectangle(wave) == slow);
  std::println("tamam");
}
