package main

import (
	"fmt"
	"strings"
)

// Aynı harfler, aynı sayıda mı? O(n)
func IsAnagram(a, b string) bool {
	counts := map[rune]int{}
	for _, ch := range a { // range string'i byte byte değil, harf harf gezer
		counts[ch]++
	}
	for _, ch := range b {
		counts[ch]--
	}
	for _, n := range counts {
		if n != 0 {
			return false
		}
	}
	return true
}

// "aaabcc" → "a3bc2". Builder sayesinde her harf bir kez yazılır: O(n)
func Compress(s string) string {
	var out strings.Builder
	letters := []rune(s)
	for start, end := 0, 0; start < len(letters); start = end {
		for end < len(letters) && letters[end] == letters[start] {
			end++
		}
		out.WriteRune(letters[start])
		if end-start > 1 {
			fmt.Fprint(&out, end-start)
		}
	}
	return out.String()
}

// Tersten de aynı okunan en uzun parça: her ortadan dışa açıl. O(n²)
func LongestPalindrome(s string) string {
	letters, best := []rune(s), []rune{}
	for center := 0; center < 2*len(letters)-1; center++ {
		left := center / 2 // çift center bir harf, tek center iki harfin arası
		right := left + center%2
		for left >= 0 && right < len(letters) && letters[left] == letters[right] {
			left--
			right++
		}
		if right-left-1 > len(best) {
			best = letters[left+1 : right]
		}
	}
	return string(best)
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(IsAnagram("KABAK", "BAKKA"), "anagram")
	check(!IsAnagram("KABAK", "BAKAR"), "farklı harf")
	check(!IsAnagram("aab", "ab"), "farklı sayı")

	check(Compress("aaabcc") == "a3bc2", "sıkıştır")
	check(Compress("abc") == "abc", "tekrar yok")
	check(Compress("") == "", "boş")

	check(LongestPalindrome("kabakta") == "kabak", "orta bir harf")
	check(LongestPalindrome("xabbay") == "abba", "orta, iki harfin arası")
	check(LongestPalindrome("") == "", "boş")
	check(len("ağaç") == 6 && len([]rune("ağaç")) == 4, "6 byte, 4 harf")
	fmt.Println("tamam")
}
