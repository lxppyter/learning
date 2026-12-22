package main

import "fmt"

// children[i]: i'nin child'ları; root 0.

// Kimse parent'ıyla birlikte seçilmeden en büyük toplam. O(n)
func BestParty(value []int, children [][]int) int {
	return max(solve(0, value, children))
}

// Alt tree için en iyi toplamlar: node seçilirse, seçilmezse
func solve(node int, value []int, children [][]int) (take, skip int) {
	take = value[node]
	for _, child := range children[node] {
		childTake, childSkip := solve(child, value, children)
		take += childSkip
		skip += max(childTake, childSkip)
	}
	return take, skip
}

// En uzak iki node arasındaki edge sayısı. O(n)
func Diameter(children [][]int) int {
	best := 0
	var depth func(node int) int
	depth = func(node int) int {
		longest := 0 // şimdiye kadarki en derin kol
		for _, child := range children[node] {
			arm := depth(child) + 1
			best = max(best, longest+arm) // iki kolu burada birleştir
			longest = max(longest, arm)
		}
		return longest // yukarıya yalnızca tek kol
	}
	depth(0)
	return best
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	company := [][]int{{1, 2}, {3, 4}, {5}, {}, {}, {}}
	check(BestParty([]int{4, 4, 7, 2, 5, 1}, company) == 14, "2, 3 ve 4")
	check(BestParty([]int{9}, [][]int{{}}) == 9, "tek kişi")
	chain := [][]int{{1}, {2}, {3}, {4}, {}}
	check(BestParty([]int{2, 7, 9, 3, 1}, chain) == 12, "zincir: 2 + 9 + 1")

	check(Diameter(company) == 4, "3 → 1 → 0 → 2 → 5")
	check(Diameter([][]int{{}}) == 0, "tek node")
	// En uzun yol root'tan geçmiyor: 4 → 2 → 1 → 3 → 5
	check(Diameter([][]int{{1}, {2, 3}, {4}, {5}, {}, {}}) == 4, "root'tan geçmeyen yol")
	fmt.Println("tamam")
}
