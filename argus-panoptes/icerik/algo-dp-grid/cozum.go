package main

import (
	"fmt"
	"math"
	"slices"
)

// En ucuz yolun maliyeti ve adımları ("sağ" / "aşağı"). O(satır · sütun)
func CheapestPath(grid [][]int) (int, []string) {
	f := make([][]int, len(grid)) // f[r][c]: (r, c)'ye varmanın en düşük maliyeti
	for r, row := range grid {
		f[r] = make([]int, len(row))
		for c, cost := range row {
			up, left := math.MaxInt, math.MaxInt
			if r > 0 {
				up = f[r-1][c]
			}
			if c > 0 {
				left = f[r][c-1]
			}
			if r+c > 0 {
				cost += min(up, left)
			}
			f[r][c] = cost
		}
	}

	// Köşeden geriye: her adımda ucuz olan komşuya dön.
	r, c := len(grid)-1, len(grid[0])-1
	total, path := f[r][c], []string{}
	for r+c > 0 {
		if c == 0 || (r > 0 && f[r-1][c] <= f[r][c-1]) {
			path = append(path, "aşağı")
			r--
		} else {
			path = append(path, "sağ")
			c--
		}
	}
	slices.Reverse(path)
	return total, path
}

// Engellere (1) basmadan kaç yol var? Tek satır bellek: O(sütun)
func CountPaths(blocked [][]int) int {
	row := make([]int, len(blocked[0]))
	row[0] = 1
	for _, line := range blocked {
		for c, wall := range line {
			if wall == 1 {
				row[c] = 0
			} else if c > 0 {
				row[c] += row[c-1] // üstteki (eski değer) + soldaki
			}
		}
	}
	return row[len(row)-1]
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	same := func(grid [][]int, cost int, path ...string) bool {
		gotCost, gotPath := CheapestPath(grid)
		return gotCost == cost && slices.Equal(gotPath, path)
	}
	check(same([][]int{{1, 3, 1}, {1, 5, 1}, {4, 2, 1}}, 7, "sağ", "sağ", "aşağı", "aşağı"), "depo")
	check(same([][]int{{5}}, 5), "tek kare")
	check(same([][]int{{1, 2, 3}}, 6, "sağ", "sağ"), "tek satır")

	check(CountPaths([][]int{{0, 0, 0}, {0, 0, 0}, {0, 0, 0}}) == 6, "engelsiz")
	check(CountPaths([][]int{{0, 0, 0}, {0, 1, 0}, {0, 0, 0}}) == 2, "ortası kapalı")
	check(CountPaths([][]int{{0, 0, 0}, {0, 0, 0}}) == 3, "2 × 3")
	check(CountPaths([][]int{{0, 1, 0}}) == 0, "engelden sonrası ulaşılamaz")
	check(CountPaths([][]int{{1}}) == 0, "başlangıç kapalı")
	fmt.Println("tamam")
}
