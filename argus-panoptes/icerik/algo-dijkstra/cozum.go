package main

import (
	"container/heap"
	"fmt"
	"maps"
	"slices"
	"strings"
)

type Graph map[string]map[string]int // g[a][b] = maliyet

type item struct {
	dist int
	node string
}

// container/heap'in istediği beş metot.
type minHeap []item

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i].dist < h[j].dist }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x any)        { *h = append(*h, x.(item)) }
func (h *minHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

// Başlangıçtan ulaşılabilen her node için uzaklık ve önceki node. O((V + E) log V)
func Dijkstra(g Graph, start string) (dist map[string]int, prev map[string]string) {
	dist, prev = map[string]int{start: 0}, map[string]string{}
	h := &minHeap{{0, start}}
	for h.Len() > 0 {
		cur := heap.Pop(h).(item)
		if cur.dist > dist[cur.node] {
			continue // bayat kayıt: daha iyisi bulunmuş
		}
		for next, cost := range g[cur.node] {
			nd := cur.dist + cost
			if old, ok := dist[next]; !ok || nd < old {
				dist[next] = nd
				prev[next] = cur.node
				heap.Push(h, item{nd, next})
			}
		}
	}
	return dist, prev
}

func Path(g Graph, from, to string) []string {
	dist, prev := Dijkstra(g, from)
	if _, ok := dist[to]; !ok {
		return nil
	}
	out := []string{to}
	for cur := to; cur != from; {
		cur = prev[cur]
		out = append(out, cur)
	}
	slices.Reverse(out)
	return out
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	g := Graph{
		"A": {"B": 4, "C": 1},
		"B": {"A": 4, "C": 2, "D": 5},
		"C": {"A": 1, "B": 2, "E": 8},
		"D": {"B": 5, "E": 3},
		"E": {"C": 8, "D": 3},
		"X": {},
	}
	dist, _ := Dijkstra(g, "A")
	check(maps.Equal(dist, map[string]int{"A": 0, "B": 3, "C": 1, "D": 8, "E": 9}), "uzaklıklar")
	check(strings.Join(Path(g, "A", "D"), "") == "ACBD", "yol")
	check(len(Path(g, "A", "A")) == 1, "kendisi")
	check(Path(g, "A", "X") == nil, "ulaşılamaz")

	g["B"]["D"], g["D"]["B"] = 1, 1
	dist, _ = Dijkstra(g, "A")
	check(dist["E"] == 7, "ucuzlayan kenar")
	fmt.Println("tamam")
}
