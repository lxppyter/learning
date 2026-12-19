#include <algorithm>
#include <array>
#include <cassert>
#include <print>
#include <string>
#include <vector>

using std::string, std::vector;

// Değerler 0 ile max arasında. Karşılaştırma yok, sayma var: O(n + max)
vector<int> countingSort(const vector<int>& nums, int max) {
  vector<int> counts(max + 1, 0);
  for (int x : nums) counts[x]++;
  vector<int> out;
  for (int value = 0; value <= max; value++) out.insert(out.end(), counts[value], value);
  return out;
}

// Negatif olmayan tam sayılar, en sağdaki basamaktan başlayarak. O(basamak · n)
vector<int> radixSort(vector<int> nums) {
  int max = nums.empty() ? 0 : std::ranges::max(nums);
  for (long long unit = 1; unit <= max; unit *= 10) { // int olsaydı son çarpmada taşabilirdi
    std::array<vector<int>, 10> buckets;
    for (int x : nums) buckets[x / unit % 10].push_back(x); // sona ekle: stable kalır
    nums.clear();
    for (const auto& bucket : buckets) nums.insert(nums.end(), bucket.begin(), bucket.end());
  }
  return nums;
}

struct Student {
  string name;
  int score;
};

// Puana göre büyükten küçüğe, eşitse ada göre. O(n log n)
vector<string> ranking(vector<Student> students) {
  std::ranges::sort(students, [](const Student& a, const Student& b) {
    if (a.score != b.score) return a.score > b.score;
    return a.name < b.name;
  });
  vector<string> names;
  for (const Student& s : students) names.push_back(s.name);
  return names;
}

// --- deneme ---
int main() {
  assert((countingSort({3, 1, 3, 0, 1, 3}, 3) == vector<int>{0, 1, 1, 3, 3, 3}));
  assert(countingSort({}, 120).empty());

  assert((radixSort({170, 45, 75, 90, 802, 24, 2, 66}) == vector<int>{2, 24, 45, 66, 75, 90, 170, 802}));
  assert((radixSort({0, 0}) == vector<int>{0, 0}));

  vector<int> many;
  for (int i = 0; i < 50'000; i++) many.push_back(i * 7919LL % 100'003);
  vector<int> expected = many;
  std::ranges::sort(expected);
  assert(radixSort(many) == expected);

  assert((ranking({{"Ece", 85}, {"Can", 90}, {"Ada", 85}}) == vector<string>{"Can", "Ada", "Ece"}));
  std::println("tamam");
}
