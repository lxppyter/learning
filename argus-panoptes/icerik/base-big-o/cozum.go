package main

import "fmt"

// Defne'nin ilk kodu: herkesi herkesle karşılaştır. O(n²) süre, O(1) bellek
func HasDuplicateSlow(emails []string) (found bool, steps int) {
	for i := range emails {
		for j := i + 1; j < len(emails); j++ {
			steps++
			if emails[i] == emails[j] {
				return true, steps
			}
		}
	}
	return false, steps
}

// Görülenleri sakla, her e-postaya bir kez bak. O(n) süre, O(n) bellek
func HasDuplicate(emails []string) (found bool, steps int) {
	seen := map[string]bool{}
	for _, email := range emails {
		steps++
		if seen[email] {
			return true, steps
		}
		seen[email] = true
	}
	return false, steps
}

// n kaç kez ikiye bölününce 1'e iner? O(log n)
func Halvings(n int) int {
	steps := 0
	for ; n > 1; n /= 2 {
		steps++
	}
	return steps
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	users := func(n int) []string {
		list := make([]string, n)
		for i := range list {
			list[i] = fmt.Sprintf("kullanici%d@ornek.com", i)
		}
		return list
	}
	slow := func(list []string) int { _, steps := HasDuplicateSlow(list); return steps }
	fast := func(list []string) int { _, steps := HasDuplicate(list); return steps }

	check(slow(users(100)) == 4950 && fast(users(100)) == 100, "100 kullanıcı")
	// Girdi 10 katına çıkınca: biri yaklaşık 100 kat, diğeri tam 10 kat iş yapar.
	check(slow(users(1000)) == 499_500 && fast(users(1000)) == 1000, "1000 kullanıcı")

	a, _ := HasDuplicateSlow([]string{"a", "b", "a"})
	b, _ := HasDuplicate([]string{"a", "b", "a"})
	check(a && b, "tekrar var")
	none, _ := HasDuplicate(nil)
	check(!none, "boş liste")

	check(Halvings(1000) == 9, "log₂ 1000 ≈ 9,97")
	check(Halvings(1_000_000) == 19, "1 milyon")
	fmt.Println("tamam")
}
