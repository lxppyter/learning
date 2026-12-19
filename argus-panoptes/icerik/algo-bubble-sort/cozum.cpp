#include <cassert>
#include <functional>
#include <print>
#include <string>
#include <utility>
#include <vector>

using std::string, std::vector;

// Yerinde sıralar, yer değiştirme sayısını döndürür. O(n²), sıralı array'de O(n).
template <typename T, typename Less = std::less<T>>
int bubbleSort(vector<T>& a, Less less = {}) {
  int swaps = 0;
  for (int end = static_cast<int>(a.size()) - 1; end > 0; end--) {
    bool swapped = false; // her turun başında sıfırla
    for (int j = 0; j < end; j++) {
      if (less(a[j + 1], a[j])) {
        std::swap(a[j], a[j + 1]);
        swapped = true;
        swaps++;
      }
    }
    if (!swapped) break; // değişiklik yok: array sıralı
  }
  return swaps;
}

// --- deneme ---
struct Person {
  string name;
  int age;
};

int main() {
  vector<int> a{5, 1, 4, 2};
  bubbleSort(a);
  assert((a == vector<int>{1, 2, 4, 5}));

  vector<int> reversed{3, 2, 1}, sorted{1, 2, 3}, empty;
  assert(bubbleSort(reversed) == 3); // ters çift sayısı
  assert(bubbleSort(sorted) == 0);
  assert(bubbleSort(empty) == 0);

  // Stability: yaşı eşit olanların sırası korunur.
  vector<Person> people{{"Ali", 30}, {"Ece", 25}, {"Can", 30}, {"Su", 25}};
  bubbleSort(people, [](const Person& x, const Person& y) { return x.age < y.age; });
  string names;
  for (const Person& p : people) names += p.name + " ";
  assert(names == "Ece Su Ali Can ");
  std::println("tamam");
}
