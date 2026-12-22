package main

import (
	"fmt"
	"slices"
)

// Bütün seçimlerin toplamları (boş seçim dahil). O(2ⁿ)
func SubsetSums(items []int) []int {
	sums := []int{0}
	for _, x := range items {
		for _, s := range sums { // x'sizler listede, x'lileri ekle
			sums = append(sums, s+x)
		}
	}
	return sums
}

func halves(items []int) (left, right []int) {
	mid := len(items) / 2
	return SubsetSums(items[:mid]), SubsetSums(items[mid:])
}

// Kapasiteyi aşmayan en büyük toplam. O(2^(n/2) · n)
func BestFit(sizes []int, capacity int) int {
	left, right := halves(sizes)
	slices.Sort(left)
	slices.Sort(right)
	best, j := 0, len(right)-1
	for _, sum := range left {
		for j >= 0 && sum+right[j] > capacity { // sol büyüdükçe sağ küçülür
			j--
		}
		if j < 0 {
			break
		}
		best = max(best, sum+right[j])
	}
	return best
}

// Toplamı tam hedef olan kaç seçim var? Ortalama O(2^(n/2))
func CountSubsets(nums []int, target int) int {
	left, right := halves(nums)
	seen := map[int]int{}
	for _, sum := range right {
		seen[sum]++
	}
	total := 0
	for _, sum := range left {
		total += seen[target-sum]
	}
	return total
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(BestFit([]int{8, 15, 21, 34}, 50) == 49, "15 + 34")
	check(BestFit([]int{60, 70}, 50) == 0, "hiçbiri sığmıyor")
	check(BestFit(nil, 50) == 0, "boş liste")
	check(CountSubsets([]int{1, 2, 3, 4}, 5) == 2, "toplamı 5")
	check(CountSubsets([]int{1, -1, 2}, 2) == 2, "{2} ve {1, -1, 2}")
	check(CountSubsets(nil, 0) == 1, "boş seçim")

	// 40 eleman: 1, 2, 4, 8… ile kapasiteye kadar her toplam kurulabilir
	powers := make([]int, 40)
	for i := range powers {
		powers[i] = 1 << i
	}
	check(BestFit(powers, 123_456_789_012) == 123_456_789_012, "40 eleman")

	items := make([]int, 14)
	for i := range items {
		items[i] = i*7919%211 + 1
	}
	for limit := 0; limit < 1500; limit += 37 {
		slow := 0
		for _, sum := range SubsetSums(items) {
			if sum <= limit {
				slow = max(slow, sum)
			}
		}
		check(BestFit(items, limit) == slow, "hepsini denemekle aynı")
	}
	fmt.Println("tamam")
}
