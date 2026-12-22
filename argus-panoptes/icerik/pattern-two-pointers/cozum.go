package main

import (
	"fmt"
	"slices"
)

// Sıralı array'de toplamı target olan çiftin index'leri. O(n) süre, O(1) alan
func PairWithSum(a []int, target int) (lo, hi int, ok bool) {
	lo, hi = 0, len(a)-1
	for lo < hi {
		switch sum := a[lo] + a[hi]; {
		case sum == target:
			return lo, hi, true
		case sum < target:
			lo++ // a[lo], kalan en büyükle bile yetmedi
		default:
			hi-- // a[hi], kalan en küçükle bile fazla
		}
	}
	return 0, 0, false
}

// Sıralı slice'tan tekrarları yerinde siler, kısalmış slice'ı döndürür.
func Dedupe(a []int) []int {
	write := 0
	for _, x := range a {
		if write == 0 || x != a[write-1] {
			a[write] = x
			write++
		}
	}
	return a[:write]
}

// Toplamı 0 olan farklı üçlüler. O(n²)
func ThreeSum(nums []int) [][]int {
	a, out := slices.Clone(nums), [][]int{}
	slices.Sort(a)
	for i := 0; i < len(a)-2; i++ {
		if i > 0 && a[i] == a[i-1] {
			continue // aynı ilk eleman
		}
		lo, hi := i+1, len(a)-1
		for lo < hi {
			switch sum := a[i] + a[lo] + a[hi]; {
			case sum < 0:
				lo++
			case sum > 0:
				hi--
			default:
				out = append(out, []int{a[i], a[lo], a[hi]})
				lo++
				for lo < hi && a[lo] == a[lo-1] {
					lo++ // aynı ikinci eleman
				}
			}
		}
	}
	return out
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	lo, hi, ok := PairWithSum([]int{5, 20, 35, 45, 60, 80, 110}, 100)
	check(ok && lo == 1 && hi == 5, "20 + 80")
	lo, hi, ok = PairWithSum([]int{1, 4, 6, 8, 11}, 14)
	check(ok && lo == 2 && hi == 3, "6 + 8")
	_, _, ok = PairWithSum([]int{50}, 100)
	check(!ok, "kendisiyle eşleşmez")

	check(slices.Equal(Dedupe([]int{1, 1, 2, 2, 3}), []int{1, 2, 3}), "tekrarlar")
	check(len(Dedupe(nil)) == 0, "boş")

	check(slices.EqualFunc(ThreeSum([]int{-1, 0, 1, 2, -1, -4}), [][]int{{-1, -1, 2}, {-1, 0, 1}}, slices.Equal[[]int]), "üçlüler")
	check(len(ThreeSum([]int{0, 0, 0, 0})) == 1, "tekrarsız")
	check(len(ThreeSum([]int{1, 2, 3})) == 0, "yok")
	fmt.Println("tamam")
}
