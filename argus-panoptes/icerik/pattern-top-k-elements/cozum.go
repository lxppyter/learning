package main

import (
	"cmp"
	"container/heap"
	"fmt"
	"slices"
)

type scored[T any] struct {
	score int
	item  T
}

// Min-heap: root en zayıf finalist.
type finalists[T any] []scored[T]

func (h finalists[T]) Len() int           { return len(h) }
func (h finalists[T]) Less(i, j int) bool { return h[i].score < h[j].score }
func (h finalists[T]) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *finalists[T]) Push(x any)        { *h = append(*h, x.(scored[T])) }
func (h *finalists[T]) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

// En yüksek puanlı k eleman, büyükten küçüğe. O(n log k) süre, O(k) alan
func TopK[T any](items []T, k int, score func(T) int) []T {
	if k < 1 {
		return nil
	}
	h := &finalists[T]{}
	for _, x := range items {
		s := scored[T]{score(x), x}
		if h.Len() < k {
			heap.Push(h, s)
		} else if s.score > (*h)[0].score {
			(*h)[0] = s
			heap.Fix(h, 0) // yeni root'u yerine indir
		}
	}
	slices.SortFunc(*h, func(a, b scored[T]) int { return cmp.Compare(b.score, a.score) })
	out := []T{}
	for _, s := range *h {
		out = append(out, s.item)
	}
	return out
}

func count[T comparable](items []T) (counts map[T]int, distinct []T) {
	counts = map[T]int{}
	for _, x := range items {
		if counts[x] == 0 {
			distinct = append(distinct, x)
		}
		counts[x]++
	}
	return counts, distinct
}

// En sık geçen k eleman.
func TopFrequent[T comparable](items []T, k int) []T {
	counts, distinct := count(items)
	return TopK(distinct, k, func(x T) int { return counts[x] })
}

// Aynı soru bucket'larla, O(n): buckets[s] = s kez geçenler.
func TopFrequentBuckets[T comparable](items []T, k int) []T {
	counts, distinct := count(items)
	buckets := make([][]T, len(items)+1)
	for _, x := range distinct {
		buckets[counts[x]] = append(buckets[counts[x]], x)
	}
	slices.Reverse(buckets)
	all := slices.Concat(buckets...)
	return all[:min(k, len(all))]
}

type point struct{ x, y int }

// Merkeze en yakın k nokta: puanı eksi uzaklık yapınca "en büyük" "en yakın" olur.
func Closest(points []point, k int) []point {
	return TopK(points, k, func(p point) int { return -(p.x*p.x + p.y*p.y) }) // karekök gerekmez
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	id := func(x int) int { return x }
	check(slices.Equal(TopK([]int{5, 1, 9, 3, 7, 6}, 3, id), []int{9, 7, 6}), "en büyük 3")
	check(slices.Equal(TopK([]int{2, 1}, 5, id), []int{2, 1}), "k > n")
	check(len(TopK([]int{1}, 0, id)) == 0, "k = 0")

	songs := []string{"a", "b", "a", "c", "b", "a", "d"}
	check(slices.Equal(TopFrequent(songs, 2), []string{"a", "b"}), "en sık")
	check(slices.Equal(TopFrequentBuckets(songs, 2), []string{"a", "b"}), "kovalar")

	check(slices.Equal(Closest([]point{{1, 3}, {-2, 2}, {5, 0}, {0, 1}}, 2), []point{{0, 1}, {-2, 2}}), "en yakın")

	many := make([]int, 100_003)
	for i := range many {
		many[i] = (i * 7919) % len(many)
	}
	check(slices.Equal(TopK(many, 3, id), []int{100_002, 100_001, 100_000}), "büyük veri")
	fmt.Println("tamam")
}
