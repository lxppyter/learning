package main

import (
	"fmt"
	"slices"
)

// İkisini de bölen en büyük sayı. O(log min(a, b))
func GCD(a, b int) int {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}

// İkisine de bölünen en küçük sayı. Önce böl, sonra çarp: taşma riski azalır
func LCM(a, b int) int {
	return a / GCD(a, b) * b
}

// n'e kadar (n dahil) bütün asallar: sieve of Eratosthenes. O(n log log n)
func PrimesUpTo(n int) []int {
	composite := make([]bool, n+1) // true: asal değil
	primes := []int{}
	for p := 2; p <= n; p++ {
		if composite[p] {
			continue
		}
		primes = append(primes, p)
		for multiple := p * p; multiple <= n; multiple += p {
			composite[multiple] = true
		}
	}
	return primes
}

// base^exp % mod. mod ≤ 3 milyar iken çarpımlar 64 bite sığar. O(log exp)
func PowMod(base, exp, mod int) int {
	result := 1 % mod
	base %= mod
	for ; exp > 0; exp /= 2 {
		if exp%2 == 1 { // üssün bu biti 1
			result = result * base % mod
		}
		base = base * base % mod
	}
	return result
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(GCD(48, 36) == 12, "karo")
	check(GCD(17, 5) == 1, "ortak bölen yok")
	check(GCD(1920, 1080) == 120, "16 : 9")
	check(LCM(12, 18) == 36, "otobüsler")

	check(slices.Equal(PrimesUpTo(30), []int{2, 3, 5, 7, 11, 13, 17, 19, 23, 29}), "30'a kadar")
	check(len(PrimesUpTo(1)) == 0, "1 asal değil")
	check(len(PrimesUpTo(1_000_000)) == 78_498, "1 milyona kadar")

	check(PowMod(2, 13, 1000) == 192, "8192 % 1000")
	const P = 1_000_000_007 // asal
	check(PowMod(2, P-1, P) == 1, "Fermat: a^(p−1) % p = 1")
	fmt.Println("tamam")
}
