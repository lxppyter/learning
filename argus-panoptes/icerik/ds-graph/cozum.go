package main

import (
	"fmt"
	"reflect"
)

type Edge [2]int

// Adjacency list: her node için neighbor listesi. O(V + E) bellek.
func AdjacencyList(n int, edges []Edge, directed bool) [][]int {
	adj := make([][]int, n)
	for i := range adj {
		adj[i] = []int{}
	}
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		if !directed {
			adj[v] = append(adj[v], u) // undirected edge iki kez yazılır
		}
	}
	return adj
}

// Adjacency matrix: V × V tablo. O(V²) bellek, "bağlı mı?" O(1).
func AdjacencyMatrix(n int, edges []Edge, directed bool) [][]int {
	m := make([][]int, n)
	for i := range m {
		m[i] = make([]int, n)
	}
	for _, e := range edges {
		m[e[0]][e[1]] = 1
		if !directed {
			m[e[1]][e[0]] = 1
		}
	}
	return m
}

func EdgeCount(adj [][]int, directed bool) int {
	total := 0
	for _, l := range adj {
		total += len(l)
	}
	if directed {
		return total
	}
	return total / 2 // degree'lerin toplamı = 2E
}

// Kasabanın yargıcı: kimseye güvenmez (out 0), herkes ona güvenir (in n-1).
// Kişiler 1'den n'e numaralı. O(V + E).
func FindJudge(n int, trust []Edge) int {
	in, out := make([]int, n+1), make([]int, n+1)
	for _, t := range trust {
		out[t[0]]++
		in[t[1]]++
	}
	for p := 1; p <= n; p++ {
		if out[p] == 0 && in[p] == n-1 {
			return p
		}
	}
	return -1
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	edges := []Edge{{0, 1}, {0, 2}, {1, 2}, {2, 3}}
	check(reflect.DeepEqual(AdjacencyList(4, edges, true), [][]int{{1, 2}, {2}, {3}, {}}), "yönlü liste")
	check(reflect.DeepEqual(AdjacencyList(4, edges, false), [][]int{{1, 2}, {0, 2}, {0, 1, 3}, {2}}), "yönsüz liste")
	check(reflect.DeepEqual(AdjacencyMatrix(4, edges, true), [][]int{
		{0, 1, 1, 0},
		{0, 0, 1, 0},
		{0, 0, 0, 1},
		{0, 0, 0, 0},
	}), "matris")
	check(EdgeCount(AdjacencyList(4, edges, false), false) == 4, "yönsüz E")
	check(EdgeCount(AdjacencyList(4, edges, true), true) == 4, "yönlü E")

	check(FindJudge(3, []Edge{{1, 3}, {2, 3}}) == 3, "yargıç 3")
	check(FindJudge(3, []Edge{{1, 3}, {2, 3}, {3, 1}}) == -1, "yargıç yok")
	check(FindJudge(1, nil) == 1, "tek kişi")
	fmt.Println("tamam")
}
