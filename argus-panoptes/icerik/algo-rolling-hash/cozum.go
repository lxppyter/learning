package main

import (
	"fmt"
	"strings"
)

const (
	base = 911_383
	mod  = 67_108_859 // asal
)

// Uzunluğu m olan her parçanın hash'i. O(n)
func Hashes(text string, m int) []int {
	if m > len(text) {
		return nil
	}
	hash, power := 0, 1 // power: base^m
	for i := 0; i < m; i++ {
		hash = (hash*base + int(text[i])) % mod
		power = power * base % mod
	}
	out := []int{hash}
	for i := m; i < len(text); i++ {
		leaving := int(text[i-m]) * power % mod
		hash = (hash*base + int(text[i]) + mod - leaving) % mod
		out = append(out, hash)
	}
	return out
}

// word'ün metindeki ilk yeri, yoksa -1. Ortalama O(n + m)
func Find(text, word string) int {
	m := len(word)
	target := Hashes(word, m)[0]
	for i, h := range Hashes(text, m) {
		if h == target && text[i:i+m] == word { // hash tutarsa harflere de bak
			return i
		}
	}
	return -1
}

// İki metnin, uzunluğu m olan ortak bir parçası
func sharedPiece(a, b string, m int) (string, bool) {
	starts := map[int][]int{}
	for i, h := range Hashes(a, m) {
		starts[h] = append(starts[h], i)
	}
	for i, h := range Hashes(b, m) {
		for _, s := range starts[h] {
			if a[s:s+m] == b[i:i+m] {
				return b[i : i+m], true
			}
		}
	}
	return "", false
}

// İki metnin en uzun ortak parçası. Ortalama O(n log n)
func LongestShared(a, b string) string {
	best := ""
	lo, hi := 1, min(len(a), len(b))
	for lo <= hi {
		mid := (lo + hi) / 2
		if piece, ok := sharedPiece(a, b, mid); ok {
			best = piece
			lo = mid + 1 // daha uzunu da olabilir
		} else {
			hi = mid - 1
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
	check(Find("bir berber bir berbere", "berbere") == 15, "berbere")
	check(Find("abab", "ba") == 1, "ba")
	check(Find("abc", "abcd") == -1, "kelime metinden uzun")
	check(Find("abc", "") == 0, "boş kelime")

	check(LongestShared("the red fox ran", "a red fox sat") == " red fox ", "en uzun ortak")
	check(LongestShared("abc", "xyz") == "", "ortak yok")
	check(LongestShared("", "abc") == "", "boş metin")

	var sb strings.Builder
	for i := range 300 {
		sb.WriteByte("ab"[i*i*7%11%2])
	}
	text := sb.String()
	for i := 0; i+12 <= len(text); i++ {
		word := text[i : i+12]
		check(Find(text, word) == strings.Index(text, word), "hazır aramayla aynı")
	}
	fmt.Println("tamam")
}
