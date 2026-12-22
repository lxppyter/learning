package main

import (
	"cmp"
	"fmt"
	"math/rand"
	"slices"
)

type Interval struct{ start, end int }

// Çakışmayan en çok etkinlik: en erken biteni al. O(n log n)
func SelectActivities(items []Interval) []Interval {
	sorted := slices.Clone(items)
	slices.SortFunc(sorted, func(a, b Interval) int { return cmp.Compare(a.end, b.end) })
	out := []Interval{}
	for _, x := range sorted {
		if len(out) == 0 || x.start >= out[len(out)-1].end { // uç uca değenler çakışmaz
			out = append(out, x)
		}
	}
	return out
}

// Bütün seçenekleri dener. Yavaş (O(2ⁿ)) ama kesin doğru: greedy'yi sınamak için.
func bruteForce(items []Interval) int {
	if len(items) == 0 {
		return 0
	}
	first, rest := items[0], items[1:]
	compatible := []Interval{}
	for _, x := range rest {
		if x.start >= first.end || x.end <= first.start {
			compatible = append(compatible, x)
		}
	}
	return max(bruteForce(rest), 1+bruteForce(compatible))
}

// a[i]: i'den en fazla kaç adım atlanabilir. Sona ulaşılır mı? O(n)
func CanReachEnd(a []int) bool {
	farthest := 0
	for i, jump := range a {
		if i > farthest {
			return false // buraya hiç gelinemedi
		}
		farthest = max(farthest, i+jump)
	}
	return true
}

// En az isteyen çocuğa yeten en küçük kurabiye.
func ContentChildren(needs, cookies []int) int {
	wanted, sizes := slices.Clone(needs), slices.Clone(cookies)
	slices.Sort(wanted)
	slices.Sort(sizes)
	fed := 0
	for _, c := range sizes {
		if fed < len(wanted) && c >= wanted[fed] {
			fed++
		}
	}
	return fed
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	day := []Interval{{9, 11}, {9, 10}, {11, 13}, {10, 12}, {13, 17}, {12, 14}}
	check(slices.Equal(SelectActivities(day), []Interval{{9, 10}, {10, 12}, {12, 14}}), "dersteki tablo")
	check(len(SelectActivities([]Interval{{9, 18}, {10, 11}, {12, 13}})) == 2, "erken başlayan kuralı yanılır")
	check(len(SelectActivities([]Interval{{9, 12}, {11, 13}, {12, 15}})) == 2, "kısa olan kuralı yanılır")

	// 300 küçük rastgele günde greedy, brute force ile aynı sonucu vermeli.
	for range 300 {
		items := make([]Interval, 8)
		for i := range items {
			start := rand.Intn(12)
			items[i] = Interval{start, start + 1 + rand.Intn(5)}
		}
		check(len(SelectActivities(items)) == bruteForce(items), "brute force ile aynı")
	}

	check(CanReachEnd([]int{2, 3, 1, 1, 4}) && CanReachEnd([]int{0}), "ulaşılır")
	check(!CanReachEnd([]int{3, 2, 1, 0, 4}), "takılır")
	check(ContentChildren([]int{1, 2, 5, 6, 7}, []int{1, 3, 4, 5, 8}) == 4, "kurabiyeler")
	fmt.Println("tamam")
}
