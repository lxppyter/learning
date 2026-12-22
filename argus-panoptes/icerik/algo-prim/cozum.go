package main

import (
	"container/heap"
	"fmt"
	"slices"
)

type Edge struct{ a, b, cost int }

type edgeHeap []Edge

func (h edgeHeap) Len() int           { return len(h) }
func (h edgeHeap) Less(i, j int) bool { return h[i].cost < h[j].cost }
func (h edgeHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *edgeHeap) Push(x any)        { *h = append(*h, x.(Edge)) }
func (h *edgeHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

// n node'lu undirected graph. MST edge'leri ve toplam; graph bağlı değilse ok = false. O(E log V)
func Prim(n int, edges []Edge) (tree []Edge, total int, ok bool) {
	adj := make([][]Edge, n)
	for _, e := range edges {
		adj[e.a] = append(adj[e.a], e)
		adj[e.b] = append(adj[e.b], Edge{e.b, e.a, e.cost})
	}
	inTree, h := make([]bool, n), &edgeHeap{}
	add := func(v int) {
		inTree[v] = true
		for _, e := range adj[v] {
			if !inTree[e.b] {
				heap.Push(h, e) // dışarı çıkan edge'ler
			}
		}
	}
	add(0)
	for len(tree) < n-1 {
		if h.Len() == 0 {
			return nil, 0, false // edge bitti ama herkes bağlanmadı
		}
		e := heap.Pop(h).(Edge)
		if inTree[e.b] {
			continue // iki ucu da tree'de: cycle olurdu
		}
		tree = append(tree, e)
		total += e.cost
		add(e.b)
	}
	return tree, total, true
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	// A=0 B=1 C=2 D=3
	edges := []Edge{{0, 1, 1}, {0, 2, 4}, {1, 2, 2}, {1, 3, 6}, {2, 3, 3}}
	tree, total, ok := Prim(4, edges)
	check(ok && total == 6, "toplam")
	check(slices.Equal(tree, []Edge{{0, 1, 1}, {1, 2, 2}, {2, 3, 3}}), "dersteki tablo")
	_, _, ok = Prim(5, edges)
	check(!ok, "4 numaralı node'a hat yok")
	_, total, ok = Prim(1, nil)
	check(ok && total == 0, "tek node")

	for i := range edges {
		edges[i].cost += 10
	}
	_, total, _ = Prim(4, edges)
	check(total == 6+3*10, "aynı tree")
	fmt.Println("tamam")
}
