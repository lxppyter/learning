package main

import (
	"fmt"
	"slices"
)

// Yerinde sıralar, yer değiştirme sayısını döndürür. O(n²), sıralı array'de O(n).
func BubbleSort[T any](a []T, less func(x, y T) bool) int {
	swaps := 0
	for end := len(a) - 1; end > 0; end-- {
		swapped := false // her turun başında sıfırla
		for j := 0; j < end; j++ {
			if less(a[j+1], a[j]) {
				a[j], a[j+1] = a[j+1], a[j]
				swapped = true
				swaps++
			}
		}
		if !swapped {
			break // değişiklik yok: array sıralı
		}
	}
	return swaps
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
	num := func(x, y int) bool { return x < y }
	a := []int{5, 1, 4, 2}
	BubbleSort(a, num)
	check(slices.Equal(a, []int{1, 2, 4, 5}), "sıralı")

	check(BubbleSort([]int{3, 2, 1}, num) == 3, "ters çift sayısı")
	check(BubbleSort([]int{1, 2, 3}, num) == 0, "zaten sıralı")
	check(BubbleSort(nil, num) == 0, "boş")

	// Stability: yaşı eşit olanların sırası korunur.
	people := []person{{"Ali", 30}, {"Ece", 25}, {"Can", 30}, {"Su", 25}}
	BubbleSort(people, func(x, y person) bool { return x.age < y.age })
	check(slices.Equal(people, []person{{"Ece", 25}, {"Su", 25}, {"Ali", 30}, {"Can", 30}}), "stable")
	fmt.Println("tamam")
}
