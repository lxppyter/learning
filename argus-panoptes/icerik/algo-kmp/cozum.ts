import assert from "node:assert/strict";

// lps[i]: p[0..i] parçasının hem başı hem sonu olan en uzun kısmı (kendisi hariç). O(m)
function buildLps(p: string): number[] {
  const lps = new Array<number>(p.length).fill(0);
  let k = 0; // şu ana kadar uyuşan uzunluk
  for (let i = 1; i < p.length; i++) {
    while (k > 0 && p[i] !== p[k]) k = lps[k - 1]; // geri çekil
    if (p[i] === p[k]) k++;
    lps[i] = k;
  }
  return lps;
}

// p'nin text içinde başladığı bütün konumlar (örtüşenler dahil). O(n + m)
function search(text: Iterable<string>, p: string): number[] {
  if (p === "") return [];
  const lps = buildLps(p);
  const found: number[] = [];
  let k = 0;
  let i = 0;
  for (const ch of text) { // metin tek yönde okunur, geri dönülmez
    while (k > 0 && ch !== p[k]) k = lps[k - 1];
    if (ch === p[k]) k++;
    if (k === p.length) {
      found.push(i - k + 1);
      k = lps[k - 1]; // örtüşen eşleşmeler için devam
    }
    i++;
  }
  return found;
}

// s, küçük bir parçanın tekrarı mı? Öyleyse o parça, değilse null.
function repeatedUnit(s: string): string | null {
  const last = buildLps(s).at(-1) ?? 0;
  const unit = s.length - last;
  return last > 0 && s.length % unit === 0 ? s.slice(0, unit) : null;
}

// --- deneme ---
assert.deepEqual(buildLps("ABABC"), [0, 0, 1, 2, 0]); // dersteki tablo
assert.deepEqual(buildLps("AABAA"), [0, 1, 0, 1, 2]);

assert.deepEqual(search("ABABABC", "ABABC"), [2]);
assert.deepEqual(search("AAAA", "AA"), [0, 1, 2]);
assert.deepEqual(search("merhaba", "xyz"), []);
assert.deepEqual(search("kısa", "çok uzun kelime"), []);

// Akış: harfler tek tek geliyor, saklanmıyor.
function* stream(): Generator<string> {
  for (let i = 0; i < 100_000; i++) yield "A";
  yield "B";
}
assert.deepEqual(search(stream(), "A".repeat(50) + "B"), [99_950]);

assert.equal(repeatedUnit("ABABAB"), "AB");
assert.equal(repeatedUnit("ABABA"), null);
console.log("tamam");
