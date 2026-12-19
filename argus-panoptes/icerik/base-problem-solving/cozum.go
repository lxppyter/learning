package main

import (
	"fmt"
	"math/rand"
)

// Basit çözüm: bütün çiftler. O(n²), ama doğruluğundan emin olduğumuz ölçü
func TwoSumSlow(nums []int, target int) (int, int, bool) {
	for i := range nums {
		for j := i + 1; j < len(nums); j++ {
			if nums[i]+nums[j] == target {
				return i, j, true
			}
		}
	}
	return 0, 0, false
}

// Boşa iş gitti: "eşini daha önce gördüm mü?" sorusu O(1). Toplam O(n)
func TwoSum(nums []int, target int) (int, int, bool) {
	seen := map[int]int{} // sayı → index
	for j, x := range nums {
		if i, ok := seen[target-x]; ok {
			return i, j, true
		}
		seen[x] = j // önce ara, sonra not et: eleman kendisiyle eşleşmez
	}
	return 0, 0, false
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	i, j, ok := TwoSum([]int{4, 9, 7, 2}, 9)
	check(ok && i == 2 && j == 3, "dersteki örnek")
	i, j, ok = TwoSum([]int{3, 3}, 6)
	check(ok && i == 0 && j == 1, "tekrar eden değer")
	_, _, ok = TwoSum([]int{3}, 6)
	check(!ok, "tek eleman")
	_, _, ok = TwoSum(nil, 0)
	check(!ok, "boş liste")

	// İki çözümü yarıştır: küçük, rastgele girdilerde ikisi de aynı şeyi söylemeli.
	r := rand.New(rand.NewSource(7))
	for range 2000 {
		nums := make([]int, r.Intn(8))
		for k := range nums {
			nums[k] = r.Intn(21) - 10
		}
		target := r.Intn(21) - 10
		i, j, fast := TwoSum(nums, target)
		_, _, slow := TwoSumSlow(nums, target)
		check(fast == slow, "iki çözüm ayrıştı")
		check(!fast || (i < j && nums[i]+nums[j] == target), "çift hedefi tutmuyor")
	}
	fmt.Println("tamam")
}
