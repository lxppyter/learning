package main

import (
	"cmp"
	"fmt"
	"slices"
)

type Point struct{ X, Y int }

// a → b → c: pozitifse sola, negatifse sağa dönüş, 0 ise aynı doğru
func Cross(a, b, c Point) int {
	return (b.X-a.X)*(c.Y-a.Y) - (b.Y-a.Y)*(c.X-a.X)
}

// Aralıklar çakışıyor mu? (uçlar dahil)
func overlap(a, b, c, d int) bool {
	return max(min(a, b), min(c, d)) <= min(max(a, b), max(c, d))
}

// ab ve cd parçaları kesişiyor mu? Uçların değmesi de sayılır. O(1)
func SegmentsMeet(a, b, c, d Point) bool {
	side := func(p, q, r Point) int { return cmp.Compare(Cross(p, q, r), 0) }
	c1, d1 := side(a, b, c), side(a, b, d)
	if c1 == 0 && d1 == 0 { // aynı doğru
		return overlap(a.X, b.X, c.X, d.X) && overlap(a.Y, b.Y, c.Y, d.Y)
	}
	return c1 != d1 && side(c, d, a) != side(c, d, b)
}

// Bütün noktaları saran şeklin köşeleri, saat yönünün tersine. O(n log n)
func ConvexHull(points []Point) []Point {
	if len(points) < 3 {
		return points
	}
	sorted := slices.SortedFunc(slices.Values(points), func(p, q Point) int {
		return cmp.Or(cmp.Compare(p.X, q.X), cmp.Compare(p.Y, q.Y))
	})
	edge := func() []Point {
		out := []Point{}
		for _, p := range sorted {
			// Sola dönmüyorsa ortadaki nokta içeride kalır
			for len(out) >= 2 && Cross(out[len(out)-2], out[len(out)-1], p) <= 0 {
				out = out[:len(out)-1]
			}
			out = append(out, p)
		}
		return out[:len(out)-1] // son nokta öbür kenarın başı
	}
	lower := edge()
	slices.Reverse(sorted)
	return append(lower, edge()...)
}

// Köşeleri sırayla verilen şeklin alanı. O(n)
func Area(corners []Point) float64 {
	twice := 0
	for i, p := range corners {
		q := corners[(i+1)%len(corners)]
		twice += p.X*q.Y - q.X*p.Y
	}
	return float64(max(twice, -twice)) / 2
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(Cross(Point{0, 0}, Point{4, 0}, Point{2, 3}) == 12, "sola")
	check(Cross(Point{0, 0}, Point{2, 2}, Point{5, 5}) == 0, "aynı doğru")

	check(SegmentsMeet(Point{0, 0}, Point{4, 4}, Point{0, 4}, Point{4, 0}), "çapraz")
	check(!SegmentsMeet(Point{0, 0}, Point{1, 1}, Point{0, 4}, Point{4, 0}), "ulaşmıyor")
	check(SegmentsMeet(Point{0, 0}, Point{4, 0}, Point{2, 0}, Point{2, 3}), "ucu değiyor")
	check(SegmentsMeet(Point{0, 0}, Point{2, 0}, Point{1, 0}, Point{5, 0}), "üst üste")
	check(!SegmentsMeet(Point{0, 0}, Point{1, 0}, Point{2, 0}, Point{5, 0}), "aynı doğru, ayrı")

	trees := []Point{{0, 0}, {4, 0}, {4, 3}, {0, 3}, {2, 1}, {1, 2}}
	check(slices.Equal(ConvexHull(trees), []Point{{0, 0}, {4, 0}, {4, 3}, {0, 3}}), "çit")
	line := []Point{{1, 1}, {0, 0}, {2, 2}}
	check(slices.Equal(ConvexHull(line), []Point{{0, 0}, {2, 2}}), "hepsi bir doğruda")
	check(Area(ConvexHull(trees)) == 12, "alan")
	check(Area([]Point{{0, 0}, {0, 1}, {1, 0}}) == 0.5, "yön fark etmez")
	fmt.Println("tamam")
}
