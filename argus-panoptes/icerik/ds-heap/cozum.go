package main

import (
	"container/heap"
	"fmt"
	"slices"
)

// Array tabanlı min-heap. i'nin child'ları 2i+1 ve 2i+2, parent'ı (i-1)/2.
type MinHeap struct{ a []int }

// Verilen slice'tan O(n)'de heap kurar (heapify).
func NewMinHeap(items []int) *MinHeap {
	h := &MinHeap{a: slices.Clone(items)}
	for i := len(h.a)/2 - 1; i >= 0; i-- {
		h.siftDown(i)
	}
	return h
}

func (h *MinHeap) Len() int { return len(h.a) }

// O(log n): sona koy, parent'ından küçük olduğu sürece yukarı kaydır.
func (h *MinHeap) Push(x int) {
	h.a = append(h.a, x)
	for i := len(h.a) - 1; i > 0; {
		p := (i - 1) / 2
		if h.a[p] <= h.a[i] {
			break
		}
		h.a[p], h.a[i] = h.a[i], h.a[p]
		i = p
	}
}

// O(log n): root'u al, son elemanı root'a taşı, aşağı kaydır.
func (h *MinHeap) Pop() (int, bool) {
	if len(h.a) == 0 {
		return 0, false
	}
	top := h.a[0]
	last := len(h.a) - 1
	h.a[0] = h.a[last]
	h.a = h.a[:last]
	if len(h.a) > 0 {
		h.siftDown(0)
	}
	return top, true
}

// Child'larının küçüğünden büyük olduğu sürece onunla yer değiştir.
func (h *MinHeap) siftDown(i int) {
	n := len(h.a)
	for {
		l, r, smallest := 2*i+1, 2*i+2, i
		if l < n && h.a[l] < h.a[smallest] {
			smallest = l
		}
		if r < n && h.a[r] < h.a[smallest] {
			smallest = r
		}
		if smallest == i {
			return
		}
		h.a[i], h.a[smallest] = h.a[smallest], h.a[i]
		i = smallest
	}
}

// Standart kütüphane yolu: container/heap için bir tip.
type IntHeap []int

func (h IntHeap) Len() int           { return len(h) }
func (h IntHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h IntHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *IntHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *IntHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

// En büyük k sayı: k boyutlu min-heap, O(n log k).
func TopK(nums []int, k int) []int {
	h := &IntHeap{}
	for _, x := range nums {
		heap.Push(h, x)
		if h.Len() > k {
			heap.Pop(h)
		}
	}
	out := slices.Clone(*h)
	slices.SortFunc(out, func(a, b int) int { return b - a })
	return out
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	h := NewMinHeap(nil)
	for _, x := range []int{5, 3, 8, 1} {
		h.Push(x)
	}
	check(slices.Equal(h.a, []int{1, 3, 8, 5}), "dersteki soru")

	built := NewMinHeap([]int{9, 4, 7, 1, 8, 2, 6})
	var drained []int
	for built.Len() > 0 {
		x, _ := built.Pop()
		drained = append(drained, x)
	}
	check(slices.Equal(drained, []int{1, 2, 4, 6, 7, 8, 9}), "sıralı çıkmalı")
	_, ok := built.Pop()
	check(!ok, "boş")

	check(slices.Equal(TopK([]int{3, 1, 9, 4, 7, 2, 8}, 3), []int{9, 8, 7}), "top k")
	fmt.Println("tamam")
}
