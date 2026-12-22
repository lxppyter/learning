package main

import (
	"cmp"
	"fmt"
	"slices"
	"sort"
	"strings"
)

// Suffix'lerin başlangıç yerleri, alfabetik sırada. O(n log² n)
func SuffixArray(text string) []int {
	n := len(text)
	order, rank := make([]int, n), make([]int, n)
	for i := range n {
		order[i], rank[i] = i, int(text[i])
	}
	for k := 1; ; k *= 2 {
		second := func(i int) int {
			if i+k < n {
				return rank[i+k]
			}
			return -1 // metin bitti: en küçük
		}
		// İlk 2k harfe göre karşılaştır: kendi numarası, sonra k ilerinin numarası
		compare := func(a, b int) int {
			return cmp.Or(cmp.Compare(rank[a], rank[b]), cmp.Compare(second(a), second(b)))
		}
		slices.SortFunc(order, compare)
		next := make([]int, n)
		for i := 1; i < n; i++ {
			next[order[i]] = next[order[i-1]]
			if compare(order[i-1], order[i]) < 0 {
				next[order[i]]++
			}
		}
		rank = next
		if n == 0 || rank[order[n-1]] == n-1 { // bütün numaralar farklı
			return order
		}
	}
}

// lcp[i]: sıradaki i'nci suffix ile bir öncekinin ortak başı. O(n)
func LCPArray(text string, order []int) []int {
	n := len(text)
	rank, lcp := make([]int, n), make([]int, n)
	for i, start := range order {
		rank[start] = i
	}
	same := 0
	for i := range n {
		if rank[i] == 0 {
			same = 0
			continue
		}
		before := order[rank[i]-1]
		for max(i, before)+same < n && text[i+same] == text[before+same] {
			same++
		}
		lcp[rank[i]] = same
		same = max(0, same-1) // bir sonraki suffix en az bu kadar ortak
	}
	return lcp
}

// word metinde kaç kez geçiyor? O(m log n)
func Count(text string, order []int, word string) int {
	head := func(i int) string {
		start := order[i]
		return text[start:min(start+len(word), len(text))]
	}
	from := sort.Search(len(order), func(i int) bool { return head(i) >= word })
	to := sort.Search(len(order), func(i int) bool { return head(i) > word })
	return to - from
}

// En az iki kez geçen en uzun parça
func LongestRepeat(text string) string {
	order := SuffixArray(text)
	best := ""
	for i, same := range LCPArray(text, order) {
		if same > len(best) {
			best = text[order[i] : order[i]+same]
		}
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
	order := SuffixArray("banana")
	check(slices.Equal(order, []int{5, 3, 1, 0, 4, 2}), "banana")
	check(slices.Equal(LCPArray("banana", order), []int{0, 1, 3, 0, 0, 2}), "lcp")
	check(Count("banana", order, "ana") == 2, "ana")
	check(Count("banana", order, "nan") == 1, "nan")
	check(Count("banana", order, "x") == 0, "x")
	check(LongestRepeat("banana") == "ana", "en uzun tekrar")
	check(LongestRepeat("abc") == "", "tekrar yok")
	check(LongestRepeat("") == "", "boş metin")

	var sb strings.Builder
	slow := make([]int, 400)
	for i := range slow {
		slow[i] = i
		sb.WriteByte("ab"[i*i*7%13%2])
	}
	text := sb.String()
	slices.SortFunc(slow, func(a, b int) int { return cmp.Compare(text[a:], text[b:]) })
	check(slices.Equal(SuffixArray(text), slow), "doğrudan sıralamayla aynı")
	fmt.Println("tamam")
}
