package main

import (
	"fmt"
	"slices"
)

// Boyu k olan pencerelerin en büyük toplamı. O(n)
func MaxSum(a []int, k int) (int, bool) {
	if k < 1 || k > len(a) {
		return 0, false
	}
	sum := 0
	for _, x := range a[:k] {
		sum += x
	}
	best := sum
	for i := k; i < len(a); i++ {
		sum += a[i] - a[i-k] // gireni ekle, çıkanı çıkar
		best = max(best, sum)
	}
	return best, true
}

// Tekrar eden harf içermeyen en uzun parçanın boyu. O(n)
func LongestUnique(s string) int {
	next := map[rune]int{} // harf -> son görüldüğü yerin bir sağı
	left, best := 0, 0
	for right, ch := range []rune(s) {
		left = max(left, next[ch]) // sol uç geri gitmez
		next[ch] = right + 1
		best = max(best, right-left+1)
	}
	return best
}

// Pozitif sayılarda toplamı en az target olan en kısa parça; yoksa 0. O(n)
func ShortestAtLeast(a []int, target int) int {
	best, sum, left := len(a)+1, 0, 0
	for right, x := range a {
		sum += x
		for sum >= target {
			best = min(best, right-left+1) // küçültmeden önce kaydet
			sum -= a[left]
			left++
		}
	}
	if best > len(a) {
		return 0
	}
	return best
}

// Her pencerenin en büyüğü: değerleri azalan sırada tutan index kuyruğu. O(n)
func WindowMax(a []int, k int) []int {
	q, out := []int{}, []int{}
	for i, x := range a {
		for len(q) > 0 && a[q[len(q)-1]] <= x {
			q = q[:len(q)-1] // artık en büyük olamaz
		}
		q = append(q, i)
		if q[0] <= i-k {
			q = q[1:] // pencereden çıktı
		}
		if i >= k-1 {
			out = append(out, a[q[0]])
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
	best, ok := MaxSum([]int{2, 1, 5, 1, 3, 2}, 3)
	check(ok && best == 9, "en büyük toplam")
	_, ok = MaxSum([]int{1, 2}, 3)
	check(!ok, "pencere diziden büyük")

	check(LongestUnique("abcab") == 3, "abcab")
	check(LongestUnique("abba") == 2, "sol uç geri gitmemeli")
	check(LongestUnique("") == 0 && LongestUnique("aaaa") == 1, "uç durumlar")

	check(ShortestAtLeast([]int{2, 3, 1, 2, 4, 3}, 7) == 2, "en kısa")
	check(ShortestAtLeast([]int{1, 1, 1}, 10) == 0, "yok")

	check(slices.Equal(WindowMax([]int{1, 3, -1, -3, 5, 3, 6, 7}, 3), []int{3, 3, 5, 5, 6, 7}), "pencere en büyüğü")
	check(slices.Equal(WindowMax([]int{9, 8, 7}, 1), []int{9, 8, 7}), "k = 1")
	fmt.Println("tamam")
}
