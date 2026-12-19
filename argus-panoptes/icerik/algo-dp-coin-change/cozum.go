package main

import (
	"fmt"
	"slices"
)

// En az sayıda jetonun kendisi; ödenemiyorsa false. O(tutar · jeton türü)
func FewestCoins(coins []int, amount int) ([]int, bool) {
	unreachable := amount + 1     // hiçbir cevap bu kadar büyük olamaz
	f := make([]int, amount+1)    // f[x]: x için en az jeton
	last := make([]int, amount+1) // son verilen jeton
	for x := 1; x <= amount; x++ {
		f[x] = unreachable
		for _, c := range coins {
			if c <= x && f[x-c]+1 < f[x] {
				f[x], last[x] = f[x-c]+1, c
			}
		}
	}
	if f[amount] == unreachable {
		return nil, false
	}

	used := []int{}
	for x := amount; x > 0; x -= last[x] {
		used = append(used, last[x])
	}
	return used, true
}

// Sıra önemsiz: 1+1+4 ile 4+1+1 aynı. Jetonlar dış döngüde.
func CountCombinations(coins []int, amount int) int {
	ways := make([]int, amount+1)
	ways[0] = 1 // hiç jeton vermemek
	for _, c := range coins {
		for x := c; x <= amount; x++ {
			ways[x] += ways[x-c]
		}
	}
	return ways[amount]
}

// Sıra önemli: 1+1+4 ile 4+1+1 farklı. Tutarlar dış döngüde.
func CountSequences(coins []int, amount int) int {
	ways := make([]int, amount+1)
	ways[0] = 1
	for x := 1; x <= amount; x++ {
		for _, c := range coins {
			if c <= x {
				ways[x] += ways[x-c]
			}
		}
	}
	return ways[amount]
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	used, ok := FewestCoins([]int{1, 3, 4}, 6)
	check(ok && slices.Equal(used, []int{3, 3}), "en büyükten başlasaydık 3 jeton")
	used, ok = FewestCoins([]int{1, 3, 4}, 0)
	check(ok && len(used) == 0, "sıfır")
	_, ok = FewestCoins([]int{5, 10}, 12)
	check(!ok, "ödenemez")

	check(CountCombinations([]int{1, 3, 4}, 6) == 4, "combination")
	check(CountCombinations([]int{1, 2, 5}, 5) == 4, "1, 2, 5")
	check(CountCombinations([]int{5, 10}, 12) == 0, "yol yok")
	check(CountSequences([]int{1, 3, 4}, 6) == 9, "sıralama")
	fmt.Println("tamam")
}
