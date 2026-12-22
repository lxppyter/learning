#include <algorithm>
#include <cassert>
#include <optional>
#include <print>
#include <string>
#include <unordered_map>
#include <vector>

using std::string;
using std::vector;

constexpr long long BASE = 911'383;
constexpr long long MOD = 67'108'859; // asal

// Uzunluğu m olan her parçanın hash'i. O(n)
vector<long long> hashes(const string& text, size_t m) {
  if (m > text.size()) return {};
  auto code = [&](size_t i) -> long long { return static_cast<unsigned char>(text[i]); };
  long long hash = 0, power = 1; // power: BASE^m
  for (size_t i = 0; i < m; i++) {
    hash = (hash * BASE + code(i)) % MOD;
    power = power * BASE % MOD;
  }
  vector<long long> out{hash};
  for (size_t i = m; i < text.size(); i++) {
    long long leaving = code(i - m) * power % MOD;
    hash = (hash * BASE + code(i) + MOD - leaving) % MOD;
    out.push_back(hash);
  }
  return out;
}

// word'ün metindeki ilk yeri, yoksa npos. Ortalama O(n + m)
size_t find(const string& text, const string& word) {
  size_t m = word.size();
  long long target = hashes(word, m)[0];
  auto all = hashes(text, m);
  for (size_t i = 0; i < all.size(); i++) {
    if (all[i] == target && text.compare(i, m, word) == 0) return i; // harflere de bak
  }
  return string::npos;
}

// İki metnin, uzunluğu m olan ortak bir parçası
std::optional<string> sharedPiece(const string& a, const string& b, size_t m) {
  std::unordered_map<long long, vector<size_t>> starts;
  auto inA = hashes(a, m), inB = hashes(b, m);
  for (size_t i = 0; i < inA.size(); i++) starts[inA[i]].push_back(i);
  for (size_t i = 0; i < inB.size(); i++) {
    for (size_t s : starts[inB[i]]) {
      if (a.compare(s, m, b, i, m) == 0) return b.substr(i, m);
    }
  }
  return std::nullopt;
}

// İki metnin en uzun ortak parçası. Ortalama O(n log n)
string longestShared(const string& a, const string& b) {
  string best;
  size_t lo = 1, hi = std::min(a.size(), b.size());
  while (lo <= hi) {
    size_t mid = (lo + hi) / 2;
    if (auto piece = sharedPiece(a, b, mid)) {
      best = *piece;
      lo = mid + 1; // daha uzunu da olabilir
    } else {
      hi = mid - 1;
    }
  }
  return best;
}

// --- deneme ---
int main() {
  assert(find("bir berber bir berbere", "berbere") == 15);
  assert(find("abab", "ba") == 1);
  assert(find("abc", "abcd") == string::npos);
  assert(find("abc", "") == 0);

  assert(longestShared("the red fox ran", "a red fox sat") == " red fox ");
  assert(longestShared("abc", "xyz").empty());
  assert(longestShared("", "abc").empty());

  string text;
  for (int i = 0; i < 300; i++) text += "ab"[i * i * 7 % 11 % 2];
  for (size_t i = 0; i + 12 <= text.size(); i++) {
    string word = text.substr(i, 12);
    assert(find(text, word) == text.find(word)); // hazır aramayla aynı
  }
  std::println("tamam");
}
