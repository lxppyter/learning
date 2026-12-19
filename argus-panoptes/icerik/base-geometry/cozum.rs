type Point = (i64, i64); // (x, y)

// a → b → c: pozitifse sola, negatifse sağa dönüş, 0 ise aynı doğru
fn cross(a: Point, b: Point, c: Point) -> i64 {
    (b.0 - a.0) * (c.1 - a.1) - (b.1 - a.1) * (c.0 - a.0)
}

// Aralıklar çakışıyor mu? (uçlar dahil)
fn overlap(a: i64, b: i64, c: i64, d: i64) -> bool {
    a.min(b).max(c.min(d)) <= a.max(b).min(c.max(d))
}

// ab ve cd parçaları kesişiyor mu? Uçların değmesi de sayılır. O(1)
fn segments_meet(a: Point, b: Point, c: Point, d: Point) -> bool {
    let side = |p, q, r| cross(p, q, r).signum();
    let (c1, d1) = (side(a, b, c), side(a, b, d));
    if c1 == 0 && d1 == 0 {
        return overlap(a.0, b.0, c.0, d.0) && overlap(a.1, b.1, c.1, d.1); // aynı doğru
    }
    c1 != d1 && side(c, d, a) != side(c, d, b)
}

// Tek kenar: sola dönmüyorsa ortadaki nokta içeride kalır
fn edge(points: impl Iterator<Item = Point>) -> Vec<Point> {
    let mut out: Vec<Point> = vec![];
    for p in points {
        while out.len() >= 2 && cross(out[out.len() - 2], out[out.len() - 1], p) <= 0 {
            out.pop();
        }
        out.push(p);
    }
    out.pop(); // son nokta öbür kenarın başı
    out
}

// Bütün noktaları saran şeklin köşeleri, saat yönünün tersine. O(n log n)
fn convex_hull(points: &[Point]) -> Vec<Point> {
    if points.len() < 3 {
        return points.to_vec();
    }
    let mut sorted = points.to_vec();
    sorted.sort();
    let mut hull = edge(sorted.iter().copied());
    hull.extend(edge(sorted.iter().rev().copied()));
    hull
}

// Köşeleri sırayla verilen şeklin alanı. O(n)
fn area(corners: &[Point]) -> f64 {
    let next = corners.iter().cycle().skip(1);
    let twice: i64 = corners.iter().zip(next).map(|(p, q)| p.0 * q.1 - q.0 * p.1).sum();
    twice.abs() as f64 / 2.0
}

// --- deneme ---
fn main() {
    assert_eq!(cross((0, 0), (4, 0), (2, 3)), 12); // sola
    assert_eq!(cross((0, 0), (2, 2), (5, 5)), 0); // aynı doğru

    assert!(segments_meet((0, 0), (4, 4), (0, 4), (4, 0)));
    assert!(!segments_meet((0, 0), (1, 1), (0, 4), (4, 0))); // ulaşmıyor
    assert!(segments_meet((0, 0), (4, 0), (2, 0), (2, 3))); // ucu değiyor
    assert!(segments_meet((0, 0), (2, 0), (1, 0), (5, 0))); // üst üste
    assert!(!segments_meet((0, 0), (1, 0), (2, 0), (5, 0))); // aynı doğru, ayrı

    let trees = [(0, 0), (4, 0), (4, 3), (0, 3), (2, 1), (1, 2)];
    assert_eq!(convex_hull(&trees), [(0, 0), (4, 0), (4, 3), (0, 3)]);
    assert_eq!(convex_hull(&[(1, 1), (0, 0), (2, 2)]), [(0, 0), (2, 2)]); // hepsi bir doğruda
    assert_eq!(area(&convex_hull(&trees)), 12.0);
    assert_eq!(area(&[(0, 0), (0, 1), (1, 0)]), 0.5); // yön fark etmez
    println!("tamam");
}
