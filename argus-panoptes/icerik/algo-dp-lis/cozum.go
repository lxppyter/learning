package main

import (
	"cmp"
	"fmt"
	"slices"
	"sort"
)

// Düz dynamic programming: f[i] = i'inci elemanda biten en uzun seri. O(n²)
func LISLengthSlow(nums []int) int {
	f, best := make([]int, len(nums)), 0
	for i, x := range nums {
		f[i] = 1
		for j := range i {
			if nums[j] < x {
				f[i] = max(f[i], f[j]+1)
			}
		}
		best = max(best, f[i])
	}
	return best
}

// En uzun artan serinin kendisi. O(n log n)
func LIS(nums []int) []int {
	tails := []int{}               // tails[k]: k+1 uzunlukta, en küçük biten serinin son index'i
	prev := make([]int, len(nums)) // prev[i]: seride i'den önceki index
	for i, x := range nums {
		// x'ten küçük olmayan ilk bitiş
		k := sort.Search(len(tails), func(k int) bool { return nums[tails[k]] >= x })
		prev[i] = -1
		if k > 0 {
			prev[i] = tails[k-1]
		}
		if k == len(tails) {
			tails = append(tails, i) // seri uzadı
		} else {
			tails[k] = i // aynı uzunluk, daha küçük bitiş
		}
	}

	out := []int{}
	if len(tails) > 0 {
		for i := tails[len(tails)-1]; i >= 0; i = prev[i] {
			out = append(out, nums[i])
		}
	}
	slices.Reverse(out)
	return out
}

type Envelope struct{ Width, Height int }

// En fazla kaç zarf iç içe konur? O(n log n)
func NestedEnvelopes(envelopes []Envelope) int {
	sorted := slices.Clone(envelopes)
	slices.SortFunc(sorted, func(a, b Envelope) int {
		// Enler eşitse büyük boy önce: aynı enden iki zarf seride yan yana gelemez.
		return cmp.Or(cmp.Compare(a.Width, b.Width), cmp.Compare(b.Height, a.Height))
	})
	heights := make([]int, len(sorted))
	for i, e := range sorted {
		heights[i] = e.Height
	}
	return len(LIS(heights))
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	runs := []int{3, 1, 4, 2, 5, 9, 6}
	check(slices.Equal(LIS(runs), []int{1, 2, 5, 6}), "koşular")
	check(LISLengthSlow(runs) == 4, "düz çözüm")
	check(slices.Equal(LIS([]int{2, 3, 1}), []int{2, 3}), "tails'in içi 1, 3 olurdu")
	check(slices.Equal(LIS([]int{5, 4, 3, 2, 1}), []int{1}), "hep azalan")
	check(slices.Equal(LIS([]int{7, 7, 7}), []int{7}), "eşitlik artış değildir")
	check(len(LIS(nil)) == 0, "boş")

	wave := make([]int, 2000)
	for i := range wave {
		wave[i] = i * 7919 % 2003
	}
	check(len(LIS(wave)) == LISLengthSlow(wave), "iki yöntem aynı")

	check(NestedEnvelopes([]Envelope{{5, 4}, {6, 4}, {6, 7}, {2, 3}}) == 3, "zarflar")
	fmt.Println("tamam")
}
