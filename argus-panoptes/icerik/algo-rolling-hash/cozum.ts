import assert from "node:assert/strict";

const BASE = 911_383;
const MOD = 67_108_859; // asal; çarpımlar 2⁵³'ün altında kalır

// Uzunluğu m olan her parçanın hash'i. O(n)
function hashes(text: string, m: number): number[] {
  if (m > text.length) return [];
  let hash = 0;
  let power = 1; // BASE^m
  for (let i = 0; i < m; i++) {
    hash = (hash * BASE + text.charCodeAt(i)) % MOD;
    power = (power * BASE) % MOD;
  }
  const out = [hash];
  for (let i = m; i < text.length; i++) {
    const leaving = (text.charCodeAt(i - m) * power) % MOD;
    hash = (hash * BASE + text.charCodeAt(i) + MOD - leaving) % MOD;
    out.push(hash);
  }
  return out;
}

// word'ün metindeki ilk yeri, yoksa -1. Ortalama O(n + m)
function find(text: string, word: string): number {
  const m = word.length;
  const [target] = hashes(word, m);
  // Hash tutarsa harflere de bakılır
  return hashes(text, m).findIndex((h, i) => h === target && text.startsWith(word, i));
}

// İki metnin, uzunluğu m olan ortak bir parçası; yoksa null
function sharedPiece(a: string, b: string, m: number): string | null {
  const starts = new Map<number, number[]>();
  hashes(a, m).forEach((h, i) => starts.set(h, [...(starts.get(h) ?? []), i]));
  for (const [i, h] of hashes(b, m).entries()) {
    const piece = b.slice(i, i + m);
    if (starts.get(h)?.some((s) => a.startsWith(piece, s))) return piece;
  }
  return null;
}

// İki metnin en uzun ortak parçası. Ortalama O(n log n)
function longestShared(a: string, b: string): string {
  let best = "";
  let lo = 1;
  let hi = Math.min(a.length, b.length);
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const piece = sharedPiece(a, b, mid);
    if (piece !== null) {
      best = piece;
      lo = mid + 1; // daha uzunu da olabilir
    } else hi = mid - 1;
  }
  return best;
}

// --- deneme ---
assert.equal(find("bir berber bir berbere", "berbere"), 15);
assert.equal(find("abab", "ba"), 1);
assert.equal(find("abc", "abcd"), -1);
assert.equal(find("abc", ""), 0);

assert.equal(longestShared("the red fox ran", "a red fox sat"), " red fox ");
assert.equal(longestShared("abc", "xyz"), "");
assert.equal(longestShared("", "abc"), "");

const text = Array.from({ length: 300 }, (_, i) => "ab"[((i * i * 7) % 11) % 2]).join("");
for (let i = 0; i + 12 <= text.length; i++) {
  const word = text.slice(i, i + 12);
  assert.equal(find(text, word), text.indexOf(word)); // hazır aramayla aynı
}
console.log("tamam");
