package main

import (
	"fmt"
	"slices"
)

// Bütün farklı subset'ler. O(n · 2ⁿ)
func Subsets(nums []int) [][]int {
	a := slices.Sorted(slices.Values(nums)) // eşitler yan yana gelsin
	out, path := [][]int{}, []int{}
	var walk func(start int)
	walk = func(start int) {
		out = append(out, slices.Clone(path)) // kopya: path değişmeye devam edecek
		for i := start; i < len(a); i++ {
			if i > start && a[i] == a[i-1] {
				continue // aynı seviyede aynı değer
			}
			path = append(path, a[i]) // seç
			walk(i + 1)               // ilerle
			path = path[:len(path)-1] // geri al
		}
	}
	walk(0)
	return out
}

// Bütün sıralamalar. O(n · n!)
func Permutations(nums []int) [][]int {
	out, path, used := [][]int{}, []int{}, make([]bool, len(nums))
	var walk func()
	walk = func() {
		if len(path) == len(nums) {
			out = append(out, slices.Clone(path))
			return
		}
		for i, x := range nums {
			if used[i] {
				continue
			}
			used[i] = true
			path = append(path, x)
			walk()
			path = path[:len(path)-1]
			used[i] = false
		}
	}
	walk()
	return out
}

// Toplamı target olan combination'lar; her sayı istenildiği kadar kullanılabilir.
func CombinationSum(nums []int, target int) [][]int {
	a := slices.Sorted(slices.Values(nums))
	out, path := [][]int{}, []int{}
	var walk func(start, left int)
	walk = func(start, left int) {
		if left == 0 {
			out = append(out, slices.Clone(path))
		}
		for i := start; i < len(a) && a[i] <= left; i++ { // büyükse sağındakiler de büyük: buda
			path = append(path, a[i])
			walk(i, left-a[i]) // i: aynı sayı tekrar seçilebilir
			path = path[:len(path)-1]
		}
	}
	walk(0, target)
	return out
}

// n vezir: çözümler (satır satır sütun numaraları) ve yerleştirilen vezir sayısı.
func Queens(n int) (solutions [][]int, placed int) {
	path := []int{}
	cols, down, up := make([]bool, n), make([]bool, 2*n), make([]bool, 2*n)
	var walk func(r int)
	walk = func(r int) {
		if r == n {
			solutions = append(solutions, slices.Clone(path))
			return
		}
		for c := range n {
			d, u := r-c+n, r+c // iki yöndeki çaprazın numarası
			if cols[c] || down[d] || up[u] {
				continue // buda
			}
			placed++
			path = append(path, c)
			cols[c], down[d], up[u] = true, true, true
			walk(r + 1)
			cols[c], down[d], up[u] = false, false, false
			path = path[:len(path)-1]
		}
	}
	walk(0)
	return solutions, placed
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func same(a, b [][]int) bool { return slices.EqualFunc(a, b, slices.Equal[[]int]) }

func main() {
	check(same(Subsets([]int{1, 2, 3}), [][]int{{}, {1}, {1, 2}, {1, 2, 3}, {1, 3}, {2}, {2, 3}, {3}}), "subset'ler")
	check(len(Subsets([]int{1, 2, 2})) == 6, "tekrarsız")
	check(same(Permutations([]int{1, 2, 3}), [][]int{{1, 2, 3}, {1, 3, 2}, {2, 1, 3}, {2, 3, 1}, {3, 1, 2}, {3, 2, 1}}), "sıralamalar")
	check(len(Permutations([]int{1, 2, 3, 4, 5})) == 120, "5!")
	check(same(CombinationSum([]int{7, 2, 3, 6}, 7), [][]int{{2, 2, 3}, {7}}), "combination'lar")
	check(len(CombinationSum([]int{2}, 3)) == 0, "yok")

	four, _ := Queens(4)
	check(same(four, [][]int{{1, 3, 0, 2}, {2, 0, 3, 1}}), "4 vezir")
	three, _ := Queens(3)
	check(len(three) == 0, "3 vezir")
	eight, placed := Queens(8)
	check(len(eight) == 92 && placed == 2056, "8 vezir") // pruning sayesinde 16,8 milyon yerine
	fmt.Println("tamam")
}
