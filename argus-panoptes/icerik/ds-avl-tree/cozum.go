package main

import (
	"fmt"
	"slices"
)

type Node struct {
	Val         int
	Height      int // saklanmazsa her denge kontrolü O(n) olurdu
	Left, Right *Node
}

func h(n *Node) int {
	if n == nil {
		return 0
	}
	return n.Height
}

func balance(n *Node) int { return h(n.Left) - h(n.Right) }
func update(n *Node)      { n.Height = 1 + max(h(n.Left), h(n.Right)) }

// y'nin sol child'ı x yukarı çıkar. Yeni root'u döndürür.
func rotateRight(y *Node) *Node {
	x := y.Left
	y.Left = x.Right // arada kalan subtree
	x.Right = y
	update(y) // önce aşağı inen
	update(x) // sonra yukarı çıkan
	return x
}

func rotateLeft(x *Node) *Node {
	y := x.Right
	x.Right = y.Left
	y.Left = x
	update(x)
	update(y)
	return y
}

// Dört durumu düzeltir ve subtree'nin yeni root'unu döndürür.
func rebalance(n *Node) *Node {
	update(n)
	if balance(n) > 1 {
		if balance(n.Left) < 0 {
			n.Left = rotateLeft(n.Left) // Sol-Sağ: önce düzleştir
		}
		return rotateRight(n)
	}
	if balance(n) < -1 {
		if balance(n.Right) > 0 {
			n.Right = rotateRight(n.Right) // Sağ-Sol
		}
		return rotateLeft(n)
	}
	return n
}

// O(log n)
func Insert(n *Node, v int) *Node {
	if n == nil {
		return &Node{Val: v, Height: 1}
	}
	if v < n.Val {
		n.Left = Insert(n.Left, v)
	} else if v > n.Val {
		n.Right = Insert(n.Right, v)
	}
	return rebalance(n)
}

// O(log n)
func Remove(n *Node, v int) *Node {
	if n == nil {
		return nil
	}
	if v < n.Val {
		n.Left = Remove(n.Left, v)
	} else if v > n.Val {
		n.Right = Remove(n.Right, v)
	} else {
		if n.Left == nil {
			return n.Right
		}
		if n.Right == nil {
			return n.Left
		}
		succ := n.Right
		for succ.Left != nil {
			succ = succ.Left
		}
		n.Val = succ.Val
		n.Right = Remove(n.Right, succ.Val)
	}
	return rebalance(n)
}

func Inorder(n *Node) []int {
	if n == nil {
		return nil
	}
	return append(append(Inorder(n.Left), n.Val), Inorder(n.Right)...)
}

func isBalanced(n *Node) bool {
	if n == nil {
		return true
	}
	b := balance(n)
	return b >= -1 && b <= 1 && isBalanced(n.Left) && isBalanced(n.Right)
}

// --- deneme: dersteki tablo ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	var root *Node
	for _, v := range []int{10, 20, 30, 40, 50, 25} {
		root = Insert(root, v)
	}
	check(root.Val == 30 && root.Height == 3, "root 30, yükseklik 3")
	check(slices.Equal(Inorder(root), []int{10, 20, 25, 30, 40, 50}), "inorder")

	var zigzag *Node
	for _, v := range []int{30, 10, 20} {
		zigzag = Insert(zigzag, v)
	}
	check(zigzag.Val == 20, "zikzak")

	var big *Node
	for i := 1; i <= 1000; i++ { // sıralı girdi
		big = Insert(big, i)
	}
	check(h(big) <= 14, "yükseklik sınırı") // 1,44 × log2(1000)
	for i := 1; i <= 1000; i += 2 {
		big = Remove(big, i)
		check(isBalanced(big), "silme sonrası denge")
	}
	check(len(Inorder(big)) == 500, "500 kaldı")
	fmt.Println("tamam")
}
