package main

import (
	"fmt"
	"slices"
)

// Yerinde sıralar, yer değiştirme sayısını döndürür. Her zaman O(n²) karşılaştırma.
func SelectionSort(a []int) int {
	swaps := 0
	for i := 0; i < len(a)-1; i++ {
		smallest := i // değeri değil index'i tut
		for j := i + 1; j < len(a); j++ {
			if a[j] < a[smallest] {
				smallest = j
			}
		}
		if smallest != i {
			a[i], a[smallest] = a[smallest], a[i] // tur başına en fazla bir yazma
			swaps++
		}
	}
	return swaps
}

// En büyük k eleman: k tur yeter. O(n · k)
func LargestK(items []int, k int) []int {
	a := slices.Clone(items)
	count := min(k, len(a))
	for i := 0; i < count; i++ {
		largest := i
		for j := i + 1; j < len(a); j++ {
			if a[j] > a[largest] {
				largest = j
			}
		}
		a[i], a[largest] = a[largest], a[i]
	}
	return a[:count]
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	a := []int{29, 10, 14, 37, 13}
	check(SelectionSort(a) == 3, "dersteki tablo")
	check(slices.Equal(a, []int{10, 13, 14, 29, 37}), "sıralı")

	check(SelectionSort([]int{1, 2, 3}) == 0, "zaten sıralı")
	check(SelectionSort(nil) == 0, "boş")

	b := make([]int, 100)
	for i := range b {
		b[i] = (i * 37) % 100
	}
	check(SelectionSort(b) <= 99, "en fazla n-1 yazma")
	check(slices.IsSorted(b), "100 eleman")

	check(slices.Equal(LargestK([]int{4, 9, 1, 7, 8}, 3), []int{9, 8, 7}), "en büyük 3")
	check(slices.Equal(LargestK([]int{1}, 5), []int{1}), "k > n")
	fmt.Println("tamam")
}
