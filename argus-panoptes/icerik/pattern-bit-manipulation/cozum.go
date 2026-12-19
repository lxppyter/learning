package main

import (
	"fmt"
	"math/bits"
	"slices"
)

// İzin bayrakları: her özelliğe bir bit.
type Perm uint8

const (
	Read  Perm = 1 << iota // 001
	Write                  // 010
	Exec                   // 100
)

func (p Perm) Has(mask Perm) bool { return p&mask == mask } // Go'da & önce gelir

// Çiftler birbirini yok eder, tek geçen kalır. O(n) süre, O(1) alan
func SingleNumber(a []int) int {
	acc := 0
	for _, x := range a {
		acc ^= x
	}
	return acc
}

// 0..n arasından eksik olan: index'leri ve değerleri birlikte XOR'la.
func MissingNumber(a []int) int {
	acc := len(a)
	for i, x := range a {
		acc ^= i ^ x
	}
	return acc
}

// Tek kez geçen iki sayı.
func TwoSingles(a []int) (int, int) {
	both := SingleNumber(a) // x ^ y
	bit := both & -both     // x ile y'nin farklı olduğu bir bit
	x := 0
	for _, v := range a {
		if v&bit != 0 {
			x ^= v
		}
	}
	return x, both ^ x
}

// 1 olan bitlerin sayısı: her adımda en sağdaki 1'i sil. Hazırı: bits.OnesCount32
func CountOnes(x uint32) int {
	n := 0
	for ; x != 0; x &= x - 1 {
		n++
	}
	return n
}

func IsPowerOfTwo(x int) bool { return x > 0 && x&(x-1) == 0 }

// Alt kümeler: 0'dan 2ⁿ - 1'e her sayı bir küme. O(n · 2ⁿ)
func Subsets[T any](items []T) [][]T {
	out := make([][]T, 0, 1<<len(items))
	for mask := range 1 << len(items) {
		set := []T{}
		for i, x := range items {
			if mask>>i&1 == 1 {
				set = append(set, x)
			}
		}
		out = append(out, set)
	}
	return out
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	perm := Read | Write
	check(perm == 0b011 && perm.Has(Read) && !perm.Has(Exec), "bayraklar")
	check(!perm.Has(Read|Exec), "ikisi birden yok")
	perm &^= Write // Go'nun "biti temizle" işlemi: perm & ~Write
	check(perm == Read && perm^Exec == Read|Exec, "çıkar ve çevir")

	check(SingleNumber([]int{4, 1, 2, 1, 2}) == 4, "tek geçen")
	check(MissingNumber([]int{3, 0, 1}) == 2, "eksik")
	x, y := TwoSingles([]int{1, 2, 1, 3, 2, 5})
	check(min(x, y) == 3 && max(x, y) == 5, "iki tek")

	check(40&39 == 32 && 40&-40 == 8, "en sağdaki 1")
	for x := uint32(0); x < 1000; x++ {
		check(CountOnes(x) == bits.OnesCount32(x), "1 sayısı")
	}
	check(CountOnes(^uint32(0)) == 32, "bütün bitler 1")
	check(IsPowerOfTwo(1) && IsPowerOfTwo(64) && !IsPowerOfTwo(3) && !IsPowerOfTwo(0) && !IsPowerOfTwo(-8), "2'nin kuvveti")

	sets := Subsets([]string{"A", "B", "C"})
	check(len(sets) == 8 && slices.Equal(sets[5], []string{"A", "C"}), "101") // 5 = 101
	fmt.Println("tamam")
}
