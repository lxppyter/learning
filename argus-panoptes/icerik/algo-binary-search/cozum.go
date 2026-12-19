package main

import (
	"fmt"
	"slices"
)

// Kapalı aralık [lo, hi]. Bulursa index, yoksa -1. O(log n)
func BinarySearch(a []int, x int) int {
	lo, hi := 0, len(a)-1
	for lo <= hi {
		mid := lo + (hi-lo)/2
		switch {
		case a[mid] == x:
			return mid
		case a[mid] < x:
			lo = mid + 1
		default:
			hi = mid - 1
		}
	}
	return -1
}

// Yarı açık aralık [lo, hi). x'ten küçük olmayan ilk konum.
func LowerBound(a []int, x int) int {
	lo, hi := 0, len(a)
	for lo < hi {
		mid := lo + (hi-lo)/2
		if a[mid] < x {
			lo = mid + 1 // mid kesinlikle cevap değil
		} else {
			hi = mid // mid cevap olabilir
		}
	}
	return lo
}

// x'ten büyük ilk konum.
func UpperBound(a []int, x int) int {
	lo, hi := 0, len(a)
	for lo < hi {
		mid := lo + (hi-lo)/2
		if a[mid] <= x {
			lo = mid + 1
		} else {
			hi = mid
		}
	}
	return lo
}

// Döndürülmüş sıralı array: iki yarıdan en az biri her zaman sıralıdır.
func SearchRotated(a []int, x int) int {
	lo, hi := 0, len(a)-1
	for lo <= hi {
		mid := lo + (hi-lo)/2
		if a[mid] == x {
			return mid
		}
		if a[lo] <= a[mid] {
			if a[lo] <= x && x < a[mid] { // sol yarı sıralı ve x içinde
				hi = mid - 1
			} else {
				lo = mid + 1
			}
		} else if a[mid] < x && x <= a[hi] { // sağ yarı sıralı ve x içinde
			lo = mid + 1
		} else {
			hi = mid - 1
		}
	}
	return -1
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	a := []int{1, 3, 4, 6, 7, 8, 10, 13, 14}
	for i, x := range a {
		check(BinarySearch(a, x) == i, "bulmalı")
	}
	check(BinarySearch(a, 11) == -1 && BinarySearch(nil, 1) == -1, "yok")

	check(LowerBound([]int{1, 3, 3, 3, 7}, 3) == 1, "lower")
	check(UpperBound([]int{1, 3, 3, 3, 7}, 3) == 4, "upper") // 4 - 1 = 3 tane 3 var
	check(LowerBound([]int{2, 5, 5, 5, 9}, 6) == 4, "eklenecek yer")
	check(LowerBound([]int{1, 2}, 99) == 2, "array'in sonu")
	for x := 0; x < 16; x++ { // hazır sürümle aynı sonuç
		want, _ := slices.BinarySearch(a, x)
		check(LowerBound(a, x) == want, "slices.BinarySearch")
	}

	r := []int{6, 7, 9, 1, 3, 4}
	for i, x := range r {
		check(SearchRotated(r, x) == i, "döndürülmüş")
	}
	check(SearchRotated(r, 5) == -1, "döndürülmüş yok")
	fmt.Println("tamam")
}
