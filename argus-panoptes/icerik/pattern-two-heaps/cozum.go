package main

import (
	"container/heap"
	"fmt"
	"slices"
)

// Min-heap. Max-heap olarak kullanmak için değerler eksi saklanır.
type minHeap []int

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h minHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *minHeap) Pop() any {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

type MedianStream struct {
	low  minHeap // küçük yarı, değerler eksi: root'u en büyüğü
	high minHeap // büyük yarı, root'u en küçüğü
}

// O(log n)
func (m *MedianStream) Add(x int) {
	heap.Push(&m.low, -x)
	heap.Push(&m.high, -heap.Pop(&m.low).(int)) // her küçük <= her büyük
	if m.high.Len() > m.low.Len() {             // boyut dengesi
		heap.Push(&m.low, -heap.Pop(&m.high).(int))
	}
}

// O(1); henüz veri yoksa ok = false.
func (m *MedianStream) Median() (median float64, ok bool) {
	if len(m.low) == 0 {
		return 0, false
	}
	top := float64(-m.low[0])
	if len(m.low) > len(m.high) {
		return top, true
	}
	return (top + float64(m.high[0])) / 2, true
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	m := &MedianStream{}
	_, ok := m.Median()
	check(!ok, "veri yok")
	want := []float64{5, 10, 5, 4} // dersteki tablo
	for i, x := range []int{5, 15, 1, 3} {
		m.Add(x)
		got, _ := m.Median()
		check(got == want[i], "dersteki tablo")
	}

	// Her adımda sıralayarak bulunan median'la karşılaştır.
	s, sorted := &MedianStream{}, []int{}
	for i := 0; i < 1000; i++ {
		x := (i * 7919) % 101 // tekrarlar da var
		s.Add(x)
		sorted = append(sorted, x)
		slices.Sort(sorted)
		mid := len(sorted) / 2
		want := float64(sorted[mid])
		if len(sorted)%2 == 0 {
			want = float64(sorted[mid-1]+sorted[mid]) / 2
		}
		got, _ := s.Median()
		check(got == want, "karşılaştırma")
	}
	fmt.Println("tamam")
}
