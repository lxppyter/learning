import assert from "node:assert/strict";

type Folder = { own: number; children: Folder[] };

// Klasörün boyutu = kendi dosyaları + alt klasörlerinin boyutu. O(klasör sayısı)
function size(folder: Folder): number {
  let total = folder.own;
  for (const child of folder.children) total += size(child); // alt klasör yoksa döngü dönmez: base case
  return total;
}

// Aynı iş, recursion olmadan: bekleyen klasörleri kendi stack'imizde tutarız.
function sizeWithStack(root: Folder): number {
  let total = 0;
  const waiting = [root];
  while (waiting.length > 0) {
    const folder = waiting.pop()!;
    total += folder.own;
    waiting.push(...folder.children);
  }
  return total;
}

// base üzeri exp (exp ≥ 0). Üs her çağrıda yarıya iner: O(log exp)
function power(base: number, exp: number): number {
  if (exp === 0) return 1; // base case
  const half = power(base, Math.floor(exp / 2)); // bir kez hesapla, iki kez kullan
  return exp % 2 === 0 ? half * half : half * half * base;
}

// --- deneme ---
const leaf = (own: number): Folder => ({ own, children: [] });
const photos: Folder = { own: 3, children: [{ own: 5, children: [leaf(8)] }, leaf(2)] };
assert.equal(size(photos), 18);
assert.equal(sizeWithStack(photos), 18);
assert.equal(size(leaf(0)), 0);

// 100.000 kat iç içe klasör: stack'li sürüm derinliğe takılmaz.
let deep = leaf(1);
for (let i = 1; i < 100_000; i++) deep = { own: 1, children: [deep] };
assert.equal(sizeWithStack(deep), 100_000);

assert.equal(power(2, 10), 1024);
assert.equal(power(2, 13), 8192);
assert.equal(power(7, 0), 1);
console.log("tamam");
