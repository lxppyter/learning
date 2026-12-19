package main

import (
	"bufio"
	"fmt"
	"io"
	"slices"
	"strings"
)

// lps[i]: p[:i+1] parçasının hem başı hem sonu olan en uzun kısmı (kendisi hariç). O(m)
func BuildLPS(p string) []int {
	lps := make([]int, len(p))
	k := 0 // şu ana kadar uyuşan uzunluk
	for i := 1; i < len(p); i++ {
		for k > 0 && p[i] != p[k] {
			k = lps[k-1] // geri çekil
		}
		if p[i] == p[k] {
			k++
		}
		lps[i] = k
	}
	return lps
}

// p'nin akışta başladığı bütün byte konumları (örtüşenler dahil). O(n + m)
func Search(text io.Reader, p string) []int {
	found := []int{}
	if p == "" {
		return found
	}
	lps, r, k := BuildLPS(p), bufio.NewReader(text), 0
	for i := 0; ; i++ { // metin tek yönde okunur, geri dönülmez
		ch, err := r.ReadByte()
		if err != nil {
			return found // akış bitti
		}
		for k > 0 && ch != p[k] {
			k = lps[k-1]
		}
		if ch == p[k] {
			k++
		}
		if k == len(p) {
			found = append(found, i-k+1)
			k = lps[k-1] // örtüşen eşleşmeler için devam
		}
	}
}

// s, küçük bir parçanın tekrarı mı? Öyleyse o parça, değilse boş string.
func RepeatedUnit(s string) string {
	if s == "" {
		return ""
	}
	last := BuildLPS(s)[len(s)-1]
	if unit := len(s) - last; last > 0 && len(s)%unit == 0 {
		return s[:unit]
	}
	return ""
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(slices.Equal(BuildLPS("ABABC"), []int{0, 0, 1, 2, 0}), "dersteki tablo")
	check(slices.Equal(BuildLPS("AABAA"), []int{0, 1, 0, 1, 2}), "AABAA")

	find := func(text, p string) []int { return Search(strings.NewReader(text), p) }
	check(slices.Equal(find("ABABABC", "ABABC"), []int{2}), "dersteki örnek")
	check(slices.Equal(find("AAAA", "AA"), []int{0, 1, 2}), "örtüşen")
	check(len(find("merhaba", "xyz")) == 0, "yok")
	check(len(find("kisa", "cok uzun kelime")) == 0, "kelime metinden uzun")
	check(slices.Equal(find(strings.Repeat("A", 100_000)+"B", strings.Repeat("A", 50)+"B"), []int{99_950}), "en kötü durum")

	check(RepeatedUnit("ABABAB") == "AB", "tekrar")
	check(RepeatedUnit("ABABA") == "", "tekrar değil")
	fmt.Println("tamam")
}
