package main

import (
	"fmt"
	"slices"
)

// n seçenekten k tanesi, sıra önemsiz. O(k)
func Choose(n, k int) int {
	if k < 0 || k > n {
		return 0
	}
	result := 1
	for i := 1; i <= min(k, n-k); i++ {
		result = result * (n - i + 1) / i // bölme hep tam çıkar
	}
	return result
}

const mod = 1_000_000_007

func power(base, exp int) int {
	result := 1
	for ; exp > 0; exp >>= 1 {
		if exp&1 == 1 {
			result = result * base % mod
		}
		base = base * base % mod
	}
	return result
}

// C(n, k) mod 1.000.000.007: bölmek yerine tersiyle çarpar. n < mod olmalı. O(k)
func ChooseMod(n, k int) int {
	if k < 0 || k > n {
		return 0
	}
	top, bottom := 1, 1
	for i := 1; i <= min(k, n-k); i++ {
		top = top * (n - i + 1) % mod
		bottom = bottom * i % mod
	}
	return top * power(bottom, mod-2) % mod
}

// Listeyi bir sonraki sıralamaya çevirir; son sıralamadaysa false döner. O(n)
func NextPermutation(nums []int) bool {
	i := len(nums) - 2
	for i >= 0 && nums[i] >= nums[i+1] {
		i-- // düşüşün bozulduğu yer
	}
	if i < 0 {
		return false
	}
	j := len(nums) - 1
	for nums[j] <= nums[i] {
		j-- // sağdaki, nums[i]'den büyük en küçük
	}
	nums[i], nums[j] = nums[j], nums[i]
	slices.Reverse(nums[i+1:])
	return true
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(Choose(10, 3) == 120, "pizza")
	check(Choose(34, 17) == 2333606220, "32 bit'e sığmaz")
	check(Choose(5, 0) == 1, "hiç seçmemek")
	check(Choose(3, 5) == 0, "yeterli seçenek yok")
	check(ChooseMod(10, 3) == 120, "mod, küçük")
	check(ChooseMod(1000, 500) == 159835829, "mod, büyük")

	order := []int{1, 3, 5, 4, 2}
	check(NextPermutation(order), "sonraki var")
	check(slices.Equal(order, []int{1, 4, 2, 3, 5}), "sonraki sıralama")
	check(!NextPermutation([]int{3, 2, 1}), "son sıralama")
	digits, count := []int{1, 2, 3, 4, 5}, 1
	for NextPermutation(digits) {
		count++
	}
	check(count == 120, "5!")
	fmt.Println("tamam")
}
