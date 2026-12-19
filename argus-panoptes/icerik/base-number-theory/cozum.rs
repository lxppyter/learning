// İkisini de bölen en büyük sayı. O(log min(a, b))
fn gcd(mut a: u64, mut b: u64) -> u64 {
    while b != 0 {
        (a, b) = (b, a % b);
    }
    a
}

// İkisine de bölünen en küçük sayı. Önce böl, sonra çarp: taşma riski azalır
fn lcm(a: u64, b: u64) -> u64 {
    a / gcd(a, b) * b
}

// n'e kadar (n dahil) bütün asallar: sieve of Eratosthenes. O(n log log n)
fn primes_up_to(n: usize) -> Vec<usize> {
    let mut is_prime = vec![true; n + 1];
    let mut primes = Vec::new();
    for p in 2..=n {
        if is_prime[p] {
            primes.push(p);
            for multiple in (p * p..=n).step_by(p) {
                is_prime[multiple] = false;
            }
        }
    }
    primes
}

// base^exp % mod. Çarpımlar 64 bite sığsın diye modulus < 2^32 olmalı. O(log exp)
fn pow_mod(mut base: u64, mut exp: u64, modulus: u64) -> u64 {
    let mut result = 1 % modulus;
    base %= modulus;
    while exp > 0 {
        if exp % 2 == 1 {
            result = result * base % modulus; // üssün bu biti 1
        }
        base = base * base % modulus;
        exp /= 2;
    }
    result
}

// --- deneme ---
fn main() {
    assert_eq!(gcd(48, 36), 12);
    assert_eq!(gcd(17, 5), 1);
    assert_eq!(gcd(1920, 1080), 120); // 16 : 9
    assert_eq!(lcm(12, 18), 36);

    assert_eq!(primes_up_to(30), vec![2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
    assert!(primes_up_to(1).is_empty());
    assert_eq!(primes_up_to(1_000_000).len(), 78_498);

    assert_eq!(pow_mod(2, 13, 1000), 192); // 8192 % 1000
    const P: u64 = 1_000_000_007; // asal
    assert_eq!(pow_mod(2, P - 1, P), 1); // Fermat: a^(p−1) % p = 1
    println!("tamam");
}
