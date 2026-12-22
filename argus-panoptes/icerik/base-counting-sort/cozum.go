package main

import (
	"cmp"
	"fmt"
	"slices"
)

// Değerler 0 ile maxValue arasında. Karşılaştırma yok, sayma var: O(n + maxValue)
func CountingSort(nums []int, maxValue int) []int {
	counts := make([]int, maxValue+1)
	for _, x := range nums {
		counts[x]++
	}
	out := make([]int, 0, len(nums))
	for value, count := range counts {
		for range count {
			out = append(out, value)
		}
	}
	return out
}

// Negatif olmayan tam sayılar, en sağdaki basamaktan başlayarak. O(basamak · n)
func RadixSort(nums []int) []int {
	if len(nums) == 0 {
		return nums
	}
	nums = slices.Clone(nums)
	for unit, biggest := 1, slices.Max(nums); unit <= biggest; unit *= 10 {
		var buckets [10][]int
		for _, x := range nums {
			digit := x / unit % 10
			buckets[digit] = append(buckets[digit], x) // sona ekle: stable kalır
		}
		nums = slices.Concat(buckets[:]...)
	}
	return nums
}

type Student struct {
	Name  string
	Score int
}

// Puana göre büyükten küçüğe, eşitse ada göre. O(n log n)
func Ranking(students []Student) []string {
	sorted := slices.SortedFunc(slices.Values(students), func(a, b Student) int {
		return cmp.Or(cmp.Compare(b.Score, a.Score), cmp.Compare(a.Name, b.Name))
	})
	names := make([]string, len(sorted))
	for i, s := range sorted {
		names[i] = s.Name
	}
	return names
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(slices.Equal(CountingSort([]int{3, 1, 3, 0, 1, 3}, 3), []int{0, 1, 1, 3, 3, 3}), "counting")
	check(len(CountingSort(nil, 120)) == 0, "boş")

	got := RadixSort([]int{170, 45, 75, 90, 802, 24, 2, 66})
	check(slices.Equal(got, []int{2, 24, 45, 66, 75, 90, 170, 802}), "radix")
	check(slices.Equal(RadixSort([]int{0, 0}), []int{0, 0}), "hepsi sıfır")

	many := make([]int, 50_000)
	for i := range many {
		many[i] = i * 7919 % 100_003
	}
	check(slices.Equal(RadixSort(many), slices.Sorted(slices.Values(many))), "hazır sıralamayla aynı")

	names := Ranking([]Student{{"Ece", 85}, {"Can", 90}, {"Ada", 85}})
	check(slices.Equal(names, []string{"Can", "Ada", "Ece"}), "iki ölçüt")
	fmt.Println("tamam")
}
