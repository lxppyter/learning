package main

import "fmt"

// Slice'ın sonunu üst kabul eden stack.
type Stack[T any] struct {
	items []T
}

func (s *Stack[T]) Push(x T) { s.items = append(s.items, x) }

func (s *Stack[T]) Pop() (x T, ok bool) {
	if len(s.items) == 0 {
		return x, false
	}
	last := len(s.items) - 1
	x = s.items[last]
	var zero T
	s.items[last] = zero // garbage collector bırakabilsin
	s.items = s.items[:last]
	return x, true
}

func (s *Stack[T]) Peek() (x T, ok bool) {
	if len(s.items) == 0 {
		return x, false
	}
	return s.items[len(s.items)-1], true
}

func (s *Stack[T]) Len() int { return len(s.items) }

var pairs = map[rune]rune{')': '(', ']': '[', '}': '{'}

// Her kapanan parantez en son açılanla eşleşmeli. O(n) zaman, O(n) alan.
func IsBalanced(text string) bool {
	var st Stack[rune]
	for _, ch := range text {
		switch ch {
		case '(', '[', '{':
			st.Push(ch)
		case ')', ']', '}':
			top, ok := st.Pop()
			if !ok || top != pairs[ch] {
				return false
			}
		}
	}
	return st.Len() == 0 // açık kalan parantez olmamalı
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	var s Stack[int]
	s.Push(1)
	s.Push(2)
	v, _ := s.Pop()
	check(v == 2, "pop 2")
	s.Push(3)
	s.Push(4)
	v, _ = s.Pop()
	check(v == 4, "pop 4")
	v, _ = s.Pop()
	check(v == 3, "pop 3")
	top, _ := s.Peek()
	check(top == 1 && s.Len() == 1, "peek 1")

	check(IsBalanced("{[()]}"), "{[()]}")
	check(IsBalanced("if (a[i] > 0) { f(x); }"), "kod")
	check(!IsBalanced("([)]"), "([)]")
	check(!IsBalanced("(("), "((")
	check(!IsBalanced(")("), ")(")
	check(IsBalanced(""), "boş")
	fmt.Println("tamam")
}
