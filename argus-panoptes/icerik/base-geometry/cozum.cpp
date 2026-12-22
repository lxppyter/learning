#include <algorithm>
#include <cassert>
#include <compare>
#include <cstdlib>
#include <print>
#include <vector>

struct Point {
  long long x, y;
  auto operator<=>(const Point&) const = default;
};
using Points = std::vector<Point>;

// a → b → c: pozitifse sola, negatifse sağa dönüş, 0 ise aynı doğru
long long cross(Point a, Point b, Point c) {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

// Aralıklar çakışıyor mu? (uçlar dahil)
bool overlap(long long a, long long b, long long c, long long d) {
  return std::max(std::min(a, b), std::min(c, d)) <= std::min(std::max(a, b), std::max(c, d));
}

// ab ve cd parçaları kesişiyor mu? Uçların değmesi de sayılır. O(1)
bool segmentsMeet(Point a, Point b, Point c, Point d) {
  auto side = [](Point p, Point q, Point r) { return cross(p, q, r) <=> 0; };
  auto c1 = side(a, b, c), d1 = side(a, b, d);
  if (c1 == 0 && d1 == 0) { // aynı doğru
    return overlap(a.x, b.x, c.x, d.x) && overlap(a.y, b.y, c.y, d.y);
  }
  return c1 != d1 && side(c, d, a) != side(c, d, b);
}

// Tek kenar: sola dönmüyorsa ortadaki nokta içeride kalır
void addEdge(Points& hull, const Points& points) {
  size_t start = hull.size();
  for (Point p : points) {
    while (hull.size() >= start + 2 && cross(hull[hull.size() - 2], hull.back(), p) <= 0) {
      hull.pop_back();
    }
    hull.push_back(p);
  }
  hull.pop_back(); // son nokta öbür kenarın başı
}

// Bütün noktaları saran şeklin köşeleri, saat yönünün tersine. O(n log n)
Points convexHull(Points points) {
  if (points.size() < 3) return points;
  std::ranges::sort(points);
  Points hull;
  addEdge(hull, points);
  std::ranges::reverse(points);
  addEdge(hull, points);
  return hull;
}

// Köşeleri sırayla verilen şeklin alanı. O(n)
double area(const Points& corners) {
  long long twice = 0;
  for (size_t i = 0; i < corners.size(); i++) {
    Point p = corners[i], q = corners[(i + 1) % corners.size()];
    twice += p.x * q.y - q.x * p.y;
  }
  return std::abs(twice) / 2.0;
}

// --- deneme ---
int main() {
  assert(cross({0, 0}, {4, 0}, {2, 3}) == 12); // sola
  assert(cross({0, 0}, {2, 2}, {5, 5}) == 0); // aynı doğru

  assert(segmentsMeet({0, 0}, {4, 4}, {0, 4}, {4, 0}));
  assert(!segmentsMeet({0, 0}, {1, 1}, {0, 4}, {4, 0})); // ulaşmıyor
  assert(segmentsMeet({0, 0}, {4, 0}, {2, 0}, {2, 3})); // ucu değiyor
  assert(segmentsMeet({0, 0}, {2, 0}, {1, 0}, {5, 0})); // üst üste
  assert(!segmentsMeet({0, 0}, {1, 0}, {2, 0}, {5, 0})); // aynı doğru, ayrı

  Points trees{{0, 0}, {4, 0}, {4, 3}, {0, 3}, {2, 1}, {1, 2}};
  assert((convexHull(trees) == Points{{0, 0}, {4, 0}, {4, 3}, {0, 3}}));
  assert((convexHull({{1, 1}, {0, 0}, {2, 2}}) == Points{{0, 0}, {2, 2}})); // hepsi bir doğruda
  assert(area(convexHull(trees)) == 12);
  assert(area({{0, 0}, {0, 1}, {1, 0}}) == 0.5); // yön fark etmez
  std::println("tamam");
}
