import assert from "node:assert/strict";

// İkisini de bölen en büyük sayı. O(log min(a, b))
function gcd(a: number, b: number): number {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

// İkisine de bölünen en küçük sayı. Önce böl, sonra çarp: ara sonuç küçük kalır
function lcm(a: number, b: number): number {
  return (a / gcd(a, b)) * b;
}

// n'e kadar (n dahil) bütün asallar: sieve of Eratosthenes. O(n log log n)
function primesUpTo(n: number): number[] {
  const isPrime = new Array<boolean>(n + 1).fill(true);
  for (let p = 2; p * p <= n; p++) {
    if (!isPrime[p]) continue;
    for (let multiple = p * p; multiple <= n; multiple += p) isPrime[multiple] = false;
  }
  const primes: number[] = [];
  for (let i = 2; i <= n; i++) if (isPrime[i]) primes.push(i);
  return primes;
}

// base^exp % mod. Çarpımlar 2^53'ü geçtiği için BigInt. O(log exp)
function powMod(base: bigint, exp: bigint, mod: bigint): bigint {
  let result = 1n % mod;
  base %= mod;
  while (exp > 0n) {
    if (exp % 2n === 1n) result = (result * base) % mod; // üssün bu biti 1
    base = (base * base) % mod;
    exp /= 2n;
  }
  return result;
}

// --- deneme ---
assert.equal(gcd(48, 36), 12);
assert.equal(gcd(17, 5), 1);
assert.equal(gcd(1920, 1080), 120); // 16 : 9
assert.equal(lcm(12, 18), 36);

assert.deepEqual(primesUpTo(30), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
assert.deepEqual(primesUpTo(1), []);
assert.equal(primesUpTo(1_000_000).length, 78_498);

assert.equal(powMod(2n, 13n, 1000n), 192n); // 8192 % 1000
const P = 1_000_000_007n; // asal
assert.equal(powMod(2n, P - 1n, P), 1n); // Fermat: a^(p−1) % p = 1
console.log("tamam");
