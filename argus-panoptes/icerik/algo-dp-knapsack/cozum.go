package main

import (
	"fmt"
	"slices"
)

type Item struct {
	Name          string
	Weight, Value int
}

// En değerli seçimin eşyaları. O(n · kapasite) süre ve alan
func Pack(items []Item, capacity int) []string {
	// f[i][w]: ilk i eşyayla, w kapasitede en yüksek değer
	f := [][]int{make([]int, capacity+1)}
	for i, it := range items {
		row := slices.Clone(f[i]) // bırakırsak: üst satırın aynısı
		for w := it.Weight; w <= capacity; w++ {
			row[w] = max(row[w], it.Value+f[i][w-it.Weight])
		}
		f = append(f, row)
	}

	// Geriye: değer üst satırdan farklıysa eşya alınmıştır.
	chosen := []string{}
	for i, w := len(items), capacity; i > 0; i-- {
		if f[i][w] != f[i-1][w] {
			chosen = append(chosen, items[i-1].Name)
			w -= items[i-1].Weight
		}
	}
	slices.Reverse(chosen)
	return chosen
}

// Yalnızca en yüksek değer: tek satır, O(kapasite) alan
func BestValue(items []Item, capacity int) int {
	f := make([]int, capacity+1)
	for _, it := range items {
		// Büyükten küçüğe: f[w-it.Weight] hâlâ bu eşyasız hâli.
		for w := capacity; w >= it.Weight; w-- {
			f[w] = max(f[w], it.Value+f[w-it.Weight])
		}
	}
	return f[capacity]
}

// Sayılar toplamları eşit iki gruba ayrılabilir mi?
func CanSplit(nums []int) bool {
	total := 0
	for _, x := range nums {
		total += x
	}
	if total%2 != 0 {
		return false
	}
	half := total / 2
	reach := make([]bool, half+1) // hangi toplamlar kurulabilir?
	reach[0] = true
	for _, x := range nums {
		for s := half; s >= x; s-- {
			reach[s] = reach[s] || reach[s-x]
		}
	}
	return reach[half]
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	bag := []Item{{"çadır", 4, 7}, {"tulum", 3, 5}, {"ocak", 3, 5}, {"lamba", 1, 1}}
	check(slices.Equal(Pack(bag, 6), []string{"tulum", "ocak"}), "seçilenler")
	check(len(Pack(bag, 0)) == 0, "boş çanta")
	check(BestValue(bag, 6) == 10, "kilosu en değerli olandan başlasaydık 8")
	check(BestValue(bag, 7) == 12, "7 kg")
	check(BestValue(bag[1:2], 6) == 5, "aynı tulum iki kez alınmaz")

	check(CanSplit([]int{1, 5, 11, 5}), "11 ve 1 + 5 + 5")
	check(!CanSplit([]int{1, 2, 5}), "bölünemez")
	fmt.Println("tamam")
}
