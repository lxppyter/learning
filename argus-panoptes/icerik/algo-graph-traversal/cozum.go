package main

import (
	"fmt"
	"slices"
	"strings"
)

type Graph map[string][]string

// Ziyaret sırası. O(V + E)
func BFS(g Graph, start string) []string {
	seen := map[string]bool{start: true}
	queue := []string{start}
	for head := 0; head < len(queue); head++ {
		for _, next := range g[queue[head]] {
			if !seen[next] {
				seen[next] = true // eklerken işaretle
				queue = append(queue, next)
			}
		}
	}
	return queue
}

func DFS(g Graph, start string) []string {
	seen, order := map[string]bool{}, []string{}
	var visit func(string)
	visit = func(n string) {
		seen[n] = true
		order = append(order, n)
		for _, next := range g[n] {
			if !seen[next] {
				visit(next)
			}
		}
	}
	visit(start)
	return order
}

// Kenar sayısı en az olan yol; yoksa nil.
func ShortestPath(g Graph, from, to string) []string {
	parent := map[string]string{from: ""}
	queue := []string{from}
	for head := 0; head < len(queue); head++ {
		n := queue[head]
		if n == to {
			path := []string{}
			for cur := to; cur != ""; cur = parent[cur] {
				path = append(path, cur)
			}
			slices.Reverse(path)
			return path
		}
		for _, next := range g[n] {
			if _, ok := parent[next]; !ok {
				parent[next] = n
				queue = append(queue, next)
			}
		}
	}
	return nil
}

// 1'ler kara. Yan yana (köşegen hariç) karalar bir adadır. O(satır · sütun)
func CountIslands(grid [][]int) int {
	type cell struct{ r, c int }
	seen := map[cell]bool{}
	isLand := func(p cell) bool {
		return p.r >= 0 && p.r < len(grid) && p.c >= 0 && p.c < len(grid[p.r]) && grid[p.r][p.c] == 1
	}
	islands := 0
	for r := range grid {
		for c := range grid[r] {
			if start := (cell{r, c}); isLand(start) && !seen[start] {
				islands++ // yeni bir parça
				seen[start] = true
				stack := []cell{start}
				for len(stack) > 0 {
					p := stack[len(stack)-1]
					stack = stack[:len(stack)-1]
					for _, q := range []cell{{p.r - 1, p.c}, {p.r + 1, p.c}, {p.r, p.c - 1}, {p.r, p.c + 1}} {
						if isLand(q) && !seen[q] {
							seen[q] = true
							stack = append(stack, q)
						}
					}
				}
			}
		}
	}
	return islands
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	g := Graph{"A": {"B", "C"}, "B": {"A", "D", "E"}, "C": {"A", "E"}, "D": {"B"}, "E": {"B", "C", "F"}, "F": {"E"}, "X": {}}
	check(strings.Join(BFS(g, "A"), "") == "ABCDEF", "bfs")
	check(strings.Join(DFS(g, "A"), "") == "ABDECF", "dfs")
	check(strings.Join(ShortestPath(g, "A", "F"), "") == "ABEF", "en kısa yol")
	check(len(ShortestPath(g, "A", "A")) == 1, "kendisi")
	check(ShortestPath(g, "A", "X") == nil, "ayrı parça")

	check(CountIslands([][]int{
		{1, 1, 0, 0, 0},
		{1, 0, 0, 1, 1},
		{0, 0, 0, 0, 1},
		{0, 1, 0, 0, 0},
	}) == 3, "adalar")
	check(CountIslands(nil) == 0, "boş ızgara")
	fmt.Println("tamam")
}
