package main

import (
	"fmt"
	"math"
	"slices"
)

func table(n int) [][]int {
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
	}
	return f
}

// Kalası verilen noktalardan kesmenin en düşük ücreti; her kesim parçanın boyu kadar. O(n³)
func CutCost(length int, cuts []int) int {
	points := append([]int{0, length}, cuts...)
	slices.Sort(points)
	n := len(points)
	f := table(n)                  // f[i][j]: i ile j noktası arası
	for gap := 2; gap < n; gap++ { // kısa parçadan uzuna
		for i := 0; i+gap < n; i++ {
			j, best := i+gap, math.MaxInt
			for k := i + 1; k < j; k++ {
				best = min(best, f[i][k]+f[k][j]) // ilk kesim k'da
			}
			f[i][j] = points[j] - points[i] + best
		}
	}
	return f[0][n-1]
}

// Harf silerek elde edilen en uzun palindrome'un boyu. O(n²)
func LongestPalindrome(s string) int {
	n := len(s)
	if n == 0 {
		return 0
	}
	f := table(n)                 // f[i][j]: s[i..j]
	for i := n - 1; i >= 0; i-- { // f[i+1] hazır olsun diye sondan başa
		f[i][i] = 1
		for j := i + 1; j < n; j++ {
			if s[i] == s[j] {
				f[i][j] = f[i+1][j-1] + 2
			} else {
				f[i][j] = max(f[i+1][j], f[i][j-1])
			}
		}
	}
	return f[0][n-1]
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(CutCost(10, []int{2, 4, 7}) == 20, "üç kesim")
	check(CutCost(10, []int{7, 2, 4}) == 20, "sıra önemli değil")
	check(CutCost(10, []int{3}) == 10, "tek kesim")
	check(CutCost(10, nil) == 0, "kesim yok")

	check(LongestPalindrome("KAYMAK") == 5, "KAYAK")
	check(LongestPalindrome("ABC") == 1, "tek harf")
	check(LongestPalindrome("AA") == 2, "iki aynı harf")
	check(LongestPalindrome("") == 0, "boş")
	fmt.Println("tamam")
}
