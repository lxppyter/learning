package main

import "fmt"

// Yukarıdan aşağı: her cevabı bir kez hesapla, sakla. O(n) süre, O(n) alan
func ClimbMemo(n int, memo map[int]int) int {
	if n <= 1 {
		return 1
	}
	if ways, ok := memo[n]; ok {
		return ways
	}
	memo[n] = ClimbMemo(n-1, memo) + ClimbMemo(n-2, memo)
	return memo[n]
}

// Aşağıdan yukarı: yalnızca son iki değer. O(n) süre, O(1) alan
func Climb(n int) int {
	prev, cur := 1, 1 // f(0), f(1)
	for i := 2; i <= n; i++ {
		prev, cur = cur, prev+cur
	}
	return cur
}

// amount'u ödemek için en az para sayısı; ödenemiyorsa -1. O(amount · para türü)
func MinCoins(coins []int, amount int) int {
	unreachable := amount + 1 // hiçbir cevap bu kadar büyük olamaz
	f := make([]int, amount+1)
	for x := 1; x <= amount; x++ {
		f[x] = unreachable
		for _, c := range coins {
			if c <= x {
				f[x] = min(f[x], f[x-c]+1)
			}
		}
	}
	if f[amount] == unreachable {
		return -1
	}
	return f[amount]
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	for i, want := range []int{1, 1, 2, 3, 5, 8} {
		check(Climb(i) == want, "ilk değerler")
	}
	for n := 0; n <= 40; n++ {
		check(ClimbMemo(n, map[int]int{}) == Climb(n), "iki yöntem aynı")
	}
	check(Climb(50) == 20_365_011_074, "n = 50")

	check(MinCoins([]int{1, 5, 6}, 10) == 2, "açgözlü yöntem 5 derdi")
	check(MinCoins([]int{1, 5, 6}, 0) == 0, "sıfır")
	check(MinCoins([]int{5}, 3) == -1, "ödenemez")
	check(MinCoins([]int{2, 5}, 11) == 4, "5 + 2 + 2 + 2")
	fmt.Println("tamam")
}
