package main

import (
	"fmt"
	"math"
	"math/rand"
	"slices"
)

const maxLevel = 16

type skipNode struct {
	val  int
	next []*skipNode // next[k]: k'inci kattaki sağ neighbor
}

type SkipList struct {
	head   *skipNode
	levels int
	rng    *rand.Rand
}

func NewSkipList() *SkipList {
	return &SkipList{
		head:   &skipNode{val: math.MinInt, next: make([]*skipNode, maxLevel)},
		levels: 1,
		rng:    rand.New(rand.NewSource(42)), // sabit tohum: deneme hep aynı sonucu verir
	}
}

// Her katta val'den küçük olan son node'u bulur. Ortalama O(log n).
func (s *SkipList) findPrev(val int) [maxLevel]*skipNode {
	var update [maxLevel]*skipNode
	for k := range update {
		update[k] = s.head
	}
	n := s.head
	for k := s.levels - 1; k >= 0; k-- {
		for n.next[k] != nil && n.next[k].val < val {
			n = n.next[k]
		}
		update[k] = n // bu kattan aşağı iniyoruz
	}
	return update
}

func (s *SkipList) Has(val int) bool {
	n := s.findPrev(val)[0].next[0]
	return n != nil && n.val == val
}

func (s *SkipList) Insert(val int) bool {
	update := s.findPrev(val)
	if n := update[0].next[0]; n != nil && n.val == val {
		return false
	}
	levels := 1
	for levels < maxLevel && s.rng.Intn(2) == 1 { // yazı gelene kadar yukarı
		levels++
	}
	s.levels = max(s.levels, levels)
	node := &skipNode{val: val, next: make([]*skipNode, levels)}
	for k := 0; k < levels; k++ {
		node.next[k] = update[k].next[k]
		update[k].next[k] = node
	}
	return true
}

func (s *SkipList) Remove(val int) bool {
	update := s.findPrev(val)
	node := update[0].next[0]
	if node == nil || node.val != val {
		return false
	}
	for k := range node.next {
		update[k].next[k] = node.next[k]
	}
	for s.levels > 1 && s.head.next[s.levels-1] == nil {
		s.levels--
	}
	return true
}

// lo ≤ değer ≤ hi: başlangıcı bul, kat 0'da sağa yürü. O(log n + k)
func (s *SkipList) Range(lo, hi int) []int {
	out := []int{}
	for n := s.findPrev(lo)[0].next[0]; n != nil && n.val <= hi; n = n.next[0] {
		out = append(out, n.val)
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
	s := NewSkipList()
	for _, v := range []int{17, 3, 25, 9, 6, 26, 12, 19} {
		s.Insert(v)
	}
	check(slices.Equal(s.Range(0, 100), []int{3, 6, 9, 12, 17, 19, 25, 26}), "sıralı")
	check(s.Has(19) && !s.Has(20), "has")
	check(!s.Insert(19), "tekrar yok")
	check(slices.Equal(s.Range(9, 19), []int{9, 12, 17, 19}), "aralık")
	check(s.Remove(17) && !s.Remove(17), "silme")
	check(slices.Equal(s.Range(9, 19), []int{9, 12, 19}), "silme sonrası")

	big := NewSkipList()
	for i := 0; i < 10_000; i++ { // sıralı girdi sorun değil
		big.Insert(i)
	}
	for i := 0; i < 10_000; i += 2 {
		check(big.Remove(i), "çiftleri sil")
	}
	check(len(big.Range(0, 10_000)) == 5000, "5000 kaldı")
	check(big.Has(4001) && !big.Has(4000), "tek kaldı")
	fmt.Println("tamam")
}
