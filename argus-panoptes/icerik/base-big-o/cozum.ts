import assert from "node:assert/strict";

type Result = { found: boolean; steps: number };

// Defne'nin ilk kodu: herkesi herkesle karşılaştır. O(n²) süre, O(1) bellek
function hasDuplicateSlow(emails: string[]): Result {
  let steps = 0;
  for (let i = 0; i < emails.length; i++) {
    for (let j = i + 1; j < emails.length; j++) {
      steps++;
      if (emails[i] === emails[j]) return { found: true, steps };
    }
  }
  return { found: false, steps };
}

// Görülenleri sakla, her e-postaya bir kez bak. O(n) süre, O(n) bellek
function hasDuplicate(emails: string[]): Result {
  const seen = new Set<string>();
  for (const email of emails) {
    if (seen.has(email)) return { found: true, steps: seen.size + 1 };
    seen.add(email);
  }
  return { found: false, steps: emails.length };
}

// n kaç kez ikiye bölününce 1'e iner? O(log n)
function halvings(n: number): number {
  let steps = 0;
  for (; n > 1; n = Math.floor(n / 2)) steps++;
  return steps;
}

// --- deneme ---
const users = (n: number) => Array.from({ length: n }, (_, i) => `kullanici${i}@ornek.com`);

assert.deepEqual(hasDuplicateSlow(users(100)), { found: false, steps: 4950 });
assert.deepEqual(hasDuplicate(users(100)), { found: false, steps: 100 });

// Girdi 10 katına çıkınca: biri yaklaşık 100 kat, diğeri tam 10 kat iş yapar.
assert.equal(hasDuplicateSlow(users(1000)).steps, 499_500);
assert.equal(hasDuplicate(users(1000)).steps, 1000);

assert.ok(hasDuplicateSlow(["a", "b", "a"]).found && hasDuplicate(["a", "b", "a"]).found);
assert.ok(!hasDuplicate([]).found);

assert.equal(halvings(1000), 9); // log₂ 1000 ≈ 9,97
assert.equal(halvings(1_000_000), 19);
console.log("tamam");
