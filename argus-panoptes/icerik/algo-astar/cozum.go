package main

import (
	"container/heap"
	"fmt"
	"slices"
	"strings"
)

type Cell struct{ r, c int }

type Heuristic func(a, goal Cell) int

func abs(x int) int { return max(x, -x) }

func manhattan(a, b Cell) int { return abs(a.r-b.r) + abs(a.c-b.c) }

type item struct {
	f, h int
	cell Cell
}

type minHeap []item

func (q minHeap) Len() int { return len(q) }
func (q minHeap) Less(i, j int) bool {
	if q[i].f != q[j].f {
		return q[i].f < q[j].f
	}
	return q[i].h < q[j].h // eşit f'de hedefe yakın olan
}
func (q minHeap) Swap(i, j int) { q[i], q[j] = q[j], q[i] }
func (q *minHeap) Push(x any)   { *q = append(*q, x.(item)) }
func (q *minHeap) Pop() any {
	old := *q
	last := old[len(old)-1]
	*q = old[:len(old)-1]
	return last
}

// '#' duvar. Dört yönlü ızgarada en kısa yol ve işlenen hücre sayısı; yol yoksa nil.
func AStar(grid []string, start, goal Cell, h Heuristic) ([]Cell, int) {
	g, prev, done := map[Cell]int{start: 0}, map[Cell]Cell{}, map[Cell]bool{}
	q := &minHeap{{h(start, goal), h(start, goal), start}}
	for q.Len() > 0 {
		cur := heap.Pop(q).(item).cell
		if done[cur] {
			continue // bayat kayıt
		}
		done[cur] = true
		if cur == goal { // hedef heap'ten çıktığında dur
			path := []Cell{cur}
			for cur != start {
				cur = prev[cur]
				path = append(path, cur)
			}
			slices.Reverse(path)
			return path, len(done)
		}
		for _, n := range []Cell{{cur.r - 1, cur.c}, {cur.r + 1, cur.c}, {cur.r, cur.c - 1}, {cur.r, cur.c + 1}} {
			if n.r < 0 || n.r >= len(grid) || n.c < 0 || n.c >= len(grid[0]) || grid[n.r][n.c] == '#' {
				continue
			}
			cost := g[cur] + 1
			if old, ok := g[n]; !ok || cost < old {
				g[n], prev[n] = cost, cur
				heap.Push(q, item{cost + h(n, goal), h(n, goal), n})
			}
		}
	}
	return nil, len(done)
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	path, visited := AStar([]string{"S..", "##.", "..H"}, Cell{0, 0}, Cell{2, 2}, manhattan)
	check(slices.Equal(path, []Cell{{0, 0}, {0, 1}, {0, 2}, {1, 2}, {2, 2}}), "yol")
	check(visited == 5, "dersteki tablo")

	path, _ = AStar([]string{"S#H"}, Cell{0, 0}, Cell{0, 2}, manhattan)
	check(path == nil, "yol yok")
	path, _ = AStar([]string{"S"}, Cell{}, Cell{}, manhattan)
	check(len(path) == 1, "başlangıç = hedef")

	// Açık alanda: h = 0 (Dijkstra) ile aynı uzunluk, çok daha az hücre.
	field := slices.Repeat([]string{strings.Repeat(".", 21)}, 21)
	fast, fastVisited := AStar(field, Cell{10, 10}, Cell{10, 20}, manhattan)
	slow, slowVisited := AStar(field, Cell{10, 10}, Cell{10, 20}, func(a, b Cell) int { return 0 })
	check(len(fast) == 11 && len(slow) == 11, "aynı uzunluk")
	check(fastVisited == 11 && slowVisited > 100, "daha az hücre")
	fmt.Println("tamam")
}
