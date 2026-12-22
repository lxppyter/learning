package main

import (
	"fmt"
	"slices"
)

type Edge [2]int // {nereden, nereye}

// Yönlü graph'ta her edge'i tam bir kez kullanan yol. O(V + E)
func EulerPath(n int, edges []Edge) (path []int, ok bool) {
	out, extra := make([][]int, n), make([]int, n) // extra: çıkış − giriş
	for _, e := range edges {
		out[e[0]] = append(out[e[0]], e[1])
		extra[e[0]]++
		extra[e[1]]--
	}
	if len(edges) == 0 {
		return nil, true
	}
	// Çıkışı fazla olan node, yoksa çıkışı olan herhangi biri
	start, starts := edges[0][0], 0
	for node, d := range extra {
		if d > 1 || d < -1 {
			return nil, false
		}
		if d == 1 {
			start = node
			starts++
		}
	}
	if starts > 1 {
		return nil, false
	}

	stack := []int{start}
	for len(stack) > 0 {
		node := stack[len(stack)-1]
		if last := len(out[node]) - 1; last >= 0 {
			stack = append(stack, out[node][last]) // sokağı kullan
			out[node] = out[node][:last]
		} else {
			path = append(path, node) // sıkıştı: rotaya yaz
			stack = stack[:len(stack)-1]
		}
	}
	slices.Reverse(path)
	return path, len(path) == len(edges)+1 // eksikse graph bağlı değildir
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	path, ok := EulerPath(4, []Edge{{0, 1}, {1, 2}, {2, 0}, {0, 3}})
	check(ok && slices.Equal(path, []int{0, 1, 2, 0, 3}), "path")
	path, ok = EulerPath(3, []Edge{{0, 1}, {1, 2}, {2, 0}})
	check(ok && slices.Equal(path, []int{0, 1, 2, 0}), "circuit")
	_, ok = EulerPath(3, []Edge{{0, 1}, {0, 2}})
	check(!ok, "0'dan iki çıkış, giriş yok")
	_, ok = EulerPath(4, []Edge{{0, 1}, {1, 0}, {2, 3}, {3, 2}})
	check(!ok, "ayrık iki halka")
	path, ok = EulerPath(2, nil)
	check(ok && len(path) == 0, "edge yok")

	// Uzun bir gezintinin edge'leri: bir yol olduğu kesin
	edges, node := []Edge{}, 0
	for i := 1; i <= 500; i++ {
		next := (i*i*31 + i) % 50
		edges = append(edges, Edge{node, next})
		node = next
	}
	path, ok = EulerPath(50, edges)
	check(ok, "yol var")
	left := map[Edge]int{}
	for _, e := range edges {
		left[e]++
	}
	for i := 1; i < len(path); i++ {
		left[Edge{path[i-1], path[i]}]--
	}
	for _, count := range left {
		check(count == 0, "her edge bir kez")
	}
	fmt.Println("tamam")
}
