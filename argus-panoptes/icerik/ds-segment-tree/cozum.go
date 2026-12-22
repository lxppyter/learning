package main

import (
	"fmt"
	"math"
)

// Aşağıdan yukarı segment tree. combine birleşmeli bir işlem, identity etkisiz değeri.
type SegmentTree struct {
	n        int
	t        []int // leaf'ler t[n .. 2n-1], i'nin child'ları 2i ve 2i+1
	combine  func(a, b int) int
	identity int
}

// O(n)
func NewSegmentTree(items []int, combine func(a, b int) int, identity int) *SegmentTree {
	n := len(items)
	s := &SegmentTree{n: n, t: make([]int, 2*n), combine: combine, identity: identity}
	copy(s.t[n:], items)
	for i := n - 1; i > 0; i-- {
		s.t[i] = combine(s.t[2*i], s.t[2*i+1])
	}
	return s
}

// O(log n): leaf'i değiştir, root'a kadar yeniden hesapla.
func (s *SegmentTree) Update(i, value int) {
	p := i + s.n
	s.t[p] = value
	for p /= 2; p > 0; p /= 2 {
		s.t[p] = s.combine(s.t[2*p], s.t[2*p+1])
	}
}

// [l, r): l dahil, r hariç. O(log n)
func (s *SegmentTree) Query(l, r int) int {
	left, right := s.identity, s.identity
	for a, b := l+s.n, r+s.n; a < b; a, b = a/2, b/2 {
		if a&1 == 1 { // sağ child: tek başına al
			left = s.combine(left, s.t[a])
			a++
		}
		if b&1 == 1 {
			b--
			right = s.combine(s.t[b], right)
		}
	}
	return s.combine(left, right)
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	add := func(a, b int) int { return a + b }
	s := NewSegmentTree([]int{2, 1, 5, 3}, add, 0)
	check(s.Query(0, 4) == 11, "hepsi")
	check(s.Query(1, 4) == 9, "dersteki tablo")
	s.Update(2, 10)
	check(s.Query(1, 4) == 14, "güncelleme")
	check(s.Query(2, 2) == 0, "boş aralık")

	m := NewSegmentTree([]int{4, 7, 2, 9, 5}, func(a, b int) int { return min(a, b) }, math.MaxInt)
	check(m.Query(0, 2) == 4 && m.Query(1, 5) == 2, "min")
	m.Update(2, 8)
	check(m.Query(1, 5) == 5, "min güncelleme")

	// Düz taramayla karşılaştır: her uzunluk ve her aralık.
	for n := 1; n <= 17; n++ {
		a := make([]int, n)
		for i := range a {
			a[i] = (i * 7919) % 31
		}
		t := NewSegmentTree(a, add, 0)
		for l := 0; l <= n; l++ {
			want := 0
			for r := l; r <= n; r++ {
				check(t.Query(l, r) == want, "karşılaştırma")
				if r < n {
					want += a[r]
				}
			}
		}
	}
	fmt.Println("tamam")
}
