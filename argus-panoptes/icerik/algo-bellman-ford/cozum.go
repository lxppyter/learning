package main

import (
	"fmt"
	"math"
	"slices"
)

type Edge struct {
	from, to int
	cost     float64
}

var inf = math.Inf(1)

func startDist(n, start int) []float64 {
	dist := make([]float64, n)
	for i := range dist {
		dist[i] = inf
	}
	dist[start] = 0
	return dist
}

// Her node'a uzaklık (ulaşılamıyorsa +Inf); negative cycle varsa ok = false. O(V · E)
func BellmanFord(n int, edges []Edge, start int) (dist []float64, ok bool) {
	dist = startDist(n, start)
	for round := 0; round < n; round++ {
		changed := false
		for _, e := range edges {
			if nd := dist[e.from] + e.cost; nd < dist[e.to] { // Inf + cost yine Inf
				dist[e.to] = nd
				changed = true
			}
		}
		if !changed {
			return dist, true // iyileşme bitti
		}
	}
	return nil, false // n'inci turda hâlâ iyileşiyor: negative cycle
}

// En fazla k aktarmayla en ucuz uçuş; yoksa -1.
func CheapestFlight(n int, edges []Edge, from, to, k int) float64 {
	dist := startDist(n, from)
	for round := 0; round <= k; round++ {
		next := slices.Clone(dist) // önceki turun kopyası: tur başına en fazla bir edge
		for _, e := range edges {
			next[e.to] = min(next[e.to], dist[e.from]+e.cost)
		}
		dist = next
	}
	if dist[to] == inf {
		return -1
	}
	return dist[to]
}

// rates[a][b] = 1 birim a kaç b eder. Çarpımı 1'i geçen bir cycle var mı?
func HasArbitrage(rates [][]float64) bool {
	const eps = 1e-9 // kayan nokta gürültüsünü kâr sanma
	n, edges := len(rates), []Edge{}
	for a := range rates {
		edges = append(edges, Edge{n, a, 0}) // hepsine ulaşan yapay başlangıç
		for b, r := range rates[a] {
			if a != b {
				edges = append(edges, Edge{a, b, -math.Log(r) + eps})
			}
		}
	}
	_, ok := BellmanFord(n+1, edges, n)
	return !ok
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	// A=0 B=1 C=2 D=3 E=4 (E'ye yol yok)
	edges := []Edge{{2, 3, 2}, {1, 2, -3}, {0, 2, 2}, {0, 1, 4}}
	dist, ok := BellmanFord(5, edges, 0)
	check(ok && slices.Equal(dist, []float64{0, 4, 1, 3, inf}), "uzaklıklar")
	_, ok = BellmanFord(5, append(edges, Edge{3, 1, -1}), 0)
	check(!ok, "negative cycle")

	flights := []Edge{{0, 1, 100}, {1, 2, 100}, {0, 2, 500}}
	check(CheapestFlight(3, flights, 0, 2, 0) == 500, "aktarmasız")
	check(CheapestFlight(3, flights, 0, 2, 1) == 200, "bir aktarma")
	check(CheapestFlight(3, flights, 2, 0, 5) == -1, "yol yok")

	check(!HasArbitrage([][]float64{{1, 0.5}, {2, 1}}), "0,5 · 2 = 1: kâr yok")
	check(HasArbitrage([][]float64{{1, 0.5, 0.2}, {1.9, 1, 0.45}, {4.9, 2.2, 1}}), "0,5 · 0,45 · 4,9 > 1")
	fmt.Println("tamam")
}
