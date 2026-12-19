package main

import (
	"fmt"
	"slices"
)

// Kapasitesi dolunca iki katına büyüyen array.
// Go'nun slice'ı ve append bunu zaten yapar; burada içini görmek için yazıyoruz.
type DynamicArray[T any] struct {
	data []T // len(data) kapasitedir
	size int
}

func NewDynamicArray[T any](capacity int) *DynamicArray[T] {
	return &DynamicArray[T]{data: make([]T, capacity)}
}

func (a *DynamicArray[T]) Len() int      { return a.size }
func (a *DynamicArray[T]) Capacity() int { return len(a.data) }

func (a *DynamicArray[T]) Get(i int) T {
	if i < 0 || i >= a.size {
		panic(fmt.Sprintf("index %d sınır dışında", i))
	}
	return a.data[i]
}

// Ortalama O(1): çoğu zaman boş yuvaya yazar, ara sıra taşınır.
func (a *DynamicArray[T]) Push(v T) {
	if a.size == len(a.data) {
		a.grow()
	}
	a.data[a.size] = v
	a.size++
}

// O(1): sondan siler, hiçbir şey kaydırmaz. Boşsa ok false döner.
func (a *DynamicArray[T]) Pop() (v T, ok bool) {
	if a.size == 0 {
		return v, false
	}
	a.size--
	v = a.data[a.size]
	var zero T
	a.data[a.size] = zero
	return v, true
}

// O(n): i'den sonraki her eleman bir sağa kayar.
func (a *DynamicArray[T]) Insert(i int, v T) {
	if i < 0 || i > a.size {
		panic(fmt.Sprintf("index %d sınır dışında", i))
	}
	if a.size == len(a.data) {
		a.grow()
	}
	for j := a.size; j > i; j-- {
		a.data[j] = a.data[j-1]
	}
	a.data[i] = v
	a.size++
}

// O(n): i'den sonraki her eleman bir sola kayar.
func (a *DynamicArray[T]) RemoveAt(i int) T {
	v := a.Get(i)
	for j := i; j < a.size-1; j++ {
		a.data[j] = a.data[j+1]
	}
	a.size--
	var zero T
	a.data[a.size] = zero
	return v
}

func (a *DynamicArray[T]) grow() {
	bigger := make([]T, max(1, len(a.data)*2))
	copy(bigger, a.data[:a.size])
	a.data = bigger
}

func (a *DynamicArray[T]) Slice() []T { return slices.Clone(a.data[:a.size]) }

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	a := NewDynamicArray[string](2)
	a.Push("A")
	a.Push("B")
	check(a.Capacity() == 2, "kapasite 2 olmalı")
	a.Push("C") // dolu: 4'e büyür
	check(a.Capacity() == 4, "kapasite 4 olmalı")
	check(slices.Equal(a.Slice(), []string{"A", "B", "C"}), "ABC")

	a.Insert(0, "Z")
	check(slices.Equal(a.Slice(), []string{"Z", "A", "B", "C"}), "ZABC")
	check(a.RemoveAt(1) == "A", "RemoveAt")
	v, ok := a.Pop()
	check(ok && v == "C", "Pop")
	check(slices.Equal(a.Slice(), []string{"Z", "B"}), "ZB")

	big := NewDynamicArray[int](1)
	for i := 0; i < 17; i++ {
		big.Push(i)
	}
	check(big.Capacity() == 32, "kapasite 32 olmalı")
	check(big.Get(16) == 16, "Get(16)")
	fmt.Println("tamam")
}
