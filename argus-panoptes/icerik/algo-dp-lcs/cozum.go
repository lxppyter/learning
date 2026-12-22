package main

import (
	"fmt"
	"slices"
	"strings"
)

// f[i][j]: a'nın ilk i, b'nin ilk j elemanının en uzun ortak kısmı. O(n · m)
func LCSTable(a, b []string) [][]int {
	f := make([][]int, len(a)+1)
	f[0] = make([]int, len(b)+1)
	for i, x := range a {
		f[i+1] = make([]int, len(b)+1)
		for j, y := range b {
			if x == y {
				f[i+1][j+1] = f[i][j] + 1
			} else {
				f[i+1][j+1] = max(f[i][j+1], f[i+1][j])
			}
		}
	}
	return f
}

// "  x" değişmedi, "- x" silindi, "+ x" eklendi
func Diff(a, b []string) []string {
	f, out := LCSTable(a, b), []string{}
	i, j := len(a), len(b)
	for i > 0 || j > 0 {
		switch {
		case i > 0 && j > 0 && a[i-1] == b[j-1]:
			i, j = i-1, j-1
			out = append(out, "  "+a[i])
		case j > 0 && (i == 0 || f[i][j-1] >= f[i-1][j]):
			j--
			out = append(out, "+ "+b[j])
		default:
			i--
			out = append(out, "- "+a[i])
		}
	}
	slices.Reverse(out)
	return out
}

// a'yı b'ye çevirmek için en az silme, ekleme ve değiştirme. O(n · m) süre, O(m) alan
func EditDistance(a, b string) int {
	from, to := []rune(a), []rune(b) // byte değil harf say
	prev := make([]int, len(to)+1)
	for j := range prev {
		prev[j] = j // boştan b'ye: j ekleme
	}
	for i, x := range from {
		row := make([]int, len(to)+1)
		row[0] = i + 1 // boşa inmek: i+1 silme
		for j, y := range to {
			replace := prev[j]
			if x != y {
				replace++
			}
			row[j+1] = min(replace, prev[j+1]+1, row[j]+1)
		}
		prev = row
	}
	return prev[len(to)]
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	letters := func(s string) []string { return strings.Split(s, "") }
	lcs := func(a, b string) int { return LCSTable(letters(a), letters(b))[len(a)][len(b)] }
	check(lcs("KALEM", "KEMAL") == 3, "KALEM / KEMAL")
	check(lcs("ABCB", "BDCB") == 3, "BCB")
	check(lcs("", "ABC") == 0, "boş")

	want := []string{"  K", "- A", "- L", "  E", "  M", "+ A", "+ L"}
	check(slices.Equal(Diff(letters("KALEM"), letters("KEMAL")), want), "dersteki diff")
	got := Diff([]string{"bir", "iki"}, []string{"sıfır", "bir", "iki"})
	check(slices.Equal(got, []string{"+ sıfır", "  bir", "  iki"}), "başa satır eklendi")
	check(slices.Equal(Diff([]string{"bir"}, nil), []string{"- bir"}), "hepsi silindi")

	check(EditDistance("kitten", "sitting") == 3, "kitten")
	check(EditDistance("", "abc") == 3, "boştan")
	fmt.Println("tamam")
}
