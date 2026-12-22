// İkisini de bölen en büyük sayı. O(log min(a, b))
long gcd(long a, long b) {
  while (b != 0) {
    long rest = a % b;
    a = b;
    b = rest;
  }
  return a;
}

// İkisine de bölünen en küçük sayı. Önce böl, sonra çarp: taşma riski azalır
long lcm(long a, long b) {
  return a / gcd(a, b) * b;
}

// n'e kadar (n dahil) bütün asallar: sieve of Eratosthenes. O(n log log n)
List<Integer> primesUpTo(int n) {
  var composite = new boolean[n + 1]; // true: asal değil
  var primes = new ArrayList<Integer>();
  for (int p = 2; p <= n; p++) {
    if (composite[p]) continue;
    primes.add(p);
    for (long multiple = (long) p * p; multiple <= n; multiple += p) composite[(int) multiple] = true;
  }
  return primes;
}

// base^exp % mod. mod ≤ 3 milyar iken çarpımlar 64 bite sığar. O(log exp)
long powMod(long base, long exp, long mod) {
  long result = 1 % mod;
  base %= mod;
  for (; exp > 0; exp /= 2) {
    if (exp % 2 == 1) result = result * base % mod; // üssün bu biti 1
    base = base * base % mod;
  }
  return result;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(gcd(48, 36) == 12);
  check(gcd(17, 5) == 1);
  check(gcd(1920, 1080) == 120); // 16 : 9
  check(lcm(12, 18) == 36);

  check(primesUpTo(30).equals(List.of(2, 3, 5, 7, 11, 13, 17, 19, 23, 29)));
  check(primesUpTo(1).isEmpty());
  check(primesUpTo(1_000_000).size() == 78_498);

  check(powMod(2, 13, 1000) == 192); // 8192 % 1000
  final long P = 1_000_000_007; // asal
  check(powMod(2, P - 1, P) == 1); // Fermat: a^(p−1) % p = 1
  IO.println("tamam");
}
