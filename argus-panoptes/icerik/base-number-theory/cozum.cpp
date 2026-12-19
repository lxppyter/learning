#include <cassert>
#include <print>
#include <utility>
#include <vector>

using std::vector;

// İkisini de bölen en büyük sayı. O(log min(a, b)). Hazırı: std::gcd
long long gcd(long long a, long long b) {
  while (b != 0) a = std::exchange(b, a % b);
  return a;
}

// İkisine de bölünen en küçük sayı. Önce böl, sonra çarp: taşma riski azalır
long long lcm(long long a, long long b) { return a / gcd(a, b) * b; }

// n'e kadar (n dahil) bütün asallar: sieve of Eratosthenes. O(n log log n)
vector<int> primesUpTo(int n) {
  vector<bool> isPrime(n + 1, true);
  vector<int> primes;
  for (int p = 2; p <= n; p++) {
    if (!isPrime[p]) continue;
    primes.push_back(p);
    for (long long multiple = 1LL * p * p; multiple <= n; multiple += p) isPrime[multiple] = false;
  }
  return primes;
}

// base^exp % mod. mod ≤ 3 milyar iken çarpımlar 64 bite sığar. O(log exp)
long long powMod(long long base, long long exp, long long mod) {
  long long result = 1 % mod;
  base %= mod;
  for (; exp > 0; exp /= 2) {
    if (exp % 2 == 1) result = result * base % mod; // üssün bu biti 1
    base = base * base % mod;
  }
  return result;
}

// --- deneme ---
int main() {
  assert(gcd(48, 36) == 12);
  assert(gcd(17, 5) == 1);
  assert(gcd(1920, 1080) == 120); // 16 : 9
  assert(lcm(12, 18) == 36);

  assert((primesUpTo(30) == vector<int>{2, 3, 5, 7, 11, 13, 17, 19, 23, 29}));
  assert(primesUpTo(1).empty());
  assert(primesUpTo(1'000'000).size() == 78'498);

  assert(powMod(2, 13, 1000) == 192); // 8192 % 1000
  const long long P = 1'000'000'007;  // asal
  assert(powMod(2, P - 1, P) == 1);   // Fermat: a^(p−1) % p = 1
  std::println("tamam");
}
