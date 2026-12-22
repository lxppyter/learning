package main

import (
	"fmt"
	"slices"
	"sort"
)

// [lo, hi] içinde ok(x) doğru olan ilk x. ok: hayır … hayır evet … evet; hi'da doğru olmalı.
// Standart kütüphanedeki sort.Search de aynı işi 0..n aralığında yapar.
func FirstTrue(lo, hi int, ok func(int) bool) int {
	for lo < hi {
		mid := lo + (hi-lo)/2
		if ok(mid) {
			hi = mid // mid cevap olabilir, tut
		} else {
			lo = mid + 1
		}
	}
	return lo
}

// Verilen kapasiteyle, sırayı bozmadan kaç gün sürer? O(n)
func DaysNeeded(weights []int, capacity int) int {
	days, load := 1, 0
	for _, w := range weights {
		if load+w > capacity {
			days++ // sığmadı: yeni gün
			load = 0
		}
		load += w
	}
	return days
}

// days günde taşıyan en küçük kapasite. O(n log toplam)
func MinCapacity(weights []int, days int) int {
	total := 0
	for _, w := range weights {
		total += w
	}
	return FirstTrue(slices.Max(weights), total, func(c int) bool { return DaysNeeded(weights, c) <= days })
}

// Sıralı konumlara count istasyon: aralarındaki en küçük mesafe en fazla kaç olabilir?
func MaxMinDistance(sorted []int, count int) int {
	fits := func(d int) bool {
		placed, last := 1, sorted[0]
		for _, x := range sorted {
			if x-last >= d {
				placed++
				last = x
			}
		}
		return placed >= count
	}
	// "Son evet", "ilk hayır"ın bir eksiğidir.
	span := sorted[len(sorted)-1] - sorted[0]
	return FirstTrue(1, span+1, func(d int) bool { return !fits(d) }) - 1
}

// x'in karekökünün tam kısmı.
func IntSqrt(x int) int {
	return FirstTrue(0, x+1, func(r int) bool { return r*r > x }) - 1
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	weights := []int{3, 2, 2, 4, 1, 4}
	for capacity, want := range map[int]int{4: 5, 5: 4, 6: 3, 8: 3, 9: 2} {
		check(DaysNeeded(weights, capacity) == want, "dersteki tablo")
	}
	check(MinCapacity(weights, 3) == 6, "3 gün")
	check(MinCapacity(weights, 4) == 5, "4 gün")
	check(MinCapacity(weights, 1) == 16 && MinCapacity(weights, 6) == 4, "uç durumlar")

	check(MaxMinDistance([]int{1, 2, 4, 8, 9}, 3) == 3, "1, 4, 8")
	check(MaxMinDistance([]int{1, 100}, 2) == 99, "iki nokta")

	for x := 0; x < 1000; x++ {
		check(IntSqrt(x) == sort.Search(x+1, func(r int) bool { return r*r > x })-1, "karekök")
	}
	check(IntSqrt(1_000_000) == 1000, "bin")
	fmt.Println("tamam")
}
