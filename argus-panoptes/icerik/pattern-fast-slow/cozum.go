package main

import "fmt"

type ListNode struct {
	Val  int
	Next *ListNode
}

// Cycle'ın başladığı node; cycle yoksa nil. O(n) süre, O(1) alan
func CycleStart(head *ListNode) *ListNode {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow, fast = slow.Next, fast.Next.Next
		if slow == fast { // cycle var; girişini bul
			p := head
			for p != slow {
				p, slow = p.Next, slow.Next
			}
			return p
		}
	}
	return nil // hızlı olan sona vardı
}

// Ortadaki node; çift uzunlukta ikinci orta.
func Middle(head *ListNode) *ListNode {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow, fast = slow.Next, fast.Next.Next
	}
	return slow
}

// Rakam kareleri toplamı 1'e ulaşıyor mu? Liste yok, ama yol var.
func IsHappy(n int) bool {
	step := func(x int) int {
		sum := 0
		for ; x > 0; x /= 10 {
			sum += (x % 10) * (x % 10)
		}
		return sum
	}
	slow, fast := step(n), step(step(n))
	for slow != fast {
		slow, fast = step(slow), step(step(fast))
	}
	return slow == 1 // 1 kendine döner, o da bir cycle'dır
}

// 1..n arası değerli n + 1 eleman: tekrar eden değer, i -> a[i] yolunun cycle girişi.
func FindDuplicate(a []int) int {
	slow, fast := a[0], a[a[0]]
	for slow != fast {
		slow, fast = a[slow], a[a[fast]]
	}
	for slow = 0; slow != fast; {
		slow, fast = a[slow], a[fast]
	}
	return slow
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func build(n int) []*ListNode {
	nodes := make([]*ListNode, n)
	for i := n - 1; i >= 0; i-- {
		nodes[i] = &ListNode{Val: i + 1}
		if i < n-1 {
			nodes[i].Next = nodes[i+1]
		}
	}
	return nodes
}

func main() {
	ring := build(5)
	ring[4].Next = ring[2] // 5 -> 3
	check(CycleStart(ring[0]) == ring[2], "cycle 3'te başlar")
	check(CycleStart(build(5)[0]) == nil && CycleStart(nil) == nil, "cycle yok")
	self := &ListNode{Val: 1}
	self.Next = self
	check(CycleStart(self) == self, "kendine dönen")

	check(Middle(build(5)[0]).Val == 3 && Middle(build(4)[0]).Val == 3, "orta")
	check(Middle(nil) == nil, "boş")

	check(IsHappy(19) && !IsHappy(2), "mutlu sayı")
	check(FindDuplicate([]int{1, 3, 4, 2, 2}) == 2, "tekrar 2")
	check(FindDuplicate([]int{3, 1, 3, 4, 2}) == 3, "tekrar 3")
	fmt.Println("tamam")
}
