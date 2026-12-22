package main

import (
	"fmt"
	"slices"
)

// graph[a]: a'dan çıkan oklar

// Her node'un grup numarası. Oklar küçük numaralı gruptan büyüğe gider. O(V + E)
func Components(graph [][]int) []int {
	n := len(graph)
	finished, seen := []int{}, make([]bool, n)
	var visit func(node int)
	visit = func(node int) {
		seen[node] = true
		for _, next := range graph[node] {
			if !seen[next] {
				visit(next)
			}
		}
		finished = append(finished, node) // işi bitti
	}
	for node := range n {
		if !seen[node] {
			visit(node)
		}
	}

	reversed := make([][]int, n)
	for node, nexts := range graph {
		for _, next := range nexts {
			reversed[next] = append(reversed[next], node)
		}
	}

	group := slices.Repeat([]int{-1}, n)
	var collect func(node, id int)
	collect = func(node, id int) {
		group[node] = id
		for _, next := range reversed[node] {
			if group[next] == -1 {
				collect(next, id)
			}
		}
	}
	count := 0
	for _, node := range slices.Backward(finished) {
		if group[node] == -1 {
			collect(node, count)
			count++
		}
	}
	return group
}

// Herkese ulaşmak için başlanması gereken en az sayıda node. O(V + E)
func Starters(graph [][]int) []int {
	group := Components(graph)
	covered := map[int]bool{} // başka gruptan ok alanlar
	for node, nexts := range graph {
		for _, next := range nexts {
			if group[next] != group[node] {
				covered[group[next]] = true
			}
		}
	}
	out := []int{}
	for node, id := range group {
		if !covered[id] {
			covered[id] = true // gruptan tek kişi yeter
			out = append(out, node)
		}
	}
	return out
}

// --- deneme ---
func check(got, want []int) {
	if !slices.Equal(got, want) {
		panic(fmt.Sprint(got, " beklenen: ", want))
	}
}

func main() {
	branches := [][]int{{1}, {2}, {0, 3}, {4}, {3}, {4, 6}, {5}}
	check(Components(branches), []int{1, 1, 1, 2, 2, 0, 0})
	check(Starters(branches), []int{0, 5})

	check(Components([][]int{{1}, {2}, {}}), []int{0, 1, 2}) // cycle yok
	check(Starters([][]int{{1}, {2}, {}}), []int{0})
	check(Components([][]int{{1}, {2}, {0}}), []int{0, 0, 0}) // tek halka
	check(Starters([][]int{{}, {}, {}}), []int{0, 1, 2})      // kimse kimseye iletmiyor
	check(Components(nil), []int{})

	// 4 → 5 eklenince iki grup birleşir
	check(Starters([][]int{{1}, {2}, {0, 3}, {4}, {3, 5}, {4, 6}, {5}}), []int{0})
	fmt.Println("tamam")
}
