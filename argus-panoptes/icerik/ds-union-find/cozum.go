package main

import (
	"fmt"
	"slices"
)

// Path compression + union by size: işlem başına pratikte sabit süre.
type UnionFind struct {
	parent, size []int
	Count        int // grup sayısı
}

func NewUnionFind(n int) *UnionFind {
	uf := &UnionFind{parent: make([]int, n), size: make([]int, n), Count: n}
	for i := range uf.parent {
		uf.parent[i] = i // herkes kendi root'u
		uf.size[i] = 1
	}
	return uf
}

// Root'u bulur; yoldaki her elemanı doğrudan root'a bağlar. Döngüyle yazıldı.
func (uf *UnionFind) Find(x int) int {
	root := x
	for uf.parent[root] != root {
		root = uf.parent[root]
	}
	for uf.parent[x] != root {
		uf.parent[x], x = root, uf.parent[x]
	}
	return root
}

// Zaten aynı gruptaysa false döner (undirected graph'ta cycle sinyali).
func (uf *UnionFind) Union(a, b int) bool {
	ra, rb := uf.Find(a), uf.Find(b)
	if ra == rb {
		return false
	}
	if uf.size[ra] < uf.size[rb] {
		ra, rb = rb, ra // küçük tree büyüğün altına
	}
	uf.parent[rb] = ra
	uf.size[ra] += uf.size[rb]
	uf.Count--
	return true
}

func (uf *UnionFind) Connected(a, b int) bool { return uf.Find(a) == uf.Find(b) }

// Tree'ye eklenince cycle kapatan ilk edge (node'lar 1..n).
func RedundantConnection(edges [][2]int) []int {
	uf := NewUnionFind(len(edges) + 1)
	for _, e := range edges {
		if !uf.Union(e[0], e[1]) {
			return []int{e[0], e[1]}
		}
	}
	return nil
}

// --- deneme: dersteki tablo ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	uf := NewUnionFind(6)
	uf.Union(0, 1)
	uf.Union(2, 3)
	uf.Union(1, 3)
	check(uf.Count == 3, "3 grup")
	check(uf.Connected(0, 2), "0-2 bağlı")
	check(!uf.Union(0, 3), "zaten bağlı")
	check(uf.Count == 3 && !uf.Connected(4, 5), "4-5 ayrı")

	five := NewUnionFind(5)
	for _, p := range [][2]int{{0, 1}, {1, 2}, {3, 4}, {2, 4}} {
		five.Union(p[0], p[1])
	}
	check(five.Count == 1, "tek grup")

	check(slices.Equal(RedundantConnection([][2]int{{1, 2}, {1, 3}, {2, 3}}), []int{2, 3}), "redundant 1")
	check(slices.Equal(RedundantConnection([][2]int{{1, 2}, {2, 3}, {3, 4}, {1, 4}, {1, 5}}), []int{1, 4}), "redundant 2")

	big := NewUnionFind(200_000)
	for i := 1; i < 200_000; i++ {
		big.Union(i-1, i)
	}
	check(big.Count == 1, "uzun zincir")
	fmt.Println("tamam")
}
