package main

import (
	"fmt"
	"slices"
)

// Her gün için: daha sıcak bir güne kaç gün var? Yoksa 0. O(n)
func DaysUntilWarmer(temps []int) []int {
	wait := make([]int, len(temps))
	var stack []int // cevabını bekleyen günlerin index'leri
	for i, temp := range temps {
		for len(stack) > 0 && temps[stack[len(stack)-1]] < temp {
			j := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			wait[j] = i - j
		}
		stack = append(stack, i)
	}
	return wait
}

// Histograma sığan en büyük dikdörtgenin alanı. O(n)
func LargestRectangle(heights []int) int {
	var stack []int // boyları küçükten büyüğe giden sütunlar
	best := 0
	for i := 0; i <= len(heights); i++ {
		current := 0 // sondaki 0, stack'i boşaltır
		if i < len(heights) {
			current = heights[i]
		}
		for len(stack) > 0 && heights[stack[len(stack)-1]] >= current {
			height := heights[stack[len(stack)-1]]
			stack = stack[:len(stack)-1]
			left := 0
			if len(stack) > 0 {
				left = stack[len(stack)-1] + 1
			}
			best = max(best, height*(i-left))
		}
		stack = append(stack, i)
	}
	return best
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(slices.Equal(DaysUntilWarmer([]int{21, 19, 20, 24, 22, 25}), []int{3, 1, 1, 2, 1, 0}), "günler")
	check(slices.Equal(DaysUntilWarmer([]int{20, 20}), []int{0, 0}), "eşit, daha sıcak değildir")
	check(LargestRectangle([]int{3, 1, 4, 5, 2}) == 8, "dikdörtgen")
	check(LargestRectangle([]int{2, 2, 2}) == 6, "eşit boylar")
	check(LargestRectangle(nil) == 0, "boş")

	// Basit çözümle aynı sonuç: her başlangıçtan sağa uzat.
	wave := make([]int, 300)
	for i := range wave {
		wave[i] = i * 7919 % 101
	}
	slow := 0
	for i := range wave {
		low := wave[i]
		for j := i; j < len(wave); j++ {
			low = min(low, wave[j])
			slow = max(slow, low*(j-i+1))
		}
	}
	check(LargestRectangle(wave) == slow, "basit çözümle aynı")
	fmt.Println("tamam")
}
