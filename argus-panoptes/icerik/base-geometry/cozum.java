record Point(long x, long y) {}

// a → b → c: pozitifse sola, negatifse sağa dönüş, 0 ise aynı doğru
long cross(Point a, Point b, Point c) {
  return (b.x() - a.x()) * (c.y() - a.y()) - (b.y() - a.y()) * (c.x() - a.x());
}

int side(Point a, Point b, Point c) {
  return Long.signum(cross(a, b, c));
}

// Aralıklar çakışıyor mu? (uçlar dahil)
boolean overlap(long a, long b, long c, long d) {
  return Math.max(Math.min(a, b), Math.min(c, d)) <= Math.min(Math.max(a, b), Math.max(c, d));
}

// ab ve cd parçaları kesişiyor mu? Uçların değmesi de sayılır. O(1)
boolean segmentsMeet(Point a, Point b, Point c, Point d) {
  int c1 = side(a, b, c), d1 = side(a, b, d);
  if (c1 == 0 && d1 == 0) { // aynı doğru
    return overlap(a.x(), b.x(), c.x(), d.x()) && overlap(a.y(), b.y(), c.y(), d.y());
  }
  return c1 != d1 && side(c, d, a) != side(c, d, b);
}

// Tek kenar: sola dönmüyorsa ortadaki nokta içeride kalır
List<Point> edge(List<Point> points) {
  var out = new ArrayList<Point>();
  for (var p : points) {
    while (out.size() >= 2 && cross(out.get(out.size() - 2), out.getLast(), p) <= 0) {
      out.removeLast();
    }
    out.add(p);
  }
  out.removeLast(); // son nokta öbür kenarın başı
  return out;
}

// Bütün noktaları saran şeklin köşeleri, saat yönünün tersine. O(n log n)
List<Point> convexHull(List<Point> points) {
  if (points.size() < 3) return points;
  var order = Comparator.comparingLong(Point::x).thenComparingLong(Point::y);
  var sorted = points.stream().sorted(order).toList();
  var hull = new ArrayList<>(edge(sorted));
  hull.addAll(edge(sorted.reversed()));
  return hull;
}

// Köşeleri sırayla verilen şeklin alanı. O(n)
double area(List<Point> corners) {
  long twice = 0;
  for (int i = 0; i < corners.size(); i++) {
    Point p = corners.get(i), q = corners.get((i + 1) % corners.size());
    twice += p.x() * q.y() - q.x() * p.y();
  }
  return Math.abs(twice) / 2.0;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

// p(0, 0, 4, 3) → (0, 0), (4, 3)
List<Point> p(long... xy) {
  return IntStream.range(0, xy.length / 2).mapToObj(i -> new Point(xy[2 * i], xy[2 * i + 1])).toList();
}

boolean meet(long... xy) {
  var all = p(xy);
  return segmentsMeet(all.get(0), all.get(1), all.get(2), all.get(3));
}

void main() {
  check(cross(new Point(0, 0), new Point(4, 0), new Point(2, 3)) == 12); // sola
  check(cross(new Point(0, 0), new Point(2, 2), new Point(5, 5)) == 0); // aynı doğru

  check(meet(0, 0, 4, 4, 0, 4, 4, 0));
  check(!meet(0, 0, 1, 1, 0, 4, 4, 0)); // ulaşmıyor
  check(meet(0, 0, 4, 0, 2, 0, 2, 3)); // ucu değiyor
  check(meet(0, 0, 2, 0, 1, 0, 5, 0)); // üst üste
  check(!meet(0, 0, 1, 0, 2, 0, 5, 0)); // aynı doğru, ayrı

  var trees = p(0, 0, 4, 0, 4, 3, 0, 3, 2, 1, 1, 2);
  check(convexHull(trees).equals(p(0, 0, 4, 0, 4, 3, 0, 3)));
  check(convexHull(p(1, 1, 0, 0, 2, 2)).equals(p(0, 0, 2, 2))); // hepsi bir doğruda
  check(area(convexHull(trees)) == 12);
  check(area(p(0, 0, 0, 1, 1, 0)) == 0.5); // yön fark etmez
  IO.println("tamam");
}
