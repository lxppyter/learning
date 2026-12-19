package main

import (
	"fmt"
	"slices"
)

type item struct{ index, value int }

// Kayan pencerenin en büyüğünü hep başta tutar. İşlemler ortalama O(1)
type MaxQueue struct{ items []item } // değerler büyükten küçüğe

func (q *MaxQueue) Push(index, value int) {
	for len(q.items) > 0 && q.items[len(q.items)-1].value <= value {
		q.items = q.items[:len(q.items)-1]
	}
	q.items = append(q.items, item{index, value})
}

func (q *MaxQueue) Expire(left int) {
	for q.items[0].index < left {
		q.items = q.items[1:]
	}
}

func (q *MaxQueue) Max() int { return q.items[0].value }

// Boyu k olan her pencerenin en büyüğü. O(n)
func WindowMax(nums []int, k int) []int {
	var queue MaxQueue
	var out []int
	for i, x := range nums {
		queue.Push(i, x)
		queue.Expire(i - k + 1)
		if i >= k-1 {
			out = append(out, queue.Max())
		}
	}
	return out
}

// En büyüğü ile en küçüğünün farkı limit'i aşmayan en uzun parça. O(n)
func LongestWithin(nums []int, limit int) int {
	var highs, lows MaxQueue // lows eksi işaretli: en büyüğü, en küçük değerdir
	left, best := 0, 0
	for right, x := range nums {
		highs.Push(right, x)
		lows.Push(right, -x)
		for highs.Max()+lows.Max() > limit {
			left++
			highs.Expire(left)
			lows.Expire(left)
		}
		best = max(best, right-left+1)
	}
	return best
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(slices.Equal(WindowMax([]int{4, 2, 5, 3, 1, 2}, 3), []int{5, 5, 5, 3}), "pencere 3")
	check(slices.Equal(WindowMax([]int{4, 2, 5}, 1), []int{4, 2, 5}), "pencere 1")
	check(len(WindowMax([]int{1, 2}, 3)) == 0, "pencere hiç dolmadı")
	check(LongestWithin([]int{4, 2, 5, 3, 1, 2}, 2) == 3, "3, 1, 2")
	check(LongestWithin([]int{7, 7, 7}, 0) == 3, "hepsi eşit")
	check(LongestWithin(nil, 5) == 0, "boş")

	wave := make([]int, 500)
	for i := range wave {
		wave[i] = i * 7919 % 211
	}
	var slow []int
	for i := 0; i+25 <= len(wave); i++ {
		slow = append(slow, slices.Max(wave[i:i+25]))
	}
	check(slices.Equal(WindowMax(wave, 25), slow), "basit çözümle aynı")
	fmt.Println("tamam")
}
