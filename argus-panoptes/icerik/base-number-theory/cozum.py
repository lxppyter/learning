def gcd(a, b):
    """İkisini de bölen en büyük sayı. O(log min(a, b)). Hazırı: math.gcd"""
    while b:
        a, b = b, a % b
    return a


def lcm(a, b):
    """İkisine de bölünen en küçük sayı."""
    return a // gcd(a, b) * b


def primes_up_to(n):
    """n'e kadar (n dahil) bütün asallar: sieve of Eratosthenes. O(n log log n)"""
    is_prime = [True] * (n + 1)
    p = 2
    while p * p <= n:
        if is_prime[p]:
            for multiple in range(p * p, n + 1, p):
                is_prime[multiple] = False
        p += 1
    return [i for i in range(2, n + 1) if is_prime[i]]


def pow_mod(base, exp, mod):
    """base^exp % mod. O(log exp). Hazırı: pow(base, exp, mod)"""
    result, base = 1 % mod, base % mod
    while exp > 0:
        if exp % 2 == 1:  # üssün bu biti 1
            result = result * base % mod
        base = base * base % mod
        exp //= 2
    return result


if __name__ == "__main__":
    assert gcd(48, 36) == 12
    assert gcd(17, 5) == 1
    assert gcd(1920, 1080) == 120  # 16 : 9
    assert lcm(12, 18) == 36

    assert primes_up_to(30) == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
    assert primes_up_to(1) == []
    assert len(primes_up_to(1_000_000)) == 78_498

    assert pow_mod(2, 13, 1000) == 192  # 8192 % 1000
    P = 1_000_000_007  # asal
    assert pow_mod(2, P - 1, P) == 1  # Fermat: a^(p−1) % p = 1
    print("tamam")
