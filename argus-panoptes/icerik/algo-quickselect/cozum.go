package main

import (
	"fmt"
	"math/rand/v2"
	"slices"
)

// Sıralansaydı index k'da duracak eleman. Verilen listeyi değiştirmez. Ortalama O(n)
func Quickselect(input []int, k int) int {
	nums := slices.Clone(input)
	lo, hi := 0, len(nums)-1
	for {
		pivot := nums[lo+rand.IntN(hi-lo+1)]
		// Üçe ayır: [lo, lt) küçükler, [lt, gt] eşitler, (gt, hi] büyükler
		lt, gt := lo, hi
		for i := lo; i <= gt; {
			switch {
			case nums[i] < pivot:
				nums[i], nums[lt] = nums[lt], nums[i]
				lt++
				i++
			case nums[i] > pivot:
				nums[i], nums[gt] = nums[gt], nums[i]
				gt-- // i ilerlemez: sağdan gelene daha bakılmadı
			default:
				i++
			}
		}
		switch {
		case k < lt:
			hi = lt - 1
		case k > gt:
			lo = gt + 1
		default:
			return pivot
		}
	}
}

func KthLargest(nums []int, k int) int { return Quickselect(nums, len(nums)-k) }

// p: 1–100. Değerlerin en az yüzde p'si bu sayıdan küçük ya da ona eşit.
func Percentile(nums []int, p int) int {
	return Quickselect(nums, (len(nums)*p+99)/100-1) // yukarı yuvarla
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	times := []int{7, 2, 9, 4, 3, 8}
	check(Quickselect(times, 2) == 4, "üçüncü küçük")
	check(KthLargest(times, 1) == 9, "en büyük")
	check(slices.Equal(times, []int{7, 2, 9, 4, 3, 8}), "liste değişmedi")
	check(Quickselect([]int{5, 5, 5, 5}, 3) == 5, "hepsi eşit")
	check(Quickselect([]int{1}, 0) == 1, "tek eleman")

	latencies := make([]int, 1000)
	for i := range latencies {
		latencies[i] = i*7%1000 + 1 // karışık 1…1000
	}
	check(Percentile(latencies, 95) == 950, "p95")
	sorted := slices.Sorted(slices.Values(latencies))
	for k := 0; k < 1000; k += 37 {
		check(Quickselect(latencies, k) == sorted[k], "sıralamayla aynı")
	}
	fmt.Println("tamam")
}
