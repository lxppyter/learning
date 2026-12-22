package main

import (
	"cmp"
	"fmt"
	"slices"
)

type Visit struct{ Enter, Leave int }

// Aynı anda en çok kaç kişi vardı, bu ne zaman başladı? Kimse yoksa 0, 0. O(n log n)
func Busiest(visits []Visit) (count, at int) {
	type event struct{ time, change int }
	var events []event
	for _, v := range visits {
		events = append(events, event{v.Enter, 1}, event{v.Leave, -1})
	}
	slices.SortFunc(events, func(a, b event) int { // aynı anda önce çıkışlar (−1)
		return cmp.Or(cmp.Compare(a.time, b.time), cmp.Compare(a.change, b.change))
	})

	inside := 0
	for _, e := range events {
		inside += e.change
		if inside > count {
			count, at = inside, e.time
		}
	}
	return count, at
}

type Range struct{ From, To, Amount int }

// Her aralığın tamamına (uçlar dahil) Amount ekler. O(n + aralık sayısı)
func ApplyRanges(n int, ranges []Range) []int {
	change := make([]int, n+1)
	for _, r := range ranges {
		change[r.From] += r.Amount
		change[r.To+1] -= r.Amount // aralık bitti
	}
	for i := 1; i < n; i++ {
		change[i] += change[i-1]
	}
	return change[:n]
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	count, at := Busiest([]Visit{{9, 12}, {10, 11}, {11, 14}, {11, 12}, {13, 15}})
	check(count == 3 && at == 11, "en kalabalık an")
	count, at = Busiest([]Visit{{10, 11}, {11, 12}})
	check(count == 1 && at == 10, "biri çıkarken diğeri giriyor")
	count, at = Busiest(nil)
	check(count == 0 && at == 0, "boş")

	got := ApplyRanges(6, []Range{{0, 2, 10}, {1, 4, 5}, {3, 5, 2}})
	check(slices.Equal(got, []int{10, 15, 15, 7, 7, 2}), "aralıklara ekleme")
	check(slices.Equal(ApplyRanges(3, nil), []int{0, 0, 0}), "aralık yok")
	fmt.Println("tamam")
}
