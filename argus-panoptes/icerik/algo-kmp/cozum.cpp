#include <cassert>
#include <optional>
#include <print>
#include <sstream>
#include <string>
#include <vector>

using std::string, std::vector;

// lps[i]: p[0..i] parçasının hem başı hem sonu olan en uzun kısmı (kendisi hariç). O(m)
vector<int> buildLps(const string& p) {
  vector<int> lps(p.size(), 0);
  int k = 0; // şu ana kadar uyuşan uzunluk
  for (size_t i = 1; i < p.size(); i++) {
    while (k > 0 && p[i] != p[k]) k = lps[k - 1]; // geri çekil
    if (p[i] == p[k]) k++;
    lps[i] = k;
  }
  return lps;
}

// p'nin text içinde başladığı bütün konumlar (örtüşenler dahil). O(n + m)
vector<int> search(std::istream& text, const string& p) {
  if (p.empty()) return {};
  const vector<int> lps = buildLps(p);
  const int m = p.size();
  vector<int> found;
  int k = 0;
  char ch;
  for (int i = 0; text.get(ch); i++) { // metin tek yönde okunur, geri dönülmez
    while (k > 0 && ch != p[k]) k = lps[k - 1];
    if (ch == p[k]) k++;
    if (k == m) {
      found.push_back(i - k + 1);
      k = lps[k - 1]; // örtüşen eşleşmeler için devam
    }
  }
  return found;
}

vector<int> search(const string& text, const string& p) {
  std::istringstream in(text);
  return search(in, p);
}

// s, küçük bir parçanın tekrarı mı? Öyleyse o parça, değilse boş.
std::optional<string> repeatedUnit(const string& s) {
  if (s.empty()) return std::nullopt;
  int last = buildLps(s).back();
  int unit = s.size() - last;
  if (last == 0 || s.size() % unit != 0) return std::nullopt;
  return s.substr(0, unit);
}

// --- deneme ---
int main() {
  assert((buildLps("ABABC") == vector<int>{0, 0, 1, 2, 0})); // dersteki tablo
  assert((buildLps("AABAA") == vector<int>{0, 1, 0, 1, 2}));

  assert((search("ABABABC", "ABABC") == vector<int>{2}));
  assert((search("AAAA", "AA") == vector<int>{0, 1, 2}));
  assert(search("merhaba", "xyz").empty());
  assert(search("kısa", "çok uzun kelime").empty());

  // Uzun metin: 100.000 harf boyunca bir kez bile geri dönülmez.
  assert((search(string(100'000, 'A') + "B", string(50, 'A') + "B") == vector<int>{99'950}));

  assert(repeatedUnit("ABABAB") == "AB");
  assert(!repeatedUnit("ABABA"));
  std::println("tamam");
}
