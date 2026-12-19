package main

import (
	"fmt"
	"slices"
)

// En sağdaki 1 bitinin değeri.
func lowbit(i int) int { return i & -i }

// Toplam için Fenwick tree. Index'ler 1..n.
type Fenwick struct{ t []int }

// O(n): her yuva toplamını kendisini kapsayan bir sonraki yuvaya aktarır.
func NewFenwick(items []int) *Fenwick {
	f := &Fenwick{t: append([]int{0}, items...)}
	for i := 1; i < len(f.t); i++ {
		if up := i + lowbit(i); up < len(f.t) {
			f.t[up] += f.t[i]
		}
	}
	return f
}

// i'inci elemanı delta kadar artır. O(log n)
func (f *Fenwick) Add(i, delta int) {
	if i < 1 {
		panic("index 1'den başlar") // 0 sonsuz döngü olurdu
	}
	for ; i < len(f.t); i += lowbit(i) {
		f.t[i] += delta
	}
}

// İlk i elemanın toplamı. O(log n)
func (f *Fenwick) Prefix(i int) int {
	sum := 0
	for ; i > 0; i -= lowbit(i) {
		sum += f.t[i]
	}
	return sum
}

// l ve r dahil.
func (f *Fenwick) Range(l, r int) int { return f.Prefix(r) - f.Prefix(l-1) }

// Ters çift sayısı: i < j ama a[i] > a[j]. O(n log n)
func CountInversions(a []int) int {
	sorted := slices.Clone(a)
	slices.Sort(sorted)
	sorted = slices.Compact(sorted)
	seen := NewFenwick(make([]int, len(sorted)))
	count := 0
	for i, x := range a {
		pos, _ := slices.BinarySearch(sorted, x) // değerleri 1..k'ye sıkıştır
		count += i - seen.Prefix(pos+1)          // x'ten büyük olanlar
		seen.Add(pos+1, 1)
	}
	return count
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(lowbit(12) == 4, "lowbit")
	f := NewFenwick([]int{2, 1, 5, 3, 4, 7, 6})
	check(f.Prefix(7) == 28, "prefix 7")
	check(f.Range(3, 5) == 12, "3-5")
	f.Add(5, 10)
	check(f.Range(3, 5) == 22, "güncelleme")
	check(f.Prefix(4) == 11, "5'ten öncekiler değişmedi")

	check(CountInversions([]int{3, 1, 2}) == 2, "3 1 2")
	check(CountInversions([]int{1, 2, 3}) == 0, "sıralı")
	check(CountInversions([]int{5, 4, 3, 2, 1}) == 10, "ters")
	check(CountInversions([]int{2, 2, 1}) == 2, "eşitler ters çift değil")
	fmt.Println("tamam")
}
