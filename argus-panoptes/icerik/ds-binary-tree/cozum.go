package main

import (
	"fmt"
	"slices"
)

type TreeNode struct {
	Val         int
	Left, Right *TreeNode
}

// Seviye seviye yazılmış slice'tan tree kurar; boş yerler nil.
func FromLevelOrder(values []*int) *TreeNode {
	if len(values) == 0 || values[0] == nil {
		return nil
	}
	root := &TreeNode{Val: *values[0]}
	queue := []*TreeNode{root}
	for i := 1; i < len(values); {
		node := queue[0]
		queue = queue[1:]
		if v := values[i]; v != nil {
			node.Left = &TreeNode{Val: *v}
			queue = append(queue, node.Left)
		}
		i++
		if i < len(values) && values[i] != nil {
			node.Right = &TreeNode{Val: *values[i]}
			queue = append(queue, node.Right)
		}
		i++
	}
	return root
}

// O(n): her node bir kez.
func Size(t *TreeNode) int {
	if t == nil {
		return 0
	}
	return 1 + Size(t.Left) + Size(t.Right)
}

// Root'tan en uzak leaf'e kadar node sayısı. Boş tree 0.
func Height(t *TreeNode) int {
	if t == nil {
		return 0
	}
	return 1 + max(Height(t.Left), Height(t.Right))
}

func CountLeaves(t *TreeNode) int {
	if t == nil {
		return 0
	}
	if t.Left == nil && t.Right == nil {
		return 1
	}
	return CountLeaves(t.Left) + CountLeaves(t.Right)
}

// Tree'yi yerinde aynalar: her node'da sol ve sağ yer değiştirir.
func Mirror(t *TreeNode) *TreeNode {
	if t != nil {
		t.Left, t.Right = Mirror(t.Right), Mirror(t.Left)
	}
	return t
}

// Test için: tree'yi tekrar seviye seviye slice'a çevirir; -1 boş yer demek.
func ToLevelOrder(root *TreeNode) []int {
	out := []int{}
	queue := []*TreeNode{root}
	for len(queue) > 0 {
		n := queue[0]
		queue = queue[1:]
		if n == nil {
			out = append(out, -1)
			continue
		}
		out = append(out, n.Val)
		queue = append(queue, n.Left, n.Right)
	}
	for len(out) > 0 && out[len(out)-1] == -1 {
		out = out[:len(out)-1]
	}
	return out
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

// ints, -1'leri nil yaparak FromLevelOrder'ın beklediği biçime çevirir.
func ints(xs ...int) []*int {
	out := make([]*int, len(xs))
	for i := range xs {
		if xs[i] != -1 {
			out[i] = &xs[i]
		}
	}
	return out
}

func main() {
	t := FromLevelOrder(ints(1, 2, 3, 4, 5, -1, 6))
	check(Size(t) == 6, "size")
	check(Height(t) == 3, "height")
	check(CountLeaves(t) == 3, "leaves")
	check(slices.Equal(ToLevelOrder(Mirror(t)), []int{1, 3, 2, 6, -1, 5, 4}), "mirror")

	chain := FromLevelOrder(ints(1, -1, 2, -1, 3))
	check(Height(chain) == 3, "zincir")
	check(Size(nil) == 0 && Height(nil) == 0, "boş")
	fmt.Println("tamam")
}
