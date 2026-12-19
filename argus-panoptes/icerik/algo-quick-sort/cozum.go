package main

import (
	"fmt"
	"math/rand"
	"slices"
)

// Üçe ayırma: a[:lt] küçük, a[lt:gt] eşit, a[gt:] büyük. O(n)
func partition(a []int) (lt, gt int) {
	pivot := a[rand.Intn(len(a))] // rastgele pivot: sıralı girdi sorun olmaz
	i := 0
	gt = len(a)
	for i < gt {
		switch {
		case a[i] < pivot:
			a[lt], a[i] = a[i], a[lt]
			lt++
			i++
		case a[i] > pivot:
			gt-- // i ilerlemez: gelen elemana bakılmadı
			a[i], a[gt] = a[gt], a[i]
		default:
			i++
		}
	}
	return lt, gt
}

// Yerinde sıralar. Ortalama O(n log n).
func QuickSort(a []int) {
	for len(a) > 1 {
		lt, gt := partition(a)
		left, right := a[:lt], a[gt:]
		// Küçük tarafa recursive in, büyüğüne döngüyle devam et: derinlik O(log n).
		if len(left) < len(right) {
			QuickSort(left)
			a = right
		} else {
			QuickSort(right)
			a = left
		}
	}
}

// k'ıncı en küçük eleman (k = 0 en küçük). Ortalama O(n).
func QuickSelect(items []int, k int) (int, bool) {
	if k < 0 || k >= len(items) {
		return 0, false
	}
	a := slices.Clone(items)
	for {
		lt, gt := partition(a)
		switch {
		case k < lt:
			a = a[:lt]
		case k >= gt:
			a, k = a[gt:], k-gt
		default:
			return a[k], true // k eşitlerin arasında
		}
	}
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	a := []int{7, 2, 9, 4, 5}
	QuickSort(a)
	check(slices.Equal(a, []int{2, 4, 5, 7, 9}), "sıralı")
	QuickSort(nil)

	const n = 50_000
	up, down, mixed, same := make([]int, n), make([]int, n), make([]int, n), make([]int, n)
	for i := range up {
		up[i], down[i], mixed[i], same[i] = i, n-i, (i*7919)%n, 7
	}
	for _, data := range [][]int{up, down, mixed, same} {
		QuickSort(data) // sıralı, ters ve eşit elemanlı girdi de hızlı
		check(slices.IsSorted(data), "büyük array")
	}

	x, _ := QuickSelect([]int{7, 2, 9, 4, 5}, 0)
	check(x == 2, "en küçük")
	x, _ = QuickSelect([]int{7, 2, 9, 4, 5}, 2)
	check(x == 5, "median")
	x, _ = QuickSelect([]int{3, 3, 3, 1}, 1)
	check(x == 3, "eşitler")
	_, ok := QuickSelect([]int{1}, 1)
	check(!ok, "k dışarıda")
	fmt.Println("tamam")
}
