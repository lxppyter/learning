package main

import (
	"fmt"
	"slices"
)

// a[i]'yi max-heap olan a içinde yerine indirir. O(log n)
func siftDown(a []int, i int) {
	for {
		largest := i
		for _, c := range []int{2*i + 1, 2*i + 2} {
			if c < len(a) && a[c] > a[largest] {
				largest = c
			}
		}
		if largest == i {
			return
		}
		a[i], a[largest] = a[largest], a[i]
		i = largest
	}
}

func BuildMaxHeap(a []int) {
	for i := len(a)/2 - 1; i >= 0; i-- { // O(n)
		siftDown(a, i)
	}
}

// Yerinde sıralar. En kötü durumda da O(n log n).
func HeapSort(a []int) {
	BuildMaxHeap(a)
	for end := len(a) - 1; end > 0; end-- {
		a[0], a[end] = a[end], a[0] // en büyük yerine oturdu
		siftDown(a[:end], 0)        // slice, heap'in güncel boyutudur
	}
}

// En büyük k eleman, büyükten küçüğe. O(n + k log n)
func LargestK(items []int, k int) []int {
	a, out := slices.Clone(items), []int{}
	BuildMaxHeap(a)
	for len(a) > 0 && len(out) < k {
		out = append(out, a[0])
		end := len(a) - 1
		a[0] = a[end]
		a = a[:end]
		siftDown(a, 0)
	}
	return out
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	h := []int{4, 10, 3, 5, 1}
	BuildMaxHeap(h)
	check(slices.Equal(h, []int{10, 5, 3, 4, 1}), "dersteki heap")
	HeapSort(h)
	check(slices.Equal(h, []int{1, 3, 4, 5, 10}), "sıralı")

	for _, data := range [][]int{{}, {1}, {2, 1}, {3, 3, 3}, {5, -2, 0, 9, -7, 5}} {
		HeapSort(data)
		check(slices.IsSorted(data), "küçük diziler")
	}
	big := make([]int, 10_007)
	for i := range big {
		big[i] = (i * 7919) % 10_007
	}
	HeapSort(big)
	for i, x := range big {
		check(i == x, "büyük array")
	}

	check(slices.Equal(LargestK([]int{4, 10, 3, 5, 1}, 2), []int{10, 5}), "en büyük 2")
	check(slices.Equal(LargestK([]int{1}, 3), []int{1}), "k > n")
	fmt.Println("tamam")
}
