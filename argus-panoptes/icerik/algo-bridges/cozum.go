package main

import (
	"fmt"
	"slices"
)

type Link struct{ next, edge int }

// Kopunca ağı bölen edge'lerin index'leri ve node'lar. O(V + E)
func WeakPoints(n int, edges [][2]int) (bridges, cutNodes []int) {
	graph := make([][]Link, n)
	for id, e := range edges {
		graph[e[0]] = append(graph[e[0]], Link{e[1], id})
		graph[e[1]] = append(graph[e[1]], Link{e[0], id})
	}

	seen := slices.Repeat([]int{-1}, n) // kaçıncı sırada varıldı
	low := make([]int, n)               // ulaşılabilen en erken sıra
	time := 0

	var visit func(node, cameBy int)
	visit = func(node, cameBy int) {
		seen[node], low[node] = time, time
		time++
		children, cut := 0, false
		for _, link := range graph[node] {
			next := link.next
			if link.edge == cameBy {
				continue // geldiğin edge yedek yol değildir
			}
			if seen[next] != -1 {
				low[node] = min(low[node], seen[next]) // cycle
				continue
			}
			visit(next, link.edge)
			children++
			low[node] = min(low[node], low[next])
			if low[next] > seen[node] {
				bridges = append(bridges, link.edge)
			}
			if cameBy != -1 && low[next] >= seen[node] {
				cut = true
			}
		}
		if cut || cameBy == -1 && children > 1 { // root için child sayısı
			cutNodes = append(cutNodes, node)
		}
	}
	for node := range n {
		if seen[node] == -1 {
			visit(node, -1)
		}
	}
	slices.Sort(bridges)
	slices.Sort(cutNodes)
	return bridges, cutNodes
}

// --- deneme ---
func check(n int, edges [][2]int, bridges, cutNodes []int) {
	b, c := WeakPoints(n, edges)
	if !slices.Equal(b, bridges) || !slices.Equal(c, cutNodes) {
		panic(fmt.Sprint(edges, b, c))
	}
}

func main() {
	office := [][2]int{{0, 1}, {1, 2}, {2, 0}, {1, 3}, {3, 4}, {4, 5}, {5, 3}}
	check(6, office, []int{3}, []int{1, 3})
	check(6, append(office, [2]int{2, 4}), nil, nil) // yedek

	check(3, [][2]int{{0, 1}, {1, 2}}, []int{0, 1}, []int{1}) // zincir
	check(3, [][2]int{{1, 0}, {0, 2}}, []int{0, 1}, []int{0}) // root
	check(2, [][2]int{{0, 1}, {0, 1}}, nil, nil)              // çift kablo
	check(4, [][2]int{{0, 1}, {2, 3}}, []int{0, 1}, nil)      // iki parça
	fmt.Println("tamam")
}
