package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

type Seats struct {
	mu     sync.Mutex
	owners map[int]string
}

// Koltuk boşsa satar. Bakmak ve yazmak aynı lock'un içinde
func (s *Seats) Book(seat int, person string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	if _, taken := s.owners[seat]; taken {
		return false
	}
	s.owners[seat] = person
	return true
}

// Doluyken koyanı, boşken alanı bekleten queue.
// Go'da hazırı var: make(chan T, capacity). Burada nasıl çalıştığı görünüyor.
type BoundedQueue[T any] struct {
	mu      sync.Mutex
	changed *sync.Cond
	items   []T
	limit   int
	peak    int // en kalabalık an
}

func NewBoundedQueue[T any](limit int) *BoundedQueue[T] {
	q := &BoundedQueue[T]{limit: limit}
	q.changed = sync.NewCond(&q.mu)
	return q
}

func (q *BoundedQueue[T]) Put(item T) {
	q.mu.Lock()
	defer q.mu.Unlock()
	for len(q.items) == q.limit {
		q.changed.Wait() // lock'u bırakıp uyur
	}
	q.items = append(q.items, item)
	q.peak = max(q.peak, len(q.items))
	q.changed.Broadcast()
}

func (q *BoundedQueue[T]) Take() T {
	q.mu.Lock()
	defer q.mu.Unlock()
	for len(q.items) == 0 { // uyanınca yeniden bak
		q.changed.Wait()
	}
	item := q.items[0]
	q.items = q.items[1:]
	q.changed.Broadcast()
	return item
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	var all sync.WaitGroup
	start := func(count int, task func()) {
		for range count {
			all.Add(1)
			go func() {
				defer all.Done()
				task()
			}()
		}
	}

	// 8 kişi aynı 100 koltuğu almaya çalışıyor: her koltuk bir kez satılmalı
	seats := &Seats{owners: map[int]string{}}
	var sold, total atomic.Int64
	start(8, func() {
		for seat := range 100 {
			if seats.Book(seat, "biri") {
				sold.Add(1)
			}
		}
	})
	all.Wait()
	check(sold.Load() == 100, "her koltuk bir kez")

	// 3 producer 1'den 1000'e kadar koyuyor, 2 consumer alıyor
	queue := NewBoundedQueue[int](5)
	start(3, func() {
		for i := 1; i <= 1000; i++ {
			queue.Put(i)
		}
	})
	start(2, func() {
		for range 1500 {
			total.Add(int64(queue.Take()))
		}
	})
	all.Wait()
	check(total.Load() == 3*500_500, "hiçbiri kaybolmadı")
	check(queue.peak <= 5, "sınır aşılmadı")
	fmt.Println("tamam")
}
