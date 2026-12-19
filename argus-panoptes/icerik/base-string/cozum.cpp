#include <algorithm>
#include <array>
#include <cassert>
#include <print>
#include <string>

using std::string;

// Aynı harfler, aynı sayıda mı? Her byte için bir sayaç. O(n)
bool isAnagram(const string& a, const string& b) {
  std::array<int, 256> counts{};
  for (unsigned char ch : a) counts[ch]++;
  for (unsigned char ch : b) counts[ch]--;
  return std::ranges::all_of(counts, [](int n) { return n == 0; });
}

// "aaabcc" → "a3bc2". C++ string'i değiştirilebilir, sonuna eklemek ucuzdur: O(n)
string compress(const string& s) {
  string out;
  for (size_t start = 0, end = 0; start < s.size(); start = end) {
    while (end < s.size() && s[end] == s[start]) end++;
    out += s[start];
    if (end - start > 1) out += std::to_string(end - start);
  }
  return out;
}

// Tersten de aynı okunan en uzun parça: her ortadan dışa açıl. O(n²) süre, O(1) alan
string longestPalindrome(const string& s) {
  int n = s.size(), from = 0, length = 0;
  for (int center = 0; center < 2 * n - 1; center++) {
    int left = center / 2; // çift center bir harf, tek center iki harfin arası
    int right = left + center % 2;
    while (left >= 0 && right < n && s[left] == s[right]) {
      left--;
      right++;
    }
    if (right - left - 1 > length) {
      from = left + 1;
      length = right - left - 1;
    }
  }
  return s.substr(from, length);
}

// --- deneme ---
int main() {
  assert(isAnagram("KABAK", "BAKKA"));
  assert(!isAnagram("KABAK", "BAKAR"));
  assert(!isAnagram("aab", "ab"));

  assert(compress("aaabcc") == "a3bc2");
  assert(compress("abc") == "abc");
  assert(compress("") == "");

  assert(longestPalindrome("kabakta") == "kabak");
  assert(longestPalindrome("xabbay") == "abba"); // orta, iki harfin arası
  assert(longestPalindrome("") == "");
  std::println("tamam");
}
