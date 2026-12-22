package main

import "fmt"

type Folder struct {
	Own      int
	Children []Folder
}

// Klasörün boyutu = kendi dosyaları + alt klasörlerinin boyutu. O(klasör sayısı)
func Size(folder Folder) int {
	total := folder.Own
	for _, child := range folder.Children { // alt klasör yoksa döngü dönmez: base case
		total += Size(child)
	}
	return total
}

// Aynı iş, recursion olmadan: bekleyen klasörleri kendi stack'imizde tutarız.
func SizeWithStack(root Folder) int {
	total, waiting := 0, []Folder{root}
	for len(waiting) > 0 {
		folder := waiting[len(waiting)-1]
		waiting = waiting[:len(waiting)-1]
		total += folder.Own
		waiting = append(waiting, folder.Children...)
	}
	return total
}

// base üzeri exp (exp ≥ 0). Üs her çağrıda yarıya iner: O(log exp)
func Power(base, exp int) int {
	if exp == 0 {
		return 1 // base case
	}
	half := Power(base, exp/2) // bir kez hesapla, iki kez kullan
	if exp%2 == 0 {
		return half * half
	}
	return half * half * base
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	photos := Folder{3, []Folder{{5, []Folder{{8, nil}}}, {2, nil}}}
	check(Size(photos) == 18, "recursive")
	check(SizeWithStack(photos) == 18, "stack")
	check(Size(Folder{}) == 0, "boş klasör")

	// 100.000 kat iç içe klasör: stack'li sürüm derinliğe takılmaz.
	deep := Folder{Own: 1}
	for range 99_999 {
		deep = Folder{1, []Folder{deep}}
	}
	check(SizeWithStack(deep) == 100_000, "derin")

	check(Power(2, 10) == 1024, "çift üs")
	check(Power(2, 13) == 8192, "tek üs")
	check(Power(7, 0) == 1, "sıfırıncı üs")
	fmt.Println("tamam")
}
