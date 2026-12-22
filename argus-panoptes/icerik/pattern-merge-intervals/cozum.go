package main

import (
	"cmp"
	"fmt"
	"slices"
)

type Interval struct{ start, end int }

// Uç uca değenler de birleşir. O(n log n)
func Merge(intervals []Interval) []Interval {
	sorted := slices.Clone(intervals) // girdiyi bozma
	slices.SortFunc(sorted, func(a, b Interval) int { return cmp.Compare(a.start, b.start) })
	out := []Interval{}
	for _, x := range sorted {
		if n := len(out); n > 0 && x.start <= out[n-1].end {
			out[n-1].end = max(out[n-1].end, x.end) // içteki interval kısaltmasın
		} else {
			out = append(out, x)
		}
	}
	return out
}

// Sıralı ve çakışmayan listeye ekleme. O(n)
func Insert(sorted []Interval, x Interval) []Interval {
	out, i := []Interval{}, 0
	for ; i < len(sorted) && sorted[i].end < x.start; i++ {
		out = append(out, sorted[i]) // yeniden önce bitenler
	}
	for ; i < len(sorted) && sorted[i].start <= x.end; i++ {
		x = Interval{min(x.start, sorted[i].start), max(x.end, sorted[i].end)}
	}
	return append(append(out, x), sorted[i:]...)
}

// Aynı anda en fazla kaç interval açık? (kaç oda gerekir) O(n log n)
func MaxOverlap(intervals []Interval) int {
	starts, ends := []int{}, []int{}
	for _, x := range intervals {
		starts, ends = append(starts, x.start), append(ends, x.end)
	}
	slices.Sort(starts)
	slices.Sort(ends)
	best, ended := 0, 0
	for i, s := range starts {
		for ends[ended] <= s { // aynı saatte önce bitiş
			ended++
		}
		best = max(best, i+1-ended)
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
	meetings := []Interval{{9, 10}, {13, 15}, {9, 11}, {14, 16}}
	check(slices.Equal(Merge(meetings), []Interval{{9, 11}, {13, 16}}), "takvim")
	check(meetings[0] == Interval{9, 10}, "girdi bozulmadı")
	check(slices.Equal(Merge([]Interval{{1, 4}, {2, 3}, {5, 7}, {6, 8}, {8, 9}}), []Interval{{1, 4}, {5, 9}}), "soru 1")
	check(len(Merge(nil)) == 0, "boş")

	got := Insert([]Interval{{1, 2}, {3, 5}, {6, 7}, {8, 10}, {12, 16}}, Interval{4, 8})
	check(slices.Equal(got, []Interval{{1, 2}, {3, 10}, {12, 16}}), "araya ekleme")
	check(slices.Equal(Insert(nil, Interval{4, 8}), []Interval{{4, 8}}), "boşa ekleme")
	check(slices.Equal(Insert([]Interval{{5, 6}}, Interval{1, 2}), []Interval{{1, 2}, {5, 6}}), "başa ekleme")

	check(MaxOverlap(meetings) == 2, "iki oda")
	check(MaxOverlap([]Interval{{9, 10}, {10, 11}}) == 1, "oda boşaldı")
	check(MaxOverlap(nil) == 0, "toplantı yok")
	fmt.Println("tamam")
}
