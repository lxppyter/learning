package main

import (
	"fmt"
	"slices"
)

// Dilde hazır ordered set yok: sıralı slice ve binary search.
// Arama O(log n), araya ekleme O(n) ama tek bir blok kaydırma.

// Çakışmayan [start, end) rezervasyonları
type Calendar struct{ starts, ends []int } // ends[i], starts[i]'nin bitişi

func (c *Calendar) Book(start, end int) bool {
	i, _ := slices.BinarySearch(c.starts, start) // sonraki rezervasyon
	if i > 0 && c.ends[i-1] > start {
		return false // önceki daha bitmemiş
	}
	if i < len(c.starts) && c.starts[i] < end {
		return false // sonraki erken başlıyor
	}
	c.starts = slices.Insert(c.starts, i, start)
	c.ends = slices.Insert(c.ends, i, end)
	return true
}

// Sıralı listede x'e en yakın değer; eşit uzaklıkta küçük olan. Liste boşsa false. O(log n)
func Nearest(sorted []int, x int) (int, bool) {
	i, _ := slices.BinarySearch(sorted, x)
	switch {
	case len(sorted) == 0:
		return 0, false
	case i == 0:
		return sorted[0], true
	case i == len(sorted) || x-sorted[i-1] <= sorted[i]-x:
		return sorted[i-1], true
	default:
		return sorted[i], true
	}
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	var calendar Calendar
	check(calendar.Book(13, 14), "ilk kayıt")
	check(calendar.Book(9, 11), "öncesine")
	check(calendar.Book(17, 18), "sonrasına")
	check(calendar.Book(14, 16), "önceki tam 14'te bitiyor")
	check(!calendar.Book(10, 12), "önceki 11'de bitiyor")
	check(!calendar.Book(16, 18), "sonraki 17'de başlıyor")
	check(!calendar.Book(9, 10), "aynı anda başlıyor")
	check(calendar.Book(16, 17), "araya tam oturuyor")

	near := func(sorted []int, x, want int) {
		got, ok := Nearest(sorted, x)
		check(ok && got == want, "en yakın")
	}
	near([]int{3, 8, 15}, 10, 8)
	near([]int{3, 8, 15}, 13, 15)
	near([]int{3, 9}, 6, 3) // eşit uzaklık: küçük olan
	near([]int{3, 8}, 1, 3)
	near([]int{3, 8}, 99, 8)
	_, ok := Nearest(nil, 5)
	check(!ok, "boş")
	fmt.Println("tamam")
}
