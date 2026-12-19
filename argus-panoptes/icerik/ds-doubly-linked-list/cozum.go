package main

import (
	"fmt"
	"slices"
)

type DNode[T any] struct {
	Value      T
	prev, next *DNode[T]
}

// İki sentinel node'lu doubly linked list: head ve tail hiçbir değer taşımaz.
type DoublyLinkedList[T any] struct {
	head, tail *DNode[T]
	Size       int
}

func NewDoublyLinkedList[T any]() *DoublyLinkedList[T] {
	l := &DoublyLinkedList[T]{head: &DNode[T]{}, tail: &DNode[T]{}}
	l.head.next, l.tail.prev = l.tail, l.head
	return l
}

// a ile a.next arasına ekler. Önce yeni node'un okları, sonra neighbor'lar.
func (l *DoublyLinkedList[T]) insertAfter(a *DNode[T], v T) *DNode[T] {
	b := a.next
	x := &DNode[T]{Value: v, prev: a, next: b}
	a.next = x
	b.prev = x
	l.Size++
	return x
}

func (l *DoublyLinkedList[T]) PushFront(v T) *DNode[T] { return l.insertAfter(l.head, v) }
func (l *DoublyLinkedList[T]) PushBack(v T) *DNode[T]  { return l.insertAfter(l.tail.prev, v) }

// O(1): node öncekini bildiği için yürümeye gerek yok.
func (l *DoublyLinkedList[T]) Remove(x *DNode[T]) T {
	x.prev.next = x.next
	x.next.prev = x.prev
	x.prev, x.next = nil, nil // iki kez çıkarılmaya karşı bağları temizle
	l.Size--
	return x.Value
}

func (l *DoublyLinkedList[T]) PopFront() (v T, ok bool) {
	if l.Size == 0 {
		return v, false
	}
	return l.Remove(l.head.next), true
}

func (l *DoublyLinkedList[T]) PopBack() (v T, ok bool) {
	if l.Size == 0 {
		return v, false
	}
	return l.Remove(l.tail.prev), true
}

func (l *DoublyLinkedList[T]) Slice() []T {
	out := []T{}
	for n := l.head.next; n != l.tail; n = n.next {
		out = append(out, n.Value)
	}
	return out
}

func (l *DoublyLinkedList[T]) SliceReversed() []T {
	out := []T{}
	for n := l.tail.prev; n != l.head; n = n.prev {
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
	l := NewDoublyLinkedList[string]()
	l.PushBack("B")
	c := l.PushBack("C")
	l.PushFront("A")
	check(slices.Equal(l.Slice(), []string{"A", "B", "C"}), "ABC")
	check(slices.Equal(l.SliceReversed(), []string{"C", "B", "A"}), "CBA")

	check(l.Remove(c) == "C", "Remove") // elimizdeki node'u O(1)'de çıkar
	check(slices.Equal(l.Slice(), []string{"A", "B"}), "AB")
	check(slices.Equal(l.SliceReversed(), []string{"B", "A"}), "BA")

	v, _ := l.PopBack()
	check(v == "B", "PopBack")
	v, _ = l.PopFront()
	check(v == "A", "PopFront")
	_, ok := l.PopFront()
	check(!ok && l.Size == 0, "boş")
	fmt.Println("tamam")
}
