package main

import (
	"fmt"
	"slices"
)

// 1..n arasındaki değerleri v - 1 index'ine yerleştirir; diğerlerine dokunmaz. O(n)
func Place(a []int) {
	for i := 0; i < len(a); {
		v := a[i]
		// Gideceği yerde aynı değer varsa dur: tekrarlarda sonsuz döngüyü önler.
		if v >= 1 && v <= len(a) && a[v-1] != v {
			a[i], a[v-1] = a[v-1], v
		} else {
			i++ // yalnızca bu index'in işi bitince ilerle
		}
	}
}

// 1..n değerli array'de hiç geçmeyen sayılar ve yerinde olmayan tekrarlar.
func MissingAndExtra(items []int) (missing, extra []int) {
	a := slices.Clone(items)
	Place(a)
	for i, v := range a {
		if v != i+1 {
			missing, extra = append(missing, i+1), append(extra, v)
		}
	}
	return missing, extra
}

// Array'de olmayan en küçük pozitif sayı. O(n) süre, yerleştirme O(1) ek alan
func FirstMissingPositive(items []int) int {
	a := slices.Clone(items)
	Place(a)
	for i, v := range a {
		if v != i+1 {
			return i + 1
		}
	}
	return len(a) + 1
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	a := []int{3, 1, 5, 4, 2}
	Place(a)
	check(slices.Equal(a, []int{1, 2, 3, 4, 5}), "yerleştirme")

	missing, extra := MissingAndExtra([]int{4, 3, 2, 7, 8, 2, 3, 1})
	slices.Sort(extra)
	check(slices.Equal(missing, []int{5, 6}) && slices.Equal(extra, []int{2, 3}), "eksik ve tekrar")
	missing, _ = MissingAndExtra([]int{2, 3, 1, 8, 2, 3, 5, 1})
	check(slices.Equal(missing, []int{4, 6, 7}), "soru 1")

	check(FirstMissingPositive([]int{3, 4, -1, 1}) == 2, "ilk eksik")
	check(FirstMissingPositive([]int{7, 8, 9}) == 1, "hepsi büyük")
	check(FirstMissingPositive([]int{1, 2, 3}) == 4, "hepsi tam")
	check(FirstMissingPositive([]int{1, 1}) == 2, "tekrar sonsuz döngüye sokmaz")
	check(FirstMissingPositive(nil) == 1, "boş")
	fmt.Println("tamam")
}
