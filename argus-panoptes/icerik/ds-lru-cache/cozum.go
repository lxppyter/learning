package main

import (
	"fmt"
	"slices"
)

type lruNode[V any] struct {
	key        int
	value      V
	prev, next *lruNode[V]
}

// Hash map (anahtar → node) + sentinel'li doubly linked list (en yeni başta).
type LRUCache[V any] struct {
	capacity   int
	nodes      map[int]*lruNode[V]
	head, tail *lruNode[V]
}

func NewLRUCache[V any](capacity int) *LRUCache[V] {
	c := &LRUCache[V]{capacity: capacity, nodes: map[int]*lruNode[V]{}, head: &lruNode[V]{}, tail: &lruNode[V]{}}
	c.head.next, c.tail.prev = c.tail, c.head
	return c
}

func (c *LRUCache[V]) unlink(n *lruNode[V]) {
	n.prev.next = n.next
	n.next.prev = n.prev
}

func (c *LRUCache[V]) pushFront(n *lruNode[V]) {
	n.prev, n.next = c.head, c.head.next
	c.head.next.prev = n
	c.head.next = n
}

// O(1): bul ve en öne taşı. Okumak da kullanmaktır.
func (c *LRUCache[V]) Get(key int) (v V, ok bool) {
	n, ok := c.nodes[key]
	if !ok {
		return v, false
	}
	c.unlink(n)
	c.pushFront(n)
	return n.value, true
}

// O(1): ekle ya da güncelle; yer yoksa sondakini at.
func (c *LRUCache[V]) Put(key int, value V) {
	if c.capacity == 0 {
		return
	}
	if n, ok := c.nodes[key]; ok {
		n.value = value
		c.unlink(n)
		c.pushFront(n)
		return
	}
	n := &lruNode[V]{key: key, value: value}
	c.nodes[key] = n
	c.pushFront(n)
	if len(c.nodes) > c.capacity {
		oldest := c.tail.prev
		c.unlink(oldest)
		delete(c.nodes, oldest.key) // node anahtarını bu yüzden taşıyor
	}
}

func (c *LRUCache[V]) Keys() []int {
	out := []int{}
	for n := c.head.next; n != c.tail; n = n.next {
		out = append(out, n.key)
	}
	return out
}

// --- deneme: dersteki tablo ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	c := NewLRUCache[string](2)
	c.Put(1, "A")
	c.Put(2, "B")
	v, ok := c.Get(1)
	check(ok && v == "A", "get 1")
	c.Put(3, "C") // 2 atılır
	_, ok = c.Get(2)
	check(!ok, "2 atılmalı")
	c.Put(4, "D") // 1 atılır
	_, ok = c.Get(1)
	check(!ok, "1 atılmalı")
	v, ok = c.Get(3)
	check(ok && v == "C", "get 3")
	check(slices.Equal(c.Keys(), []int{3, 4}), "sıra 3 4")

	c.Put(4, "D2") // güncelleme: boyut artmaz
	check(slices.Equal(c.Keys(), []int{4, 3}), "sıra 4 3")
	v, _ = c.Get(4)
	check(v == "D2", "D2")

	zero := NewLRUCache[int](0)
	zero.Put(1, 1)
	_, ok = zero.Get(1)
	check(!ok, "kapasite 0")
	fmt.Println("tamam")
}
