package main

import (
	"fmt"
	"math"
	"slices"
)

type Node struct {
	Val         int
	Left, Right *Node
}

// Tekrar eden değerleri kabul etmeyen binary search tree.
type BST struct{ Root *Node }

// O(h): her adımda bir alt ağaç elenir.
func (t *BST) Has(v int) bool {
	for n := t.Root; n != nil; {
		switch {
		case v == n.Val:
			return true
		case v < n.Val:
			n = n.Left
		default:
			n = n.Right
		}
	}
	return false
}

// O(h): aramayı yap, düştüğün boş yere koy.
func (t *BST) Insert(v int) { t.Root = insert(t.Root, v) }

func insert(n *Node, v int) *Node {
	if n == nil {
		return &Node{Val: v}
	}
	if v < n.Val {
		n.Left = insert(n.Left, v)
	} else if v > n.Val {
		n.Right = insert(n.Right, v)
	}
	return n
}

// O(h): yaprak, tek çocuk ve iki çocuk durumları.
func (t *BST) Delete(v int) { t.Root = del(t.Root, v) }

func del(n *Node, v int) *Node {
	if n == nil {
		return nil
	}
	switch {
	case v < n.Val:
		n.Left = del(n.Left, v)
	case v > n.Val:
		n.Right = del(n.Right, v)
	default:
		if n.Left == nil {
			return n.Right // yaprak ya da yalnız sağ çocuk
		}
		if n.Right == nil {
			return n.Left // yalnız sol çocuk
		}
		succ := n.Right // iki çocuk: sağ alt ağacın en küçüğü
		for succ.Left != nil {
			succ = succ.Left
		}
		n.Val = succ.Val
		n.Right = del(n.Right, succ.Val)
	}
	return n
}

// Inorder: sol, kendim, sağ → küçükten büyüğe.
func (t *BST) Inorder() []int {
	out := []int{}
	var walk func(*Node)
	walk = func(n *Node) {
		if n == nil {
			return
		}
		walk(n.Left)
		out = append(out, n.Val)
		walk(n.Right)
	}
	walk(t.Root)
	return out
}

func height(n *Node) int {
	if n == nil {
		return 0
	}
	return 1 + max(height(n.Left), height(n.Right))
}

// Sınırları aşağı taşıyarak doğrular: her node atalarından gelen aralıkta olmalı.
func IsValidBST(n *Node, lo, hi int) bool {
	if n == nil {
		return true
	}
	if n.Val <= lo || n.Val >= hi {
		return false
	}
	return IsValidBST(n.Left, lo, n.Val) && IsValidBST(n.Right, n.Val, hi)
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	t := &BST{}
	for _, v := range []int{8, 3, 10, 1, 6, 14, 4, 7, 13} {
		t.Insert(v)
	}
	check(slices.Equal(t.Inorder(), []int{1, 3, 4, 6, 7, 8, 10, 13, 14}), "inorder")
	check(t.Has(7) && !t.Has(5), "has")
	check(IsValidBST(t.Root, math.MinInt, math.MaxInt), "geçerli")

	t.Delete(3) // iki çocuk: yerine 4 geçer
	check(t.Root.Left.Val == 4, "successor")
	t.Delete(14) // tek çocuk
	t.Delete(1)  // yaprak
	check(slices.Equal(t.Inorder(), []int{4, 6, 7, 8, 10, 13}), "silme sonrası")
	check(IsValidBST(t.Root, math.MinInt, math.MaxInt), "hâlâ geçerli")

	// Yalnızca çocuklara bakan doğrulama bunu kaçırır: 4, 5'in sağ alt ağacında ama 5'ten küçük.
	bad := &Node{Val: 5, Right: &Node{Val: 6, Left: &Node{Val: 4}}}
	check(!IsValidBST(bad, math.MinInt, math.MaxInt), "geçersiz")

	s := &BST{}
	for i := 1; i <= 5; i++ {
		s.Insert(i)
	}
	check(height(s.Root) == 5, "zincir") // sıralı girdi
	fmt.Println("tamam")
}
