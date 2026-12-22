package main

import (
	"fmt"
	"slices"
)

type Node struct {
	Value       int
	Left, Right *Node
}

func insert(node *Node, value int) *Node {
	switch {
	case node == nil:
		return &Node{Value: value}
	case value < node.Value:
		node.Left = insert(node.Left, value)
	case value > node.Value:
		node.Right = insert(node.Right, value)
	}
	return node
}

func tree(values ...int) (root *Node) {
	for _, value := range values {
		root = insert(root, value)
	}
	return root
}

// Binary search tree'yi küçükten büyüğe, istendikçe verir.
// Next ortalama O(1), bellek O(yükseklik)
type TreeIterator struct{ stack []*Node } // sırasını bekleyenler, en küçüğü tepede

func NewTreeIterator(root *Node) *TreeIterator {
	it := &TreeIterator{}
	it.pushLeft(root)
	return it
}

func (it *TreeIterator) pushLeft(node *Node) {
	for ; node != nil; node = node.Left {
		it.stack = append(it.stack, node)
	}
}

// Bittiyse ikinci değer false olur.
func (it *TreeIterator) Next() (int, bool) {
	if len(it.stack) == 0 {
		return 0, false
	}
	node := it.stack[len(it.stack)-1]
	it.stack = it.stack[:len(it.stack)-1]
	it.pushLeft(node.Right)
	return node.Value, true
}

// İki tree'de birden bulunan en küçük değer; yoksa false. Bulunca durur.
func FirstCommon(a, b *Node) (int, bool) {
	first, second := NewTreeIterator(a), NewTreeIterator(b)
	x, okX := first.Next()
	y, okY := second.Next()
	for okX && okY {
		switch {
		case x == y:
			return x, true
		case x < y:
			x, okX = first.Next() // küçük olan ilerler
		default:
			y, okY = second.Next()
		}
	}
	return 0, false
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	shop := tree(5, 2, 8, 1, 3, 9)
	var all []int
	it := NewTreeIterator(shop)
	for v, ok := it.Next(); ok; v, ok = it.Next() {
		all = append(all, v)
	}
	check(slices.Equal(all, []int{1, 2, 3, 5, 8, 9}), "küçükten büyüğe")
	_, ok := NewTreeIterator(nil).Next()
	check(!ok, "boş tree")

	common, ok := FirstCommon(shop, tree(7, 4, 8, 10))
	check(ok && common == 8, "ilk ortak değer")
	_, ok = FirstCommon(shop, tree(4, 6))
	check(!ok, "ortak yok")
	_, ok = FirstCommon(shop, nil)
	check(!ok, "biri boş")
	fmt.Println("tamam")
}
