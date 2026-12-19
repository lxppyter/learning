package main

import (
	"fmt"
	"slices"
)

// Sıralı hâlini ve ters çift sayısını birlikte döndürür. O(n log n)
func SortAndCount(nums []int) ([]int, int) {
	if len(nums) <= 1 {
		return nums, 0
	}
	mid := len(nums) / 2
	left, a := SortAndCount(nums[:mid])
	right, b := SortAndCount(nums[mid:])

	sorted := make([]int, 0, len(nums))
	inversions, i := a+b, 0
	for _, x := range right {
		for i < len(left) && left[i] <= x {
			sorted = append(sorted, left[i])
			i++
		}
		inversions += len(left) - i // solda kalan herkes x'ten büyük
		sorted = append(sorted, x)
	}
	return append(sorted, left[i:]...), inversions
}

// Toplam, baştan en iyi parça, sondan en iyi parça, en iyi parça
type Part struct{ sum, prefix, suffix, best int }

func solve(nums []int) Part {
	if len(nums) == 1 {
		return Part{nums[0], nums[0], nums[0], nums[0]}
	}
	mid := len(nums) / 2
	a, b := solve(nums[:mid]), solve(nums[mid:])
	return Part{
		sum:    a.sum + b.sum,
		prefix: max(a.prefix, a.sum+b.prefix),
		suffix: max(b.suffix, b.sum+a.suffix),
		best:   max(a.best, b.best, a.suffix+b.prefix), // son seçenek ortayı aşar
	}
}

// Toplamı en büyük olan parça. Liste boş olmamalı. O(n)
func MaxSubarray(nums []int) int { return solve(nums).best }

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	sorted, inversions := SortAndCount([]int{3, 1, 4, 2})
	check(slices.Equal(sorted, []int{1, 2, 3, 4}) && inversions == 3, "ters çiftler")
	_, inversions = SortAndCount([]int{2, 2, 2})
	check(inversions == 0, "eşit çift ters değildir")

	reversed := make([]int, 5000)
	for i := range reversed {
		reversed[i] = 5000 - i
	}
	_, inversions = SortAndCount(reversed)
	check(inversions == 5000*4999/2, "tersten sıralı")

	check(MaxSubarray([]int{2, -5, 4, -1, 3, -6}) == 6, "ortayı aşan parça")
	check(MaxSubarray([]int{-3, -1, -2}) == -1, "hepsi negatif")
	check(MaxSubarray([]int{5}) == 5, "tek eleman")
	fmt.Println("tamam")
}
