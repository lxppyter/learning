package main

import (
	"fmt"
	"slices"
)

type Node[T comparable] struct {
	Value T
	Next  *Node[T]
}

// Tek yönlü linked list. tail'i tuttuğumuz için sona ekleme de O(1).
type LinkedList[T comparable] struct {
	Head, Tail *Node[T]
	Size       int
}

// O(1)
func (l *LinkedList[T]) PushFront(v T) {
	n := &Node[T]{Value: v, Next: l.Head}
	l.Head = n
	if l.Tail == nil {
		l.Tail = n
	}
	l.Size++
}

// O(1)
func (l *LinkedList[T]) PushBack(v T) {
	n := &Node[T]{Value: v}
	if l.Tail == nil {
		l.Head, l.Tail = n, n
	} else {
		l.Tail.Next = n
		l.Tail = n
	}
	l.Size++
}

// O(1). Liste boşsa ok false döner.
func (l *LinkedList[T]) PopFront() (v T, ok bool) {
	if l.Head == nil {
		return v, false
	}
	v = l.Head.Value
	l.Head = l.Head.Next
	if l.Head == nil {
		l.Tail = nil
	}
	l.Size--
	return v, true
}

// O(n): değeri bulmak için baştan yürür.
func (l *LinkedList[T]) Remove(v T) bool {
	// Sahte başlangıç node'u: baştaki node'u ayrı ele almamak için.
	dummy := &Node[T]{Next: l.Head}
	prev := dummy
	for prev.Next != nil && prev.Next.Value != v {
		prev = prev.Next
	}
	if prev.Next == nil {
		return false
	}
	if prev.Next == l.Tail {
		if prev == dummy {
			l.Tail = nil
		} else {
			l.Tail = prev
		}
	}
	prev.Next = prev.Next.Next
	l.Head = dummy.Next
	l.Size--
	return true
}

// O(n) zaman, O(1) alan: her okun yönünü çevirir.
func (l *LinkedList[T]) Reverse() {
	var prev *Node[T]
	cur := l.Head
	l.Tail = cur
	for cur != nil {
		next := cur.Next // önce sakla, sonra çevir
		cur.Next = prev
		prev, cur = cur, next
	}
	l.Head = prev
}

func (l *LinkedList[T]) Slice() []T {
	out := []T{}
	for n := l.Head; n != nil; n = n.Next {
		out = append(out, n.Value)
	}
	return out
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	l := &LinkedList[int]{}
	l.PushBack(2)
	l.PushBack(3)
	l.PushFront(1)
	check(slices.Equal(l.Slice(), []int{1, 2, 3}), "123")

	l.Reverse()
	check(slices.Equal(l.Slice(), []int{3, 2, 1}), "321")
	check(l.Tail.Value == 1, "tail 1")

	check(l.Remove(1), "1 silinmeli") // son node: tail güncellenmeli
	check(l.Tail.Value == 2, "tail 2")
	l.PushBack(9)
	check(slices.Equal(l.Slice(), []int{3, 2, 9}), "329")
	check(!l.Remove(42), "42 yok")

	for _, want := range []int{3, 2, 9} {
		v, ok := l.PopFront()
		check(ok && v == want, "PopFront")
	}
	_, ok := l.PopFront()
	check(!ok && l.Tail == nil && l.Size == 0, "boş liste")
	fmt.Println("tamam")
}
