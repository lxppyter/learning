package main

import (
	"fmt"
	"slices"
)

type Node struct {
	Val         int
	Left, Right *Node
}

func Preorder(n *Node, visit func(int)) {
	if n != nil {
		visit(n.Val)
		Preorder(n.Left, visit)
		Preorder(n.Right, visit)
	}
}

func Inorder(n *Node, visit func(int)) {
	if n != nil {
		Inorder(n.Left, visit)
		visit(n.Val)
		Inorder(n.Right, visit)
	}
}

func Postorder(n *Node, visit func(int)) {
	if n != nil {
		Postorder(n.Left, visit)
		Postorder(n.Right, visit)
		visit(n.Val)
	}
}

// Recursion yok: kendi stack'imizle.
func InorderIterative(n *Node) []int {
	out, stack := []int{}, []*Node{}
	for n != nil || len(stack) > 0 {
		for ; n != nil; n = n.Left {
			stack = append(stack, n) // gidebildiğin kadar sola
		}
		n = stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		out = append(out, n.Val)
		n = n.Right
	}
	return out
}

// Katları ayrı ayrı döndürür.
func LevelOrder(root *Node) [][]int {
	levels, level := [][]int{}, []*Node{}
	if root != nil {
		level = append(level, root)
	}
	for len(level) > 0 {
		vals, next := []int{}, []*Node{}
		for _, n := range level {
			vals = append(vals, n.Val)
			if n.Left != nil {
				next = append(next, n.Left)
			}
			if n.Right != nil {
				next = append(next, n.Right)
			}
		}
		levels, level = append(levels, vals), next
	}
	return levels
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func collect(walk func(*Node, func(int)), root *Node) []int {
	out := []int{}
	walk(root, func(v int) { out = append(out, v) })
	return out
}

func main() {
	root := &Node{4, &Node{2, &Node{Val: 1}, &Node{Val: 3}}, &Node{6, &Node{Val: 5}, &Node{Val: 7}}}
	check(slices.Equal(collect(Preorder, root), []int{4, 2, 1, 3, 6, 5, 7}), "preorder")
	check(slices.Equal(collect(Inorder, root), []int{1, 2, 3, 4, 5, 6, 7}), "inorder")
	check(slices.Equal(collect(Postorder, root), []int{1, 3, 2, 5, 7, 6, 4}), "postorder")
	check(slices.Equal(InorderIterative(root), []int{1, 2, 3, 4, 5, 6, 7}), "stack ile inorder")
	check(slices.EqualFunc(LevelOrder(root), [][]int{{4}, {2, 6}, {1, 3, 5, 7}}, slices.Equal[[]int]), "katlar")
	check(len(LevelOrder(nil)) == 0 && len(InorderIterative(nil)) == 0, "boş ağaç")

	var chain *Node
	for i := 100_000; i > 0; i-- {
		chain = &Node{Val: i, Right: chain}
	}
	check(len(InorderIterative(chain)) == 100_000, "uzun zincir")
	fmt.Println("tamam")
}
