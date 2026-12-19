package main

import (
	"fmt"
	"slices"
)

// Kararlı sıralama. Yeni dizi ve ters çift sayısı döndürür. O(n log n), ek alan O(n)
func MergeSort[T any](items []T, key func(T) int) ([]T, int) {
	a := slices.Clone(items)
	buf := make([]T, len(a)) // tek yardımcı dizi yeter
	inversions := 0

	var sort func(lo, hi int) // [lo, hi) aralığı
	sort = func(lo, hi int) {
		if hi-lo < 2 {
			return // 0 ya da 1 eleman sıralıdır
		}
		mid := (lo + hi) / 2
		sort(lo, mid)
		sort(mid, hi)
		i, j := lo, mid
		for k := lo; k < hi; k++ {
			// Eşitlikte soldakini al: kararlılık buradan gelir.
			if j >= hi || (i < mid && key(a[i]) <= key(a[j])) {
				buf[k] = a[i]
				i++
			} else {
				inversions += mid - i // sağdaki, soldaki kalanların hepsinden küçük
				buf[k] = a[j]
				j++
			}
		}
		copy(a[lo:hi], buf[lo:hi])
	}
	sort(0, len(a))
	return a, inversions
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

type person struct {
	name string
	age  int
}

func main() {
	id := func(x int) int { return x }
	sorted, _ := MergeSort([]int{38, 27, 43, 3}, id)
	check(slices.Equal(sorted, []int{3, 27, 38, 43}), "sıralı")
	empty, _ := MergeSort([]int{}, id)
	check(len(empty) == 0, "boş")

	_, n := MergeSort([]int{3, 1, 2}, id)
	check(n == 2, "ters çift 2")
	_, n = MergeSort([]int{5, 4, 3, 2, 1}, id)
	check(n == 10, "ters çift 10")
	_, n = MergeSort([]int{2, 2, 2}, id)
	check(n == 0, "eşitler")

	people, _ := MergeSort([]person{{"Ali", 30}, {"Ece", 25}, {"Can", 30}, {"Su", 25}}, func(p person) int { return p.age })
	check(slices.Equal(people, []person{{"Ece", 25}, {"Su", 25}, {"Ali", 30}, {"Can", 30}}), "kararlı")

	big := make([]int, 10_007)
	for i := range big {
		big[i] = (i * 7919) % 10_007
	}
	sorted, _ = MergeSort(big, id)
	for i, x := range sorted {
		check(i == x, "büyük dizi")
	}
	fmt.Println("tamam")
}
