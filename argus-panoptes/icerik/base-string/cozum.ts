import assert from "node:assert/strict";

// Aynı harfler, aynı sayıda mı? O(n)
function isAnagram(a: string, b: string): boolean {
  const counts = new Map<string, number>();
  for (const ch of a) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (const ch of b) counts.set(ch, (counts.get(ch) ?? 0) - 1);
  return [...counts.values()].every((n) => n === 0);
}

// "aaabcc" → "a3bc2". Parçalar listede toplanır, en sonda bir kez birleşir: O(n)
function compress(s: string): string {
  const parts: string[] = [];
  for (let start = 0, end = 0; start < s.length; start = end) {
    while (end < s.length && s[end] === s[start]) end++;
    parts.push(s[start]);
    if (end - start > 1) parts.push(String(end - start));
  }
  return parts.join("");
}

// Tersten de aynı okunan en uzun parça: her ortadan dışa açıl. O(n²) süre, O(1) alan
function longestPalindrome(s: string): string {
  let best = "";
  for (let center = 0; center < 2 * s.length - 1; center++) {
    let left = Math.floor(center / 2); // çift center bir harf, tek center iki harfin arası
    let right = left + (center % 2);
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      left--;
      right++;
    }
    if (right - left - 1 > best.length) best = s.slice(left + 1, right);
  }
  return best;
}

// --- deneme ---
assert.ok(isAnagram("KABAK", "BAKKA"));
assert.ok(!isAnagram("KABAK", "BAKAR"));
assert.ok(!isAnagram("aab", "ab"));

assert.equal(compress("aaabcc"), "a3bc2");
assert.equal(compress("abc"), "abc");
assert.equal(compress(""), "");

assert.equal(longestPalindrome("kabakta"), "kabak");
assert.equal(longestPalindrome("xabbay"), "abba"); // orta, iki harfin arası
assert.equal(longestPalindrome(""), "");
console.log("tamam");
