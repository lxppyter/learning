package main

import (
	"fmt"
	"slices"
)

// Ring buffer queue: elemanlar yerinde kalır, baş ilerler.
type Queue[T any] struct {
	buf         []T
	head, count int
}

func NewQueue[T any](capacity int) *Queue[T] {
	return &Queue[T]{buf: make([]T, max(1, capacity))}
}

func (q *Queue[T]) Len() int { return q.count }

// O(1) ortalama
func (q *Queue[T]) Enqueue(x T) {
	if q.count == len(q.buf) {
		q.grow()
	}
	q.buf[(q.head+q.count)%len(q.buf)] = x
	q.count++
}

// O(1). Kuyruk boşsa ok false döner.
func (q *Queue[T]) Dequeue() (x T, ok bool) {
	if q.count == 0 {
		return x, false
	}
	x = q.buf[q.head]
	var zero T
	q.buf[q.head] = zero
	q.head = (q.head + 1) % len(q.buf)
	q.count--
	return x, true
}

// Elemanları head'den başlayarak sırayla yeni slice'ın başına kopyalar.
func (q *Queue[T]) grow() {
	bigger := make([]T, len(q.buf)*2)
	for i := 0; i < q.count; i++ {
		bigger[i] = q.buf[(q.head+i)%len(q.buf)]
	}
	q.buf, q.head = bigger, 0
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	q := NewQueue[string](4)
	q.Enqueue("A")
	q.Enqueue("B")
	q.Enqueue("C")
	x, _ := q.Dequeue()
	check(x == "A", "A")
	q.Enqueue("D")
	q.Enqueue("E") // halka başa döner
	x, _ = q.Dequeue()
	check(x == "B", "B")
	q.Enqueue("F")
	q.Enqueue("G") // dolu: büyür, sıra korunmalı
	check(q.Len() == 5, "len 5")
	var order []string
	for q.Len() > 0 {
		x, _ := q.Dequeue()
		order = append(order, x)
	}
	check(slices.Equal(order, []string{"C", "D", "E", "F", "G"}), "sıra")
	_, ok := q.Dequeue()
	check(!ok, "boş")

	big := NewQueue[int](1)
	for i := 0; i < 1000; i++ {
		big.Enqueue(i)
	}
	for i := 0; i < 1000; i++ {
		v, _ := big.Dequeue()
		check(v == i, "büyük sıra")
	}
	fmt.Println("tamam")
}
