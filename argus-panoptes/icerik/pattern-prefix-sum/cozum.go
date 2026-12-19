package main

import (
	"fmt"
	"slices"
)

// prefix[i] = ilk i elemanın toplamı; başta 0.
type RangeSum []int

func NewRangeSum(a []int) RangeSum {
	p := make(RangeSum, len(a)+1)
	for i, x := range a {
		p[i+1] = p[i] + x
	}
	return p
}

// [l, r): l dahil, r hariç. O(1)
func (p RangeSum) Sum(l, r int) int { return p[r] - p[l] }

// Toplamı k olan parça sayısı. O(n), negatif sayılarla da çalışır.
func CountWithSum(a []int, k int) int {
	seen := map[int]int{0: 1} // boş prefix: baştan başlayan parçalar için
	prefix, count := 0, 0
	for _, x := range a {
		prefix += x
		count += seen[prefix-k] // önce ara
		seen[prefix]++          // sonra ekle
	}
	return count
}

type Update struct{ l, r, delta int }

// Difference array: her güncelleme O(1), sonda tek geçiş. [l, r) aralığına delta ekler.
func ApplyUpdates(n int, updates []Update) []int {
	diff := make([]int, n+1)
	for _, u := range updates {
		diff[u.l] += u.delta
		diff[u.r] -= u.delta
	}
	for i := 1; i < n; i++ {
		diff[i] += diff[i-1]
	}
	return diff[:n]
}

// İki boyutlu: dikdörtgen toplamı O(1). Alt ve sağ sınırlar hariç.
type MatrixSum [][]int

func NewMatrixSum(m [][]int) MatrixSum {
	p := make(MatrixSum, len(m)+1)
	cols := 0
	if len(m) > 0 {
		cols = len(m[0])
	}
	p[0] = make([]int, cols+1)
	for r, row := range m {
		p[r+1] = make([]int, cols+1)
		for c, x := range row {
			p[r+1][c+1] = x + p[r+1][c] + p[r][c+1] - p[r][c]
		}
	}
	return p
}

func (p MatrixSum) Sum(top, left, bottom, right int) int {
	return p[bottom][right] - p[top][right] - p[bottom][left] + p[top][left]
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	s := NewRangeSum([]int{3, 1, 4, 1, 5})
	check(s.Sum(1, 4) == 6, "dersteki örnek")
	check(s.Sum(0, 5) == 14 && s.Sum(2, 2) == 0, "hepsi ve boş")

	check(CountWithSum([]int{1, 2, 3, -3, 3}, 3) == 5, "dersteki tablo")
	check(CountWithSum([]int{0, 0}, 0) == 3, "sıfırlar")
	check(CountWithSum(nil, 0) == 0, "boş array")

	got := ApplyUpdates(5, []Update{{1, 4, 10}, {2, 5, 5}})
	check(slices.Equal(got, []int{0, 10, 15, 15, 5}), "aralık güncellemeleri")

	m := NewMatrixSum([][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}})
	check(m.Sum(1, 1, 3, 3) == 28, "5 + 6 + 8 + 9")
	check(m.Sum(0, 0, 3, 3) == 45, "bütün tablo")
	fmt.Println("tamam")
}
