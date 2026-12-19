package main

import (
	"fmt"
	"math/bits"
)

const inf = 1 << 40

// cost[kişi][iş]. Herkese bir iş: en düşük toplam. O(2ⁿ · n)
func Assign(cost [][]int) int {
	n := len(cost)
	f := make([]int, 1<<n) // f[mask]: bu işler dağıtıldı
	for mask := 1; mask < 1<<n; mask++ {
		f[mask] = inf
	}
	for mask := range f {
		person := bits.OnesCount(uint(mask))
		for job := range n {
			if mask>>job&1 == 1 {
				continue // iş alınmış
			}
			next := mask | 1<<job
			f[next] = min(f[next], f[mask]+cost[person][job])
		}
	}
	return f[len(f)-1]
}

// 0'dan çıkıp her yere bir kez uğrayan ve dönen en kısa tur. O(2ⁿ · n²)
func ShortestTour(dist [][]int) int {
	n := len(dist)
	f := make([][]int, 1<<n) // f[mask][last]: mask gezildi, şu an last'tayız
	for mask := range f {
		f[mask] = make([]int, n)
		for last := range n {
			f[mask][last] = inf
		}
	}
	f[1][0] = 0
	for mask := range f {
		for last := range n {
			if f[mask][last] == inf {
				continue // ulaşılamayan durum
			}
			for next := range n {
				if mask>>next&1 == 1 {
					continue
				}
				to := mask | 1<<next
				f[to][next] = min(f[to][next], f[mask][last]+dist[last][next])
			}
		}
	}
	best := inf
	for last, d := range f[len(f)-1] {
		best = min(best, d+dist[last][0])
	}
	return best
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(Assign([][]int{{4, 1, 3}, {2, 0, 5}, {3, 2, 2}}) == 5, "üç iş")
	check(Assign([][]int{{7}}) == 7, "tek iş")

	check(ShortestTour([][]int{{0, 3, 8, 4}, {3, 0, 5, 7}, {8, 5, 0, 6}, {4, 7, 6, 0}}) == 18, "0 → 1 → 2 → 3 → 0")
	check(ShortestTour([][]int{{0, 1, 9}, {9, 0, 1}, {1, 9, 0}}) == 3, "tek yönlü ucuz yollar")
	check(ShortestTour([][]int{{0}}) == 0, "tek durak")

	// 15 kişi: herkesin en iyi işi farklı, cevap 0 olmalı.
	many := make([][]int, 15)
	for i := range many {
		many[i] = make([]int, 15)
		for j := range many[i] {
			d := i - j*4%15
			many[i][j] = max(d, -d)
		}
	}
	check(Assign(many) == 0, "15 kişi")
	fmt.Println("tamam")
}
