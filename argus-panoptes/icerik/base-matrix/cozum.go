package main

import (
	"fmt"
	"slices"
)

// Kare matrix'i yerinde, saat yönünde 90° döndürür. O(n²) süre, O(1) alan
func Rotate(m [][]int) {
	for r := range m {
		for c := r + 1; c < len(m); c++ {
			m[r][c], m[c][r] = m[c][r], m[r][c] // transpose
		}
	}
	for _, row := range m {
		slices.Reverse(row)
	}
}

// Dıştan içe dolanarak bütün hücreler. O(satır · sütun)
func Spiral(m [][]int) []int {
	out := []int{}
	top, bottom, left, right := 0, len(m)-1, 0, len(m[0])-1
	for top <= bottom && left <= right {
		for c := left; c <= right; c++ {
			out = append(out, m[top][c])
		}
		top++
		for r := top; r <= bottom; r++ {
			out = append(out, m[r][right])
		}
		right--
		if top <= bottom { // satır kaldıysa
			for c := right; c >= left; c-- {
				out = append(out, m[bottom][c])
			}
		}
		bottom--
		if left <= right { // sütun kaldıysa
			for r := bottom; r >= top; r-- {
				out = append(out, m[r][left])
			}
		}
		left++
	}
	return out
}

// (r, c)'nin dört komşusundaki değerler; matrix'in dışına çıkanlar atlanır
func Neighbours(m [][]int, r, c int) []int {
	out := []int{}
	for _, d := range [][2]int{{-1, 0}, {0, 1}, {1, 0}, {0, -1}} { // yukarı, sağ, aşağı, sol
		nr, nc := r+d[0], c+d[1]
		if nr >= 0 && nr < len(m) && nc >= 0 && nc < len(m[0]) {
			out = append(out, m[nr][nc])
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
	same := func(a, b [][]int) bool { return slices.EqualFunc(a, b, slices.Equal[[]int]) }
	photo := [][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}
	check(slices.Equal(Neighbours(photo, 1, 1), []int{2, 6, 8, 4}), "orta")
	check(slices.Equal(Neighbours(photo, 0, 0), []int{2, 4}), "köşede iki komşu var")

	Rotate(photo)
	check(same(photo, [][]int{{7, 4, 1}, {8, 5, 2}, {9, 6, 3}}), "döndür")
	for range 3 {
		Rotate(photo)
	}
	check(same(photo, [][]int{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}), "dört kez döndürünce başa döner")

	wide := [][]int{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}}
	check(slices.Equal(Spiral(wide), []int{1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7}), "spiral")
	check(slices.Equal(Spiral([][]int{{1, 2, 3}}), []int{1, 2, 3}), "tek satır iki kez okunmaz")
	check(slices.Equal(Spiral([][]int{{1}, {2}, {3}}), []int{1, 2, 3}), "tek sütun")
	fmt.Println("tamam")
}
