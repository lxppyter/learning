// Aynı harfler, aynı sayıda mı? O(n)
boolean isAnagram(String a, String b) {
  var counts = new HashMap<Character, Integer>();
  for (char ch : a.toCharArray()) counts.merge(ch, 1, Integer::sum);
  for (char ch : b.toCharArray()) counts.merge(ch, -1, Integer::sum);
  return counts.values().stream().allMatch(n -> n == 0);
}

// "aaabcc" → "a3bc2". StringBuilder sayesinde her harf bir kez yazılır: O(n)
String compress(String s) {
  var out = new StringBuilder();
  for (int start = 0, end = 0; start < s.length(); start = end) {
    while (end < s.length() && s.charAt(end) == s.charAt(start)) end++;
    out.append(s.charAt(start));
    if (end - start > 1) out.append(end - start);
  }
  return out.toString();
}

// Tersten de aynı okunan en uzun parça: her ortadan dışa açıl. O(n²) süre, O(1) alan
String longestPalindrome(String s) {
  int from = 0, to = 0; // [from, to)
  for (int center = 0; center < 2 * s.length() - 1; center++) {
    int left = center / 2; // çift center bir harf, tek center iki harfin arası
    int right = left + center % 2;
    while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
      left--;
      right++;
    }
    if (right - left - 1 > to - from) {
      from = left + 1;
      to = right;
    }
  }
  return s.substring(from, to);
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(isAnagram("KABAK", "BAKKA"));
  check(!isAnagram("KABAK", "BAKAR"));
  check(!isAnagram("aab", "ab"));

  check(compress("aaabcc").equals("a3bc2"));
  check(compress("abc").equals("abc"));
  check(compress("").isEmpty());

  check(longestPalindrome("kabakta").equals("kabak"));
  check(longestPalindrome("xabbay").equals("abba")); // orta, iki harfin arası
  check(longestPalindrome("").isEmpty());
  IO.println("tamam");
}
