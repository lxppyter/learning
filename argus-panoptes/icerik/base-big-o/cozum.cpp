#include <cassert>
#include <format>
#include <print>
#include <string>
#include <unordered_set>
#include <vector>

using std::string, std::vector;

struct Result {
  bool found;
  int steps;
};

// Defne'nin ilk kodu: herkesi herkesle karşılaştır. O(n²) süre, O(1) bellek
Result hasDuplicateSlow(const vector<string>& emails) {
  int steps = 0;
  for (size_t i = 0; i < emails.size(); i++) {
    for (size_t j = i + 1; j < emails.size(); j++) {
      steps++;
      if (emails[i] == emails[j]) return {true, steps};
    }
  }
  return {false, steps};
}

// Görülenleri sakla, her e-postaya bir kez bak. O(n) süre, O(n) bellek
Result hasDuplicate(const vector<string>& emails) {
  std::unordered_set<string> seen;
  int steps = 0;
  for (const string& email : emails) {
    steps++;
    if (!seen.insert(email).second) return {true, steps}; // zaten vardı
  }
  return {false, steps};
}

// n kaç kez ikiye bölününce 1'e iner? O(log n)
int halvings(int n) {
  int steps = 0;
  for (; n > 1; n /= 2) steps++;
  return steps;
}

// --- deneme ---
vector<string> users(int n) {
  vector<string> list;
  for (int i = 0; i < n; i++) list.push_back(std::format("kullanici{}@ornek.com", i));
  return list;
}

int main() {
  assert(hasDuplicateSlow(users(100)).steps == 4950);
  assert(hasDuplicate(users(100)).steps == 100);

  // Girdi 10 katına çıkınca: biri yaklaşık 100 kat, diğeri tam 10 kat iş yapar.
  assert(hasDuplicateSlow(users(1000)).steps == 499'500);
  assert(hasDuplicate(users(1000)).steps == 1000);

  assert((hasDuplicateSlow({"a", "b", "a"}).found && hasDuplicate({"a", "b", "a"}).found));
  assert(!hasDuplicate({}).found);

  assert(halvings(1000) == 9); // log₂ 1000 ≈ 9,97
  assert(halvings(1'000'000) == 19);
  std::println("tamam");
}
