package main

import (
	"fmt"
	"slices"
)

type BNode struct {
	keys     []int
	children []*BNode // yaprakta boş
}

func (n *BNode) leaf() bool { return len(n.children) == 0 }

// Minimum derece t: her node'da (kök hariç) t-1 ile 2t-1 arası anahtar.
// Ekleme ve arama var; silme, node birleştirme gerektirdiği için burada yok.
type BTree struct {
	t    int
	root *BNode
}

func NewBTree(t int) *BTree { return &BTree{t: t, root: &BNode{}} }

// O(log n); okunan node sayısı ağacın yüksekliği kadar.
func (b *BTree) Has(key int) bool {
	for n := b.root; ; {
		i, found := slices.BinarySearch(n.keys, key) // node içinde binary search
		if found {
			return true
		}
		if n.leaf() {
			return false
		}
		n = n.children[i]
	}
}

// Dolu olan i'inci çocuğu böler: ortadaki anahtar yukarı çıkar.
func (b *BTree) splitChild(parent *BNode, i int) {
	t, left := b.t, parent.children[i]
	right := &BNode{keys: slices.Clone(left.keys[t:])}
	middle := left.keys[t-1]
	if !left.leaf() {
		right.children = slices.Clone(left.children[t:])
		left.children = left.children[:t]
	}
	left.keys = left.keys[:t-1]
	parent.keys = slices.Insert(parent.keys, i, middle)
	parent.children = slices.Insert(parent.children, i+1, right)
}

func (b *BTree) Insert(key int) bool {
	if b.Has(key) {
		return false
	}
	full := 2*b.t - 1
	if len(b.root.keys) == full {
		b.root = &BNode{children: []*BNode{b.root}} // ağaç yalnızca buradan uzar
		b.splitChild(b.root, 0)
	}
	n := b.root
	for !n.leaf() {
		i, _ := slices.BinarySearch(n.keys, key)
		if len(n.children[i].keys) == full {
			b.splitChild(n, i) // inmeden önce yer aç
			if key > n.keys[i] {
				i++
			}
		}
		n = n.children[i]
	}
	i, _ := slices.BinarySearch(n.keys, key)
	n.keys = slices.Insert(n.keys, i, key)
	return true
}

// Sıralı gezinme.
func (b *BTree) Keys() []int {
	out := []int{}
	var walk func(*BNode)
	walk = func(n *BNode) {
		if n.leaf() {
			out = append(out, n.keys...)
			return
		}
		for i, c := range n.children {
			walk(c)
			if i < len(n.keys) {
				out = append(out, n.keys[i])
			}
		}
	}
	walk(b.root)
	return out
}

func (b *BTree) Height() int {
	h := 1
	for n := b.root; !n.leaf(); n = n.children[0] {
		h++
	}
	return h
}

// Bütün yapraklar aynı derinlikte mi ve anahtar sayıları kurala uyuyor mu?
func valid(n *BNode, t, depth int, isRoot bool) bool {
	if len(n.keys) > 2*t-1 || (!isRoot && len(n.keys) < t-1) {
		return false
	}
	if n.leaf() {
		return depth == 1
	}
	for _, c := range n.children {
		if !valid(c, t, depth-1, false) {
			return false
		}
	}
	return len(n.children) == len(n.keys)+1
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	b := NewBTree(2)
	for _, k := range []int{10, 20, 5, 6, 12, 30, 7, 17} {
		b.Insert(k)
	}
	check(slices.Equal(b.Keys(), []int{5, 6, 7, 10, 12, 17, 20, 30}), "sıralı")
	check(b.Has(12) && !b.Has(13), "has")
	check(!b.Insert(12), "tekrar yok")

	for _, t := range []int{2, 3, 50} {
		big := NewBTree(t)
		for i := 0; i < 5000; i++ {
			big.Insert((i * 7919) % 5000) // karışık sıra
		}
		check(valid(big.root, t, big.Height(), true), "kurallar")
		for i, k := range big.Keys() {
			check(i == k, "sıra")
		}
		check(len(big.Keys()) == 5000, "5000 anahtar")
	}

	wide := NewBTree(50)
	for i := 0; i < 5000; i++ {
		wide.Insert(i)
	}
	check(wide.Height() <= 3, "geniş node, alçak ağaç")
	fmt.Println("tamam")
}
