package main

import (
	"cmp"
	"fmt"
	"slices"
)

type Edge struct{ a, b, cost int }

type UnionFind struct {
	parent, size []int
	groups       int
}

func NewUnionFind(n int) *UnionFind {
	u := &UnionFind{make([]int, n), make([]int, n), n}
	for i := range n {
		u.parent[i], u.size[i] = i, 1
	}
	return u
}

func (u *UnionFind) Find(x int) int {
	for u.parent[x] != x {
		u.parent[x] = u.parent[u.parent[x]]
		x = u.parent[x]
	}
	return x
}

// Ayrı grupları birleştirir; zaten aynı gruptaysa false.
func (u *UnionFind) Union(a, b int) bool {
	a, b = u.Find(a), u.Find(b)
	if a == b {
		return false
	}
	if u.size[a] < u.size[b] {
		a, b = b, a
	}
	u.parent[b] = a
	u.size[a] += u.size[b]
	u.groups--
	return true
}

func byCost(edges []Edge) []Edge {
	sorted := slices.Clone(edges) // girdiyi bozma
	slices.SortFunc(sorted, func(x, y Edge) int { return cmp.Compare(x.cost, y.cost) })
	return sorted
}

// MST edge'leri ve toplam; graph bağlı değilse ok = false. O(E log E)
func Kruskal(n int, edges []Edge) (tree []Edge, total int, ok bool) {
	uf := NewUnionFind(n)
	for _, e := range byCost(edges) {
		if len(tree) == n-1 {
			break // tree tamam
		}
		if uf.Union(e.a, e.b) { // aynı gruptaysa cycle olurdu, atla
			tree = append(tree, e)
			total += e.cost
		}
	}
	return tree, total, len(tree) == n-1
}

// Noktaları k gruba ayırır: k grup kalınca birleştirmeyi bırak.
func Cluster(n int, edges []Edge, k int) [][]int {
	uf := NewUnionFind(n)
	for _, e := range byCost(edges) {
		if uf.groups <= k {
			break
		}
		uf.Union(e.a, e.b)
	}
	index, groups := map[int]int{}, [][]int{}
	for i := range n {
		root := uf.Find(i)
		if _, ok := index[root]; !ok {
			index[root] = len(groups)
			groups = append(groups, nil)
		}
		groups[index[root]] = append(groups[index[root]], i)
	}
	return groups
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	// A=0 B=1 C=2 D=3
	edges := []Edge{{0, 2, 4}, {1, 3, 6}, {0, 1, 1}, {2, 3, 3}, {1, 2, 2}}
	tree, total, ok := Kruskal(4, edges)
	check(ok && total == 6, "toplam")
	check(slices.Equal(tree, []Edge{{0, 1, 1}, {1, 2, 2}, {2, 3, 3}}), "edge'ler")
	check(edges[0] == Edge{0, 2, 4}, "girdi bozulmadı")
	_, _, ok = Kruskal(5, edges)
	check(!ok, "bağlı değil")
	_, total, _ = Kruskal(5, []Edge{{0, 1, 1}, {2, 3, 1}, {0, 2, 5}, {1, 3, 2}, {3, 4, 7}})
	check(total == 11, "soru 1")

	points, pairs := []int{1, 2, 3, 50, 51, 200}, []Edge{} // doğru üzerindeki noktalar
	for i := range points {
		for j := i + 1; j < len(points); j++ {
			pairs = append(pairs, Edge{i, j, points[j] - points[i]})
		}
	}
	check(slices.EqualFunc(Cluster(len(points), pairs, 3), [][]int{{0, 1, 2}, {3, 4}, {5}}, slices.Equal[[]int]), "kümeler")
	fmt.Println("tamam")
}
